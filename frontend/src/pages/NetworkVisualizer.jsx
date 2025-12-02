import { useEffect, useState } from "react";
import GraphViewer from "../components/GraphViewer";
import datasetServices from "../services/dataset.service";
import flightNetworkServices from "../services/flighNetwork.service";

export default function NetworkVisualizer() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [graph, setGraph] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch uploaded files list on mount
  const fetchUploadedFiles = async () => {
    try {
      const res = await datasetServices.getUploadedFiles();
      setUploadedFiles(res.files || []);
    } catch (e) {
      console.error(e);
      setError("Failed to load uploaded files.");
    }
  };

  useEffect(() => {
    fetchUploadedFiles();
  }, []);

  // Build graph for the selected file
  const buildGraph = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);
    setGraph(null);
    try {
      // Pass filename or filepath as parameter
      // await flightNetworkServices.buildGraph({file_location:selectedFile.filepath});
      const res = await flightNetworkServices.networkGraph({file_location: selectedFile.filepath});
      setGraph(res);
    } catch (e) {
      console.error(e);
      setError("Failed to build graph.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 px-8 py-10 flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-5xl font-black text-slate-700 tracking-tight drop-shadow-sm">
          ✈ Airline Network — Live Connectivity Map
        </h1>
        <p className="text-slate-600 text-lg max-w-5xl">
          Visualize all aviation routes between Indian cities. Nodes represent airports and
          edges indicate active airline routes. Select a city to explore its travel links.
        </p>
      </header>

      {/* File selection dropdown */}
      <div className="flex gap-4 items-center mb-6 max-w-md">
        <select
          value={selectedFile?.filename || ""}
          onChange={(e) => {
            const file = uploadedFiles.find(f => f.filename === e.target.value);
            setSelectedFile(file || null);
            setGraph(null); // reset graph on new selection
            setSelectedCity(null);
            setError(null);
          }}
          className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-700
                     shadow-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition"
        >
          <option value="" disabled>
            Select a dataset file to build graph
          </option>
          {uploadedFiles.map((file) => (
            <option key={file.filename} value={file.filename}>
              {file.filename}
            </option>
          ))}
        </select>

        <button
          disabled={!selectedFile || loading}
          onClick={buildGraph}
          className={`bg-slate-700 text-white font-medium rounded-xl px-6 py-3 transition shadow-md
            ${!selectedFile || loading ? "opacity-50 cursor-not-allowed" : "hover:bg-slate-800 active:scale-[0.97]"}`}
        >
          {loading ? "Building..." : "Build"}
        </button>
      </div>

      {/* STATUS */}
      {error && (
        <div className="text-center text-red-600 text-xl font-semibold">
          {error}
        </div>
      )}

      {/* GRAPH VIEW */}
      {graph && (
        <div className="relative bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-6 overflow-hidden">

          <div className="flex justify-between items-center w-full mb-3">
            <h2 className="text-3xl font-extrabold text-slate-700">
              Flight Route Graph
            </h2>

            {selectedCity && (
              <div className="flex items-center gap-2 bg-slate-700 text-white px-4 py-1.5 rounded-full text-sm tracking-wide shadow-md">
                <span className="text-xs opacity-80">Active City</span>
                <strong className="font-semibold">{selectedCity}</strong>
              </div>
            )}
          </div>

          <div className="h-[660px] w-full rounded-2xl overflow-hidden border border-slate-300/40">
            <GraphViewer graph={graph} onSelectCity={setSelectedCity} />
          </div>
        </div>
      )}

      {/* FALLBACK MESSAGE */}
      {!loading && !graph && !error && (
        <div className="text-center text-slate-600 font-medium text-lg">
          No flight data available right now — try again soon.
        </div>
      )}
    </div>
  );
}
