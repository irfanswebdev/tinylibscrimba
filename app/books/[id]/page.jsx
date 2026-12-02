export default async function BookPage({ params }) {
  const { id } = await params;

  return (
    <main>
      <h1>Book ID: {id}</h1>
    </main>
  );
}