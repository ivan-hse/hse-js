import { dictionary } from './dictionary.js';

export class Weapon {
  constructor(name, attack, durability, range = 1) {
    this.name = name;
    this.attack = attack;
    this.range = range;
    this.durability = durability;
    this.initDurability = durability;
  }

  canReach(distance) {
    return distance <= this.range;
  }

  takeDamage(damage) {
    if (!Number.isFinite(this.durability)) {
      return;
    }

    const wear = Math.min(damage, this.durability);
    this.durability -= wear;
  }

  isBroken() {
    return this.durability <= 0;
  }

  getDamage() {
    if (this.isBroken()) {
      return 0;
    }

    const fullPowerThreshold = this.initDurability * 0.3;
    return this.durability < fullPowerThreshold ? this.attack / 2 : this.attack;
  }
}

export class Arm extends Weapon {
  constructor() {
    super(dictionary.weapons.arm, 1, Infinity);
  }
}

export class Knife extends Weapon {
  constructor() {
    super(dictionary.weapons.knife, 5, 300);
  }
}

export class Sword extends Weapon {
  constructor(name = dictionary.weapons.sword, attack = 25, durability = 500) {
    super(name, attack, durability);
  }
}

export class Axe extends Sword {
  constructor() {
    super(dictionary.weapons.axe, 27, 800);
  }
}

export class Bow extends Weapon {
  constructor(name = dictionary.weapons.bow, attack = 10, range = 3) {
    super(name, attack, 200, range);
  }
}

export class LongBow extends Bow {
  constructor() {
    super(dictionary.weapons.longBow, 15, 4);
  }
}

export class Staff extends Weapon {
  constructor(name = dictionary.weapons.staff, attack = 8, range = 2) {
    super(name, attack, 300, range);
  }
}

export class StormStaff extends Staff {
  constructor() {
    super(dictionary.weapons.stormStaff, 10, 3);
  }
}
