/* Functions in JavaScript 

1. Simple Function 


2. Function with parameters 


3. Function with parameter with return keyword

4. Arrow function 


5. Arrow with parameter 


6. arrow function with parameter with return keyword

7. anounymous  function 


8. Self Invoked anounymous function

9. Callback function 

*/

function greet(){
    console.log("Welcome to JAVASCRIPT")
}
greet()

function Greeting(userName){
    console.log("Welcome", userName, "to Your JAVASCRIPT WORLD")
}
Greeting("YASH") 

function addition(n1,n2){
    // console.log(n1+n2)
    return n1+n2
}
sum4_6 = addition(4,6)
sum_10_20 = addition(10,20)
sum_100_900 = addition(100,900)
console.log(sum_100_900)

function division(n1,n2){
    if(n2 == 0){
        return "Cant divide by ZERO"
    }
    return n1/n2
}
result = division(90,10)
console.log(result)

const greetByArrow = () => console.log("Welcom to JS")
greetByArrow() 

const greetToUser = (uName) => console.log("Welcom", uName, "to JS")
greetToUser("Yash")

const CheckEvenOdd = (num) => {
    if(num % 2 == 0){
        console.log("Even number")
    }else{
        console.log("Odd number")
    }
}
CheckEvenOdd(65)
const EvenOdd = (num) => num % 2 == 0 ? "EVEN" : "ODD" 
check65 = EvenOdd(65)
const oddEven = (num) => {
    if(num % 2 == 0){
        return "EVEN"
    }else{
        return "ODD"
    }
}
check_65 = oddEven(65)

// callback function = function as a parameter 

// (function (){})()

(()=>{console.log("HELOLOLOLOLOL")})()