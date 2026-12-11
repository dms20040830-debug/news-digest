import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Страница не найдена (404)</h2>
      <p>Такой страницы не существует.</p>
      <Link to="/" style={{ color: 'blue', textDecoration: 'underline' }}>Вернуться на главную</Link>
    </div>
  );
}