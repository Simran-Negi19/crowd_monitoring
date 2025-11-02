import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [crowdData, setCrowdData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const crowdRes = await axios.get("http://127.0.0.1:8000/crowd/all");
      const alertRes = await axios.get("http://127.0.0.1:8000/alerts");

      const formattedCrowdData = crowdRes.data.map((d) => ({
        ...d,
        timestamp: new Date(d.timestamp).toLocaleTimeString(),
      }));

      setCrowdData(formattedCrowdData);
      setAlerts(alertRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchData(); // initial call
  const interval = setInterval(fetchData, 5000); // refresh every 5 sec
  return () => clearInterval(interval); // cleanup
}, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl text-gray-600">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Crowd Monitoring Dashboard</h1>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-10">
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <h3 className="text-gray-500 text-sm uppercase">Latest People Count</h3>
          <p className="text-3xl font-bold text-blue-600">
            {crowdData[0]?.people_count ?? 0}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <h3 className="text-gray-500 text-sm uppercase">Total Records</h3>
          <p className="text-3xl font-bold text-green-600">{crowdData.length}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <h3 className="text-gray-500 text-sm uppercase">Alerts Generated</h3>
          <p className="text-3xl font-bold text-red-500">{alerts.length}</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-5xl mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          People Count Trend (Recent)
        </h2>
        {crowdData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={crowdData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="timestamp" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="people_count" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center">No data available yet.</p>
        )}
      </div>

      {/* Alerts Section */}
      <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-5xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recent Alerts</h2>
        {alerts.length > 0 ? (
          <ul className="space-y-3">
            {alerts.map((a, index) => (
              <li
                key={index}
                className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 flex justify-between"
              >
                <span>{a.message}</span>
                <span className="text-sm text-gray-500">
                  {new Date(a.timestamp).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-center">No alerts generated yet.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
