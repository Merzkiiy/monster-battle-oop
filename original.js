// Базова версія гри за умовами ЛР №15 (без класів).
const player = { name: 'Герой', health: 100, attackPower: 20 };
const monster = { name: 'Гоблін', health: 80, attackPower: 15 };
const inventory = ['меч', 'щит', "зілля здоров’я"];

function attack() {
  monster.health = Math.max(0, monster.health - player.attackPower);
  console.log(`${player.name} атакує: ${monster.name} (-${player.attackPower} HP)`);
  console.log(`${monster.name}: ${monster.health} HP`);
}

function monsterAttack() {
  player.health = Math.max(0, player.health - monster.attackPower);
  console.log(`${monster.name} атакує: ${player.name} (-${monster.attackPower} HP)`);
  console.log(`${player.name}: ${player.health} HP`);
}

function showStatus() {
  console.log(`${player.name}: ${player.health} HP`);
  console.log(`${monster.name}: ${monster.health} HP`);
}

console.log('Гра «Битва з монстром»');
showStatus();
console.log(`Інвентар: ${inventory.join(', ')}`);
let round = 1;
while (player.health > 0 && monster.health > 0) {
  console.log(`=== Раунд ${round} ===`);
  attack();
  if (monster.health > 0) monsterAttack();
  round++;
}
if (player.health > 0) {
  console.log('🏆 Перемога! Герой переміг монстра!');
} else {
  console.log('Поразка! Монстр переміг героя!');
}
