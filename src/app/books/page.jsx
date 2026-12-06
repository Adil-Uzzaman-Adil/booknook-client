import { Suspense } from "react";
import AllBooks from "@/components/books/AllBooks";
import Spinner from "@/components/ui/Spinner";

export const metadata = { title: "All Books" };

export default function BooksPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <AllBooks />
    </Suspense>
  );
}