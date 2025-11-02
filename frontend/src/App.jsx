import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Alerts from "./pages/Alerts";
import LiveFeed from "./pages/LiveFeed";
import UploadVideo from "./pages/UploadVideo";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="p-6">
          <Routes>
            {/* Default dashboard route */}
            <Route path="/" element={<Dashboard />} />

            {/* Image / video upload page */}
            <Route path="/upload" element={<Upload />} />

            {/* Alerts page */}
            <Route path="/alerts" element={<Alerts />} />

            {/* Live webcam feed page (crowd detection) */}
            <Route path="/live" element={<LiveFeed />} />
            <Route path="/upload-video" element={<UploadVideo />} />

          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
