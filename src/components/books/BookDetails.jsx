"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import Spinner from "@/components/ui/Spinner";

export default function BookDetails({ id }) {
  const { data: session } = useSession();
  const user = session?.user;
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () => api(`/books/${id}`, { auth: true }).then(setBook)
      .catch((e) => toast.error(e.message)).finally(() => setLoading(false)),
    [id]
  );
  useEffect(() => { load(); }, [load]);

  async function confirmBorrow() {
    setBusy(true);
    try {
      await api("/borrows", { method: "POST", auth: true, body: { bookId: id } });
      toast.success("Book borrowed! Please return it within 7 days.");
      setOpen(false);
      await load();
    } catch (e) {
      toast.error(e.message); 
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Spinner />;
  if (!book) return <p className="py-20 text-center">Book not found.</p>;
  const available = book.copies > 0;

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
      <img src={book.image} alt={book.title} className="h-[480px] w-full rounded-2xl object-cover shadow-lg" />
      <div className="space-y-4">
        <span className="badge badge-secondary badge-outline">{book.category}</span>
        <h1 className="text-4xl font-bold">{book.title}</h1>
        <p className="text-lg opacity-80">by {book.author}</p>
        <p className="leading-relaxed opacity-80">{book.description}</p>
        <p className="text-sm opacity-70">Added by {book.ownerName} ({book.ownerEmail})</p>
        <p className="font-semibold">Copies available: {book.copies} / {book.totalCopies}</p>
        <button className="btn btn-primary" disabled={!available} onClick={() => setOpen(true)}>
          {available ? "Borrow This Book" : "Not Available"}
        </button>
      </div>

      {open && (
        <div className="modal modal-open" role="dialog">
          <div className="modal-box">
            <h3 className="text-lg font-bold">Borrow “{book.title}”</h3>
            <div className="mt-4 space-y-3">
              <input value={user?.name || ""} readOnly className="input w-full opacity-70" />
              <input value={user?.email || ""} readOnly className="input w-full opacity-70" />
            </div>
            <div className="modal-action">
              <button className="btn" onClick={() => setOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={confirmBorrow} disabled={busy}>
                {busy ? <span className="loading loading-spinner" /> : "Confirm Borrow"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}