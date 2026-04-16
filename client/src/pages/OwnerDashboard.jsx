import { useEffect, useState } from "react";
import api from "../api/axios";

const OwnerDashboard = () => {
  const [storeData, setStoreData] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOwnerData = async () => {
      try {
        const res = await api.get("/owner/dashboard", {
          headers: { Authorization: token },
        });
        setStoreData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOwnerData();
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700">
        Loading dashboard...
      </div>
    );
  }

  if (!storeData) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded shadow-md">
          <p className="font-bold">No Store Assigned</p>
          <p>Admin must assign a store.</p>
        </div>
      </div>
    );
  }

  const { store, ratings } = storeData;

  return (
    <div className="container mx-auto px-4 py-10">

      {/* Title */}
      <h1 className="text-3xl font-extrabold mb-10 text-gray-900">
        Store Owner Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT CARD */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
          
          <div className="text-5xl mb-4">🏪</div>

          <h2 className="text-2xl font-bold text-gray-900">
            {store?.name}
          </h2>

          <p className="text-gray-500 mb-6">
            {store?.address}
          </p>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="text-sm text-gray-600 mb-2">Average Rating</p>

            <div className="flex justify-center items-center gap-3">
              <span className="text-5xl text-yellow-500">★</span>
              <span className="text-4xl font-bold text-gray-900">
                {store?.avg_rating
                  ? Number(store.avg_rating).toFixed(1)
                  : "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2">

          <h3 className="text-2xl font-bold mb-4 text-gray-900">
            Recent Ratings
          </h3>

          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">

            {ratings.length === 0 ? (
              <p className="text-gray-500 italic text-center py-6">
                No ratings yet
              </p>
            ) : (
              <div className="space-y-4">

                {ratings.map((r, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    
                    {/* User Info */}
                    <div>
                      <p className="font-semibold text-gray-900">
                        {r.user_name || "Unknown User"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {r.user_email || "No Email"}
                      </p>
                    </div>

                    {/* Rating */}
                    <div className="text-yellow-500 text-lg font-bold">
                      {"★".repeat(r.rating)}
                      {"☆".repeat(5 - r.rating)}
                    </div>

                  </div>
                ))}

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default OwnerDashboard;