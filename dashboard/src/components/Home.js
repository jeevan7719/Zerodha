import React, { useEffect, useState } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let isMounted = true;
    axios
      .get("http://localhost:3002/me", { withCredentials: true })
      .then((res) => {
        if (isMounted) {
          setUser(res.data.user);
          setCheckingAuth(false);
        }
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          window.location.href = "http://localhost:3000/signup";
          return;
        }
        if (isMounted) {
          setAuthError("Unable to verify session. Please make sure the backend server is running.");
          setCheckingAuth(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (checkingAuth) {
    return <p style={{ padding: "24px" }}>Loading...</p>;
  }

  if (authError || !user) {
    return (
      <div style={{ padding: "24px" }}>
        <p>{authError || "Please log in to view your dashboard."}</p>
        <a href="http://localhost:3000/signup">Go to Login / Signup</a>
      </div>
    );
  }

  return (
    <>
      <TopBar user={user} />
      <Dashboard user={user} />
    </>
  );
};

export default Home;
