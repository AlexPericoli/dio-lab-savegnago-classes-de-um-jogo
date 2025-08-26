class Hero {
  constructor(name, gender, hclass, power) {
    this.name = name;
    this.gender = gender;
    this.hclass = hclass;
    this.power = power;
  }

  logPower() {
    console.log(
      `O herói ${this.name} possui a classe ${this.hclass} e tem poder de ${this.power} pontos.`
    );
  }
}

class HeroesFight {
  constructor(hero1, hero2) {
    this.hero1 = hero1;
    this.hero2 = hero2;
  }

  fight() {
    const fightResult =
      this.hero1.power > this.hero2.power ? this.hero1.name : this.hero2.name;
    console.log(this.hero1);
    console.log(this.hero2);
    console.log("-------------------------");
    console.log(`O vencedor do duelo é: ${fightResult}`);
  }
}

const Wolverine = new Hero("Wolverine", "M", "warrior", "19");
const Vampira = new Hero("Vampira", "F", "sorcerer", "17");
const Fight1 = new HeroesFight(Wolverine, Vampira);

Wolverine.logPower();
Fight1.fight();
