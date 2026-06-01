import { useState, useRef } from "react";
import api from "../api/axios";

export default function Reports() {
  const [date, setDate] = useState("");
  const [dailyTrips, setDailyTrips] = useState([]);
  const [dailyTotal, setDailyTotal] = useState(0);
  const [maintenanceReport, setMaintenanceReport] = useState([]);
  const [showMaintenance, setShowMaintenance] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const printRef = useRef();

  const fetchDailyTrips = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.get(`/reports/daily-trips?date=${date}`);
      setDailyTrips(res.data);
      setDailyTotal(res.data.reduce((sum, t) => sum + t.transportCost, 0));
      setShowMaintenance(false);
    } catch (err) {
      setError("Failed to load daily trips");
    } finally {
      setLoading(false);
    }
  };

  const fetchMaintenanceReport = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await api.get("/reports/maintenance-status");
      setMaintenanceReport(res.data);
      setShowMaintenance(true);
    } catch (err) {
      setError("Failed to load maintenance report");
    } finally {
      setLoading(false);
    }
  };

  const printReport = () => {
    const content = printRef.current;
    const win = window.open("", "_blank");
    win.document.write(`
      <html><head><title>SwiftWheels Report</title>
      <style>
        body { font-family: Arial; padding: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #333; padding: 8px; text-align: left; }
        th { background: #1e40af; color: white; }
        h1 { color: #1e40af; }
        .total { font-weight: bold; margin-top: 10px; }
        @media print { body { -webkit-print-color-adjust: exact; } }
      </style></head><body>
      ${content.innerHTML}
      <script>window.print();window.close();<\/script>
      </body></html>
    `);
    win.document.close();
  };

  const downloadReport = () => {
    const rows = showMaintenance ? maintenanceReport : dailyTrips;
    let csv = "SwiftWheels Report\n\n";
    if (!showMaintenance) {
      csv += "Daily Trip Report - " + (date || "All") + "\n";
      csv += "Vehicle,Plate,Distance,Cost\n";
      dailyTrips.forEach((t) => {
        csv += `${t.vehicle?.vehicleName},${t.vehicle?.plateNumber},${t.tripDistance} km,${t.transportCost} RWF\n`;
      });
      csv += `\nTotal Cost: ${dailyTotal.toLocaleString()} RWF\n`;
    } else {
      csv += "Maintenance Status Report\n";
      csv += "Vehicle,Plate,Type,Cost,Date\n";
      maintenanceReport.forEach((r) => {
        csv += `${r.vehicleName},${r.plateNumber},${r.maintenanceType},${r.maintenanceCost} RWF,${new Date(r.maintenanceDate).toLocaleDateString()}\n`;
      });
    }
    const blob = new Blob([csv], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `swiftwheels-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Reports</h1>
      {error && <p className="bg-red-100 text-red-700 p-2 rounded mb-3">{error}</p>}
      {loading && <p className="text-blue-700 mb-3">Loading...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold mb-3">Daily Trip Report</h2>
          <form onSubmit={fetchDailyTrips} className="flex gap-2 mb-3">
            <input type="date" className="border p-2 rounded flex-1" value={date}
              onChange={(e) => setDate(e.target.value)} required />
            <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800">Search</button>
          </form>

          {dailyTrips.length > 0 && (
            <div>
              <div ref={printRef}>
                <h3 className="font-semibold mb-2">Trips on {date}</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="p-2 text-left">Vehicle</th>
                        <th className="p-2 text-left">Plate</th>
                        <th className="p-2 text-left">Distance</th>
                        <th className="p-2 text-left">Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dailyTrips.map((t) => (
                        <tr key={t._id} className="border-t">
                          <td className="p-2">{t.vehicle?.vehicleName}</td>
                          <td className="p-2">{t.vehicle?.plateNumber}</td>
                          <td className="p-2">{t.tripDistance} km</td>
                          <td className="p-2">{t.transportCost.toLocaleString()} RWF</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-bold mt-2">Total Cost: {dailyTotal.toLocaleString()} RWF</p>
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={printReport} className="bg-gray-700 text-white px-3 py-1 rounded text-sm hover:bg-gray-800">Print</button>
                <button onClick={downloadReport} className="bg-green-700 text-white px-3 py-1 rounded text-sm hover:bg-green-800">Download</button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold mb-3">Maintenance Status Report</h2>
          <div className="flex gap-2 mb-3">
            <button onClick={fetchMaintenanceReport} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Load Report
            </button>
          </div>

          {showMaintenance && maintenanceReport.length > 0 && (
            <div>
              <div ref={printRef}>
                <h3 className="font-semibold mb-2">All Maintenance Records</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="p-2 text-left">Vehicle</th>
                        <th className="p-2 text-left">Plate</th>
                        <th className="p-2 text-left">Type</th>
                        <th className="p-2 text-left">Cost</th>
                        <th className="p-2 text-left">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {maintenanceReport.map((r, i) => (
                        <tr key={i} className="border-t">
                          <td className="p-2">{r.vehicleName}</td>
                          <td className="p-2">{r.plateNumber}</td>
                          <td className="p-2">{r.maintenanceType}</td>
                          <td className="p-2">{r.maintenanceCost.toLocaleString()} RWF</td>
                          <td className="p-2">{new Date(r.maintenanceDate).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={printReport} className="bg-gray-700 text-white px-3 py-1 rounded text-sm hover:bg-gray-800">Print</button>
                <button onClick={downloadReport} className="bg-green-700 text-white px-3 py-1 rounded text-sm hover:bg-green-800">Download</button>
              </div>
            </div>
          )}

          {showMaintenance && maintenanceReport.length === 0 && !loading && (
            <p className="text-gray-500">No maintenance records found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
