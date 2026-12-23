import axios from "axios";



// Stop the base URL at /api/v1. Each call then adds its own path,
// e.g. api.get("auth/me") -> /api/v1/auth/me
const API_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3768/api/v1";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
  withCredentials:true
});


// For these endpoints a 401 means "wrong credentials", not "session expired",
// so we must not wipe the token or treat it as a logged-out session.
const PUBLIC_AUTH_PATHS = ["auth/login", "auth/register", "auth/me"];

/**
 * Response interceptor: on an expired/invalid session, clear the token and
 * notify the app. AuthContextProvider listens for this event and resets the
 * user, and ProtectedRoute then redirects with the router. This avoids
 * window.location.href, which reloads the whole page and loses React state.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? "";
    const isPublicAuthCall = PUBLIC_AUTH_PATHS.some((p) => url.includes(p));

    if (error.response?.status === 401 && !isPublicAuthCall) {
      
      window.dispatchEvent(new Event("auth:unauthorized"));
    }
    return Promise.reject(error);
  }
);

export default api;