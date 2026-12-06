"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth-client";
import GoogleButton from "./GoogleButton";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("redirect") || "/";
  const redirect = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    const { error } = await signIn.email({
      email: fd.get("email"),
      password: fd.get("password"),
    });
    setLoading(false);
    if (error) {
      const msg = error.message || "Invalid email or password";
      setError(msg);
      toast.error(msg);
      return;
    }
    toast.success("Welcome back!");
    router.replace(redirect);
    router.refresh();
  }

  return (
    <div className="mx-auto my-12 w-full max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 shadow-lg">
      <h1 className="mb-6 text-center text-3xl font-bold">Login to BookNook</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="email" type="email" required placeholder="Email" className="input w-full" />
        <input name="password" type="password" required placeholder="Password" className="input w-full" />
        {error && <p className="text-sm text-error">{error}</p>}
        <button type="button" className="link link-primary text-sm"
          onClick={() => toast("Password reset is coming soon", { icon: "🔒" })}>
          Forget Password?
        </button>
        <button className="btn btn-primary btn-block" disabled={loading}>
          {loading ? <span className="loading loading-spinner" /> : "Login"}
        </button>
      </form>
      <div className="divider">OR</div>
      <GoogleButton callbackURL={redirect} />
      <p className="mt-6 text-center text-sm">
        New to BookNook? <Link href="/register" className="link link-primary">Register</Link>
      </p>
    </div>
  );
}