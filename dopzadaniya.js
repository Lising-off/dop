class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    eat() {
        console.log(`${this.name} eating`);
    }
    sleep() {
        console.log(`${this.name} sleeping`);
    }
}
class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, age);
        this.breed = breed;
    }
    eat() {
        console.log(`${this.name} (${this.breed}) eating bone`);
    }
    bark() {
        console.log(`${this.name}: Woof woof`);
    }
}
console.log('=== Task A ===');
const dogA = new Dog('Rex', 3, 'Shepherd');
dogA.eat();
dogA.bark();
dogA.sleep();
console.log('-----');

class Vehicle {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    show() {
        console.log(`Vehicle ${this.brand} ${this.model} ${this.year}`);
    }
}
class Auto extends Vehicle {
    constructor(brand, model, year, doors) {
        super(brand, model, year);
        this.doors = doors;
    }
    show() {
        console.log(`Auto ${this.brand} ${this.model} ${this.year} doors ${this.doors}`);
    }
}
console.log('=== Task B ===');
const auto = new Auto('Ford', 'Focus', 2020, 4);
auto.show();
console.log('-----');

class Human {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    say() {
        console.log(`Hi ${this.name} ${this.age}`);
    }
}
class Learner extends Human {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    say() {
        console.log(`Hi learner ${this.name} grade ${this.grade}`);
    }
}
class Trainer extends Human {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    say() {
        console.log(`Hi trainer ${this.name} subject ${this.subject}`);
    }
}
console.log('=== Task C ===');
const learner = new Learner('Ann', 19, 2);
const trainer = new Trainer('Sam', 38, 'History');
learner.say();
trainer.say();
console.log('-----');

console.log('=== Task D ===');
console.log('dog Animal?', dogA instanceof Animal);
console.log('dog Dog?', dogA instanceof Dog);
console.log('dog Object?', dogA instanceof Object);
console.log('auto Auto?', auto instanceof Auto);
console.log('auto Vehicle?', auto instanceof Vehicle);
console.log('learner Learner?', learner instanceof Learner);
console.log('learner Human?', learner instanceof Human);
const items = [dogA, auto, learner, trainer];
items.forEach(item => {
    if (item instanceof Animal) console.log(`${item.name} is animal`);
    if (item instanceof Vehicle) console.log(`${item.brand} is vehicle`);
    if (item instanceof Human) console.log(`${item.name} is human`);
});
console.log('-----');

class Being {
    constructor(name) {
        this.name = name;
    }
    sound() {
        console.log(`${this.name} sound`);
    }
}
class Warm extends Being {
    constructor(name, fur) {
        super(name);
        this.fur = fur;
    }
    sound() {
        console.log(`${this.name} warm sound`);
    }
}
class Dog2 extends Warm {
    constructor(name, breed) {
        super(name, true);
        this.breed = breed;
    }
    sound() {
        console.log(`${this.name} (${this.breed}) woof woof woof`);
    }
}
console.log('=== Task E ===');
const being = new Being('Thing');
const warm = new Warm('Warmth', true);
const dog2 = new Dog2('Rocky', 'Lab');
being.sound();
warm.sound();
dog2.sound();
console.log('dog2 Dog2?', dog2 instanceof Dog2);
console.log('dog2 Warm?', dog2 instanceof Warm);
console.log('dog2 Being?', dog2 instanceof Being);
console.log('-----');

console.log('=== Final Test ===');
const testDog = new Dog('Bim', 2, 'Beagle');
testDog.eat();
testDog.bark();
testDog.sleep();
const testAuto = new Auto('Nissan', 'Qashqai', 2021, 5);
testAuto.show();
const testLearner = new Learner('Max', 18, 1);
const testTrainer = new Trainer('Lena', 41, 'Biology');
testLearner.say();
testTrainer.say();
const testDog2 = new Dog2('Tuzik', 'Mixed');
testDog2.sound();
console.log('Fur?', testDog2.fur ? 'yes' : 'no');
console.log('=== Done ===');