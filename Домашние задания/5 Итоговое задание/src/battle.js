import { dictionary } from './dictionary.js';

function getAlivePlayers(players) {
  return players.filter(player => !player.isDead());
}

export function play(players) {
  let alivePlayers = getAlivePlayers(players);

  if (alivePlayers.length === 0) {
    console.log(dictionary.noAlivePlayers);
    return null;
  }

  for (let round = 1; alivePlayers.length > 1; round++) {
    console.log(dictionary.round(round, alivePlayers.length));
    const turnOrder = alivePlayers;

    for (const player of turnOrder) {
      if (player.isDead()) {
        continue;
      }

      player.turn(alivePlayers);
      alivePlayers = getAlivePlayers(alivePlayers);

      if (alivePlayers.length === 1) {
        break;
      }
    }
  }

  const [winner] = alivePlayers;
  console.log(dictionary.winner(winner.name, winner.life));

  return winner;
}
