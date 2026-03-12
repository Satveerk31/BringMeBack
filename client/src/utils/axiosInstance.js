import axios from 'axios';

const axiosInstance = axios.create({
  withCredentials: true,
});

let _unauthorized = null;

export const register401Handler = (fn) => {
  _unauthorized = fn;
};

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && _unauthorized) {
      _unauthorized();
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
