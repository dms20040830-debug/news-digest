import { useLoadBooks } from '../hooks/useLoadBooks';

export function NewsListPage() {
  const { books, isLoading, error } = useLoadBooks();

  if (isLoading) return <p>Загрузка данных с сервера...</p>;
  if (error) return <p style={{ color: 'red' }}>Ошибка: {error}</p>;

  return (
    <div>
      <h2>Каталог книг (API)</h2>
      <ul>
        {books.map((book) => (
          <li key={book.id} style={{ marginBottom: '10px' }}>
            <strong>{book.title}</strong> — {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}