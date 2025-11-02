import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const alertAudioRef = useRef(null);

  useEffect(() => {
    alertAudioRef.current = new Audio("/alert.mp3"); // make sure alert.mp3 is in public/
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select an image first!");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://127.0.0.1:8000/detect", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const data = response.data;
      setResult(data);

      // 🔊 Play sound if high crowd detected
      if (data.status === "alert" && alertAudioRef.current) {
        alertAudioRef.current.play().catch((err) => {
          console.warn("Audio playback prevented:", err);
        });
      }

    } catch (error) {
      console.error(error);
      alert("Error uploading image!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">
        📸 Upload Image for Crowd Detection
      </h2>

      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mb-4 border border-gray-300 rounded-lg p-2 w-full"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="rounded-lg mb-4 max-h-64 object-cover mx-auto"
          />
        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full"
        >
          {loading ? "Detecting..." : "Upload & Detect"}
        </button>

        {result && (
          <div className="mt-6 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              👥 People Detected:{" "}
              <span
                className={`${
                  result.people_count >= 30 ? "text-red-600" : "text-green-600"
                }`}
              >
                {result.people_count}
              </span>
            </h3>

            {result.status === "alert" ? (
              <p className="text-red-600 font-semibold mt-2 animate-pulse">
                🚨 Alert Triggered! High crowd detected.
              </p>
            ) : (
              <p className="text-green-600 font-semibold mt-2">
                ✅ Safe Crowd Level
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Upload;
