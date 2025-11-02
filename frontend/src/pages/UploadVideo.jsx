import React, { useState } from "react";
import axios from "axios";

const UploadVideo = () => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a video first!");
      return;
    }

    setIsUploading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/detect_video",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setResult({ progress: percentCompleted });
          },
        }
      );

      setResult({
        message: response.data.message,
        avgPeople: response.data.average_people,
      });
    } catch (err) {
      console.error(err);
      setError("Error uploading or processing the video!");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col items-center justify-center p-6">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 w-full max-w-lg text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          🎥 Upload Video for Crowd Detection
        </h1>

        <input
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-700 mb-4 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
        />

        <button
          onClick={handleUpload}
          disabled={isUploading}
          className={`px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 ${
            isUploading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 shadow-md"
          }`}
        >
          {isUploading ? "Processing..." : "Upload & Detect"}
        </button>

        {/* Progress Bar */}
        {result?.progress && result.progress < 100 && (
          <div className="mt-6 w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-blue-600 h-4 rounded-full transition-all"
              style={{ width: `${result.progress}%` }}
            />
          </div>
        )}

        {/* Result Display */}
        {result?.avgPeople !== undefined && (
          <div className="mt-6 text-lg font-semibold text-gray-800">
            ✅ {result.message}
            <p className="mt-2 text-blue-600">
              Average People Detected: {result.avgPeople}
            </p>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mt-6 text-red-600 font-semibold">
            ⚠️ {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadVideo;
