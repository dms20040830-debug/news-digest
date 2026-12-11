import { useState, useEffect } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { getBooks, type Book } from '../api/booksApi';

export function SavedPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { favorites, removeFavorite } = useFavorites();

  useEffect(() => {
    // Загружаем все книги из API, чтобы отфильтровать избранные
    getBooks().then((data) => {
      setBooks(data);
      setIsLoading(false);
    });
  }, []);

  // Оставляем только те книги, которые есть в избранном
  const savedBooks = books.filter((book) => favorites.includes(book.id));

  if (isLoading) return <p>Загрузка...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Избранные книги</h2>
      
      {savedBooks.length === 0 ? (
        <p style={{ color: 'gray' }}>Вы пока ничего не добавили в избранное.</p>
      ) : (
        <ul>
          {savedBooks.map((book) => (
            <li key={book.id} style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <strong>{book.title}</strong> — {book.author}
              <button 
                onClick={() => removeFavorite(book.id)}
                style={{ padding: '5px 10px', cursor: 'pointer', color: 'red', border: '1px solid #ccc', borderRadius: '4px', background: '#fff' }}
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}