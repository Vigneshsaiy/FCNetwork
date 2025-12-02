import API_ENDPOINTS from "../constants/apiEndpoints";
import api from "./api.service";

const uploadDataset = async (formData) => {
  try {
    const res = await api.post(API_ENDPOINTS.UPLOAD_DATASET, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (err) {
    console.error("Upload Dataset Error:", err);
    throw err;
  }
};

const dataSetPrivew = async (file_path) => {
  try {
    const res = await api.get(API_ENDPOINTS.DATASET_PREVIEW(file_path));
    return res.data;
  } catch (err) {
    console.error("Get Datasets Error:", err);
    throw err;
  }
};

const getUploadedFiles = async () => {
  try {
    const res = await api.get(API_ENDPOINTS.GET_ALL_DATASETS);
    return res.data;
  } catch (err) {
    console.error("Get Datasets Error:", err);
    throw err;
  }
};

const getAllDatasets = async () => {
  try {
    const res = await api.get(API_ENDPOINTS.GET_ALL_DATASETS);
    return res.data;
  } catch (err) {
    console.error("Get Datasets Error:", err);
    throw err;
  }
};

const datasetServices = {
  uploadDataset,
  getAllDatasets,
  dataSetPrivew,
  getUploadedFiles
};

export default datasetServices;
