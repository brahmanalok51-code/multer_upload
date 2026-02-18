import React, { useState, useEffect } from "react";
import { Upload, Trash2, FileText, CheckCircle, HardDrive } from "lucide-react";

export default function FileUpload() {
  const [file, setFile] = useState(null);
const [savedPath, setSavedPath] = useState(() => {
  const saved = localStorage.getItem("AllUploadedPath");
  return saved ? JSON.parse(saved) : [];
});
  const [isUploading, setIsUploading] = useState(false);
  const [showAll, setShowAll] = useState(false);

  // Load paths from local storage
  useEffect(() => {
    const saved = localStorage.getItem("AllUploadedPath");
    if (saved) setSavedPath(JSON.parse(saved));
  }, []);

  // Save paths to local storage
  useEffect(() => {
    localStorage.setItem("AllUploadedPath", JSON.stringify(savedPath));
  }, [savedPath]);

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/api/files/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setSavedPath((prev) => [data.path, ...prev]);
      alert("File uploaded successfully!");
      setFile(null);
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (pathToDelete) => {
    try {
      await fetch("http://localhost:5000/api/files/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: pathToDelete }),
      });

      setSavedPath((prev) =>
        prev.filter((path) => path !== pathToDelete)
      );
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const visiblePaths = showAll ? savedPath : savedPath.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 font-sans text-slate-900">
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-br from-indigo-500 to-purple-600 -z-10" />

      <div className="w-full max-w-[440px] bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white p-8">
        
        <header className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <HardDrive className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">File Manager</h2>
            <p className="text-slate-500 text-sm">
              Upload to secure server storage
            </p>
          </div>
        </header>

        <div className="space-y-6">
          
          {/* File Input */}
          <div className="relative group">
            <input
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              onChange={(e) => setFile(e.target.files[0])}
            />

            <div
              className={`h-48 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300
              ${
                file
                  ? "border-emerald-400 bg-emerald-50/30"
                  : "border-slate-200 bg-slate-50/50 group-hover:border-indigo-400 group-hover:bg-indigo-50/30"
              }`}
            >
              <div
                className={`p-4 rounded-full mb-3 transition-colors ${
                  file
                    ? "bg-emerald-100"
                    : "bg-slate-100 group-hover:bg-indigo-100"
                }`}
              >
                {file ? (
                  <FileText className="text-emerald-600" />
                ) : (
                  <Upload className="text-slate-400 group-hover:text-indigo-600" />
                )}
              </div>

              <p className="text-sm font-semibold px-6 text-center truncate w-full">
                {file ? file.name : "Tap to browse files"}
              </p>

              {!file && (
                <p className="text-xs text-slate-400 mt-1 text-center">
                  Support for documents & images
                </p>
              )}
            </div>
          </div>

          {/* Upload Button */}
          <button
  onClick={handleUpload}
  disabled={!file || isUploading}
  className="relative flex items-center justify-center h-12 w-full rounded-2xl 
             bg-gradient-to-r from-indigo-600 to-purple-600 
             text-white font-semibold shadow-lg 
             hover:shadow-xl hover:scale-[1.02] 
             active:scale-95 
             transition-all duration-300
             disabled:opacity-50 disabled:hover:scale-100"
>
  {isUploading ? (
    <span className="flex items-center gap-2">
      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      Uploading...
    </span>
  ) : (
    <span className="tracking-wide">Push to Server</span>
  )}
</button>


          {/* Uploaded Files List */}
          {savedPath.length > 0 && (
            <div className="mt-6 space-y-3">
              {visiblePaths.map((path, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border"
                >
                  <span className="text-xs font-mono truncate w-3/4">
                    {path}
                  </span>

                  <button
                    onClick={() => handleDelete(path)}
                    className="h-10 px-3 rounded-xl bg-white text-red-500 font-semibold border border-red-100 hover:bg-red-50 active:scale-95 transition-all flex items-center gap-2"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              ))}

              {savedPath.length > 3 && (
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="text-indigo-600 text-sm font-semibold"
                >
                  {showAll ? "Show Less" : "Show More"}
                </button>
              )}
            </div>
          )}

          {/* Success Indicator */}
          {savedPath.length > 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-8 p-5 bg-white border border-slate-100 rounded-[1.5rem] shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shrink-0">
                <CheckCircle className="text-white" size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                  Live on Server
                </p>
                <p className="text-xs font-mono text-slate-600 truncate mt-1 bg-slate-50 p-1 rounded">
                  {savedPath[0]}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
