import api, { TOKEN_KEYS } from "../api/client";

export const authService = {
  async login({ email, password }) {
    const { data } = await api.post("/auth/login", { email, password });
    this.saveSession(data);
    return data;
  },

  async register(payload) {
    const { data } = await api.post("/auth/register", payload);
    this.saveSession(data);
    return data;
  },

  async logout() {
    try {
      await api.post("/auth/logout");
    } catch {
      // Ignore network errors on stateless logout
    } finally {
      this.clearSession();
    }
  },

  async getCurrentUser() {
    const { data } = await api.get("/users/me");
    localStorage.setItem(TOKEN_KEYS.user, JSON.stringify(data));
    return data;
  },

  saveSession(data) {
    if (data?.accessToken) {
      localStorage.setItem(TOKEN_KEYS.access, data.accessToken);
    }
    if (data?.refreshToken) {
      localStorage.setItem(TOKEN_KEYS.refresh, data.refreshToken);
    }
    if (data?.user) {
      localStorage.setItem(TOKEN_KEYS.user, JSON.stringify(data.user));
    }
  },

  clearSession() {
    localStorage.removeItem(TOKEN_KEYS.access);
    localStorage.removeItem(TOKEN_KEYS.refresh);
    localStorage.removeItem(TOKEN_KEYS.user);
  },

  getAccessToken() {
    return localStorage.getItem(TOKEN_KEYS.access);
  },

  getRefreshToken() {
    return localStorage.getItem(TOKEN_KEYS.refresh);
  },

  getStoredUser() {
    try {
      const raw = localStorage.getItem(TOKEN_KEYS.user);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
};

export default authService;
