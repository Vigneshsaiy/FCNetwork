import { Route, Routes } from "react-router-dom";
import ClusterAnalysis from "./pages/ClusterAnalysis";
import Dashboard from "./pages/Dashboard";
import DatasetManager from "./pages/DatasetManager";
import NetworkVisualizer from "./pages/NetworkVisualizer";
import RouteFinder from "./pages/RouteFinder";
import PublicLayout from "./pages/layout";

export default function App() {
  return (
      <>
      <Routes>
        <Route element={<PublicLayout />}>

          <Route path="/" element={<Dashboard />} />
          <Route path="/dataset" element={<DatasetManager />} />
          <Route path="/visualize" element={<NetworkVisualizer />} />
          <Route path="/route" element={<RouteFinder />} />
          <Route path="/clusters" element={<ClusterAnalysis />} />
        </Route>
      </Routes>
      </>
  );
}
