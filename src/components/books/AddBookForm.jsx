"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { uploadImage } from "@/lib/imgbb";
import SectionHeading from "@/components/ui/SectionHeading";

export const CATEGORIES = ["Fiction", "Science", "History", "Kids", "Others"];

export default function AddBookForm() {
  const { data: session } = useSession();
  const user = session?.user;
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const file = fd.get("image");
    if (!file || !file.size) return toast.error("Please choose a book image");

    setLoading(true);
    try {
      const image = await uploadImage(file);
      await api("/books", {
        method: "POST", auth: true,
        body: {
          title: fd.get("title"), author: fd.get("author"), category: fd.get("category"),
          image, description: fd.get("description"), totalCopies: Number(fd.get("totalCopies")),
        },
      });
      toast.success("Book added successfully!");
      form.reset();
      router.push("/my-books");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <SectionHeading title="Add a New Book" subtitle="Share a book with the BookNook community." />
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-base-300 bg-base-100 p-6 shadow md:grid-cols-2">
        <input name="title" required placeholder="Book title" className="input w-full" />
        <input name="author" required placeholder="Author name" className="input w-full" />
        <select name="category" required defaultValue="" className="select w-full">
          <option value="" disabled>Select category</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="totalCopies" type="number" min="1" required placeholder="Total copies" className="input w-full" />
        <input name="image" type="file" accept="image/*" required className="file-input w-full md:col-span-2" />
        <textarea name="description" required placeholder="Short description" className="textarea h-28 w-full md:col-span-2" />
        <input value={user?.name || ""} readOnly className="input w-full opacity-70" />
        <input value={user?.email || ""} readOnly className="input w-full opacity-70" />
        <button className="btn btn-primary md:col-span-2" disabled={loading}>
          {loading ? <span className="loading loading-spinner" /> : "Add Book"}
        </button>
      </form>
    </div>
  );
}