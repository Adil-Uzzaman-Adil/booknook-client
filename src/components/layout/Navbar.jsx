"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaBookOpen, FaBars } from "react-icons/fa6";
import { useSession, signOut } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: "/", label: "Home" },
    { href: "/books", label: "All Books" },
    ...(user
      ? [
          { href: "/add-book", label: "Add Book" },
          { href: "/my-books", label: "My Books" },
          { href: "/my-borrows", label: "My Borrows" },
        ]
      : []),
  ];

  const closeMenu = () => document.activeElement?.blur();

  const navItems = links.map((l) => (
    <li key={l.href}>
      <Link href={l.href} onClick={closeMenu}
        className={pathname === l.href ? "font-semibold text-primary" : ""}>
        {l.label}
      </Link>
    </li>
  ));

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out successfully");
    closeMenu();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="navbar mx-auto max-w-7xl px-4">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle"><FaBars /></div>
            <ul tabIndex={0} className="menu dropdown-content z-10 mt-3 w-52 rounded-box bg-base-100 p-2 shadow">
              {navItems}
            </ul>
          </div>
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            <Image src="/logo.png" alt="BookNook logo" width={36} height={36} priority />
            BookNook
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1">{navItems}</ul>
        </div>

        <div className="navbar-end gap-2">
          <ThemeToggle />
          {isPending ? null : user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="avatar placeholder cursor-pointer">
                <div className="w-10 rounded-full bg-primary text-primary-content ring ring-primary ring-offset-2 ring-offset-base-100">
                  {user.image ? <img src={user.image} alt={user.name} /> : <span>{user.name?.[0]?.toUpperCase()}</span>}
                </div>
              </div>
              <ul tabIndex={0} className="menu dropdown-content z-10 mt-3 w-56 rounded-box bg-base-100 p-2 shadow">
                <li className="menu-title">{user.name}</li>
                <li><Link href="/profile" onClick={closeMenu}>My Profile</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline btn-primary btn-sm md:btn-md">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm md:btn-md">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}