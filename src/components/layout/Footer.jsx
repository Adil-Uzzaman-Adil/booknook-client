import Link from "next/link";
import { FaBookOpen, FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            <FaBookOpen className="text-primary" /> BookNook
          </Link>
          <p className="mt-3 max-w-xs opacity-70">
            A cozy little library where readers add, borrow and return books.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-lg font-semibold">Contact</h3>
          <p className="opacity-70">hello@booknook.app</p>
          <p className="opacity-70">+880 1234 567 890</p>
          <p className="opacity-70">Dhaka, Bangladesh</p>
        </div>
        <div>
          <h3 className="mb-3 text-lg font-semibold">Follow us</h3>
          <div className="flex gap-4 text-2xl">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://x.com" aria-label="X"><FaXTwitter /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </div>
      </div>
      <p className="border-t border-base-300 py-4 text-center text-sm opacity-70">
        © {new Date().getFullYear()} BookNook. All rights reserved.
      </p>
    </footer>
  );
}