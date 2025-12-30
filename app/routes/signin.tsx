import type { Route } from "./+types/home";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign in page" },
    { name: "description", content: "Welcome to Materio!" },
  ];
}

export default function Signin() {
  const [form, setForm] = useState({username: "", password: ""})
  const navigate = useNavigate();

  function update(key, value) {
    setForm((p) => ({ ...p, [key]: value}))
  }

  function onSubmit(e) {
    e.preventDefault();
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
      <h2 className="flex text-3xl font-bold text-slate-900 justify-center">Sign In</h2>
      <p className="mt-2 text-sm text-slate-500">
        Welcome back! Please enter your details.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">
            Username
          </label>
          <input
            className="mt-2 w-full h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400"
            placeholder="Enter your username"
            value={form.username}
            onChange={(e) => update("username", e.target.value)}
            required
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-600">
              Password
            </label>
            <button
              type="button"
              className="text-xs font-semibold text-blue-600 hover:underline"
              onClick={() => alert("Hook this to your forgot password flow")}
            >
              Forgot Password?
            </button>
          </div>

          <input
            type="password"
            className="mt-2 w-full h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
        >
          Sign In
        </button>

        <p className="text-sm text-slate-500 text-center">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-semibold text-blue-600 hover:underline">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
          </div> 
        </div>
      </div>
    </div>
      )
}
