import React, { useEffect, useState } from "react";
import { API_URL, DASHBOARD_URL } from "../../config";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_URL}/me`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data?.authenticated) {
          setCurrentUser(data.user);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      // Ignore network error during logout
    }
    setCurrentUser(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const endpoint = isLogin ? "/login" : "/signup";
    const payload = isLogin
      ? { username: formData.username, password: formData.password }
      : formData;

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || "Authentication failed.");
        return;
      }

      window.location.href = DASHBOARD_URL;
    } catch (err) {
      setMessage("Unable to reach server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (currentUser) {
    return (
      <div
        className="container p-12 text-center"
        data-bs-theme="light"
        style={{ maxWidth: "460px" }}
      >
        <h1 className="mb-5">Welcome, {currentUser.username}</h1>
        <p className="text-muted mb-7">You are already logged in.</p>
        <div className="d-flex gap-3 justify-content-center">
          <a
            href={DASHBOARD_URL}
            className="btn-solid btn-styled theme-primary px-4 py-2"
            style={{ textDecoration: "none" }}
          >
            Go to Dashboard
          </a>
          <button
            type="button"
            className="btn-outline btn-styled theme-primary px-4 py-2"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="container p-12"
      data-bs-theme="light"
      style={{ maxWidth: "460px" }}
    >
      <h1 className="mb-7 text-center">{isLogin ? "Login" : "Signup"}</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label htmlFor="auth-username" className="form-label">
            Username
          </label>
          <input
            id="auth-username"
            type="text"
            name="username"
            className="form-control"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        {!isLogin && (
          <div className="mb-5">
            <label htmlFor="auth-email" className="form-label">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div className="mb-7">
          <label htmlFor="auth-password" className="form-label">
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            name="password"
            className="form-control"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {message && <p className="text-danger mb-5">{message}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-solid btn-styled theme-primary w-100 py-2 fs-5"
        >
          {isSubmitting ? "Please wait..." : isLogin ? "Login" : "Sign up"}
        </button>
      </form>

      <p className="text-center mt-7">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          type="button"
          style={{
            background: "none",
            border: "none",
            padding: 0,
            color: "#387ed1",
            textDecoration: "underline",
            cursor: "pointer",
          }}
          onClick={() => {
            setIsLogin(!isLogin);
            setMessage("");
          }}
        >
          {isLogin ? "Signup" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default Signup;
