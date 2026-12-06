"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { uploadImage } from "@/lib/imgbb";
import { CATEGORIES } from "./AddBookForm";
import Spinner from "@/components/ui/Spinner";
import SectionHeading from "@/components/ui/SectionHeading";

export default function MyBooks() {
  const { data: session } = useSession();
  const email = session?.user?.email;
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    if (!email) return;
    return api(`/books?owner=${encodeURIComponent(email)}`).then(setBooks)
      .catch((e) => toast.error(e.message)).finally(() => setLoading(false));
  }, [email]);
  useEffect(() => { load(); }, [load]);

  async function handleUpdate(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const file = fd.get("image");
      const image = file?.size ? await uploadImage(file) : editing.image;
      await api(`/books/${editing._id}`, {
        method: "PATCH", auth: true,
        body: {
          title: fd.get("title"), author: fd.get("author"), category: fd.get("category"),
          description: fd.get("description"), totalCopies: Number(fd.get("totalCopies")), image,
        },
      });
      toast.success("Book updated successfully!");
      setEditing(null);
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    try {
      await api(`/books/${deleting._id}`, { method: "DELETE", auth: true });
      setBooks((prev) => prev.filter((b) => b._id !== deleting._id));
      toast.success("Book deleted");
      setDeleting(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Spinner />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading title="My Books" subtitle="Books you have added to BookNook." />
      {!books.length ? (
        <div className="py-16 text-center">
          <p className="mb-4 opacity-70">You have not added any books yet.</p>
          <Link href="/add-book" className="btn btn-primary">Add Book</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300">
          <table className="table">
            <thead>
              <tr><th>Image</th><th>Title</th><th>Author</th><th>Category</th><th>Copies</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b._id}>
                  <td><img src={b.image} alt={b.title} className="h-16 w-12 rounded object-cover" /></td>
                  <td className="font-semibold">{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.category}</td>
                  <td>{b.copies} / {b.totalCopies}</td>
                  <td className="space-x-2">
                    <button className="btn btn-sm btn-primary" onClick={() => setEditing(b)}>Edit</button>
                    <button className="btn btn-sm btn-error btn-outline" onClick={() => setDeleting(b)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="modal modal-open" role="dialog">
          <form onSubmit={handleUpdate} className="modal-box space-y-3">
            <h3 className="text-lg font-bold">Edit Book</h3>
            <input name="title" defaultValue={editing.title} required className="input w-full" />
            <input name="author" defaultValue={editing.author} required className="input w-full" />
            <select name="category" defaultValue={editing.category} className="select w-full">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input name="totalCopies" type="number" min="1" defaultValue={editing.totalCopies} required className="input w-full" />
            <label className="text-sm opacity-70">Change image (optional)</label>
            <input name="image" type="file" accept="image/*" className="file-input w-full" />
            <textarea name="description" defaultValue={editing.description} required className="textarea h-24 w-full" />
            <div className="modal-action">
              <button type="button" className="btn" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn-primary" disabled={busy}>
                {busy ? <span className="loading loading-spinner" /> : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {deleting && (
        <div className="modal modal-open" role="dialog">
          <div className="modal-box">
            <h3 className="text-lg font-bold">Delete this book?</h3>
            <p className="py-4 opacity-80">“{deleting.title}” will be permanently removed. This cannot be undone.</p>
            <div className="modal-action">
              <button className="btn" onClick={() => setDeleting(null)}>Cancel</button>
              <button className="btn btn-error" onClick={handleDelete} disabled={busy}>
                {busy ? <span className="loading loading-spinner" /> : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}