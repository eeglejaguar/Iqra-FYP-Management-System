import { getToken, logoutUser } from "../utils/auth";

// Backend origin, e.g. http://localhost:4000 (set in .env.local)
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000").replace(/\/$/, "");

/** Absolute URL for a file path the API returns, e.g. "/uploads/proposals/x.pdf". */
export const fileUrl = (path) => (path ? `${API_URL}${path}` : null);

export class ApiRequestError extends Error {
  constructor(message, status, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

/**
 * Call the API. `body` may be a plain object (sent as JSON) or FormData
 * (sent as multipart, for file uploads). Returns the response's `data`.
 * Throws ApiRequestError with the server's message on failure.
 */
export async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = {};
  const token = auth ? getToken() : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload;
  if (body instanceof FormData) payload = body;
  else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(`${API_URL}/api/v1${path}`, { method, headers, body: payload });
  } catch {
    throw new ApiRequestError("Cannot reach the server. Is the backend running?", 0);
  }

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Token expired or account deactivated: send the user back to login.
    if (res.status === 401 && token && typeof window !== "undefined") {
      logoutUser();
      window.location.href = "/login";
    }
    throw new ApiRequestError(json.message || `Request failed (${res.status})`, res.status, json.details);
  }

  return json.data;
}
