import React, { useEffect, useState } from "react";
import axios from "axios";

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/alerts");
      setAlerts(res.data);
    } catch (err) {
      console.error("Error fetching alerts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Recent Alerts 🔔</h1>

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
        {loading ? (
          <p className="text-gray-500 animate-pulse text-center">
            Loading alerts...
          </p>
        ) : alerts.length === 0 ? (
          <p className="text-gray-500 text-center">No alerts yet 🎉</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {alerts.map((alert, index) => (
              <li
                key={index}
                className="py-4 flex justify-between items-center hover:bg-red-50 transition-all px-4 rounded-lg"
              >
                <span className="text-red-600 font-semibold">
                  {alert.message}
                </span>
                <span className="text-gray-500 text-sm">
                  {new Date(alert.timestamp).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <a
        href="/"
        className="mt-6 bg-gray-700 text-white px-5 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
      >
        ⬅ Back to Live Feed
      </a>
    </div>
  );
};

export default Alerts;
