import Link from "next/link";
import HeroSlider from "@/components/home/HeroSlider";
import HowItWorks from "@/components/home/HowItWorks";
import TopCategories from "@/components/home/TopCategories";
import BookGrid from "@/components/books/BookGrid";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = { title: { absolute: "BookNook | Home" } };

async function getLatest() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books?limit=6`, { cache: "no-store" });
    return res.ok ? res.json() : [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const books = await getLatest();
  return (
    <>
      <HeroSlider />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading title="New Arrivals" subtitle="Fresh additions from our readers." />
          {books.length ? (
            <BookGrid books={books} />
          ) : (
            <p className="text-center opacity-70">No books yet. Be the first to add one!</p>
          )}
          <div className="mt-10 text-center">
            <Link href="/books" className="btn btn-primary">See All Books</Link>
          </div>
        </div>
      </section>
      <HowItWorks />
      <TopCategories />
    </>
  );
}