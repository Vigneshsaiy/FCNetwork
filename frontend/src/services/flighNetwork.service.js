import API_ENDPOINTS from "../constants/apiEndpoints";
import api from "./api.service";

const buildGraph = async (payload) => {
  try {
    const res = await api.post(API_ENDPOINTS.BUILD_GRAPH,payload);
    return res.data;
  } catch (err) {
    console.error("Build Graph Error:", err);
    throw err;
  }
};

const networkGraph = async (payload) => {
  try {
    const res = await api.post(API_ENDPOINTS.NETWORK_GRAPH,payload);
    return res.data;
  } catch (err) {
    console.error("Graph Summary Error:", err);
    throw err;
  }
};

const getGraphSummary = async (datasetId) => {
  try {
    const res = await api.get(API_ENDPOINTS.GET_GRAPH_SUMMARY(datasetId));
    return res.data;
  } catch (err) {
    console.error("Graph Summary Error:", err);
    throw err;
  }
};

const getCentralityMetrics = async (datasetId) => {
  try {
    const res = await api.get(API_ENDPOINTS.GET_CENTRALITY(datasetId));
    return res.data;
  } catch (err) {
    console.error("Centrality Error:", err);
    throw err;
  }
};

const getClusters = async () => {
  try {
    const res = await api.get(API_ENDPOINTS.GET_CLUSTERS);
    return res.data;
  } catch (err) {
    console.error("Clustering Error:", err);
    throw err;
  }
};



const getClusteringAnalysis = async (datasetId) => {
  try {
    const res = await api.get(API_ENDPOINTS.GET_CLUSTERING(datasetId));
    return res.data;
  } catch (err) {
    console.error("Clustering Error:", err);
    throw err;
  }
};

const getShortestPath = async (file_location,source, destination) => {
  try {
    const res = await api.get(
      API_ENDPOINTS.GET_SHORTEST_PATH(file_location,source, destination)
    );
    return res.data;
  } catch (err) {
    console.error("Shortest Path Error:", err);
    throw err;
  }
};

const flightNetworkServices = {
  buildGraph,
  getGraphSummary,
  getCentralityMetrics,
  getClusteringAnalysis,
  getShortestPath,
  getClusters,
  networkGraph
};

export default flightNetworkServices;
