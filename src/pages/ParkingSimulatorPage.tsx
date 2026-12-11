import { useState, useEffect } from 'react';

interface ParkingSpot {
  id: number;
  isOccupied: boolean;
  timeLeft: number; // сколько секунд осталось
}

export function ParkingSimulatorPage() {
  // --- НАСТРОЙКИ ---
  const COST_PER_SPOT = 20; // руб/сек
  const INCOME_PER_CAR = 300; // руб
  const SPOT_CREATION_COST = 100; // руб
  
  // Состояния
  const [totalSpots, setTotalSpots] = useState(3); // начальное кол-во мест
  const [spots, setSpots] = useState<ParkingSpot[]>([]);
  const [servedCars, setServedCars] = useState(0);
  const [rejectedCars, setRejectedCars] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0); // общее время в секундах

  // Инициализация мест при изменении totalSpots
  useEffect(() => {
    setSpots((prev) => {
      const currentCount = prev.length;
      if (currentCount === totalSpots) return prev;
      
      if (currentCount < totalSpots) {
        // Добавляем новые места
        const newSpots = [...prev];
        for (let i = currentCount; i < totalSpots; i++) {
          newSpots.push({ id: i + 1, isOccupied: false, timeLeft: 0 });
        }
        return newSpots;
      } else {
        // Убираем лишние места (на случай уменьшения)
        return prev.slice(0, totalSpots);
      }
    });
  }, [totalSpots]);

  // Главный таймер (1 тик = 1 секунда)
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeElapsed((t) => t + 1);

      // 1. Уменьшаем время парковки у занятых мест
      setSpots((prevSpots) => {
        let justFreed = 0;
        const updatedSpots = prevSpots.map((spot) => {
          if (spot.isOccupied && spot.timeLeft > 0) {
            const newTimeLeft = spot.timeLeft - 1;
            if (newTimeLeft === 0) {
              justFreed++;
              return { ...spot, isOccupied: false, timeLeft: 0 };
            }
            return { ...spot, timeLeft: newTimeLeft };
          }
          return spot;
        });

        // Начисляем доход за только что уехавших
        if (justFreed > 0) {
          setServedCars((c) => c + justFreed);
        }

        // 2. Приезжает новая машина (каждую секунду)
        const freeSpotIndex = updatedSpots.findIndex((s) => !s.isOccupied);
        
        if (freeSpotIndex !== -1) {
          // Есть свободное место — паркуем
          const duration = Math.floor(Math.random() * 6) + 5; // 5-10 секунд
          updatedSpots[freeSpotIndex] = {
            ...updatedSpots[freeSpotIndex],
            isOccupied: true,
            timeLeft: duration,
          };
        } else {
          // Нет мест — отказ
          setRejectedCars((r) => r + 1);
        }

        return updatedSpots;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // --- РАСЧЕТЫ ---
  const occupiedCount = spots.filter((s) => s.isOccupied).length;
  const totalServed = servedCars;
  const totalRejected = rejectedCars;
  const totalRequests = totalServed + totalRejected;
  const loadPercent = totalRequests === 0 ? 0 : Math.round((totalServed / totalRequests) * 100);

  // Финансы
  const income = totalServed * INCOME_PER_CAR;
  // Затраты: создание мест (разово) + содержание (каждую секунду за все места)
  const creationCost = totalSpots * SPOT_CREATION_COST;
  const maintenanceCost = timeElapsed * totalSpots * COST_PER_SPOT;
  const totalCost = creationCost + maintenanceCost;
  const profit = income - totalCost;

  // Функция для сброса симуляции
  const resetSimulation = () => {
    setTotalSpots(3);
    setSpots([]);
    setServedCars(0);
    setRejectedCars(0);
    setTimeElapsed(0);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', color: 'white' }}>
      <h2>Симулятор парковки</h2>
      
      {/* Панель управления */}
      <div style={{ marginBottom: '20px', padding: '15px', background: '#333', borderRadius: '8px' }}>
        <p>Количество мест: <strong>{totalSpots}</strong></p>
        <button onClick={() => setTotalSpots((n) => n + 1)} style={{ marginRight: '10px' }}>Добавить место (+100 руб)</button>
        <button onClick={resetSimulation} style={{ background: 'red' }}>Сбросить симуляцию</button>
      </div>

      {/* Статистика */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '20px' }}>
        <div style={{ background: '#444', padding: '10px', borderRadius: '5px' }}>
          <div>Обслужено:</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{totalServed}</div>
        </div>
        <div style={{ background: '#444', padding: '10px', borderRadius: '5px' }}>
          <div>Отказов:</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'red' }}>{totalRejected}</div>
        </div>
        <div style={{ background: '#444', padding: '10px', borderRadius: '5px' }}>
          <div>Загруженность:</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'yellow' }}>{loadPercent}%</div>
        </div>
        <div style={{ background: '#444', padding: '10px', borderRadius: '5px' }}>
          <div>Время (сек):</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{timeElapsed}</div>
        </div>
      </div>

      {/* Финансы */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '20px', padding: '15px', background: '#222', borderRadius: '8px' }}>
        <div>
          <div>Доход:</div>
          <div style={{ fontSize: '20px', color: 'lightgreen' }}>{income} ₽</div>
        </div>
        <div>
          <div>Затраты:</div>
          <div style={{ fontSize: '20px', color: 'lightcoral' }}>{totalCost} ₽</div>
        </div>
        <div>
          <div>Чистая прибыль:</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: profit >= 0 ? 'lightgreen' : 'red' }}>{profit} ₽</div>
        </div>
      </div>

      {/* Список мест */}
      <h3>Парковочные места</h3>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {spots.map((spot) => (
          <div 
            key={spot.id}
            style={{
              width: '120px',
              padding: '15px',
              textAlign: 'center',
              borderRadius: '8px',
              background: spot.isOccupied ? '#8b0000' : '#006400', // Красный если занято, зеленый если свободно
              border: '2px solid #fff'
            }}
          >
            <div style={{ fontWeight: 'bold' }}>Место {spot.id}</div>
            {spot.isOccupied ? (
              <div style={{ marginTop: '5px' }}>Занято: {spot.timeLeft} сек</div>
            ) : (
              <div style={{ marginTop: '5px' }}>Свободно</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}