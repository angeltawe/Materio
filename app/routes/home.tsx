import type { Route } from "./+types/home";
import { useNavigate } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const [form, setForm] = useState({username: "", password: ""})
  const navigate = useNavigate();

  function update(key, value) {
    setForm((p) => ({ ...p, [key]: value}))
  }

  function onSubmit(e) {
    e.preventDefault();
  }

  return (

    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl p-10 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900">
          Welcome to Materio
        </h1>

        <p className="mt-4 text-slate-500">
          Get started by signing in or creating a new account.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          {/* Sign In */}
          <button
            onClick={() => navigate("/signin")}
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold
                       hover:bg-blue-700 transition"
          >
            Sign In
          </button>

          {/* Sign Up */}
          <button
            onClick={() => navigate("./signup")}
            className="w-full sm:w-auto px-8 py-3 rounded-lg border-2 border-blue-600
                       text-blue-600 font-semibold hover:bg-blue-50 transition"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>               
  )
}
