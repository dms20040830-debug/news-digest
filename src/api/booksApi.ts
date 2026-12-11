import { API_URL } from './config';

export interface Book {
  id: string;
  title: string;
  author: string;
}

// Добавили параметр signal
export async function getBooks(signal?: AbortSignal): Promise<Book[]> {
  const url = API_URL + '/books';
  const response = await fetch(url, { signal });
  
  if (!response.ok) {
    throw new Error('Ошибка при загрузке книг: ' + response.status);
  }

  const json = await response.json();
  
  return json.results.slice(0, 3).map((item: any) => ({
    id: String(item.id),
    title: item.title,
    author: item.authors && item.authors.length > 0 ? item.authors[0].name : 'Автор неизвестен',
  }));
}

// Эту функцию пока не трогаем, она для Задания 3
export async function getBookById(id: string): Promise<Book> {
  const url = API_URL + '/books/' + id;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error('Книга не найдена (статус: ' + response.status + ')');
  }

  const json = await response.json();
  
  return {
    id: String(json.id),
    title: json.title,
    author: json.authors && json.authors.length > 0 ? json.authors[0].name : 'Автор неизвестен',
  };
}