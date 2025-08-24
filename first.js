 
//Notes from module//

var myname = "Riad";
console.log(typeof myname);


var orange = 20;
var mango = 30;
console.log(orange + mango);

let pen = parseInt("40.464");
console.log(pen);

let pen2 = parseFloat("60.889");
console.log(pen2);

//14_4 If else conditions
var rimi = 20;
var riad = 30;

if(rimi>riad){
    console.log("rimi is older");
}
else {
    console.log("Riad is older");
}

if(50>20){
    console.log("I'm bigger");
}
else {
    console.log("You are not bigger");
}


var salary = 40000;
var business = 50000 ;
 
if(salary > 60000 && business > 40000){
    console.log("perfect");
}
else {
    console.log("Skip");
}

if(salary > 30000 && business > 40000){
    console.log("perfect");
}
else {
    console.log("Skip");
}

if(salary > 60000 || business > 40000){
    console.log("perfect");
}
else {
    console.log("Skip");
}



//14_6 Multi level If-else if-else condition

const price = 5000;
if (price > 6000){
    const discount = price * 10 / 100;
     const payAmount = price - discount;
    console.log(payAmount);
}
else if (price > 2000){
    const discount = price* 5 /100;
    const payAmount = price - discount;
    console.log(payAmount);
}
else{
    console.log(price);
}


//15_1  What is a Loop, explore for loop

const fruits = ["Mango","JackFruit","Banana"];
for(const fruit of fruits){
    console.log(fruit)
}

//15_2 Introduction to While Loop
let num = 5;
while(num<10){
    console.log("looping",num);
    num++;
}

var num2 = 1;
var sum = 0;
while( num2 <= 10){
    sum += num2;
    console.log(sum);
    num2++;
}

var num3 = 1;

while( num3 <= 10){
    
    if( num3 %2=== 0){
        console.log( "even number :",num3);
        
    }
    num3++;
    }
    //15_4 Introduction to For Loop
   for(  var num4 = 0; num4 <=10; num4++){
    console.log('for loop :',num4);
   }

//15_5 Problem solving with For Loop

for(let i=20; i>=10;i--){
    console.log(i);
    
}


