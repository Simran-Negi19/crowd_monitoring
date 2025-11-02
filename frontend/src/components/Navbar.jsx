import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const linkClasses = (path) =>
    `px-4 py-2 rounded-lg transition ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600">CrowdMonitor</h1>
      <div className="flex gap-3">
        <Link to="/" className={linkClasses("/")}>Dashboard</Link>
        <Link to="/upload" className={linkClasses("/upload")}>Upload</Link>
        <Link to="/alerts" className={linkClasses("/alerts")}>Alerts</Link>
        <Link to="/live" className={linkClasses("/live")}>Live Feed</Link>
        <Link to="/upload-video" className={linkClasses("/upload-video")}>Upload Video</Link>

      </div>
    </nav>
  );
};

export default Navbar;
