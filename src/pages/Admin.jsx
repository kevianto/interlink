
import { useCallback, useEffect, useMemo, useState } from "react";
import { db, auth } from "../firebase";

import {
  collection,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import {
  Eye,
  EyeOff,
  Lock,
  Trash2,
  Search,
  LogOut,
  RefreshCw,
  AlertCircle,
  Database,
  ShieldCheck,
} from "lucide-react";

const SESSION_KEY = "dashboard_authenticated_at";
const SESSION_DURATION = 60 * 60 * 1000;

function isSessionValid() {
  const authenticatedAt = localStorage.getItem(SESSION_KEY);

  if (!authenticatedAt) return false;

  const timestamp = Number(authenticatedAt);

  return (
    Number.isFinite(timestamp) &&
    timestamp > 0 &&
    Date.now() - timestamp < SESSION_DURATION
  );
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  try {
    const date = value?.toDate
      ? value.toDate()
      : new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Invalid date";
    }

    return date.toLocaleString();
  } catch {
    return "Date unavailable";
  }
}

function getAuthErrorMessage(error) {
  switch (error?.code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-email":
      return "Invalid email address or password.";

    case "auth/too-many-requests":
      return "Too many login attempts. Please try again later.";

    case "auth/network-request-failed":
      return "Network error. Check your internet connection.";

    case "auth/operation-not-allowed":
      return "Email/password authentication is not enabled in Firebase.";

    case "auth/unauthorized-domain":
      return "This domain is not authorized in your Firebase settings.";

    default:
      return error?.message || "Unable to sign in. Please try again.";
  }
}

function Dashboard() {
  // Authentication
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Login form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  // Passphrase records
  const [phrases, setPhrases] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [fetching, setFetching] = useState(false);
  const [dataError, setDataError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  // ==========================================
  // FIREBASE AUTHENTICATION LISTENER
  // ==========================================

  useEffect(() => {
    let mounted = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        if (!mounted) return;

        if (!currentUser) {
          localStorage.removeItem(SESSION_KEY);

          setUser(null);
          setPhrases([]);
          setLoading(false);

          return;
        }

        // Firebase may restore a previously authenticated user.
        // Only allow access when our one-hour session is valid.
        if (!isSessionValid()) {
          localStorage.removeItem(SESSION_KEY);

          try {
            await signOut(auth);
          } catch (error) {
            console.error("Session cleanup error:", error);
          }

          if (mounted) {
            setUser(null);
            setPhrases([]);
            setLoading(false);
          }

          return;
        }

        if (mounted) {
          setUser(currentUser);
          setLoading(false);
        }
      },
      (error) => {
        console.error("Authentication listener error:", error);

        if (mounted) {
          setAuthError("Unable to verify your session. Please sign in again.");
          setUser(null);
          setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  // ==========================================
  // LOGIN
  // ==========================================

  const handleLogin = async (event) => {
    event.preventDefault();

    if (loggingIn) return;

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setAuthError("Please enter your email and password.");
      return;
    }

    setLoggingIn(true);
    setAuthError("");

    try {
      // IMPORTANT:
      // Save the timestamp BEFORE Firebase authentication.
      // This prevents the auth listener from seeing a missing timestamp.
      localStorage.setItem(SESSION_KEY, Date.now().toString());

      await signInWithEmailAndPassword(
        auth,
        trimmedEmail,
        password
      );

      console.info("Firebase authentication successful.");
    } catch (error) {
      console.error(
        "Firebase login failed:",
        error.code,
        error.message
      );

      localStorage.removeItem(SESSION_KEY);
      setAuthError(getAuthErrorMessage(error));
    } finally {
      setLoggingIn(false);
    }
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      localStorage.removeItem(SESSION_KEY);

      await signOut(auth);

      setPhrases([]);
      setEmail("");
      setPassword("");
      setSearchTerm("");
      setDataError("");
      setDeleteError("");
    } catch (error) {
      console.error("Logout error:", error);

      setAuthError("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  // ==========================================
  // AUTOMATIC SESSION EXPIRY
  // ==========================================

  useEffect(() => {
    if (!user) return;

    const checkSession = async () => {
      if (!isSessionValid()) {
        localStorage.removeItem(SESSION_KEY);

        try {
          await signOut(auth);
        } catch (error) {
          console.error("Automatic logout error:", error);
        }
      }
    };

    const interval = setInterval(checkSession, 10000);

    return () => clearInterval(interval);
  }, [user]);

  // ==========================================
  // FETCH PASSPHRASES
  // ==========================================

  const fetchPhrases = useCallback(async () => {
    if (!user) return;

    setFetching(true);
    setDataError("");

    try {
      const phrasesQuery = query(
        collection(db, "kevoo"),
        orderBy("created_at", "desc")
      );

      const snapshot = await getDocs(phrasesQuery);

      const records = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setPhrases(records);
    } catch (error) {
      console.error("Error fetching passphrases:", error);

      if (error.code === "permission-denied") {
        setDataError(
          "Access denied. Check your Firestore security rules."
        );
      } else {
        setDataError(
          error.message || "Unable to load passphrases."
        );
      }
    } finally {
      setFetching(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchPhrases();
    }
  }, [user, fetchPhrases]);

  // ==========================================
  // DELETE PASSPHRASE
  // ==========================================

  const handleDelete = async (id) => {
    if (deletingId) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this passphrase? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeletingId(id);
    setDeleteError("");

    try {
      await deleteDoc(doc(db, "kevoo", id));

      setPhrases((previous) =>
        previous.filter((phrase) => phrase.id !== id)
      );
    } catch (error) {
      console.error("Delete error:", error);

      setDeleteError(
        error.code === "permission-denied"
          ? "You do not have permission to delete this record."
          : "Failed to delete this passphrase. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ==========================================
  // SEARCH FILTER
  // ==========================================

  const filteredPhrases = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return phrases;

    return phrases.filter((phrase) =>
      String(phrase.passphrase || "")
        .toLowerCase()
        .includes(term)
    );
  }, [phrases, searchTerm]);

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-[94vh] flex flex-col items-center justify-center bg-gray-950 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-700 border-t-purple-500" />

        <p className="mt-4 text-sm text-gray-400">
          Verifying your session...
        </p>
      </div>
    );
  }

  // ==========================================
  // LOGIN SCREEN
  // ==========================================

  if (!user) {
    return (
      <div className="min-h-[94vh] flex items-center justify-center bg-gray-950 px-4 py-8">

        <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">

          <div className="flex flex-col items-center mb-8">

            <div className="w-14 h-14 bg-purple-500/10 text-purple-400 rounded-2xl flex items-center justify-center mb-4">
              <Lock className="w-7 h-7" />
            </div>

            <h2 className="text-2xl font-bold text-white">
              Dashboard Login
            </h2>

            <p className="text-gray-400 text-sm text-center mt-2">
              Sign in with your authorized Firebase account.
            </p>

          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label
                htmlFor="email"
                className="block text-gray-300 text-sm font-medium mb-2"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                disabled={loggingIn}
                className="w-full bg-gray-950 border border-gray-800 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-gray-300 text-sm font-medium mb-2"
              >
                Password
              </label>

              <div className="relative">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  disabled={loggingIn}
                  className="w-full bg-gray-950 border border-gray-800 focus:border-purple-500 rounded-xl px-4 py-3 pr-12 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="absolute right-4 top-3.5 text-gray-500 hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>

              </div>
            </div>

            {authError && (
              <div className="flex gap-2 items-start bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {loggingIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>

          </form>

          <div className="mt-6 pt-5 border-t border-gray-800">
            <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              Protected dashboard access
            </p>
          </div>

        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN DASHBOARD
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">

          <div>
            <div className="flex items-center gap-2">
              <Database className="w-6 h-6 text-purple-600" />

              <h1 className="text-2xl font-bold text-gray-900">
                Passphrase Dashboard
              </h1>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Manage your stored passphrase records.
            </p>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-700 rounded-lg font-medium text-sm transition"
          >
            <LogOut className="w-4 h-4" />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>

        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Records
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {phrases.length}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Database className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Search Results
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {filteredPhrases.length}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
            </div>
          </div>

        </div>

        {/* SEARCH AND REFRESH */}

        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-5 shadow-sm">

          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative flex-1">

              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

              <input
                type="text"
                placeholder="Search passphrases..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

            </div>

            <button
              onClick={fetchPhrases}
              disabled={fetching}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition"
            >
              <RefreshCw className={`w-4 h-4 ${fetching ? "animate-spin" : ""}`} />
              Refresh
            </button>

          </div>

        </div>

        {/* ERRORS */}

        {dataError && (
          <div className="mb-5 flex items-start gap-2 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{dataError}</span>
          </div>
        )}

        {deleteError && (
          <div className="mb-5 flex items-center justify-between gap-3 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            <span>{deleteError}</span>

            <button
              onClick={() => setDeleteError("")}
              className="font-bold text-lg"
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {/* LOADING */}

        {fetching && phrases.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-purple-600 mx-auto" />

            <p className="text-gray-500 mt-3 text-sm">
              Loading passphrase records...
            </p>
          </div>
        )}

        {/* DESKTOP TABLE */}

        <div className="hidden md:block bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="p-4 text-left font-semibold">
                    Passphrase
                  </th>

                  <th className="p-4 text-left font-semibold">
                    Created At
                  </th>

                  <th className="p-4 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {filteredPhrases.map((phrase) => (
                  <tr
                    key={phrase.id}
                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                  >

                    <td className="p-4 text-gray-900 break-all">
                      {phrase.passphrase || "No passphrase"}
                    </td>

                    <td className="p-4 text-gray-500 whitespace-nowrap">
                      {formatDate(phrase.created_at)}
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleDelete(phrase.id)}
                        disabled={deletingId === phrase.id || deletingId !== null}
                        className="inline-flex items-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 rounded-lg font-medium transition"
                      >
                        <Trash2 className="w-4 h-4" />

                        {deletingId === phrase.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>

                  </tr>
                ))}

                {filteredPhrases.length === 0 && !fetching && (
                  <tr>
                    <td
                      colSpan="3"
                      className="p-12 text-center text-gray-500"
                    >
                      {searchTerm
                        ? "No matching passphrases found."
                        : "No passphrase records available."}
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* MOBILE CARDS */}

        <div className="md:hidden space-y-4">

          {filteredPhrases.map((phrase) => (
            <div
              key={phrase.id}
              className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
            >

              <div className="mb-3">
                <p className="text-xs text-gray-500 font-medium mb-1">
                  PASSPHRASE
                </p>

                <p className="text-gray-900 font-medium break-all">
                  {phrase.passphrase || "No passphrase"}
                </p>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 font-medium mb-1">
                  CREATED AT
                </p>

                <p className="text-sm text-gray-600">
                  {formatDate(phrase.created_at)}
                </p>
              </div>

              <button
                onClick={() => handleDelete(phrase.id)}
                disabled={deletingId !== null}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 rounded-lg text-sm font-medium transition"
              >
                <Trash2 className="w-4 h-4" />

                {deletingId === phrase.id
                  ? "Deleting..."
                  : "Delete Passphrase"}
              </button>

            </div>
          ))}

          {filteredPhrases.length === 0 && !fetching && (
            <div className="bg-white border border-gray-200 rounded-xl p-10 text-center text-gray-500">
              {searchTerm
                ? "No matching passphrases found."
                : "No passphrase records available."}
            </div>
          )}

        </div>

        {/* FOOTER */}

        <div className="mt-6 text-center text-xs text-gray-400">
          Passphrase Management Dashboard
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
