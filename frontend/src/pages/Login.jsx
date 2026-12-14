import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email);
      navigate("/");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
      setIsAuthenticated(true);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Login</legend>

        <label className="label">Email</label>
        <input
          type="email"
          className="input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* <label className="label">Password</label>
        <input type="password" className="input" placeholder="Password" /> */}

        <button
          className="btn btn-neutral mt-4"
          type="submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {isAuthenticated && <p>{error.message} </p>}
      </fieldset>
    </form>
  );
};

export default Login;
