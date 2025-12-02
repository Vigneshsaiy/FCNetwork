import { useEffect, useState } from "react";
import TableView from "../components/TableView";
import datasetServices from "../services/dataset.service";

export default function DatasetManager() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // New: Uploaded files list for dropdown
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [selectedPreviewFile, setSelectedPreviewFile] = useState(null);

  // Fetch uploaded files on mount
  useEffect(() => {
    async function fetchFiles() {
      try {
        const data = await datasetServices.getUploadedFiles();
        setUploadedFiles(data.files || []);
        if (data.files?.length > 0) {
          setSelectedPreviewFile(data.files[0].filepath); // default selection
        }
      } catch (e) {
        console.error("Failed to load uploaded files", e);
      }
    }
    fetchFiles();
  }, []);


  // Preview loader for selectedPreviewFile
  useEffect(() => {
    if (!selectedPreviewFile) {
      setPreview(null);
      return;
    }
    // Automatically load preview when file changes
    const loadPreview = async () => {
      setLoadingPreview(true);
      setError(null);
      setSuccess(null);
      try {
        const data = await datasetServices.dataSetPrivew(selectedPreviewFile);
        setPreview(Array.isArray(data) ? data : []);
      } catch {
        setError("Failed to load preview.");
        setPreview(null);
      } finally {
        setLoadingPreview(false);
      }
    };
    loadPreview();
  }, [selectedPreviewFile]);

  // Upload function remains unchanged
  const upload = async () => {
    if (!file) return alert("Please select a file first!");

    setUploading(true);
    setPreview(null);
    setSuccess(null);
    setError(null);

    try {
      const form = new FormData();
      form.append("file", file);
      await datasetServices.uploadDataset(form);
      setSuccess("File uploaded successfully.");
      setFile(null);

      // Refresh uploaded files list after upload
      const data = await datasetServices.getUploadedFiles();
      setUploadedFiles(data.files || []);
      if (data.files?.length > 0) {
        setSelectedPreviewFile(data.files[0].filepath);
      }
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mx-auto p-8">
      <h2 className="text-3xl font-bold text-slate-700 mb-6 tracking-tight">
        📂 Dataset Manager
      </h2>

      {/* Upload Card */}
      <div className="bg-white border border-slate-300 p-6 rounded-2xl shadow-sm mb-8">
        <div className="flex flex-wrap gap-4 items-center">
          <input
            type="file"
            accept=".xlsx,.csv"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            disabled={uploading}
            className="w-full sm:w-auto border border-slate-300 rounded-xl px-4 py-2 bg-slate-50 text-slate-700 shadow-sm"
          />

          <button
            onClick={upload}
            disabled={!file || uploading}
            className={`px-6 py-2 rounded-xl text-white font-semibold transition shadow-md ${
              !file || uploading
                ? "bg-slate-400 cursor-not-allowed"
                : "bg-slate-700 hover:bg-slate-800"
            }`}
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {/* Status messages */}
        {success && <p className="mt-4 text-green-600 font-medium">{success}</p>}
        {error && <p className="mt-4 text-red-600 font-medium">{error}</p>}
      </div>

      {/* Preview Dropdown */}
      <div className="mb-4">
        <label className="block mb-1 font-medium text-slate-700">
          Select Dataset to Preview:
        </label>
        <select
          value={selectedPreviewFile || ""}
          onChange={(e) => setSelectedPreviewFile(e.target.value)}
          disabled={loadingPreview || uploadedFiles.length === 0}
          className="w-full sm:w-96 bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-700
                     shadow-sm focus:ring-2 focus:ring-slate-500 focus:border-slate-500 transition"
        >
          {uploadedFiles.length === 0 && (
            <option value="" disabled>
              No datasets uploaded yet
            </option>
          )}
          {uploadedFiles.map((file) => (
            <option key={file.filepath} value={file.filepath}>
              {file.filename}
            </option>
          ))}
        </select>
      </div>

      {/* Preview Section */}
      <div className="bg-white border border-slate-300 p-6 rounded-2xl shadow-sm min-h-[260px]">
        <h3 className="text-xl font-semibold text-slate-700 mb-3">
          🔍 Dataset Preview
        </h3>

        {loadingPreview && <p className="text-slate-500">Loading preview...</p>}

        {!loadingPreview && preview === null && (
          <p className="text-slate-500">Select a dataset above to preview data.</p>
        )}

        {!loadingPreview && Array.isArray(preview) && preview.length === 0 && (
          <p className="text-slate-500">Preview is empty. Please upload a valid dataset.</p>
        )}

        {!loadingPreview && Array.isArray(preview) && preview.length > 0 && (
          <div className="mt-4 overflow-auto rounded-lg border border-slate-300">
            <TableView rows={preview} className="w-full" />
          </div>
        )}

        {!loadingPreview && error && (
          <p className="mt-4 text-red-600 font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}
