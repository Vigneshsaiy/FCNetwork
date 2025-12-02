import API_ENDPOINTS from "../constants/apiEndpoints";
import api from "./api.service";

const getGraphVisualization = async (datasetId) => {
  try {
    const res = await api.get(API_ENDPOINTS.GET_GRAPH_VISUAL(datasetId));
    return res.data;
  } catch (err) {
    console.error("Graph Visualization Error:", err);
    throw err;
  }
};

const exportGraph = async (datasetId, format) => {
  try {
    const res = await api.get(
      API_ENDPOINTS.EXPORT_GRAPH(datasetId, format),
      { responseType: "blob" }
    );
    return res.data;
  } catch (err) {
    console.error("Export Graph Error:", err);
    throw err;
  }
};

const visualizationServices = {
  getGraphVisualization,
  exportGraph,
};

export default visualizationServices;
