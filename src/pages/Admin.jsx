
import { useEffect, useState } from "react";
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
import { Eye, EyeOff, Lock, Trash2 } from "lucide-react";

function Dashboard() {
  const [phrases, setPhrases] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  // Firebase authentication state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const authenticatedAt = localStorage.getItem(
          "dashboard_authenticated_at"
        );

        const isExpired =
          !authenticatedAt ||
          Date.now() - parseInt(authenticatedAt, 10) >= 3600000;

        if (isExpired) {
          await signOut(auth);
          localStorage.removeItem("dashboard_authenticated_at");
          setUser(null);
        } else {
          setUser(currentUser);
        }
      } else {
        setUser(null);
        setPhrases([]);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Auto logout after one hour
  useEffect(() => {
    if (!user) return;

    const checkExpiry = () => {
      const authenticatedAt = localStorage.getItem(
        "dashboard_authenticated_at"
      );

      const isExpired =
        !authenticatedAt ||
        Date.now() - parseInt(authenticatedAt, 10) >= 3600000;

      if (isExpired) {
        localStorage.removeItem("dashboard_authenticated_at");
        signOut(auth);
      }
    };

    const interval = setInterval(checkExpiry, 10000);

    return () => clearInterval(interval);
  }, [user]);

  // Fetch passphrases from Firestore
  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const q = query(
          collection(db, "kevoo"),
          orderBy("created_at", "desc")
        );

        const querySnapshot = await getDocs(q);

        const data = querySnapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setPhrases(data);
      } catch (error) {
        console.error("Error fetching passphrases:", error.message);
      }
    };

    fetchData();
  }, [user]);

  // Delete passphrase
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this passphrase? This action cannot be undone."
    );

    if (!confirmDelete) return;

    setDeletingId(id);
    setDeleteError("");

    try {
      await deleteDoc(doc(db, "kevoo", id));

      setPhrases((previousPhrases) =>
        previousPhrases.filter((phrase) => phrase.id !== id)
      );
    } catch (error) {
      console.error("Error deleting passphrase:", error);

      setDeleteError(
        "Failed to delete passphrase. Please check your permissions and try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);

      localStorage.setItem(
        "dashboard_authenticated_at",
        Date.now().toString()
      );
    } catch (error) {
      console.error("Login error:", error.code, error.message);

      if (
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password" ||
        error.code === "auth/invalid-credential"
      ) {
        setAuthError("Invalid email or password.");
      } else {
        setAuthError(error.message);
      }
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("dashboard_authenticated_at");
      setPhrases([]);
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };

  // Filter passphrases
  const filteredPhrases = phrases.filter((phrase) =>
    (phrase.passphrase || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-[94vh] flex items-center justify-center bg-gray-950 text-purple-400">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  // Login screen
  if (!user) {
    return (
      <div className="min-h-[94vh] flex items-center justify-center bg-gray-950 px-4">
        <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">
          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mb-3">
              <Lock className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-bold text-white text-center">
              Dashboard Login
            </h2>

            <p className="text-gray-400 text-sm text-center mt-1">
              Sign in with your Firebase credentials to view the passphrase database.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                className="block text-gray-300 text-sm font-medium mb-1.5"
                htmlFor="email"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full bg-gray-950 border border-gray-800 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <div>
              <label
                className="block text-gray-300 text-sm font-medium mb-1.5"
                htmlFor="password"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-950 border border-gray-800 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-gray-500 hover:text-gray-300 focus:outline-none"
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
              <p className="text-red-500 text-sm">{authError}</p>
            )}

            <button
              onClick={handleLogin}
              type="submit"
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            Passphrase Dashboard
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Total records: {phrases.length}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition text-sm font-medium"
        >
          Logout
        </button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search passphrases..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Delete error */}
      {deleteError && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm flex justify-between items-center">
          <span>{deleteError}</span>

          <button
            onClick={() => setDeleteError("")}
            className="font-bold ml-3"
          >
            ×
          </button>
        </div>
      )}

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Passphrase</th>
              <th className="p-3 text-left">Created At</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPhrases.map((phrase) => (
              <tr
                key={phrase.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-3">
                  {phrase.passphrase}
                </td>

                <td className="p-3">
                  {new Date(phrase.created_at).toLocaleString()}
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => handleDelete(phrase.id)}
                    disabled={deletingId === phrase.id}
                    className="inline-flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white rounded-lg text-sm font-medium transition"
                  >
                    <Trash2 className="w-4 h-4" />

                    {deletingId === phrase.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </td>
              </tr>
            ))}

            {filteredPhrases.length === 0 && (
              <tr>
                <td
                  colSpan="3"
                  className="p-3 text-center text-gray-500"
                >
                  No matching passphrases
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-4">
        {filteredPhrases.map((phrase) => (
          <div
            key={phrase.id}
            className="border rounded-lg p-4 shadow-sm bg-white"
          >
            <p className="break-words">
              <span className="font-semibold">Passphrase:</span>{" "}
              {phrase.passphrase}
            </p>

            <p className="mt-2 text-sm">
              <span className="font-semibold">Created:</span>{" "}
              {new Date(phrase.created_at).toLocaleString()}
            </p>

            <button
              onClick={() => handleDelete(phrase.id)}
              disabled={deletingId === phrase.id}
              className="mt-4 w-full flex items-center justify-center gap-2 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white rounded-lg text-sm font-medium transition"
            >
              <Trash2 className="w-4 h-4" />

              {deletingId === phrase.id
                ? "Deleting..."
                : "Delete Passphrase"}
            </button>
          </div>
        ))}

        {filteredPhrases.length === 0 && (
          <p className="text-center text-gray-500">
            No matching passphrases
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
