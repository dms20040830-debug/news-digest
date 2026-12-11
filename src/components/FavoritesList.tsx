import type { NewsItem } from '../types/news';

interface Props {
  favorites: string[]; // массив ID избранных
  allNews: NewsItem[]; // все новости (чтобы найти по ID)
  onRemove: (id: string) => void; // функция удаления
}

export function FavoritesList({ favorites, allNews, onRemove }: Props) {
  // Оставляем только те новости, чей ID есть в избранном
  const favoriteNews = allNews.filter((news) => favorites.includes(news.id));

  if (favoriteNews.length === 0) {
    return <p style={{ color: 'gray' }}>Список избранного пуст.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {favoriteNews.map((news) => (
        <li key={news.id} style={{ padding: '10px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
          <span>{news.title}</span>
          <button onClick={() => onRemove(news.id)} style={{ color: 'red', cursor: 'pointer', border: 'none', background: 'none' }}>
            Удалить
          </button>
        </li>
      ))}
    </ul>
  );
}