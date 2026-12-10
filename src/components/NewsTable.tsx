import type { NewsItem } from '../types/news';

interface Props {
  items: NewsItem[];
}

export function NewsTable({ items }: Props) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
      <thead>
        <tr style={{ background: '#f0f0f0' }}>
          <th style={{ padding: '10px', border: '1px solid #ccc' }}>Заголовок</th>
          <th style={{ padding: '10px', border: '1px solid #ccc' }}>Источник</th>
          <th style={{ padding: '10px', border: '1px solid #ccc' }}>Категория</th>
          <th style={{ padding: '10px', border: '1px solid #ccc' }}>Статус</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td style={{ padding: '10px', border: '1px solid #ccc' }}>{item.title}</td>
            <td style={{ padding: '10px', border: '1px solid #ccc' }}>{item.source}</td>
            <td style={{ padding: '10px', border: '1px solid #ccc' }}>{item.category}</td>
            <td style={{ padding: '10px', border: '1px solid #ccc' }}>{item.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}