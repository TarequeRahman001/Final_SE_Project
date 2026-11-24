const BASE_URL = import.meta.env.VITE_API_URL || "/api";

// The access token lives in memory only, where injected scripts cannot read it from
// storage. The refresh token is an httpOnly cookie that JavaScript never sees.
let accessToken = null;
let refreshing = null;
let onSessionEnd = () => {};

export const setSessionEndHandler = (handler) => {
  onSessionEnd = handler;
};
export const clearAccessToken = () => {
  accessToken = null;
};

export class ApiError extends Error {
  constructor(message, status, errors = []) {
    super(message);
    this.status = status;
    /** Messages by field name, ready to show next to form inputs. */
    this.fields = Object.fromEntries(errors.map(({ field, message: text }) => [field, text]));
  }
}

async function send(path, { method = "GET", body, signal } = {}) {
  let response;
  try {
    response = await fetch(BASE_URL + path, {
      method,
      signal,
      credentials: "include",
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError("Could not reach the server. Please try again.", 0);
  }

  const json = await response.json().catch(() => null);
  if (!response.ok || !json) {
    throw new ApiError(json?.message || "The server is not available right now.", response.status, json?.errors);
  }
  if (json.data?.accessToken) accessToken = json.data.accessToken;
  return json;
}

/** Uses the refresh cookie to get a new access token. Simultaneous calls share one request. */
export function refreshSession() {
  refreshing ??= send("/auth/refresh", { method: "POST" })
    .then((json) => json.data.user)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

/** Sends a request; if the access token has expired, refreshes it and tries once more. */
export async function api(path, options) {
  const hadToken = Boolean(accessToken);
  try {
    return await send(path, options);
  } catch (error) {
    if (error.status !== 401 || !hadToken) throw error;
    try {
      await refreshSession();
    } catch (refreshError) {
      if (refreshError.status === 401) {
        clearAccessToken();
        onSessionEnd();
      }
      throw refreshError;
    }
    return send(path, options);
  }
}
