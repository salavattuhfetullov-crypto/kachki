// Идентификаторы входят в сохранение игрока. Выдачу монет по ним ведёт игра.
function whole(value) {
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function medal(id, title, desc, icon, progress, goal, reward) {
  return { id, title, desc, icon, current: Math.min(whole(progress), goal), goal, reward };
}

export function medals(p = {}) {
  const stats = p ?? {};
  const counts = Array.isArray(stats.counts) ? stats.counts : [];
  const rebirth = whole(stats.rebirth);
  // При перерождении сила сбрасывается, но рубеж в 450 уже пройден.
  const peak = Math.max(whole(stats.power), whole(stats.best), rebirth ? 450 : 0);

  let mastered = 0;
  for (let i = 0; i < 4; i++) {
    if (whole(counts[i]) >= 50) mastered++;
  }

  return [
    medal('reps10', 'Счёт до десяти', 'Сделай 10 повторов.', 'dumbbell', stats.reps, 10, 6),
    medal('power25', 'Четвертак', 'Доведи силу до 25.', 'bolt', peak, 25, 4),
    medal('bells15', 'Обе в деле', 'Сделай 15 повторов с гантелями.', 'dumbbell', counts[0], 15, 5),
    medal('combo20', 'Метроном', 'Собери комбо ×20.', 'flame', stats.combo, 20, 6),
    medal('power90', 'Почти сотня', 'Доведи силу до 90.', 'bolt', peak, 90, 8),
    medal('bag20', 'Груша в пляс', 'Ударь по груше 20 раз.', 'boxing', counts[1], 20, 8),
    medal('duel1', 'До гонга', 'Заверши дуэль с любым счётом.', 'swords', stats.duels, 1, 10),
    medal('power200', 'Двойная сотня', 'Доведи силу до 200.', 'bolt', peak, 200, 12),
    medal('bench25', 'Гриф вверх', 'Сделай 25 жимов штанги.', 'dumbbell', counts[2], 25, 12),
    medal('squat30', 'Пятки в пол', 'Сделай 30 приседаний.', 'flame', counts[3], 30, 14),
    medal('power450', 'Заряд портала', 'Доведи силу до 450.', 'portal', peak, 450, 18),
    medal('rebirth1', 'Дубль два', 'Соверши первое перерождение.', 'crown', rebirth, 1, 25),
    medal('wins3', 'Три зарубки', 'Выиграй 3 дуэли.', 'swords', stats.wins, 3, 20),
    medal('earned500', 'Звон железа', 'Заработай 500 монет за повторы.', 'coin', stats.earned, 500, 25),
    medal('all50', 'Четыре по 50', 'По 50 повторов в каждом упражнении.', 'trophy', mastered, 4, 35),
  ];
}
