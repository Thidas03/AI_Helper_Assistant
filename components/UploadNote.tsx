"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadType, setUploadType] = useState<"text" | "pdf">("pdf");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return alert("Please provide a title");
    if (uploadType === "pdf" && !file) return alert("Please select a PDF file");
    if (uploadType === "text" && !content) return alert("Please provide text content");

    setIsUploading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("type", uploadType);

    if (uploadType === "pdf" && file) {
      formData.append("file", file);
    } else {
      formData.append("content", content);
    }

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Upload failed");
      }

      setTitle("");
      setContent("");
      setFile(null);
      router.refresh();
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Error uploading note.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl p-6 text-white shadow-lg shadow-primary-500/20">
      <h2 className="text-lg font-bold mb-2">Upload New Material</h2>
      <p className="text-white/80 text-sm mb-6">Drop a PDF or paste text to generate instant summaries and study plans.</p>
      
      <div className="flex gap-2 mb-4 bg-white/10 p-1 rounded-lg w-fit">
        <button 
          onClick={() => setUploadType("pdf")} 
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${uploadType === "pdf" ? "bg-white text-primary-600 shadow" : "text-white/70 hover:text-white"}`}
        >
          PDF File
        </button>
        <button 
          onClick={() => setUploadType("text")} 
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${uploadType === "text" ? "bg-white text-primary-600 shadow" : "text-white/70 hover:text-white"}`}
        >
          Paste Text
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input 
            type="text" 
            placeholder="Document Title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/50 outline-none focus:bg-white/20 transition-colors"
            required
          />
        </div>

        {uploadType === "pdf" ? (
          <div className="relative">
            <input 
              type="file" 
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              required
            />
            <div className="w-full border-2 border-dashed border-white/30 rounded-xl p-8 text-center bg-white/5 backdrop-blur-sm transition-colors pointer-events-none">
              <svg className="w-8 h-8 mx-auto text-white mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
              <div className="font-medium text-sm">{file ? file.name : "Click or drag to upload"}</div>
              <div className="text-xs text-white/60 mt-1">PDF ONLY</div>
            </div>
          </div>
        ) : (
          <div>
            <textarea 
              placeholder="Paste your study material here..." 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:bg-white/20 transition-colors resize-none"
              required
            />
          </div>
        )}

        <button 
          type="submit" 
          disabled={isUploading}
          className="w-full bg-white text-primary-600 font-bold py-2.5 rounded-xl text-sm transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? "Uploading..." : "Save Material"}
        </button>
      </form>
    </div>
  );
}
