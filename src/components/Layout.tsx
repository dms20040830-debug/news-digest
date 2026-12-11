import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Шапка с меню */}
      <header style={{ background: '#282c34', padding: '15px 20px', display: 'flex', gap: '20px' }}>
        <strong style={{ color: 'white', fontSize: '20px', marginRight: 'auto' }}>Новостной дайджест</strong>
        <nav style={{ display: 'flex', gap: '15px' }}>
          <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#61dafb' : 'white', textDecoration: 'none' })}>Главная</NavLink>
          <NavLink to="/news" style={({ isActive }) => ({ color: isActive ? '#61dafb' : 'white', textDecoration: 'none' })}>Все новости</NavLink>
          <NavLink to="/news/new" style={({ isActive }) => ({ color: isActive ? '#61dafb' : 'white', textDecoration: 'none' })}>Добавить</NavLink>
          <NavLink to="/analytics" style={({ isActive }) => ({ color: isActive ? '#61dafb' : 'white', textDecoration: 'none' })}>Аналитика</NavLink>
          <NavLink to="/saved" style={({ isActive }) => ({ color: isActive ? '#61dafb' : 'white', textDecoration: 'none' })}>Сохраненное</NavLink>
          
          <NavLink to="/parking" style={({ isActive }) => ({ color: isActive ? '#61dafb' : 'white', textDecoration: 'none' })}>Парковка</NavLink>
          <NavLink to="/parking" style={({ isActive }) => ({ color: isActive ? '#61dafb' : 'white', textDecoration: 'none' })}>Парковка</NavLink>
        </nav>
      </header>

      {/* Здесь будет отображаться текущая страница */}
      <main style={{ flex: 1, padding: '20px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </main>

      <footer style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
        © 2026 Новостной дайджест
      </footer>
    </div>
  );
}