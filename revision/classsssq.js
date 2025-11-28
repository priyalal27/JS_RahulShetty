// Parent class
export class p {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    details() {
        return this.name + " " + this.age;
    }
}

let per1 = new p("Priya", 32);
console.log(per1.details()); // Output: Priya 32

