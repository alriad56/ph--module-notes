 //15_6 Different ways to use loop

for(let i=1;i<10;i++){
    if( i%2 ===0){
        console.log(i)
    }
}
    
for(let i=1;i<10;i++){
    if( i%2 ===1){
        console.log(i)
    }

}

let total = 0;
for( let n =1;n<20;n++){
    if(n%3 ===0){
    console.log(n);
        total += n;
        console.log("total",total); 
    }
    
}

//15_7 When to use a break and continue
for(i=0;i<=10;i++){
    console.log(i);
    if(i>10){
        break;
    
    }
}

let n1 = 0;
while(n1 < 20) {
    console.log(n1);
    if(n1 > 14) {
        break;
    }
    n1++;
}

//15_5-4 Add/remove elements from arrays using push, pop shift & unshift

const numbers = [3,53,74,35,23];
console.log(numbers);
numbers.push(50);
console.log(numbers)

const numbers2 = [3,53,74,35,23,45];
console.log(numbers2);
numbers2.pop();
console.log(numbers2)

const numbers3 = [3,53,74,35,23,45];
console.log(numbers3);
numbers3.shift();
console.log(numbers3)
//to add at the begining
const numbers4 = [3,53,74,35,23,45];
console.log(numbers4);
numbers4.unshift(100);
console.log(numbers4)



//15_5-5 All about basic array methods, isArray

const friends = ['Riad','Mubin','Amir']
console.log(friends.includes("Riad"))
if(friends.includes("Nafi")){
    console.log("Exist")
}
else {
    console.log("Not exist")
}
console.log(friends.indexOf("Mubin"))

console.log(Array.isArray(friends))

//16_1 Introduction to string and string vs array

const array = [54,56,64,87,26]
array [1] = 11
console.log(array)
console.log(array.length)
console.log(array[2])

const capital = "Dhaka"
console.log(capital.length)
console.log(capital[2])



//16_2 String Comparison lowercase uppercase and trip

const school = "Uhsc";
console.log(school.toLowerCase())
console.log(school.toUpperCase())

//16_3 String Slice, Join, Concat and includes

const address = 'Barisal'
const part = address.slice(2,3)
console.log(part)

const test2 = ["ths is for slice"];
console.log(test2[0].split(' ').join(' | '));
const first = "Al";
const second = "Riad"
const nam = first + " " + second;
console.log(nam)

const nam1 = "All";
const nam2 = "Riad";
const finalNam = nam1.concat(" ").concat(nam2);
console.log(finalNam)

console.log(nam2.includes('d'))
 
//16_4 Reverse a String in Three different ways

const sentence = "I am riad";

let reverse = ""
for(const letter of sentence){
    reverse = letter + reverse;
    
}
console.log(reverse)

//19-1 What are function and function syntax


function amarNam(){
    console.log("Riad")
}

amarNam();

//19-3 Function parameter, handle multiple parameters

function math(number){
    const borgo = number*number;
    console.log(borgo)
}

math(3);

console.log("-----------------")

function add(num1,num2){
 const sum = num1+num2;
 console.log("sum = ",sum)
}

add( 3,3)

//19-4 How Function works and argument vs parameters

function difference(uniNum1,uniNum2){
    const diff = uniNum1 - uniNum2;
    console.log(uniNum1,uniNum2,'difference is',diff);
}

const fatherAge = 58;
const myAge = 23;
difference(fatherAge,myAge)

//19-5 Function return and set return value to a variable

function double(digit){
    const result = digit *2;
    return result;
}

const finalResult = double(10);
console.log(finalResult);

//19-6 Recap and conditional return of odd and even

function isEven(number){
    if(number %2 == 0){
        return true;
    }
    else{
        return false
    }
}
console.log(isEven(2));

console.log(isOdd(8));

function isOdd(number2){
    if( number2 %2 == 1){
        return true;
    }
    return false;
}

//19-7 Different types of parameters for a function
