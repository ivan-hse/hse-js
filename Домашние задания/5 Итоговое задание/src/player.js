import { dictionary } from './dictionary.js';
import { Arm, Knife } from './weapons.js';

export class Player {
  description = dictionary.classes.player;
  life = 100;
  magic = 20;
  speed = 1;
  attack = 10;
  agility = 5;
  luck = 10;
  weapon = new Arm();

  constructor(position, name) {
    this.name = name;
    this.position = position;
  }

  getLuck() {
    const roll = Math.random() * 100;
    return (this.luck + roll) / 100;
  }

  getPower() {
    return (this.attack + this.weapon.getDamage()) * this.getLuck();
  }

  getDamage(distance) {
    if (!this.weapon.canReach(distance)) {
      return 0;
    }

    return this.getPower() / (distance === 0 ? 1 : distance);
  }

  takeDamage(damage) {
    this.life -= Math.min(this.life, damage);
  }

  isDead() {
    return this.life <= 0;
  }

  getStep(distance) {
    return Math.min(Math.abs(distance), this.speed);
  }

  moveLeft(distance) {
    this.position -= this.getStep(distance);
  }

  moveRight(distance) {
    this.position += this.getStep(distance);
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(-distance);
    } else {
      this.moveRight(distance);
    }
  }

  moveToEnemy(enemy) {
    const start = this.position;
    this.move(enemy.position - start);

    if (start !== this.position) {
      console.log(dictionary.move(this.name, start, this.position));
    }
  }

  isAttackBlocked() {
    const threshold = (100 - this.luck) / 100;
    return this.getLuck() > threshold;
  }

  dodged() {
    const evasion = this.agility + 3 * this.speed;
    return this.getLuck() > (100 - evasion) / 100;
  }

  checkWeapon() {
    if (this.weapon.isBroken()) {
      const replacement = this.weapon instanceof Knife ? new Arm() : new Knife();
      console.log(dictionary.changeWeapon(this.name, this.weapon.name, replacement.name));
      this.weapon = replacement;
    }
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      console.log(dictionary.block(this.name, this.weapon.durability));
      this.checkWeapon();
    } else if (this.dodged()) {
      console.log(dictionary.dodge(this.name));
    } else {
      const { life, magic } = this;
      this.takeDamage(damage);
      this.reportHit(life, magic);
    }
  }

  reportHit(life, magic) {
    if (magic > this.magic) {
      console.log(dictionary.spendMagic(this.name, magic - this.magic));
    }

    if (this.isDead()) {
      console.log(dictionary.defeat(this.name));
    } else if (life > this.life) {
      console.log(dictionary.loseLife(this.name, life - this.life, this.life));
    }
  }

  tryAttack(enemy) {
    this.checkWeapon();
    const distance = Math.abs(this.position - enemy.position);

    if (!this.weapon.canReach(distance)) {
      console.log(dictionary.outOfRange(distance, this.weapon.range));
      return;
    }

    const wear = this.getLuck() * 10;
    this.weapon.takeDamage(wear);
    const damage = this.getDamage(distance);

    if (distance === 0) {
      enemy.moveRight(1);
      console.log(dictionary.closeHit(enemy.name, enemy.position));
      enemy.takeAttack(2 * damage);
    } else {
      enemy.takeAttack(damage);
    }

    this.checkWeapon();
  }

  chooseEnemy(players) {
    const [first, ...others] = players.filter(player => player !== this && !player.isDead());

    return others.reduce((weakest, enemy) => {
      return enemy.life < weakest.life ? enemy : weakest;
    }, first);
  }

  turn(players) {
    if (this.isDead()) {
      return;
    }

    const target = this.chooseEnemy(players);

    if (!target) {
      return;
    }

    console.log(dictionary.turn(this.name, this.weapon.name, target.name));
    this.moveToEnemy(target);
    this.tryAttack(target);
  }
}
