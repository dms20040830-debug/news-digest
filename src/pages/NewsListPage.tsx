import { Link } from 'react-router-dom';
import { useLoadBooks } from '../hooks/useLoadBooks';
import { useFavorites } from '../context/FavoritesContext';

export function NewsListPage() {
  const { books, isLoading, error } = useLoadBooks();
  const { favorites, addFavorite, removeFavorite } = useFavorites();

  if (isLoading) return <p>Загрузка данных с сервера...</p>;
  
  if (error) return (
    <div style={{ padding: '20px', border: '1px solid red', borderRadius: '8px', background: '#ffe6e6' }}>
      <p style={{ color: 'red' }}>Ошибка: {error}</p>
      <button onClick={() => window.location.reload()} style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Повторить
      </button>
    </div>
  );

  if (books.length === 0) return <p>Книги не найдены.</p>;

  return (
    <div>
      <h2>Каталог книг (API)</h2>
      <ul>
        {books.map((book) => {
          const isFav = favorites.includes(book.id);
          return (
            <li key={book.id} style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link to={`/news/${book.id}`} style={{ color: 'blue', textDecoration: 'underline' }}>
                <strong>{book.title}</strong>
              </Link> 
              <span>— {book.author}</span>
              
              <button 
                onClick={() => isFav ? removeFavorite(book.id) : addFavorite(book.id)}
                style={{ padding: '5px 10px', cursor: 'pointer', background: isFav ? '#ffcccc' : '#e0e0e0', border: '1px solid #ccc', borderRadius: '4px' }}
              >
                {isFav ? 'Удалить из избранного' : 'В избранное'}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}