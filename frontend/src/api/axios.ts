// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5000/api",
//   withCredentials: true,
// });

// export default api;
import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.29.94:5000/api",
  withCredentials: true,
});

export default api;
// import axios from "axios";

// const api = axios.create({
//   baseURL: `${window.location.protocol}//${window.location.hostname}:5000/api`,
//   withCredentials: true,
// });

// export default api;