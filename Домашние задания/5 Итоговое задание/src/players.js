import { dictionary } from './dictionary.js';
import { Player } from './player.js';
import { Sword, Axe, Staff, StormStaff, Bow, LongBow } from './weapons.js';

export class Warrior extends Player {
  description = dictionary.classes.warrior;
  weapon = new Sword();
  maxLife = 120;
  life = this.maxLife;
  speed = 2;

  takeDamage(damage) {
    const canUseMagic = this.magic > 0 && this.life < this.maxLife / 2;

    if (canUseMagic && this.getLuck() > 0.8) {
      this.magic -= Math.min(this.magic, damage);
    } else {
      super.takeDamage(damage);
    }
  }
}

export class Dwarf extends Warrior {
  description = dictionary.classes.dwarf;
  weapon = new Axe();
  maxLife = 130;
  life = this.maxLife;
  attack = 15;
  luck = 20;
  hits = 0;

  takeDamage(damage) {
    this.hits += 1;
    const isSixthHit = this.hits % 6 === 0;

    if (isSixthHit && this.getLuck() > 0.5) {
      damage /= 2;
    }

    super.takeDamage(damage);
  }
}

export class Mage extends Player {
  description = dictionary.classes.mage;
  weapon = new Staff();
  life = 70;
  maxMagic = 100;
  magic = this.maxMagic;
  agility = 8;
  attack = 5;

  takeDamage(damage) {
    if (this.magic > this.maxMagic / 2) {
      this.magic -= 12;
      damage /= 2;
    }

    super.takeDamage(damage);
  }
}

export class Demiurge extends Mage {
  description = dictionary.classes.demiurge;
  weapon = new StormStaff();
  life = 80;
  maxMagic = 120;
  magic = this.maxMagic;
  attack = 6;
  luck = 12;

  getDamage(distance) {
    const baseDamage = super.getDamage(distance);
    const isDamageBoosted = baseDamage > 0 && this.magic > 0 && this.getLuck() > 0.6;
    return isDamageBoosted ? 1.5 * baseDamage : baseDamage;
  }
}

export class Archer extends Player {
  description = dictionary.classes.archer;
  weapon = new Bow();
  life = 80;
  magic = 35;
  agility = 10;
  attack = 5;

  getDamage(distance) {
    if (!this.weapon.canReach(distance)) {
      return 0;
    }

    const rangeCoefficient = (distance === 0 ? 1 : distance) / this.weapon.range;
    return this.getPower() * rangeCoefficient;
  }
}

export class Crossbowman extends Archer {
  description = dictionary.classes.crossbowman;
  weapon = new LongBow();
  life = 85;
  attack = 8;
  agility = 20;
  luck = 15;
}
