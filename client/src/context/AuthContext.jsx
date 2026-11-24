import { createContext, useCallback, useEffect, useMemo, useReducer } from "react";
import { api, clearAccessToken, refreshSession, setSessionEndHandler } from "../lib/api.js";

export const AuthContext = createContext(null);

// Remembers only that a session may exist, so guests do not trigger a pointless refresh.
const HINT = "gearup:has-session";
const hint = {
  get: () => {
    try {
      return localStorage.getItem(HINT) === "1";
    } catch {
      return true;
    }
  },
  set: (value) => {
    try {
      if (value) localStorage.setItem(HINT, "1");
      else localStorage.removeItem(HINT);
    } catch {
      // Storage is unavailable; the refresh request decides instead.
    }
  },
};

function authReducer(state, action) {
  switch (action.type) {
    case "signed-in":
      return { status: "authenticated", user: action.user };
    case "signed-out":
      return { status: "guest", user: null };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, null, () => ({
    status: hint.get() ? "loading" : "guest",
    user: null,
  }));

  const signedIn = useCallback((user) => {
    hint.set(true);
    dispatch({ type: "signed-in", user });
  }, []);
  const signedOut = useCallback(() => {
    hint.set(false);
    clearAccessToken();
    dispatch({ type: "signed-out" });
  }, []);

  // Restores the session after a page reload.
  useEffect(() => {
    setSessionEndHandler(signedOut);
    if (!hint.get()) return;
    refreshSession()
      .then(signedIn)
      .catch((error) => {
        if (error.status === 401) signedOut();
        else dispatch({ type: "signed-out" });
      });
  }, [signedIn, signedOut]);

  const value = useMemo(
    () => ({
      ...state,
      login: async (credentials) => signedIn((await api("/auth/login", { method: "POST", body: credentials })).data.user),
      register: async (details) => signedIn((await api("/auth/register", { method: "POST", body: details })).data.user),
      logout: async () => {
        await api("/auth/logout", { method: "POST" });
        signedOut();
      },
      updateProfile: async (details) => signedIn((await api("/auth/me", { method: "PATCH", body: details })).data.user),
      changePassword: async (body) => signedIn((await api("/auth/password", { method: "PATCH", body })).data.user),
    }),
    [state, signedIn, signedOut],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}
