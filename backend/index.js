// server/index.js
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');
require('dotenv').config();
const express = require('express');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET_KEY = process.env.JWT_SECRET;

// ================== MIDDLEWARE ==================
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).json({ message: "Token required" });

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid Token" });
    }
};

// ================== AUTH ROUTES ==================

// 1. Signup (Public)
app.post('/auth/signup', async (req, res) => {
    const { name, email, password, address, role } = req.body;

    if (name.length < 20 || name.length > 60)
        return res.status(400).json({ message: "Name must be 20-60 chars" });

    if (address.length > 400)
        return res.status(400).json({ message: "Address max 400 chars" });

    const passRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;
    if (!passRegex.test(password))
        return res.status(400).json({ message: "Invalid password format" });

    // Only allow 'user' or 'store_owner'
    let assignedRole = 'user';
    if (role === 'store_owner') {
        assignedRole = 'store_owner';
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.execute(
            'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, address, assignedRole]
        );

        res.status(201).json({ message: "User registered" });

    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY')
            return res.status(400).json({ message: "Email already exists" });

        res.status(500).json({ message: err.message });
    }
});

// 2. Login
app.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;

    const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0)
        return res.status(404).json({ message: "User not found" });

    const user = users[0];

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass)
        return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
        { id: user.id, role: user.role },
        SECRET_KEY
    );

    res.json({ token, role: user.role });
});

// 3. Update Password
app.put('/users/password', verifyToken, async (req, res) => {
    const { newPassword } = req.body;

    const passRegex = /^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/;
    if (!passRegex.test(newPassword))
        return res.status(400).json({ message: "Invalid password format" });

    try {
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await db.execute(
            'UPDATE users SET password = ? WHERE id = ?',
            [hashedPassword, req.user.id]
        );

        res.json({ message: "Password updated successfully" });

    } catch (err) {
        res.status(500).json({ message: "Error updating password" });
    }
});

// ================== ADMIN ROUTES ==================

app.get('/dashboard/stats', verifyToken, async (req, res) => {
    if (req.user.role !== 'admin')
        return res.status(403).json({ message: "Access denied" });

    const [uCount] = await db.execute('SELECT COUNT(*) as count FROM users');
    const [sCount] = await db.execute('SELECT COUNT(*) as count FROM stores');
    const [rCount] = await db.execute('SELECT COUNT(*) as count FROM ratings');

    res.json({
        users: uCount[0].count,
        stores: sCount[0].count,
        ratings: rCount[0].count
    });
});

// View Users
app.get('/admin/users', verifyToken, async (req, res) => {
    if (req.user.role !== 'admin')
        return res.status(403).json({ message: "Access denied" });

    const [users] = await db.execute(`
        SELECT u.id, u.name, u.email, u.address, u.role,
               AVG(r.rating) as store_rating
        FROM users u
        LEFT JOIN stores s ON u.id = s.owner_id
        LEFT JOIN ratings r ON s.id = r.store_id
        GROUP BY u.id
    `);

    res.json(users);
});

// View Stores
app.get('/admin/stores', verifyToken, async (req, res) => {
    if (req.user.role !== 'admin')
        return res.status(403).json({ message: "Access denied" });

    const [stores] = await db.execute('SELECT * FROM stores');
    res.json(stores);
});

// Add User
app.post('/admin/users', verifyToken, async (req, res) => {
    if (req.user.role !== 'admin')
        return res.status(403).json({ message: "Access denied" });

    const { name, email, password, address, role } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.execute(
            'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, address, role]
        );

        res.status(201).json({ message: "Internal user created" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add Store
app.post('/admin/stores', verifyToken, async (req, res) => {
    if (req.user.role !== 'admin')
        return res.status(403).json({ message: "Access denied" });

    const { name, email, address, owner_email } = req.body;

    try {
        const [owners] = await db.execute(
            'SELECT id FROM users WHERE email = ? AND role = "store_owner"',
            [owner_email]
        );

        if (owners.length === 0)
            return res.status(404).json({ message: "Store owner not found" });

        const owner_id = owners[0].id;

        await db.execute(
            'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
            [name, email, address, owner_id]
        );

        res.status(201).json({ message: "Store added successfully" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ================== STORE OWNER ==================

app.get('/owner/dashboard', verifyToken, async (req, res) => {
    if (req.user.role !== 'store_owner')
        return res.status(403).json({ message: "Access denied" });

    try {
        const [stores] = await db.execute(`
            SELECT s.*, AVG(r.rating) as avg_rating
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            WHERE s.owner_id = ?
            GROUP BY s.id
        `, [req.user.id]);

        if (stores.length === 0) return res.json(null);

        const store = stores[0];

        const [ratings] = await db.execute(`
            SELECT r.rating, u.name AS user_name, u.email AS user_email
            FROM ratings r
            JOIN users u ON r.user_id = u.id
            WHERE r.store_id = ?
        `, [store.id]);

        res.json({ store, ratings });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ================== NORMAL USER ==================

app.get('/stores', verifyToken, async (req, res) => {
    try {
        const [stores] = await db.execute(`
            SELECT s.*,
                   AVG(r.rating) as avg_rating,
                   (SELECT rating FROM ratings WHERE store_id = s.id AND user_id = ?) as user_rating
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            GROUP BY s.id
        `, [req.user.id]);

        res.json(stores);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Submit Rating
app.post('/ratings', verifyToken, async (req, res) => {
    const { storeId, rating } = req.body;

    try {
        await db.execute(`
            INSERT INTO ratings (user_id, store_id, rating)
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE rating = ?
        `, [req.user.id, storeId, rating, rating]);

        res.json({ message: "Rating submitted" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ================== SERVER ==================
app.listen(5000, () => console.log('✅ Server running on port 5000'));