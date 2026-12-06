"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import BookGrid from "./BookGrid";
import Spinner from "@/components/ui/Spinner";
import SectionHeading from "@/components/ui/SectionHeading";

const CATS = ["All", "Fiction", "Science", "History", "Kids", "Others"];

export default function AllBooks() {
  const router = useRouter();
  const params = useSearchParams();
  const category = params.get("category") || "All";
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const q = new URLSearchParams();
      if (category !== "All") q.set("category", category);
      if (search.trim()) q.set("search", search.trim());
      api(`/books?${q}`).then(setBooks)
        .catch((e) => toast.error(e.message))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [category, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading title="All Books" subtitle="Everything on our shelves right now." />
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} onClick={() => router.replace(`/books?category=${c}`)}
              className={`btn btn-sm ${category === c ? "btn-primary" : "btn-outline"}`}>{c}</button>
          ))}
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title..." className="input w-full md:w-72" />
      </div>
      {loading ? <Spinner /> : books.length ? <BookGrid books={books} />
        : <p className="py-16 text-center opacity-70">No books found.</p>}
    </div>
  );
}