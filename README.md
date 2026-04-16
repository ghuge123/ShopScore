# 🏪 ShopScore

ShopScore is a full-stack web application that allows users to rate stores and enables store owners to track their ratings. The system includes role-based access control for Admins, Users, and Store Owners.

---

## 🚀 Tech Stack

**Frontend:**

* React.js
* Tailwind CSS

**Backend:**

* Node.js
* Express.js

**Database:**

* MySQL

---

## 👤 User Roles & Features

### 🔑 1. System Administrator

* Add new users (Admin, Normal User, Store Owner)
* Add new stores and assign them to store owners
* View dashboard with:

  * Total users
  * Total stores
  * Total ratings
* View and filter users and stores
* Manage platform data

---

### 👤 2. Normal User

* Register and login
* View all stores
* Search stores by name and address
* Submit ratings (1–5)
* Modify submitted ratings
* Update password

---

### 🏪 3. Store Owner

* Login to dashboard
* View assigned store details
* See average rating
* View users who rated their store
* Update password

---

## 🔐 Authentication

* JWT-based authentication
* Role-based authorization
* Secure password hashing using bcrypt

---

## 📊 Features

* ⭐ Store rating system (1–5)
* 🔍 Search & filter functionality
* 📈 Average rating calculation
* 👥 Role-based dashboards
* 🔐 Secure login/signup
* 🎨 Clean and responsive UI

---

## ⚙️ Project Setup

### 📌 1. Clone Repository

```bash
git clone https://github.com/your-username/shopscore.git
cd shopscore
```

---

### 📌 2. Backend Setup

```bash
cd server
npm install
```

Create `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=shopscore
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm start
```

---

### 📌 3. Frontend Setup

```bash
cd client
npm install
npm start
```

---

## 🗄️ Database Tables

* users
* stores
* ratings

---

## 🧪 Demo Credentials

### 👨‍💼 Admin

* **Email:** [admin@shopscore.com](mailto:admin@shopscore.com)
* **Password:** Admin@123

---

### 👤 Normal User

* **Email:** [john@gmail.com](mailto:user@test.com)
* **Password:** Dipak@123

---

### 🏪 Store Owner

* **Email:** [samir@gmail.com](mailto:owner@test.com)
* **Password:** Samir@123

---

## 📌 Important Notes

* Admin must assign a store to a store owner
* Store owners cannot create stores themselves
* Ratings are linked to both users and stores

---


---

## 🚀 Future Improvements

* 📊 Analytics dashboard (charts)
* 🔔 Toast notifications
* 🌐 Deployment (Render/Vercel)
* 📱 Mobile responsiveness improvements

---

## 🤝 Contribution

Feel free to fork and improve this project.

---

## 📧 Contact

**Dipak Ghuge**

* GitHub: https://github.com/ghuge123
* Email: [dipakghuge65@gmail.com.com](mailto:dipakghuge65@gmail.com)

---

## ⭐ Acknowledgment

This project was developed as part of a FullStack Internship Coding Challenge.
