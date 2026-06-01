import { useState, useEffect } from "react";
import api from "../api/axios";

const categories = ["Sedan", "SUV", "Truck", "Bus", "Van", "Minibus", "Pickup", "Other"];
const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"];

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicleName: "", plateNumber: "", category: "", fuelType: "", capacity: "" });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => { fetchVehicles(); }, []);

  const fetchVehicles = async () => {
    const res = await api.get("/vehicles");
    setVehicles(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await api.put(`/vehicles/${editingId}`, form);
        setEditingId(null);
      } else {
        await api.post("/vehicles", form);
      }
      setForm({ vehicleName: "", plateNumber: "", category: "", fuelType: "", capacity: "" });
      fetchVehicles();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save vehicle");
    }
  };

  const handleEdit = (v) => {
    setEditingId(v._id);
    setForm({
      vehicleName: v.vehicleName,
      plateNumber: v.plateNumber,
      category: v.category,
      fuelType: v.fuelType,
      capacity: v.capacity,
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this vehicle?")) {
      await api.delete(`/vehicles/${id}`);
      fetchVehicles();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Vehicles</h1>
      {error && <p className="bg-red-100 text-red-700 p-2 rounded mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input type="text" placeholder="Vehicle Name" className="border p-2 rounded" value={form.vehicleName}
          onChange={(e) => setForm({ ...form, vehicleName: e.target.value })} required />
        <input type="text" placeholder="Plate Number" className="border p-2 rounded" value={form.plateNumber}
          onChange={(e) => setForm({ ...form, plateNumber: e.target.value })} required />
        <select className="border p-2 rounded" value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })} required>
          <option value="">Select Category</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="border p-2 rounded" value={form.fuelType}
          onChange={(e) => setForm({ ...form, fuelType: e.target.value })} required>
          <option value="">Select Fuel Type</option>
          {fuelTypes.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
        <input type="number" placeholder="Capacity" className="border p-2 rounded" value={form.capacity}
          onChange={(e) => setForm({ ...form, capacity: e.target.value })} required min="1" />
        <button type="submit" className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800">
          {editingId ? "Update Vehicle" : "Add Vehicle"}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setForm({ vehicleName: "", plateNumber: "", category: "", fuelType: "", capacity: "" }); }}
            className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600">Cancel Edit</button>
        )}
      </form>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Plate</th>
              <th className="p-2 text-left">Category</th>
              <th className="p-2 text-left">Fuel</th>
              <th className="p-2 text-left">Capacity</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v._id} className="border-t">
                <td className="p-2">{v.vehicleName}</td>
                <td className="p-2">{v.plateNumber}</td>
                <td className="p-2">{v.category}</td>
                <td className="p-2">{v.fuelType}</td>
                <td className="p-2">{v.capacity}</td>
                <td className="p-2 flex gap-2">
                  <button onClick={() => handleEdit(v)} className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600">Edit</button>
                  <button onClick={() => handleDelete(v._id)} className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
