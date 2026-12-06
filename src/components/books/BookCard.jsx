import Link from "next/link";

export default function BookCard({ book }) {
  return (
    <div className="card h-full border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <figure className="h-72 w-full overflow-hidden">
        <img src={book.image} alt={book.title} className="h-full w-full object-cover" />
      </figure>
      <div className="card-body">
        <span className="badge badge-secondary badge-outline">{book.category}</span>
        <h3 className="card-title line-clamp-1">{book.title}</h3>
        <p className="text-sm opacity-70">by {book.author}</p>
        <div className="card-actions mt-auto pt-3">
          <Link href={`/books/${book._id}`} className="btn btn-primary btn-block">View Details</Link>
        </div>
      </div>
    </div>
  );
}