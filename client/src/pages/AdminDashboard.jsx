import { useState, useEffect, useMemo } from "react";
import api from "../api/axios";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import Button from "../components/common/Button";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [stores, setStores] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newStore, setNewStore] = useState({
    name: "",
    email: "",
    address: "",
    owner_email: "",
  });

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "admin",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const headers = { Authorization: token }; // or Bearer

      const sRes = await api.get("/dashboard/stats", { headers });
      const stRes = await api.get("/admin/stores", { headers });
      const uRes = await api.get("/admin/users", { headers });

      setStats(sRes.data);
      setStores(stRes.data);
      setUsers(uRes.data);

    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addStore = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/stores", newStore, {
        headers: { Authorization: token },
      });

      setNewStore({ name: "", email: "", address: "", owner_email: "" });
      fetchData();
      alert("✅ Store added successfully");

    } catch (err) {
      alert(err.response?.data?.message || "Error adding store");
    }
  };

  const addUser = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/users", newUser, {
        headers: { Authorization: token },
      });

      setNewUser({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "admin",
      });

      fetchData();
      alert("✅ User added successfully");

    } catch (err) {
      alert(err.response?.data?.message || "Error adding user");
    }
  };

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const filteredUsers = useMemo(() => {
    let filtered = users.filter(
      (u) =>
        u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.role?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filtered.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key])
        return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key])
        return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [users, searchQuery, sortConfig]);

  // ✅ Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading admin dashboard...
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-blue-500">
          <h3>Total Users</h3>
          <p className="text-3xl font-bold">{stats.users}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-purple-500">
          <h3>Total Stores</h3>
          <p className="text-3xl font-bold">{stats.stores}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-pink-500">
          <h3>Total Ratings</h3>
          <p className="text-3xl font-bold">{stats.ratings}</p>
        </div>
      </div>

      {/* Forms */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        
        {/* Add Store */}
        <form onSubmit={addStore} className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-3">Add Store</h3>

          <Input placeholder="Store Name" value={newStore.name} onChange={e => setNewStore({...newStore, name: e.target.value})}/>
          <Input placeholder="Email" value={newStore.email} onChange={e => setNewStore({...newStore, email: e.target.value})}/>
          <Input placeholder="Address" value={newStore.address} onChange={e => setNewStore({...newStore, address: e.target.value})}/>
          <Input placeholder="Owner Email" value={newStore.owner_email} onChange={e => setNewStore({...newStore, owner_email: e.target.value})}/>

          <Button type="submit">Add Store</Button>
        </form>

        {/* Add User */}
        <form onSubmit={addUser} className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-3">Add User</h3>

          <Input placeholder="Name" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})}/>
          <Input placeholder="Email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})}/>
          <Input placeholder="Password" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})}/>

          <Select
            value={newUser.role}
            onChange={e => setNewUser({...newUser, role: e.target.value})}
            options={[
              { label: "Admin", value: "admin" },
              { label: "User", value: "user" },
              { label: "Store Owner", value: "store_owner" }
            ]}
          />

          <Button type="submit">Add User</Button>
        </form>
      </div>

      {/* Users Table */}
      <div className="bg-white p-6 rounded shadow">
        
        <Input
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <table className="w-full mt-4">
          <thead>
            <tr>
              <th onClick={() => requestSort("name")}>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Rating</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.store_rating || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default AdminDashboard;