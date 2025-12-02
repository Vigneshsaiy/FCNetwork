import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-slate-400 px-6 py-3 text-black">
      {/* Logo on the left */}
      <div className="text-xl font-bold text-slate-900 select-none cursor-default">
        FC <span className="text-slate-900 font-light">Network</span>
      </div>

      {/* Links on the right */}
      <div className="flex items-center space-x-8 text-lg">
        <Link
          to="/"
          className="hover:text-slate-600 transition-colors duration-200"
        >
          Dashboard
        </Link>
        <Link
          to="/dataset"
          className="hover:text-slate-600 transition-colors duration-200"
        >
          Dataset
        </Link>
        <Link
          to="/visualize"
          className="hover:text-slate-600 transition-colors duration-200"
        >
          Network Visualizer
        </Link>
        <Link
          to="/route"
          className="hover:text-slate-600 transition-colors duration-200"
        >
          Route Finder
        </Link>
        {/* <Link
          to="/clusters"
          className="hover:text-slate-600 transition-colors duration-200"
        >
          Clusters
        </Link> */}
      </div>
    </nav>
  );
}
