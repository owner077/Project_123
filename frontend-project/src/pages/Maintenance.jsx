import { useState, useEffect } from "react";
import api from "../api/axios";

const maintenanceTypes = [
  "Oil Change", "Tire Replacement", "Brake Repair", "Engine Repair",
  "Transmission Service", "Battery Replacement", "Wheel Alignment",
  "AC Service", "Suspension Repair", "General Inspection", "Other",
];

export default function Maintenance() {
  const [records, setRecords] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicle: "", maintenanceType: "", maintenanceCost: "", maintenanceDate: "" });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/vehicles").then((res) => setVehicles(res.data));
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    const res = await api.get("/maintenance");
    setRecords(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await api.put(`/maintenance/${editingId}`, form);
        setEditingId(null);
      } else {
        await api.post("/maintenance", form);
      }
      setForm({ vehicle: "", maintenanceType: "", maintenanceCost: "", maintenanceDate: "" });
      fetchRecords();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save maintenance record");
    }
  };

  const handleEdit = (r) => {
    setEditingId(r._id);
    setForm({
      vehicle: r.vehicle?._id || "",
      maintenanceType: r.maintenanceType,
      maintenanceCost: r.maintenanceCost,
      maintenanceDate: r.maintenanceDate?.split("T")[0] || "",
    });
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this maintenance record?")) {
      await api.delete(`/maintenance/${id}`);
      fetchRecords();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Maintenance</h1>
      {error && <p className="bg-red-100 text-red-700 p-2 rounded mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <select className="border p-2 rounded" value={form.vehicle}
          onChange={(e) => setForm({ ...form, vehicle: e.target.value })} required>
          <option value="">Select Vehicle</option>
          {vehicles.map((v) => (
            <option key={v._id} value={v._id}>{v.vehicleName} - {v.plateNumber}</option>
          ))}
        </select>
        <select className="border p-2 rounded" value={form.maintenanceType}
          onChange={(e) => setForm({ ...form, maintenanceType: e.target.value })} required>
          <option value="">Select Maintenance Type</option>
          {maintenanceTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <input type="number" placeholder="Cost (RWF)" className="border p-2 rounded" value={form.maintenanceCost}
          onChange={(e) => setForm({ ...form, maintenanceCost: e.target.value })} required min="1" />
        <input type="date" className="border p-2 rounded" value={form.maintenanceDate}
          onChange={(e) => setForm({ ...form, maintenanceDate: e.target.value })} required />
        <button type="submit" className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800 md:col-span-2">
          {editingId ? "Update Maintenance" : "Add Maintenance"}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setForm({ vehicle: "", maintenanceType: "", maintenanceCost: "", maintenanceDate: "" }); }}
            className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600 md:col-span-2">Cancel Edit</button>
        )}
      </form>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 text-left">Vehicle</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Cost</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id} className="border-t">
                <td className="p-2">{r.vehicle?.vehicleName}</td>
                <td className="p-2">{r.maintenanceType}</td>
                <td className="p-2">{r.maintenanceCost.toLocaleString()} RWF</td>
                <td className="p-2">{new Date(r.maintenanceDate).toLocaleDateString()}</td>
                <td className="p-2 flex gap-2">
                  <button onClick={() => handleEdit(r)} className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600">Edit</button>
                  <button onClick={() => handleDelete(r._id)} className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
