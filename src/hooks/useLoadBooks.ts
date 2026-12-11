import { useState, useEffect } from 'react';
import { getBooks, type Book } from '../api/booksApi';

export function useLoadBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 1. Создаем контроллер
    const controller = new AbortController();

    getBooks(controller.signal)
      .then((data) => {
        setBooks(data);
        setIsLoading(false);
      })
      .catch((err) => {
        // 2. Если ошибка из-за отмены запроса, ничего не делаем
        if (err.name === 'AbortError') return;
        
        setError(err.message);
        setIsLoading(false);
      });

    // 3. Функция очистки: если компонент закрывается, отменяем запрос
    return () => {
      controller.abort();
    };
  }, []);

  return { books, isLoading, error };
}