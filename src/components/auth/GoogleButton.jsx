"use client";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "@/lib/auth-client";

export default function GoogleButton({ callbackURL = "/" }) {
  return (
    <button type="button" className="btn btn-outline btn-block"
      onClick={() => signIn.social({ provider: "google", callbackURL })}>
      <FcGoogle size={22} /> Continue with Google
    </button>
  );
}