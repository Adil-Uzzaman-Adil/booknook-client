"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signUp } from "@/lib/auth-client";
import GoogleButton from "./GoogleButton";

function passwordError(pw) {
  if (pw.length < 6) return "Password must be at least 6 characters";
  if (!/[A-Z]/.test(pw)) return "Password must have an uppercase letter";
  if (!/[a-z]/.test(pw)) return "Password must have a lowercase letter";
  return "";
}

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [pwError, setPwError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const password = fd.get("password");
    const err = passwordError(password);
    setPwError(err);
    if (err) return;

    setLoading(true);
    const { error } = await signUp.email({
      name: fd.get("name"),
      email: fd.get("email"),
      password,
      image: fd.get("photo") || undefined,
    });
    setLoading(false);
    if (error) return toast.error(error.message || "Registration failed");
    toast.success("Account created! Please login.");
    router.push("/login");
  }

  return (
    <div className="mx-auto my-12 w-full max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 shadow-lg">
      <h1 className="mb-6 text-center text-3xl font-bold">Create your account</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" required placeholder="Full name" className="input w-full" />
        <input name="email" type="email" required placeholder="Email" className="input w-full" />
        <input name="photo" type="url" required placeholder="Photo URL" className="input w-full" />
        <div>
          <input name="password" type="password" required placeholder="Password" className="input w-full" />
          {pwError && <p className="mt-1 text-sm text-error">{pwError}</p>}
        </div>
        <button className="btn btn-primary btn-block" disabled={loading}>
          {loading ? <span className="loading loading-spinner" /> : "Register"}
        </button>
      </form>
      <div className="divider">OR</div>
      <GoogleButton callbackURL="/" />
      <p className="mt-6 text-center text-sm">
        Already have an account? <Link href="/login" className="link link-primary">Login</Link>
      </p>
    </div>
  );
}