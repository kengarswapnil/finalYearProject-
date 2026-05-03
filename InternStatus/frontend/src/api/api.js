import axios from "axios";

const API = axios.create({
  baseURL: "https://finalyearproject-vanl.onrender.com/api",
  withCredentials: true, 
});


API.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      const path = window.location.pathname;

      const isPublic =
        path.startsWith("/") ||   
        path.startsWith("/login") ||
        path.startsWith("/admin/login") ||
        path.startsWith("/setup-account") ||
        path.startsWith("/reset-password") ||
        path.startsWith("/college/register") ||  
        path.startsWith("/company/register");    

      // ✅ avoid infinite redirect loop
      if (!isPublic) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default API;