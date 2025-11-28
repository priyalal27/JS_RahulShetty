const P=require('/.classes.js')

class Pet extends person{


        constructor(firstName,lastName){
            super(firstName,lastName)
        }

}



let pee=new Pet('sam','jack')
pee.fullName()
