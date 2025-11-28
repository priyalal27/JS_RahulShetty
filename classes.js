// For ES Modules
export class person {
    age = 25;

    // getter function 
    get location() {
        return "India";
    }

    // constructor 
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    // method
    fullname() {
        return this.firstName + this.lastName;
    }
}



// print age 
let p = new person('Priya','Lal')
console.log(p.age)
console.log(p.location)
console.log(p.fullname())