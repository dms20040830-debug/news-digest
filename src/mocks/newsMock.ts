import type { NewsItem } from '../types/news';
import { mockNews } from '../mockNews'; // импортируем твои данные из ЛР1

export function fetchNewsMock(): Promise<NewsItem[]> {
  return new Promise((resolve) => {
    // Имитируем задержку сервера в 800 миллисекунд
    setTimeout(() => {
      resolve(mockNews);
    }, 800);
  });
}