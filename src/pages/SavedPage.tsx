import { useState, useEffect } from 'react';
import { NewsCard } from '../components/NewsCard';
import { fetchNewsMock } from '../mocks/newsMock';
import { useFavorites } from '../context/FavoritesContext';
import type { NewsItem } from '../types/news';

export function SavedPage() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Берем избранное из контекста
  const { favorites, addFavorite } = useFavorites();

  useEffect(() => {
    fetchNewsMock().then((data) => {
      setItems(data);
      setIsLoading(false);
    });
  }, []);

  // Фильтруем новости: оставляем только те, что в избранном
  const savedNews = items.filter((item) => favorites.includes(item.id));

  return (
    <div style={{ padding: '20px' }}>
      <h2>Сохраненные новости</h2>
      
      {isLoading ? (
        <p>Загрузка...</p>
      ) : savedNews.length === 0 ? (
        <p style={{ color: 'gray' }}>Вы пока ничего не сохранили.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {savedNews.map((item) => (
            <NewsCard 
              key={item.id} 
              book={item} 
              onAddFavorite={addFavorite} 
            />
          ))}
        </div>
      )}
    </div>
  );
}