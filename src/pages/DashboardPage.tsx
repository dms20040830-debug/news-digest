import { useState, useEffect } from 'react';
import { PageHeader } from '../components/PageHeader';
import { NewsTable } from '../components/NewsTable';
import { fetchNewsMock } from '../mocks/newsMock';
import type { NewsItem } from '../types/news';

export function DashboardPage() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNewsMock().then((data) => {
      setItems(data);
      setIsLoading(false);
    });
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <PageHeader />
      
      <main style={{ padding: '20px' }}>
        <h2>Все новости</h2>
        
        {isLoading ? (
          <p style={{ fontSize: '18px', color: 'gray' }}>Загрузка данных...</p>
        ) : (
          <NewsTable items={items} />
        )}
      </main>
    </div>
  );
}