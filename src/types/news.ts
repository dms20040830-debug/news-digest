export type NewsStatus = 'Непрочитано' | 'Прочитано' | 'Сохранено';
export type NewsCategory = 'Технологии' | 'Наука' | 'Политика' | 'Спорт' | 'Культура';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: NewsCategory;
  publishedAt: string;
  readTimeMinutes: number;
  status: NewsStatus;
  isFavorite: boolean;
  url: string;
}