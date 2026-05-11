import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading("Authenticating, please wait...");

    try {
      const formdata = new FormData();
      formdata.append("email", email);
      formdata.append("password", password);

      const response = await axios.post("https://mwikalii.alwaysdata.net/api/signin", formdata);

      setLoading("");

      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        navigate("/");
      } else {
        setError("Login failed. Please check your credentials.");
      }
    } catch (err) {
      setLoading("");
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5 card auth-card p-4">
        <h2 className="auth-header mb-1">Welcome Back</h2>
        <p className="text-muted small mb-3">Sign in to your FictionBooks account</p>

        {loading && <p className="text-warning">{loading}</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email Address"
            className="form-control mb-3"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input type="submit" value="Sign In" className="btn btn-dark w-100" />
        </form>

        <p className="mt-3 text-center">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;
