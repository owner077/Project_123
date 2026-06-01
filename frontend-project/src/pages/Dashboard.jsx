import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState({ vehicles: 0, trips: 0, maintenance: 0 });

  useEffect(() => {
    Promise.all([
      api.get("/vehicles"),
      api.get("/trips"),
      api.get("/maintenance"),
    ]).then(([v, t, m]) => {
      setStats({ vehicles: v.data.length, trips: t.data.length, maintenance: m.data.length });
    });
  }, []);

  const cards = [
    { label: "Total Vehicles", value: stats.vehicles, color: "bg-blue-500" },
    { label: "Total Trips", value: stats.trips, color: "bg-green-500" },
    { label: "Maintenance Records", value: stats.maintenance, color: "bg-yellow-500" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.label} className={`${c.color} text-white p-6 rounded shadow`}>
            <h2 className="text-lg">{c.label}</h2>
            <p className="text-4xl font-bold mt-2">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
