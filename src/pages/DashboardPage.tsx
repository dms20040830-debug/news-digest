import { useState, useEffect } from 'react';
import { PageHeader } from '../components/PageHeader';
import { NewsCard } from '../components/NewsCard';
import { FavoritesList } from '../components/FavoritesList';
import { fetchNewsMock } from '../mocks/newsMock';
import { useFavorites } from '../context/FavoritesContext'; // Импортируем хук
import type { NewsItem } from '../types/news';

export function DashboardPage() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Берем данные из контекста, а не из локального useState
  const { favorites, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    fetchNewsMock().then((data) => {
      setItems(data);
      setIsLoading(false);
    });
  }, []);

  return (
    <div>
      <PageHeader />
      <div style={{ padding: '20px' }}>
        
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #ccc' }}>
          <h2>Избранное ({favorites.length})</h2>
          <FavoritesList 
            favorites={favorites} 
            allNews={items} 
            onRemove={removeFavorite} 
          />
        </div>

        <h2>Все новости</h2>
        {isLoading ? (
          <p>Загрузка...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {items.map((item) => (
              <NewsCard 
                key={item.id} 
                book={item} 
                onAddFavorite={addFavorite} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}