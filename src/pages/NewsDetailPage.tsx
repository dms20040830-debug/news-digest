import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBooks, type Book } from '../api/booksApi';

export function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getBooks().then((data) => {
      const found = data.find((b) => b.id === id);
      setBook(found || null);
      setIsLoading(false);
    });
  }, [id]);

  if (isLoading) return <p>Загрузка книги...</p>;
  if (!book) return <p>Книга не найдена</p>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/news" style={{ color: 'blue', textDecoration: 'underline' }}>
        &larr; Назад к каталогу
      </Link>
      <h2 style={{ marginTop: '20px' }}>{book.title}</h2>
      <p><strong>Автор:</strong> {book.author}</p>
    </div>
  );
}