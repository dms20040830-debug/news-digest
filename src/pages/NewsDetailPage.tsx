import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBookById, type Book } from '../api/booksApi';

export function NewsDetailPage() {
  // Достаем id из адресной строки (например, /news/123)
  const { id } = useParams<{ id: string }>();
  
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    getBookById(id)
      .then((data) => {
        setBook(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) return <p>Загрузка книги...</p>;
  if (error) return <p style={{ color: 'red' }}>Ошибка: {error}</p>;
  if (!book) return <p>Книга не найдена</p>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/news" style={{ color: 'blue', textDecoration: 'underline' }}>
        &larr; Назад к каталогу
      </Link>
      <h2 style={{ marginTop: '20px' }}>{book.title}</h2>
      <p><strong>Автор:</strong> {book.author}</p>
      <p><strong>ID книги:</strong> {book.id}</p>
    </div>
  );
}