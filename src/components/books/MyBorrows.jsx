"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import Spinner from "@/components/ui/Spinner";
import SectionHeading from "@/components/ui/SectionHeading";

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function MyBorrows() {
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    api("/borrows", { auth: true }).then(setBorrows)
      .catch((e) => toast.error(e.message)).finally(() => setLoading(false));
  }, []);

  async function handleReturn(id) {
    setBusyId(id);
    try {
      await api(`/borrows/${id}`, { method: "DELETE", auth: true });
      setBorrows((prev) => prev.filter((b) => b._id !== id));
      toast.success("Book returned. Thank you!");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusyId(null);
    }
  }

  if (loading) return <Spinner />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading title="My Borrows" subtitle="Books you currently have with you." />
      {!borrows.length ? (
        <div className="py-16 text-center">
          <p className="mb-4 opacity-70">You have not borrowed any books.</p>
          <Link href="/books" className="btn btn-primary">Browse Books</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300">
          <table className="table">
            <thead>
              <tr><th>Image</th><th>Title</th><th>Borrow Date</th><th>Return Date</th><th /></tr>
            </thead>
            <tbody>
              {borrows.map((b) => (
                <tr key={b._id}>
                  <td><img src={b.bookImage} alt={b.bookTitle} className="h-16 w-12 rounded object-cover" /></td>
                  <td className="font-semibold">{b.bookTitle}</td>
                  <td>{fmt(b.borrowDate)}</td>
                  <td>{fmt(b.returnDate)}</td>
                  <td>
                    <button className="btn btn-sm btn-primary" disabled={busyId === b._id}
                      onClick={() => handleReturn(b._id)}>
                      {busyId === b._id ? <span className="loading loading-spinner loading-xs" /> : "Return Book"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}