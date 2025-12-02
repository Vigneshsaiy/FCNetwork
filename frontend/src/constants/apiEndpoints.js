const API_ENDPOINTS = {
  PATIENTS: '/patients',
  PATIENTS_BY_USER_ID: (userId) => `/patients/me/${userId}`,

  GET_USER_DETAILS_BY_ID: (userId) => `/user/${userId}`,
  DELETE_USER_DETAILS_BY_EMAIL: (email) => `/user/${email}`,

  // App routes
  SIGNUP_API: '/auth/sign-up',
  LOGIN_API: '/auth/login',
  APP_USER_DETAILS_API: '/user/user-details',
  APP_FORGOT_PASSWORD_API: '/auth/forget-password',
  APP_RESET_PASSWORD_API: '/auth/reset-password',

  UPLOAD_DATASET: "/dataset/upload",
  DATASET_PREVIEW: (file_path) => `/dataset/preview?file_path=${file_path}`,

  GET_CLUSTERS: "/clusters",


  GET_ALL_DATASETS: "/dataset/get",
  
  BUILD_GRAPH: `/network/build`,
  NETWORK_GRAPH: '/network/graph',
  GET_GRAPH_SUMMARY: (id) => `/network/summary/${id}`,
  GET_CENTRALITY: (id) => `/network/centrality/${id}`,
  GET_CLUSTERING: (id) => `/network/clustering/${id}`,
  GET_SHORTEST_PATH: (file_location,source, destination) =>
    `/route?file_location=${file_location}&source=${source}&destination=${destination}`,
  GET_GRAPH_VISUAL: (id) => `/visualization/${id}`,
  EXPORT_GRAPH: (id, format) => `/visualization/export/${id}?format=${format}`,


};

export default API_ENDPOINTS;
