import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, LogIn, PcCase } from "lucide-react";
import { getMe, loginUser } from "../api/axios.js";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsLoading(true);
    try {
      await loginUser(form.email, form.password);
      const me = await getMe();
      setUser(me);
      navigate("/");
    } catch {
      setErrors({ password: "Invalid email or password" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center">
        <div className="card w-full border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body gap-6 p-6 sm:p-8">
            <div className="space-y-3 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-box bg-primary text-primary-content">
                <PcCase size={28} aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">LabTrack</h1>
                <p className="mt-1 text-sm text-base-content/60">
                  Sign in to manage inventory and laboratories
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <fieldset className="fieldset py-0">
                <legend className="fieldset-legend text-sm">Email</legend>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={`input w-full ${errors.email ? "input-error" : ""}`}
                  aria-invalid={errors.email ? "true" : "false"}
                />
                {errors.email && (
                  <p className="label text-error">{errors.email}</p>
                )}
              </fieldset>

              <fieldset className="fieldset py-0">
                <legend className="fieldset-legend text-sm">Password</legend>
                <label className={`input w-full ${errors.password ? "input-error" : ""}`}>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    className="grow"
                    aria-invalid={errors.password ? "true" : "false"}
                  />
                  <button
                    type="button"
                    className="btn btn-ghost btn-xs btn-square"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </label>
                {errors.password && (
                  <p className="label text-error">{errors.password}</p>
                )}
              </fieldset>

              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary w-full"
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm" aria-hidden="true" />
                ) : (
                  <LogIn size={16} aria-hidden="true" />
                )}
                {isLoading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="text-center text-sm text-base-content/65">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="link link-primary font-medium">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
