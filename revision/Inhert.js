import { p } from './person.js';

class p2 extends p {
    constructor(city, name, age) {
        super(name, age);
        this.city = city;
    }

    added_Details() {
        return `${this.name} ${this.age} ${this.city}`;
    }
}

const child = new p2("Delhi", "Priya", 32);
console.log(child.added_Details());
