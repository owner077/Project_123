import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicle: "", tripDistance: "", transportCost: "", tripDate: "" });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/vehicles").then((res) => setVehicles(res.data));
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    const res = await api.get("/trips");
    setTrips(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await api.put(`/trips/${editingId}`, form);
        setEditingId(null);
      } else {
        await api.post("/trips", form);
      }
      setForm({ vehicle: "", tripDistance: "", transportCost: "", tripDate: "" });
      fetchTrips();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save trip");
    }
  };

  const handleEdit = (t) => {
    setEditingId(t._id);
    setForm({
      vehicle: t.vehicle?._id || "",
      tripDistance: t.tripDistance,
      transportCost: t.transportCost,
      tripDate: t.tripDate?.split("T")[0] || "",
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this trip?")) {
      await api.delete(`/trips/${id}`);
      fetchTrips();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Trips</h1>
      {error && <p className="bg-red-100 text-red-700 p-2 rounded mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <select className="border p-2 rounded" value={form.vehicle}
          onChange={(e) => setForm({ ...form, vehicle: e.target.value })} required>
          <option value="">Select Vehicle</option>
          {vehicles.map((v) => (
            <option key={v._id} value={v._id}>{v.vehicleName} - {v.plateNumber}</option>
          ))}
        </select>
        <input type="number" placeholder="Trip Distance (km)" className="border p-2 rounded" value={form.tripDistance}
          onChange={(e) => setForm({ ...form, tripDistance: e.target.value })} required min="0.1" step="0.1" />
        <input type="number" placeholder="Transport Cost (RWF)" className="border p-2 rounded" value={form.transportCost}
          onChange={(e) => setForm({ ...form, transportCost: e.target.value })} required min="1" />
        <input type="date" className="border p-2 rounded" value={form.tripDate}
          onChange={(e) => setForm({ ...form, tripDate: e.target.value })} required />
        <button type="submit" className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800 md:col-span-2">
          {editingId ? "Update Trip" : "Add Trip"}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setForm({ vehicle: "", tripDistance: "", transportCost: "", tripDate: "" }); }}
            className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600 md:col-span-2">Cancel Edit</button>
        )}
      </form>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Vehicle</th>
              <th className="p-2 text-left">Plate</th>
              <th className="p-2 text-left">Distance</th>
              <th className="p-2 text-left">Cost</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((t) => (
              <tr key={t._id} className="border-t">
                <td className="p-2">{t.vehicle?.vehicleName}</td>
                <td className="p-2">{t.vehicle?.plateNumber}</td>
                <td className="p-2">{t.tripDistance} km</td>
                <td className="p-2">{t.transportCost.toLocaleString()} RWF</td>
                <td className="p-2">{new Date(t.tripDate).toLocaleDateString()}</td>
                <td className="p-2 flex gap-2">
                  <button onClick={() => handleEdit(t)} className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600">Edit</button>
                  <button onClick={() => handleDelete(t._id)} className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
