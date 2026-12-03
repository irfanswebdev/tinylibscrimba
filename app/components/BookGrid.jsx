import books from "@/app/data/books";
import BookCard from "@/app/components/BookCard.jsx";

export default function BookGrid() {
  const bookEl = books.map((book) => <BookCard key={book.id} book={book} />);

  return (
    <main className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {bookEl}
    </main>
  );
}
