import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { NewsListPage } from './pages/NewsListPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { NewsFormPage } from './pages/NewsFormPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SavedPage } from './pages/SavedPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ParkingSimulatorPage } from './pages/ParkingSimulatorPage';

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="news" element={<NewsListPage />} />
            <Route path="news/new" element={<NewsFormPage />} />
            <Route path="news/:id" element={<NewsDetailPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="saved" element={<SavedPage />} />
            
            {/* ВОТ ЗДЕСЬ ДОЛЖЕН БЫТЬ МАРШРУТ ПАРКОВКИ */}
            <Route path="parking" element={<ParkingSimulatorPage />} />
            
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;