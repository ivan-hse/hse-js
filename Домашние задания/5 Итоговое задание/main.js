import { dictionary } from './src/dictionary.js';
import {
  Archer,
  Crossbowman,
  Demiurge,
  Dwarf,
  Mage,
  Warrior
} from './src/players.js';
import { play } from './src/battle.js';

const players = [
  new Archer(1, 'Леголас'),
  new Dwarf(4, 'Торин'),
  new Mage(5, 'Гендальф'),
  new Warrior(7, 'Арагорн'),
  new Demiurge(9, 'Саруман'),
  new Crossbowman(12, 'Элронд')
];

console.table(players.map(player => ({
  [dictionary.columns.name]: player.name,
  [dictionary.columns.description]: player.description,
  [dictionary.columns.position]: player.position,
  [dictionary.columns.life]: player.life,
  [dictionary.columns.magic]: player.magic,
  [dictionary.columns.weapon]: player.weapon.name
})));

play(players);
