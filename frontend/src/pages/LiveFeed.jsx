import React, { useState, useRef } from "react";

const LiveFeed = () => {
  const videoRef = useRef(null);
  const [detecting, setDetecting] = useState(false);
  const [finalCount, setFinalCount] = useState(null);
  const [alertGenerated, setAlertGenerated] = useState(false);

  const startDetection = async () => {
    try {
      await fetch("http://127.0.0.1:8000/start_detection", { method: "POST" });
      setDetecting(true);
      setFinalCount(null);
      setAlertGenerated(false);
      if (videoRef.current) {
        videoRef.current.src = "http://127.0.0.1:8000/video_feed_detect";
      }
    } catch (err) {
      console.error("Error starting detection:", err);
    }
  };

  const stopDetection = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/stop_detection", { method: "POST" });
      const data = await res.json();

      setFinalCount(data.final_count);
      setAlertGenerated(data.alert_generated);
      setDetecting(false);

      // Stop video stream
      if (videoRef.current) {
        videoRef.current.src = "";
      }

      // Play alert if needed
      if (data.alert_generated) {
        const audio = new Audio("/alert.mp3");
        audio.play();
      }
    } catch (err) {
      console.error("Error stopping detection:", err);
    }
  };

  return (
    <div className="flex flex-col items-center mt-6">
      <h2 className="text-2xl font-bold mb-4">Crowd Detection System</h2>

      <div className="border rounded-lg overflow-hidden shadow-lg">
        <img
          ref={videoRef}
          alt="Live Feed"
          className="w-[640px] h-[480px] object-cover"
        />
      </div>

      <div className="flex gap-4 mt-4">
        {!detecting ? (
          <button
            onClick={startDetection}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Start Webcam
          </button>
        ) : (
          <button
            onClick={stopDetection}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Stop Detection
          </button>
        )}
      </div>

      {finalCount !== null && (
        <div className="mt-6 text-center">
          <p className="text-lg font-semibold">
            Final Crowd Count:{" "}
            <span
              className={`${
                finalCount > 30 ? "text-red-600" : "text-green-600"
              } font-bold`}
            >
              {finalCount}
            </span>
          </p>
          {alertGenerated && (
            <p className="text-red-600 font-semibold mt-2">
              ⚠️ Alert: High crowd detected! Sound triggered.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default LiveFeed;
