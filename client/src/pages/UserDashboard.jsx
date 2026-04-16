import { useState, useEffect, useMemo } from "react";
import api from "../api/axios";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import StarRating from "../components/common/StarRating";

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("name_asc");
  const [userRatings, setUserRatings] = useState({});
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchStores = async () => {
    try {
      const res = await api.get("/stores", {
        headers: {
          Authorization: token, // or `Bearer ${token}`
        },
      });
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleRatingChange = (storeId, val) => {
    setUserRatings({ ...userRatings, [storeId]: val });
  };

  const sendRating = async (storeId) => {
    const ratingVal = userRatings[storeId];

    if (!ratingVal) return alert("Please select a rating first");

    try {
      await api.post(
        "/ratings",
        { storeId, rating: ratingVal },
        { headers: { Authorization: token } }
      );

      alert("✅ Rating Submitted Successfully!");
      fetchStores();
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting rating");
    }
  };

  // Filter + Sort
  const processedStores = useMemo(() => {
    let filtered = stores.filter(
      (s) =>
        s.name?.toLowerCase().includes(search.toLowerCase()) ||
        s.address?.toLowerCase().includes(search.toLowerCase())
    );

    return filtered.sort((a, b) => {
      if (sortOrder === "name_asc") return a.name.localeCompare(b.name);
      if (sortOrder === "name_desc") return b.name.localeCompare(a.name);
      if (sortOrder === "rating_desc")
        return (b.avg_rating || 0) - (a.avg_rating || 0);
      return 0;
    });
  }, [stores, search, sortOrder]);

  // ✅ Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading stores...
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Explore Stores
          </h1>

          <Input
            placeholder="Search by name or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="w-full md:w-64 pb-4">
          <label className="block text-sm font-bold text-gray-700 mb-1">
            Sort By
          </label>

          <Select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            options={[
              { label: "Name (A-Z)", value: "name_asc" },
              { label: "Name (Z-A)", value: "name_desc" },
              { label: "Highest Rated", value: "rating_desc" },
            ]}
          />
        </div>
      </div>

      {/* Store Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {processedStores.map((s) => (
          <div
            key={s.id}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                
                <div className="bg-indigo-100 p-3 rounded-lg text-2xl">
                  🏪
                </div>

                <div className="flex items-center space-x-1 bg-gray-50 border px-3 py-1 rounded-full shadow-sm">
                  <span className="text-yellow-500">★</span>
                  <span className="font-bold text-gray-800">
                    {s.avg_rating
                      ? Number(s.avg_rating).toFixed(1)
                      : "New"}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {s.name}
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                {s.address}
              </p>
            </div>

            <div className="mt-4 pt-4 border-t">
              
              {s.user_submitted_rating ? (
                <p className="text-xs font-bold text-indigo-600 mb-2">
                  Your Rating: {s.user_submitted_rating} ⭐
                </p>
              ) : (
                <p className="text-sm text-gray-500 mb-2">
                  Leave a rating:
                </p>
              )}

              <div className="flex justify-between items-center">
                
                <StarRating
                  rating={
                    userRatings[s.id] ||
                    s.user_submitted_rating ||
                    0
                  }
                  setRating={(val) => handleRatingChange(s.id, val)}
                  interactive={true}
                />

                <button
                  onClick={() => sendRating(s.id)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
                >
                  {s.user_submitted_rating ? "Update" : "Submit"}
                </button>
              </div>
            </div>
          </div>
        ))}

        {processedStores.length === 0 && (
          <p className="col-span-full text-center text-gray-500 py-10">
            No stores found.
          </p>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;