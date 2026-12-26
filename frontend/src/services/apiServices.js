import api from "../api/client";

export const userService = {
  async getAll() {
    const { data } = await api.get("/users");
    return data;
  },

  async getSuggestions(limit = 8) {
    const { data } = await api.get("/users/suggestions", { params: { limit } });
    return data;
  },

  async search(keyword = "") {
    const { data } = await api.get("/users/search", { params: { keyword } });
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  async getMyProfile() {
    const { data } = await api.get("/users/profile/me");
    return data;
  },

  async getProfileById(id) {
    const { data } = await api.get(`/users/profile/${id}`);
    return data;
  },

  async getProfileByUsername(username) {
    const { data } = await api.get(`/users/profile/username/${encodeURIComponent(username)}`);
    return data;
  },

  async updateMe(payload) {
    const { data } = await api.put("/users/me", payload);
    return data;
  },

  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post("/users/me/avatar", formData);
    return data;
  },

  async getDashboard() {
    const { data } = await api.get("/users/dashboard");
    return data;
  },

  async getJourney() {
    const { data } = await api.get("/users/journey");
    return data;
  },
};

export const projectService = {
  async getAll({ keyword = "", tech = "", sort = "trending" } = {}) {
    const params = { sort };
    if (keyword) params.keyword = keyword;
    if (tech && tech !== "All") params.tech = tech;
    const { data } = await api.get("/projects", { params });
    return data;
  },

  async getMyProjects() {
    const { data } = await api.get("/projects/me");
    return data;
  },

  async getByUser(userId) {
    const { data } = await api.get(`/projects/user/${userId}`);
    return data;
  },

  async getById(id, countView = true) {
    const { data } = await api.get(`/projects/${id}`, { params: { countView } });
    return data;
  },

  async createJson(payload) {
    const { data } = await api.post("/projects", payload);
    return data;
  },

  async createMultipart({ title, description, techStack, githubUrl, liveUrl, thumbnail }) {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (techStack?.length) {
      formData.append("techStack", Array.isArray(techStack) ? techStack.join(",") : techStack);
    }
    if (githubUrl) formData.append("githubUrl", githubUrl);
    if (liveUrl) formData.append("liveUrl", liveUrl);
    if (thumbnail) formData.append("thumbnail", thumbnail);
    const { data } = await api.post("/projects", formData);
    return data;
  },

  async update(id, payload) {
    const { data } = await api.put(`/projects/${id}`, payload);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },

  async toggleLike(id) {
    const { data } = await api.post(`/projects/${id}/like`);
    return data;
  },
};

export const publicService = {
  async getStats() {
    const { data } = await api.get("/public/stats");
    return data;
  },

  async getTrendingProjects(limit = 6) {
    const { data } = await api.get("/public/projects/trending", { params: { limit } });
    return data;
  },

  async getActivity(limit = 8) {
    const { data } = await api.get("/public/activity", { params: { limit } });
    return data;
  },
};

export const postService = {
  async getAll(page = 0, size = 20) {
    const { data } = await api.get("/posts", { params: { page, size } });
    return data;
  },

  async getFeed({ page = 0, size = 20, filter = "for_you" } = {}) {
    const { data } = await api.get("/posts/feed", {
      params: { page, size, filter },
    });
    return data;
  },

  async getById(postId) {
    const { data } = await api.get(`/posts/${postId}`);
    return data;
  },

  async getMyPosts() {
    const { data } = await api.get("/posts/me");
    return data;
  },

  async getByUser(userId) {
    const { data } = await api.get(`/posts/user/${userId}`);
    return data;
  },

  async createJson(payload) {
    const { data } = await api.post("/posts", payload);
    return data;
  },

  async createMultipart({ caption, file, code, language, link, tags }) {
    const formData = new FormData();
    if (caption) formData.append("caption", caption);
    if (file) formData.append("file", file);
    if (code) formData.append("code", code);
    if (language) formData.append("language", language);
    if (link) formData.append("link", link);
    if (tags && tags.length) {
      formData.append("tags", Array.isArray(tags) ? tags.join(",") : tags);
    }
    const { data } = await api.post("/posts", formData);
    return data;
  },

  async update(postId, payload) {
    const { data } = await api.put(`/posts/${postId}`, payload);
    return data;
  },

  async remove(postId) {
    const { data } = await api.delete(`/posts/${postId}`);
    return data;
  },

  async toggleLike(postId) {
    const { data } = await api.post(`/posts/${postId}/like`);
    return data;
  },

  async getLikesCount(postId) {
    const { data } = await api.get(`/posts/${postId}/likes`);
    return data;
  },

  async getComments(postId) {
    const { data } = await api.get(`/posts/${postId}/comments`);
    return data;
  },

  async addComment(postId, content) {
    const { data } = await api.post(`/posts/${postId}/comments`, { content });
    return data;
  },

  async updateComment(commentId, content) {
    const { data } = await api.put(`/comments/${commentId}`, { content });
    return data;
  },

  async deleteComment(commentId) {
    await api.delete(`/comments/${commentId}`);
  },
};

export const connectionService = {
  async sendRequest(receiverId) {
    const { data } = await api.post(`/connections/request/${receiverId}`);
    return data;
  },

  async accept(connectionId) {
    const { data } = await api.put(`/connections/${connectionId}/accept`);
    return data;
  },

  async reject(connectionId) {
    const { data } = await api.put(`/connections/${connectionId}/reject`);
    return data;
  },

  async remove(connectionId) {
    const { data } = await api.delete(`/connections/${connectionId}`);
    return data;
  },

  async removeByUser(userId) {
    const { data } = await api.delete(`/connections/user/${userId}`);
    return data;
  },

  async getMyConnections() {
    const { data } = await api.get("/connections");
    return data;
  },

  async getIncoming() {
    const { data } = await api.get("/connections/requests/incoming");
    return data;
  },

  async getSent() {
    const { data } = await api.get("/connections/requests/sent");
    return data;
  },

  async getStatus(userId) {
    const { data } = await api.get(`/connections/status/${userId}`);
    return data;
  },
};

export const followService = {
  async follow(userId) {
    const { data } = await api.post(`/users/${userId}/follow`);
    return data;
  },

  async unfollow(userId) {
    const { data } = await api.delete(`/users/${userId}/unfollow`);
    return data;
  },

  async getStatus(userId) {
    const { data } = await api.get(`/users/${userId}/follow-status`);
    return data;
  },

  async getFollowers(userId) {
    const { data } = await api.get(`/users/${userId}/followers`);
    return data;
  },

  async getFollowing(userId) {
    const { data } = await api.get(`/users/${userId}/following`);
    return data;
  },
};

export const notificationService = {
  async getAll() {
    const { data } = await api.get("/notifications");
    return data;
  },

  async getUnreadCount() {
    const { data } = await api.get("/notifications/unread-count");
    return data;
  },

  async markAsRead(id) {
    const { data } = await api.patch(`/notifications/${id}/read`);
    return data;
  },

  async markAllAsRead() {
    const { data } = await api.patch("/notifications/read-all");
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`/notifications/${id}`);
    return data;
  },

  async clearAll() {
    const { data } = await api.delete("/notifications");
    return data;
  },
};

export const messageService = {
  async getConversations() {
    const { data } = await api.get("/messages/conversations");
    return data;
  },

  async getOrCreateConversation(userId) {
    const { data } = await api.post(`/messages/conversations/${userId}`);
    return data;
  },

  async getMessages(conversationId) {
    const { data } = await api.get(`/messages/conversations/${conversationId}`);
    return data;
  },

  async sendMessage({ conversationId, receiverId, content, attachmentUrl, attachmentType }) {
    const { data } = await api.post("/messages", {
      conversationId,
      receiverId,
      content,
      attachmentUrl,
      attachmentType,
    });
    return data;
  },

  async uploadAttachment(file) {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post("/messages/upload", formData);
    return data;
  },

  async markRead(conversationId) {
    const { data } = await api.patch(`/messages/conversations/${conversationId}/read`);
    return data;
  },

  async getUnreadCount() {
    const { data } = await api.get("/messages/unread-count");
    return data;
  },

  async deleteMessage(messageId) {
    const { data } = await api.delete(`/messages/${messageId}`);
    return data;
  },

  async deleteConversation(conversationId) {
    const { data } = await api.delete(`/messages/conversations/${conversationId}`);
    return data;
  },
};
