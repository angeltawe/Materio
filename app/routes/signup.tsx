import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const errors = useMemo(() => {
    const e = {};
    if (form.password && form.password.length < 8) {
      e.password = "Password must be at least 8 characters.";
    }
    if (form.confirmPassword && form.password !== form.confirmPassword) {
      e.confirmPassword = "Passwords do not match.";
    }
    if (!form.agree) {
      e.agree = "You must agree to the Privacy Policy.";
    }
    return e;
  }, [form]);

  function update(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();

    // Minimal submit guard
    if (Object.keys(errors).length > 0) return;

    // TODO: call your API
    console.log("Sign up payload:", form);

    alert("Account created (demo)");
    navigate("/auth/sign-in");
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-5xl rounded-2xl bg-white shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left panel */}
        <div className="hidden md:flex items-center justify-center p-12 text-white bg-gradient-to-br from-blue-500 to-indigo-700">
          <div className="max-w-sm">
            <h1 className="flex text-3xl font-bold leading-tight justify-center">
              Welcome to
            </h1>
            <h1 className="flex text-3xl font-bold leading-tight justify-center">
              MATERIO
            </h1>
            <p className="mt-4 text-white/90">
              Your one-stop solution for awesome things.
            </p>
            <p className="mt-2 text-white/80">
              Sign in or create an account to get started.
            </p>
          </div>
        </div>

        {/* Right panel */}
        <div className="p-8 sm:p-12 flex items-center">
          <div className="w-full max-w-md mx-auto">
    <div>
      <h2 className="flex justify-center text-3xl font-bold text-slate-900">
        Create Account
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Join us! Let&apos;s get you set up.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        {/* Username */}
        <div>
          <label className="text-xs font-semibold text-slate-600">
            Username
          </label>
          <input
            className="mt-2 w-full h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none
                       focus:ring-4 focus:ring-blue-100 focus:border-blue-400"
            placeholder="Choose a username"
            value={form.username}
            onChange={(e) => update("username", e.target.value)}
            required
            autoComplete="username"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-xs font-semibold text-slate-600">Email</label>
          <input
            type="email"
            className="mt-2 w-full h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none
                       focus:ring-4 focus:ring-blue-100 focus:border-blue-400"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-xs font-semibold text-slate-600">
            Password
          </label>
          <input
            type="password"
            className="mt-2 w-full h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none
                       focus:ring-4 focus:ring-blue-100 focus:border-blue-400"
            placeholder="Create a strong password"
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            required
            autoComplete="new-password"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red-600">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="text-xs font-semibold text-slate-600">
            Confirm Password
          </label>
          <input
            type="password"
            className="mt-2 w-full h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none
                       focus:ring-4 focus:ring-blue-100 focus:border-blue-400"
            placeholder="Confirm your password"
            value={form.confirmPassword}
            onChange={(e) => update("confirmPassword", e.target.value)}
            required
            autoComplete="new-password"
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
          )}
        </div>

        {/* Agree to policy */}
        <div className="pt-1">
          <label className="flex items-center gap-2 text-sm text-slate-600 select-none">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-200"
              checked={form.agree}
              onChange={(e) => update("agree", e.target.checked)}
              required
            />
            <span>
              I agree to the{" "}
              <a
                href="/privacy"
                className="font-semibold text-blue-600 hover:underline"
                onClick={(e) => {
                  // remove this preventDefault if you actually have /privacy route/page
                  e.preventDefault();
                  alert("Add your Privacy Policy page at /privacy");
                }}
              >
                Privacy Policy
              </a>
            </span>
          </label>
          {errors.agree && (
            <p className="mt-1 text-xs text-red-600">{errors.agree}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={Object.keys(errors).length > 0}
          className="w-full h-11 rounded-lg bg-blue-600 text-white font-semibold
                     hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Sign Up
        </button>

        {/* Footer */}
        <p className="text-sm text-slate-500 text-center">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign In
          </Link>
        </p>
      </form>
    </div>
    </div> 
        </div>
      </div>
    </div>
  );
}