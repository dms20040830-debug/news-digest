import './App.css';
import { mockNews } from './mockNews';

const TOTAL = mockNews.length;
const UNREAD = mockNews.filter((n) => n.status === 'Непрочитано').length;
const READ = mockNews.filter((n) => n.status === 'Прочитано').length;
const SAVED = mockNews.filter((n) => n.status === 'Сохранено').length;
const READ_MINUTES = mockNews
  .filter((n) => n.status === 'Непрочитано')
  .reduce((sum, n) => sum + n.readTimeMinutes, 0);
const FAVORITES = mockNews.filter((n) => n.isFavorite);

export default function App() {
  return (
    <main className="app">
      <h1>Новостной дайджест</h1>
      <p className="subtitle">Личная лента новостей</p>

      <section className="stats">
        <div className="card"><span>{TOTAL}</span><small>всего</small></div>
        <div className="card"><span>{UNREAD}</span><small>непрочитано</small></div>
        <div className="card"><span>{READ}</span><small>прочитано</small></div>
        <div className="card"><span>{SAVED}</span><small>сохранено</small></div>
        <div className="card"><span>{READ_MINUTES} мин</span><small>время чтения</small></div>
      </section>

      <h2>Все новости</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Заголовок</th><th>Источник</th><th>Категория</th>
            <th>Дата</th><th>Время</th><th>Статус</th><th>★</th>
          </tr>
        </thead>
        <tbody>
          {mockNews.map((n) => (
            <tr key={n.id} style={{ borderBottom: '1px solid #ccc' }}>
              <td>{n.title}</td>
              <td>{n.source}</td>
              <td>{n.category}</td>
              <td>{n.publishedAt}</td>
              <td>{n.readTimeMinutes} мин</td>
              <td>{n.status}</td>
              <td>{n.isFavorite ? '★' : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Сохранено на потом</h2>
      <ul>
        {FAVORITES.map((n) => (
          <li key={n.id}>{n.title} — {n.source}</li>
        ))}
      </ul>
    </main>
  );
}