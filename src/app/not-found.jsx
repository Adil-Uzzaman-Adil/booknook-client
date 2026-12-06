import Link from "next/link";
export const metadata = { title: "Page Not Found" };
export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-7xl font-bold text-primary">404</p>
      <h1 className="text-3xl font-bold">This shelf is empty</h1>
      <p className="opacity-70">The page you are looking for does not exist.</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}