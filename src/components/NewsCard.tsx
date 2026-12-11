import type { NewsItem } from '../types/news';

interface Props {
  book: NewsItem;
  onAddFavorite: (id: string) => void; // передаем функцию из родителя
}

export function NewsCard({ book, onAddFavorite }: Props) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '10px', background: 'white', display: 'flex', flexDirection: 'column' }}>
      <h3>{book.title}</h3>
      <p><strong>Источник:</strong> {book.source}</p>
      <p style={{ flexGrow: 1 }}>{book.summary}</p>
      
      {/* Кнопка вызова функции */}
      <button 
        onClick={() => onAddFavorite(book.id)}
        style={{ padding: '8px 12px', marginTop: '10px', cursor: 'pointer', background: '#61dafb', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}
      >
        Добавить в избранное
      </button>
    </div>
  );
}