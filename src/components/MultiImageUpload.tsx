"use client";
import { useState, useRef } from "react";

interface MultiImageUploadProps {
  label?: string;
  existingImages?: string[];
}

interface ImageInput {
  id: number;
  previewUrl: string | null;
}

export default function MultiImageUpload({ label = "Unggah Gambar (Bisa lebih dari 1, Opsional)", existingImages = [] }: MultiImageUploadProps) {
  const [existing, setExisting] = useState<string[]>(existingImages);
  const [inputs, setInputs] = useState<ImageInput[]>([{ id: Date.now(), previewUrl: null }]);
  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});

  const addInput = () => {
    setInputs([...inputs, { id: Date.now() + Math.random(), previewUrl: null }]);
  };

  const removeInput = (idToRemove: number) => {
    if (inputs.length === 1 && existing.length === 0) {
      // If it's the only input and no existing images, just clear it
      setInputs([{ id: Date.now(), previewUrl: null }]);
      return;
    }

    // Revoke object URL to prevent memory leaks
    const input = inputs.find(i => i.id === idToRemove);
    if (input?.previewUrl) {
      URL.revokeObjectURL(input.previewUrl);
    }

    setInputs(inputs.filter((i) => i.id !== idToRemove));

    // If we removed the last new input but we still have existing images, we might want to ensure at least one new input is available?
    // Actually, it's fine if the user deletes all new inputs if they only want to use existing. Let's just filter it.
    // Wait, if they delete ALL new inputs, how do they add a new one? They can click "Tambah Kotak Gambar".
  };

  const removeExisting = (indexToRemove: number) => {
    setExisting(existing.filter((_, idx) => idx !== indexToRemove));
  };

  const handleFileChange = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setInputs(inputs.map(i => i.id === id ? { ...i, previewUrl: url } : i));
    } else {
      setInputs(inputs.map(i => i.id === id ? { ...i, previewUrl: null } : i));
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-slate-700">{label}</label>

      {/* Hidden input to pass remaining existing images to the server */}
      <input type="hidden" name="existingImages" value={JSON.stringify(existing)} />

      <div className="space-y-3">
        {/* Existing Images */}
        {existing.map((url, idx) => (
          <div key={`ext-${idx}`} className="flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200 bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="Existing" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-500 text-sm flex items-center">
              Gambar Tersimpan
            </div>
            <button
              type="button"
              onClick={() => removeExisting(idx)}
              className="p-2 md:p-2.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors flex-shrink-0"
              title="Hapus gambar ini"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
          </div>
        ))}

        {/* New Upload Inputs */}
        {inputs.map((input) => (
          <div key={input.id} className="flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            {input.previewUrl ? (
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={input.previewUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-lg flex-shrink-0 border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
            )}

            <input
              type="file"
              name="images"
              accept="image/*"
              onChange={(e) => handleFileChange(input.id, e)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 md:px-4 md:py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all file:mr-2 md:file:mr-4 file:py-1.5 file:px-3 md:file:py-2 md:file:px-4 file:rounded-full file:border-0 file:text-xs md:file:text-sm file:font-bold file:bg-blue-50 file:text-[#1877F2] hover:file:bg-blue-100 cursor-pointer text-sm w-full"
            />

            {(inputs.length > 1 || input.previewUrl || existing.length > 0) && (
              <button
                type="button"
                onClick={() => removeInput(input.id)}
                className="p-2 md:p-2.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors flex-shrink-0"
                title="Hapus gambar ini"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            )}
          </div>
        ))}
      </div>
      <button type="button" onClick={addInput} className="text-sm font-bold text-[#1877F2] hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors flex items-center gap-1 border border-[#1877F2]/30 w-fit">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        Tambah Kotak Gambar
      </button>
    </div>
  );
}
