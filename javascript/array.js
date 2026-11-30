student1 = "Yash"
student2 = "Om"
student3 = "Abhi"

// student = []
// student = new Array()
students = ["Yash", "Om", "Abhi"]
console.log(typeof(students))
// emp = [1001, "Om", "Sharma", 1001, "2026-11-07"]

// students iterate 

// emp iterate 
// emp[0] id or sal 

console.log(students[0])
console.log(students.length)
console.log(students[students.length-1])

fruits = ["Apple", "Banana", "Mango"]
console.log(fruits)

// fruits[7] = "Orange" // X
// console.log(fruits)

fruits.push("Orange")
console.log(fruits)
fruits.unshift("Blueberry")
console.log(fruits)

fruits.splice(1, 1, "Strawberry", "Pineapple")
console.log(fruits)

fruits.pop()
console.log(fruits)
fruits.shift()
console.log(fruits)

subFruit = fruits.slice(0, 2)
console.log(subFruit)
len = fruits.length
for(let i = 0; i<len; i++){
    console.log(i)
    console.log(fruits[i].toUpperCase())
}
//for of() //value element
//for in() // index
console.log("==================")
for (f of fruits){
    console.log(f)
}
for (index in fruits){
    console.log(index)
    console.log(fruits[index])
}

// indexOf()
    indexBanana = fruits.indexOf("Banana")
    console.log(indexBanana)
    indexApple = fruits.indexOf("Apple")
    console.log(indexApple) //return -1 

// includes()

    isBanana = fruits.includes("Banana")
    console.log(isBanana)
    isApple = fruits.includes("Apple")
    console.log(isApple)

// sort()
    console.log(fruits.sort())
    numArray = [3, 6, 7, 4,1, 76, 54]
    console.log(numArray.sort())

    // find greatest from given array 


    // linear method  
    // O(n)

    // binary 
    // dive
    // O(log n) 

    // bubble sort 


 // 1. find greatest from given array 
 num = [3, 6, 7, 4,1, 76, 54]
 greatestNum = num.sort()[num.length-1]
 console.log(greatestNum)


// 2. addition of all numbers in given array 
sum = 0
for(let i= 0; i<num.length; i++){
    sum += num[i]
}
console.log(sum)

// 3. find addition all element but subtract 5 from element 
// if it is less than 5 make it ZERO
sum1 = 0
for(let i= 0; i<num.length; i++){
    if(! num[i]-5 < 5){
        sum1 += (num[i]-5)
    }
}
console.log(sum1)
// 4. create a new array of even numbers from given array
evenArray = []
for(let i= 0; i<num.length; i++){
    if(num[i] % 2 == 0){
       evenArray.push(num[i])
    }
}
console.log(evenArray)
// 5. create a new array of odd numbers from given array 
oddArray = []
for(let i= 0; i<num.length; i++){
    if(num[i] % 2 != 0){
       oddArray.push(num[i])
    }
}
console.log(oddArray)

// 6. check all numbers are even numbers if YES return true 
allEven = true
for(let i= 0; i<num.length; i++){
    if(num[i] % 2 != 0){
        allEven = false
        break
    }
}
console.log(allEven)


// concat()


// forEach()
// map()
// filter()
// findIndex()
// find()
// some()
// every()
// reduce()
