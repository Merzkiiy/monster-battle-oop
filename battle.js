// ООП-рефакторинг базової гри «Битва з монстром».
class Character {
  #health;
  constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
  }
  attack(target) {
    if (!this.isAlive() || !target.isAlive()) return;
    console.log(`${this.name} атакує: ${target.name} (-${this.attackPower} HP)`);
    target.takeDamage(this.attackPower);
    target.showStatus();
  }
  takeDamage(damage) {
    // Здоров'я змінюється тільки через метод класу.
    if (damage > 0) this.#health = Math.max(0, this.#health - damage);
  }
  showStatus() {
    console.log(`${this.name}: ${this.#health} HP`);
  }
  isAlive() {
    return this.#health > 0;
  }
}

class Player extends Character {
  constructor(name) {
    super(name, 100, 20);
    this.inventory = ['меч', 'щит', "зілля здоров’я"];
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

function runBattle(player, monster) {
  console.log('Гра «Битва з монстром»');
  player.showStatus();
  monster.showStatus();
  console.log(`Інвентар: ${player.inventory.join(', ')}`);
  let round = 1;
  while (player.isAlive() && monster.isAlive()) {
    console.log(`=== Раунд ${round} ===`);
    player.attack(monster);
    if (monster.isAlive()) monster.attack(player);
    round++;
  }
  if (player.isAlive()) {
    console.log('🏆 Перемога! Герой переміг монстра!');
    return true;
  }
  console.log('Поразка! Монстр переміг героя!');
  return false;
}

// При запуску з Node.js створюються два екземпляри класів.
if (require.main === module) {
  const player = new Player('Герой');
  const monster = new Monster('Гоблін');
  runBattle(player, monster);
}
module.exports = { Character, Player, Monster, runBattle };
