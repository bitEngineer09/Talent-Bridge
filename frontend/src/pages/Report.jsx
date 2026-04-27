import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { ImagePlus, MapPin, Send, X, FileText, AlignLeft } from "lucide-react";
import useCreateCivicIssue from "../hooks/CivicIssue/useCreateCivicIssue";

const inputClass = `w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white/70
  placeholder-white/25 focus:outline-none focus:border-[#FF6B00]/50 focus:ring-1
  focus:ring-[#FF6B00]/15 transition-all duration-200`;

export const Report = () => {
  const [images, setImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [address, setAddress] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fileRef = useRef(null);
  const { mutate, isPending } = useCreateCivicIssue();

  const handleImage = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setImages(selectedFiles.map((f) => URL.createObjectURL(f)));
  };

  const removeImage = (index) => {
    setImages((p) => p.filter((_, i) => i !== index));
    setFiles((p) => p.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!title || !description || !address || files.length === 0)
      return toast.error("All fields are required");

    const formData = new FormData();
    formData.append("userId", 1);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("location", address);
    files.forEach((file) => formData.append("images", file));

    mutate(formData, {
      onSuccess: () => {
        setImages([]); setFiles([]);
        setAddress(""); setTitle(""); setDescription("");
        if (fileRef.current) fileRef.current.value = "";
      },
    });
  };

  const filled = title && description;

  return (
    <div className="min-h-screen bg-[#0D1117] py-10 px-4 sm:px-6 pb-16">
      <div className="max-w-xl mx-auto">

        {/* ── Header ── */}
        <div className="mb-7">
          <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">Submit</p>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Report an Issue</h1>
          <p className="text-white/35 text-sm mt-1">Help us serve your community better</p>
        </div>

        {/* ── Main card ── */}
        <div className="bg-[#161B22] border border-white/5 rounded-2xl shadow-sm p-5 sm:p-6 space-y-5">

          {/* Title */}
          <div>
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-white/30 uppercase tracking-wider mb-2">
              <FileText size={11} className="text-[#FF6B00]" /> Issue Title
            </label>
            <input
              type="text"
              placeholder="e.g. Broken streetlight near park"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-white/30 uppercase tracking-wider mb-2">
              <AlignLeft size={11} className="text-[#FF6B00]" /> Description
            </label>
            <textarea
              placeholder="Describe the issue in detail…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Divider */}
          <div className="border-t border-dashed border-white/8" />

          {/* Upload zone */}
          <div>
            <label className="flex items-center gap-1.5 text-[10px] font-bold text-white/30 uppercase tracking-wider mb-2">
              <ImagePlus size={11} className="text-[#FF6B00]" /> Photos
            </label>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImage}
              className="hidden"
              id="file-upload"
            />

            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center gap-2.5 w-full py-8
                         border-2 border-dashed border-white/8 rounded-xl cursor-pointer
                         hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/5 transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center
                              group-hover:bg-[#FF6B00]/20 group-hover:border-[#FF6B00]/35 transition-all">
                <ImagePlus size={18} className="text-[#FF6B00]" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-white/40">Click to upload images</p>
                <p className="text-[11px] text-white/20 mt-0.5">PNG, JPG, WEBP supported</p>
              </div>
            </label>
          </div>

          {/* Image previews */}
          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-2.5">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-white/8 group">
                  <img src={img} alt={`preview-${i}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200" />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 bg-red-500 hover:bg-red-600
                               text-white rounded-full flex items-center justify-center
                               opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm"
                  >
                    <X size={11} />
                  </button>
                </div>
              ))}
              {/* Add more */}
              <label htmlFor="file-upload"
                className="aspect-square rounded-xl border-2 border-dashed border-white/8
                           flex items-center justify-center cursor-pointer
                           hover:border-[#FF6B00]/35 hover:bg-[#FF6B00]/5 transition-all duration-200">
                <ImagePlus size={16} className="text-white/20" />
              </label>
            </div>
          )}

          {/* Address */}
          {images.length > 0 && (
            <div>
              <label className="flex items-center gap-1.5 text-[10px] font-bold text-white/30 uppercase tracking-wider mb-2">
                <MapPin size={11} className="text-[#FF6B00]" /> Location / Address
              </label>
              <textarea
                placeholder="House no, street, landmark, city…"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>
          )}
        </div>

        {/* ── Submit ── */}
        {images.length > 0 && (
          <button
            onClick={handleSubmit}
            disabled={isPending || !filled || !address}
            className="w-full mt-4 bg-[#FF6B00] hover:bg-[#FF8C35] active:scale-[0.98] text-white font-bold
                       py-3.5 rounded-xl flex items-center justify-center gap-2
                       shadow-md shadow-orange-900/30
                       transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting…
              </>
            ) : (
              <><Send size={15} /> Submit Report</>
            )}
          </button>
        )}

        <p className="text-center text-[11px] text-white/20 mt-3">
          Your report will be reviewed by our team shortly
        </p>
      </div>
    </div>
  );
};

export default Report;