const flag=true



console.log("Printing if else block")
if(!flag){
    console.log("condiiton satisfied")
}
else{
    console.log("Condiiton not satisfied")
}



console.log("Printing While loop")
let i=1
while(i<=10){
    console.log(i)
    i++
}


console.log("Printing For loop")
for(let i=0;i<10;i++){
    console.log(i)
}



// from 1 to 10 , give me common multiple values 
for(let i=0;i<100;i++){
    if (i%2==0 || i%5==0){
        console.log(i)
    }
    if (i==30){break;}
    else{continue;}
}