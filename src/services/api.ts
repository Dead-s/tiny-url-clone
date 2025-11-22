import type { Link, CreateLinkRequest } from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  // "https://tinylink-api-817k.onrender.com" ||
  "http://localhost:3001";

export const api = {
  async createLink(data: CreateLinkRequest): Promise<Link> {
    const response = await fetch(`${API_BASE_URL}/api/links`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || error.error || "Failed to create link");
    }

    return response.json();
  },

  async getLinks(): Promise<Link[]> {
    const response = await fetch(`${API_BASE_URL}/api/links`);

    if (!response.ok) {
      throw new Error("Failed to fetch links");
    }

    return response.json();
  },

  async getLink(code: string): Promise<Link> {
    const response = await fetch(`${API_BASE_URL}/api/links/${code}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch link");
    }

    return response.json();
  },

  async deleteLink(code: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/links/${code}`, {
      method: "DELETE",
    });

    if (!response.ok && response.status !== 204) {
      throw new Error("Failed to delete link");
    }
  },
};
