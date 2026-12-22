export const dictionary = {
  noAlivePlayers: 'На поле нет живых бойцов.',
  round: (number, count) => `\nРаунд ${number}. Осталось бойцов: ${count}.`,
  winner: (name, life) => `Победитель – ${name}. Осталось здоровья: ${life.toFixed(1)}.`,

  turn: (name, weapon, target) => `Ходит ${name}. Оружие: ${weapon}. Цель: ${target}.`,
  move: (name, from, to) => `${name} идёт с клетки ${from} на ${to}.`,
  changeWeapon: (name, oldWeapon, newWeapon) => `${name} меняет оружие «${oldWeapon}» на «${newWeapon}».`,

  block: (name, durability) => `${name} блокирует удар. Прочность оружия ${durability.toFixed(1)}.`,
  dodge: name => `${name} уходит от удара.`,
  spendMagic: (name, amount) => `${name} расходует ${amount.toFixed(1)} маны.`,
  defeat: name => `${name} покидает поле боя.`,
  loseLife: (name, loss, life) => `${name} теряет ${loss.toFixed(1)} здоровья. Осталось ${life.toFixed(1)}.`,

  outOfRange: (distance, range) => `До цели ${distance} кл., дальность оружия ${range} кл.`,
  closeHit: (name, position) => `Удар в упор! ${name} отлетает на клетку ${position}.`,

  columns: {
    name: 'Имя',
    description: 'Класс',
    position: 'Позиция',
    life: 'Здоровье',
    magic: 'Мана',
    weapon: 'Оружие'
  },

  classes: {
    player: 'Игрок',
    warrior: 'Воин',
    dwarf: 'Гном',
    mage: 'Маг',
    demiurge: 'Демиург',
    archer: 'Лучник',
    crossbowman: 'Арбалетчик'
  },

  weapons: {
    arm: 'Рука',
    knife: 'Нож',
    sword: 'Меч',
    axe: 'Секира',
    bow: 'Лук',
    longBow: 'Длинный лук',
    staff: 'Посох',
    stormStaff: 'Посох Бури'
  }
};
