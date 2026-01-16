import React, { useState } from "react";
import imageCompression from "browser-image-compression";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { db, storage } from "../../firebase";

const PortfolioModal = ({ close, refresh, editData }) => {
  const [name, setName] = useState(editData?.id || "");
  const [desc, setDesc] = useState(editData?.description || "");
  const [images, setImages] = useState(editData?.images || []);
  const [videos, setVideos] = useState(editData?.videos || []);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadText, setUploadText] = useState("");

  const uploadFile = async (file, path) => {
    const fileRef = ref(storage, path);
    await uploadBytes(fileRef, file);
    return await getDownloadURL(fileRef);
  };

  // 📸 IMAGE UPLOAD (with compression + preview safety)
  const handleImageUpload = async (files) => {
    setUploading(true);
    setUploadText("Uploading images...");

    const uploaded = [];

    try {
      for (let i = 0; i < files.length; i++) {
        setUploadText(`Processing image ${i + 1}/${files.length}`);

        const compressed = await imageCompression(files[i], {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
        });

        const url = await uploadFile(
          compressed,
          `portfolio/images/${Date.now()}-${files[i].name}`
        );

        uploaded.push(url);
      }

      setImages((prev) => [...prev, ...uploaded]);
    } finally {
      setUploading(false);
      setUploadText("");
    }
  };

  // 🎥 VIDEO UPLOAD
  const handleVideoUpload = async (files) => {
    setUploading(true);
    setUploadText("Uploading videos...");

    const uploaded = [];

    try {
      for (let i = 0; i < files.length; i++) {
        setUploadText(`Uploading video ${i + 1}/${files.length}`);

        const url = await uploadFile(
          files[i],
          `portfolio/videos/${Date.now()}-${files[i].name}`
        );

        uploaded.push(url);
      }

      setVideos((prev) => [...prev, ...uploaded]);
    } finally {
      setUploading(false);
      setUploadText("");
    }
  };

  const removeFile = async (url, type) => {
    await deleteObject(ref(storage, url));

    type === "image"
      ? setImages(images.filter((i) => i !== url))
      : setVideos(videos.filter((v) => v !== url));
  };

  // ✅ SUBMIT (blocked if uploading)
  const handleSubmit = async () => {
    if (!name) return alert("Portfolio name required");
    if (uploading) return;

    setLoading(true);

    await setDoc(doc(db, "portfolio", name), {
      description: desc,
      images,
      videos,
      updatedAt: serverTimestamp(),
    });

    setLoading(false);
    refresh();
    close();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-xl p-6 max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">
          {editData ? "Edit Portfolio" : "Add Portfolio"}
        </h3>

        {/* 🔒 Portfolio Name */}
        <input
        placeholder="Portfolio Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={!!editData}
        className={`w-full border px-4 py-2 rounded mb-3 ${
            editData
            ? "bg-gray-100 cursor-not-allowed"
            : "bg-white"
        }`}
        />


        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full border px-4 py-2 rounded mb-4"
        />

        {/* Images */}
        <label className="font-medium">Images</label>
        <input
          type="file"
          multiple
          accept="image/*"
          disabled={uploading}
          onChange={(e) => handleImageUpload(e.target.files)}
        />

        <div className="grid grid-cols-3 gap-3 mt-3">
          {images.map((img) => (
            <div key={img} className="relative">
              <img src={img} className="rounded" />
              <button
                onClick={() => removeFile(img, "image")}
                className="absolute top-1 right-1 bg-black text-white px-2 rounded"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Videos */}
        <label className="font-medium mt-5 block">Videos</label>
        <input
          type="file"
          multiple
          accept="video/*"
          disabled={uploading}
          onChange={(e) => handleVideoUpload(e.target.files)}
        />

        {/* Upload Status */}
        {uploading && (
          <p className="text-sm text-gray-600 mt-4">{uploadText}</p>
        )}

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={close} disabled={uploading}>
            Cancel
          </button>
          <button
            disabled={loading || uploading}
            onClick={handleSubmit}
            className="bg-black text-white px-6 py-2 rounded disabled:opacity-50"
          >
            {uploading
              ? "Uploading..."
              : loading
              ? "Saving..."
              : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioModal;
