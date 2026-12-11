import { useState, useEffect, useRef } from 'react';

export function ParkingSimulatorPage() {
  const SETTINGS = {
    spotsCount: 3, minParkTime: 5, maxParkTime: 10,
    spotCreationCost: 100, spotMaintenanceCost: 20, ratePerSecond: 40,
    maxQueueLength: 5, maxWaitTime: 10,
    normalDuration: 60, peakDuration: 30, normalInterval: 3, peakInterval: 1,
    totalDuration: 300, isPeakEnabled: true,
  };

  const [, forceRender] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const sim = useRef({
    time: 0,
    spots: Array(3).fill(null).map((_, i) => ({ id: i + 1, isOccupied: false, timeLeft: 0, totalTime: 0 })),
    queue: [] as any[],
    mode: 'normal' as 'normal' | 'peak',
    modeTimeLeft: 60,
    lastArrivalTime: 0,
    accepted: 0,
    completed: 0,
    rejected: 0,
    leftWait: 0,
    income: 0,
    totalWaitTime: 0,
    carsFromQueue: 0,
    maxQ: 0,
  });

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      const s = sim.current;
      
      s.time += 1;
      if (s.time >= SETTINGS.totalDuration) {
        setIsRunning(false);
        return;
      }

      // 1. Выезды и оплата
      s.spots.forEach(spot => {
        if (spot.isOccupied) {
          if (spot.timeLeft <= 1) {
            s.income += spot.totalTime * SETTINGS.ratePerSecond;
            s.completed++;
            spot.isOccupied = false;
            spot.timeLeft = 0;
            spot.totalTime = 0;
          } else {
            spot.timeLeft -= 1;
          }
        }
      });

      // 2. Заезд из очереди
      let freeIdx = s.spots.findIndex(sp => !sp.isOccupied);
      while (freeIdx !== -1 && s.queue.length > 0) {
        const car = s.queue.shift();
        const parkTime = Math.floor(Math.random() * 6) + 5;
        s.spots[freeIdx] = { ...s.spots[freeIdx], isOccupied: true, timeLeft: parkTime, totalTime: parkTime };
        s.accepted++;
        s.totalWaitTime += car.waitTime;
        s.carsFromQueue++;
        freeIdx = s.spots.findIndex(sp => !sp.isOccupied);
      }

      // 3. Уход из очереди
      s.queue = s.queue.filter(car => {
        if (car.waitTime >= SETTINGS.maxWaitTime) {
          s.leftWait++;
          return false;
        }
        car.waitTime += 1;
        return true;
      });

      // 4. Приезд новой машины
      const interval = s.mode === 'peak' ? SETTINGS.peakInterval : SETTINGS.normalInterval;
      if (s.time - s.lastArrivalTime >= interval) {
        s.lastArrivalTime = s.time;
        const freeSpot = s.spots.findIndex(sp => !sp.isOccupied);
        if (freeSpot !== -1) {
          const parkTime = Math.floor(Math.random() * 6) + 5;
          s.spots[freeSpot] = { ...s.spots[freeSpot], isOccupied: true, timeLeft: parkTime, totalTime: parkTime };
          s.accepted++;
        } else {
          if (s.queue.length < SETTINGS.maxQueueLength) {
            s.queue.push({ id: Date.now() + Math.random(), waitTime: 0 });
            s.maxQ = Math.max(s.maxQ, s.queue.length);
          } else {
            s.rejected++;
          }
        }
      }

      // 5. Смена режима (часы пик)
      if (SETTINGS.isPeakEnabled) {
        s.modeTimeLeft -= 1;
        if (s.modeTimeLeft <= 0) {
          if (s.mode === 'normal') {
            s.mode = 'peak';
            s.modeTimeLeft = SETTINGS.peakDuration;
          } else {
            s.mode = 'normal';
            s.modeTimeLeft = SETTINGS.normalDuration;
          }
        }
      }

      forceRender(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const s = sim.current;
  const totalCost = (SETTINGS.spotCreationCost * SETTINGS.spotsCount) + (SETTINGS.spotMaintenanceCost * SETTINGS.spotsCount * s.time);
  const profit = s.income - totalCost;
  const avgWait = s.carsFromQueue > 0 ? (s.totalWaitTime / s.carsFromQueue).toFixed(1) : 0;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', color: 'white' }}>
      <h2>Симулятор парковки (ЛР7)</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setIsRunning(!isRunning)} style={{ padding: '10px 20px', fontSize: '16px', background: isRunning ? 'red' : 'green', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {isRunning ? 'Пауза' : 'Запустить симуляцию'}
        </button>
        <span style={{ marginLeft: '20px' }}>Время: {s.time} сек</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '20px' }}>
        <div style={{ background: '#333', padding: '10px', borderRadius: '5px' }}>Режим: <strong>{s.mode === 'peak' ? 'Час пик' : 'Обычный'}</strong></div>
        <div style={{ background: '#333', padding: '10px', borderRadius: '5px' }}>Принято: <strong>{s.accepted}</strong></div>
        <div style={{ background: '#333', padding: '10px', borderRadius: '5px' }}>Завершили: <strong>{s.completed}</strong></div>
        <div style={{ background: '#333', padding: '10px', borderRadius: '5px' }}>Прибыль: <strong style={{ color: profit >= 0 ? 'lightgreen' : 'red' }}>{profit} ₽</strong></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '20px', background: '#222', padding: '15px', borderRadius: '8px' }}>
        <div>Доход: <strong style={{color: 'lightgreen'}}>{s.income} ₽</strong></div>
        <div>Затраты: <strong style={{color: 'lightcoral'}}>{totalCost} ₽</strong></div>
        <div>Среднее ожидание: <strong>{avgWait} сек</strong></div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Очередь ({s.queue.length}/{SETTINGS.maxQueueLength})</h3>
        {s.queue.length === 0 ? <p>Очередь пуста</p> : (
          <div style={{ display: 'flex', gap: '10px' }}>
            {s.queue.map((car, i) => (
              <div key={i} style={{ background: '#555', padding: '5px 10px', borderRadius: '5px' }}>
                Ждет: {car.waitTime} сек
              </div>
            ))}
          </div>
        )}
      </div>

      <h3>Места</h3>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {s.spots.map((spot) => (
          <div key={spot.id} style={{ width: '120px', padding: '15px', textAlign: 'center', borderRadius: '8px', background: spot.isOccupied ? '#8b0000' : '#006400', border: '2px solid #fff' }}>
            <div style={{ fontWeight: 'bold' }}>Место {spot.id}</div>
            {spot.isOccupied ? <div>Занято: {spot.timeLeft} сек</div> : <div>Свободно</div>}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        <div style={{ background: '#444', padding: '10px', borderRadius: '5px' }}>Отказы (въезд): <strong>{s.rejected}</strong></div>
        <div style={{ background: '#444', padding: '10px', borderRadius: '5px' }}>Ушли из очереди: <strong>{s.leftWait}</strong></div>
        <div style={{ background: '#444', padding: '10px', borderRadius: '5px' }}>Макс. очередь: <strong>{s.maxQ}</strong></div>
      </div>
    </div>
  );
}