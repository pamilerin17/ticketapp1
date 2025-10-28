import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Toast from "../Toast/Toast";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const userString = localStorage.getItem("ticketapp_user");
    const user = userString ? JSON.parse(userString) : null;

    if (user && user.email === email && user.password === password) {
      localStorage.setItem("ticketapp_session", "active");
      setToast({ message: "Login successful!", type: "success" });
      setTimeout(() => navigate("/dashboard"), 1500);
    } else {
      setToast({ message: "Invalid credentials", type: "error" });
    }
  };

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 cursor-pointer">
          Login
        </button>
        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/auth/signup" className="text-blue-600 cursor-pointer">
            Sign up
          </Link>
        </p>
      </form>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
