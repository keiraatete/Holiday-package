"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const router = useRouter();

  function handle(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password || (!isLogin && !form.name)) { setError("All fields are required."); return; }
    if (form.password.length < 4) { setError("Password must be at least 4 characters."); return; }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (isLogin) {
      const user = users.find(u => u.email === form.email && u.password === form.password);
      if (!user) { setError("Invalid email or password."); return; }
      localStorage.setItem("currentUser", JSON.stringify(user));
    } else {
      if (users.find(u => u.email === form.email)) { setError("Email already registered."); return; }
      const newUser = { name: form.name, email: form.email, password: form.password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
    }
    router.push("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl border border-violet-100">
      <div className="text-center mb-6">
        <span className="text-4xl">🔐</span>
        <h1 className="text-2xl font-bold text-violet-700 mt-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
      </div>
      {error && <p className="text-rose-500 bg-rose-50 border border-rose-200 rounded-lg px-4 py-2 mb-4">{error}</p>}
      <form onSubmit={submit} className="space-y-4">
        {!isLogin && (
          <input name="name" placeholder="Full Name" value={form.name} onChange={handle}
            className="border-2 border-violet-200 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-fuchsia-400" />
        )}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handle}
          className="border-2 border-violet-200 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-fuchsia-400" />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle}
          className="border-2 border-violet-200 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-fuchsia-400" />
        <button type="submit" className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-6 py-2 rounded-xl w-full hover:from-fuchsia-500 hover:to-amber-400 transition-all duration-300 font-semibold">
          {isLogin ? "Login" : "Register"}
        </button>
      </form>
      <p className="mt-4 text-center text-slate-500">
        {isLogin ? "No account?" : "Have an account?"}{" "}
        <button onClick={() => { setIsLogin(!isLogin); setError(""); }} className="text-fuchsia-600 underline hover:text-amber-500 transition-colors">
          {isLogin ? "Register" : "Login"}
        </button>
      </p>
    </div>
  );
}
