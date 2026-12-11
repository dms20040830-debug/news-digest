import { API_URL } from './config';

export interface Book {
  id: string;
  title: string;
  author: string;
}

export async function getBooks(): Promise<Book[]> {
  const url = API_URL + '/books';
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    },
  });
  
  if (!response.ok) {
    throw new Error('Ошибка при загрузке книг: ' + response.status);
  }

  const json = await response.json();
  
  return json.results.slice(0, 3).map((item: any) => ({
    id: String(item.id),
    title: item.title,
    author: item.authors.length > 0 ? item.authors[0].name : 'Автор неизвестен',
  }));
}