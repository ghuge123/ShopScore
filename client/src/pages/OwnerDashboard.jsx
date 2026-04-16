import { useEffect, useState } from "react";
import api from "../api/axios"; // adjust path if needed

const OwnerDashboard = () => {
  const [storeData, setStoreData] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOwnerData = async () => {
      try {
        const res = await api.get("/owner/dashboard", {
          headers: {
            Authorization: token, // or `Bearer ${token}` if backend requires
          },
        });

        setStoreData(res.data);
      } catch (err) {
        console.error("Error fetching owner data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOwnerData();
  }, [token]);

  // ✅ Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading dashboard...
      </div>
    );
  }

  // ✅ No store assigned
  if (!storeData) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded text-yellow-800 shadow-sm max-w-md">
          <p className="font-bold">No Store Assigned</p>
          <p>
            An Admin needs to create a store and assign it to your email address.
          </p>
        </div>
      </div>
    );
  }

  const { store, ratings } = storeData;

  return (
    <div className="container mx-auto px-4 py-8">
      
      <h1 className="text-3xl font-bold mb-8 text-gray-900">
        Store Owner Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Store Info */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-white text-center sticky top-24">
            
            <div className="text-5xl mb-4">🏪</div>

            <h2 className="text-2xl font-bold mb-2">
              {store?.name || "Store Name"}
            </h2>

            <p className="text-indigo-200 mb-6">
              {store?.address || "No Address"}
            </p>

            <div className="bg-white/20 rounded-lg p-4">
              <p className="text-sm uppercase tracking-wider mb-1">
                Average Rating
              </p>

              <p className="text-5xl font-black text-yellow-300">
                ★ {store?.avg_rating
                  ? Number(store.avg_rating).toFixed(1)
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Ratings Table */}
        <div className="lg:col-span-2">
          
          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            Recent Ratings
          </h3>

          <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
            
            {ratings.length === 0 ? (
              <p className="p-6 text-gray-500 italic">
                No ratings submitted yet.
              </p>
            ) : (
              <table className="w-full text-left">
                
                <thead className="bg-gray-50  border-b border-gray-200">
                  <tr>
                    <th className="p-4">User Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Rating</th>
                  </tr>
                </thead>

                <tbody>
                  {ratings.map((r, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-50 hover:bg-gray-50"
                    >
                      <td className="p-4 font-semibold text-gray-800">
                        {r.user_name}
                      </td>

                      <td className="p-4 text-gray-500">
                        {r.user_email}
                      </td>

                      <td className="p-4 text-yellow-500 font-bold text-lg">
                        {"★".repeat(r.rating)}
                        {"☆".repeat(5 - r.rating)}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default OwnerDashboard;