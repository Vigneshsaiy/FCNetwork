import { useEffect, useState } from "react";
import datasetServices from "../services/dataset.service";
import flightNetworkServices from "../services/flighNetwork.service";

export default function RouteFinder() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const [src, setSrc] = useState("");
  const [dest, setDest] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch uploaded files on mount
  useEffect(() => {
    async function fetchFiles() {
      try {
        const fileList = await datasetServices.getUploadedFiles();
        setFiles(fileList.files);
        if (fileList.files.length > 0) {
          setSelectedFile(fileList.files[0]); // default to first file
        }
      } catch (e) {
        console.error("Failed to load uploaded files", e);
      }
    }
    fetchFiles();
  }, []);

  const search = async () => {
    if (!src || !dest || !selectedFile) return;
    setLoading(true);
    setData(null);

    try {
      const res = await flightNetworkServices.getShortestPath(selectedFile.filepath, src, dest);
      setData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-10 w-full flex justify-center">
      <div className="w-full max-w-4xl bg-slate-100 border border-slate-300 rounded-2xl px-8 py-10 shadow-[0_8px_26px_rgba(0,0,0,0.07)]">
        <h2 className="text-3xl font-bold text-slate-700 mb-6 tracking-tight">
          🔍 Find Shortest Flight Path
        </h2>

        {/* Uploaded Files Dropdown */}
        <div className="mb-6">
          <label className="block mb-1 font-medium text-slate-700">Select Dataset:</label>
          <select
            value={selectedFile?.filepath || ""}
            onChange={(e) => {
              const file = files.find((f) => f.filepath === e.target.value);
              setSelectedFile(file || null);
            }}
            className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-700
                       shadow-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition"
          >
            {files.map((file) => (
              <option key={file.filepath} value={file.filepath}>
                {file.filename}
              </option>
            ))}
          </select>
        </div>

        {/* Inputs */}
        <div className="flex gap-4 flex-wrap">
          <input
            placeholder="Source City"
            value={src}
            onChange={(e) => setSrc(e.target.value)}
            className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-700
                       shadow-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition"
          />
          <input
            placeholder="Destination City"
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-700
                       shadow-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition"
          />
          <button
            onClick={search}
            disabled={!selectedFile}
            className="bg-slate-700 hover:bg-slate-800 text-white font-medium rounded-xl px-6 py-3 
                       shadow-md transition active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Result */}
        {data?.path && (
          <div className="mt-10 bg-white rounded-2xl border border-slate-300 p-6 shadow-sm">
            <h3 className="text-2xl font-semibold text-slate-700 mb-3">
              ✈ Shortest Route Found
            </h3>

            <p className="text-slate-700 text-lg">
              <span className="font-medium text-slate-600">Route:</span>{" "}
              {data.path.join(" → ")}
            </p>

            <p className="text-slate-700 text-lg mt-1">
              <span className="font-medium text-slate-600">Total Duration:</span>{" "}
              {data.total_duration} hours
            </p>

            <div className="mt-6 border-l-4 border-slate-400 pl-6 space-y-6">
              {data.segments?.map((seg, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[36px] top-1.5 w-4 h-4 bg-slate-600 rounded-full"></span>
                  <h4 className="text-lg font-semibold text-slate-700">
                    {seg.from} → {seg.to}
                  </h4>

                  <div className="mt-2 text-slate-600 space-y-1">
                    <p><strong>Price:</strong> ₹{seg.price?.toLocaleString()}</p>
                    <p><strong>Duration:</strong> {seg.duration} hours</p>
                    <p><strong>Airline(s):</strong> {Array.isArray(seg.airline) ? seg.airline.join(", ") : seg.airline || "N/A"}</p>
                    <p><strong>Departure Time:</strong> {seg.departure_time || "N/A"}</p>
                    <p><strong>Arrival Time:</strong> {seg.arrival_time || "N/A"}</p>
                    <p><strong>Stops:</strong> {seg.stops || "N/A"}</p>
                    <p><strong>Flight Number:</strong> {seg.flight || "N/A"}</p>
                    {/* <p><strong>Class:</strong> {seg.class || "N/A"}</p> */}
                    {/* <p><strong>Days Left:</strong> {seg.days_left ?? "N/A"}</p> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Result */}
        {!loading && data?.error && (
          <p className="mt-8 text-center text-slate-600 font-medium">
            ⚠ {data.error}
          </p>
        )}
      </div>
    </div>
  );
}
