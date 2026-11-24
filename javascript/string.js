// Strings in Javascript
 

// 1. Creating and Initializing Strings 

const name = "Yash"
let company = 'Wisdom Sprouts'
const product_description = `asd sdfgh ghj. bn fghj
tyu bhnjk bnm, hjkl
dfghj rtyui
`
const msg = `WElcome ${name}`
console.log(typeof name)  // string

// 2. String Properties
console.log(company.length)

// 3. Accessing Characters
console.log(company[0]) 
console.log(company.charAt(7))

// 4. Concatenation

sName = "Rohit"
lName = "Sharma" 
full_Name = sName + " " + lName
console.log(full_Name)
fName = sName.concat(" ",lName)
console.log(fName)

// 5. Case Conversion 
console.log(full_Name.toUpperCase())
console.log(full_Name.toLowerCase())
console.log("--------Mahendra------------------")

user = 'mahendra'
console.log(user.charAt(0).toUpperCase().concat(user.slice(1))) 
console.log(user.charAt(0).toUpperCase()+user.substring(1, user.length))

console.log("--------------------------")
// 6. Searching Strings
// .indexOf(), .lastIndexOf(), .includes(), .startsWith(), .endsWith().
console.log(company.startsWith("W")) //true
console.log(company.startsWith("s"))  //false

console.log(company.endsWith("!!!!")) //false
console.log(company.endsWith("s")) //true
console.log("--------INCLUDES------------------")

console.log(company.includes("Wisdom")) //true
console.log(company.includes("training")) //false
console.log("--------IndexOf------------------")

console.log(company.indexOf("W")) // 0
console.log(company.indexOf("Wisdom"))  //0
console.log(company.indexOf("Sprouts")) //7
console.log(company.indexOf("zzzz"))

str = "Javascript is Fun! Fun and Easy to Learn Javascript"
console.log(str.indexOf("Fun")) // 14
console.log(str.lastIndexOf("Fun")) // 19

// 7. Extracting Substrings
// .slice(), .substring(), .substr()

console.log(str.slice(0,10))
console.log(str.substring(0,10))

// 1. accept single parameter in slice
// 2. accepts negetive parameter slice(-15, -10)
// 3. accepts parameter in sequence order substring(40, 35)

// 8. Trimming Strings
// .trim(), .trimStart(), .trimEnd()

uName = "             YASH                          "
console.log(uName.length)
console.log(uName.trim().length)
if(uName.trim().length == 0){
    console.log("Enter the value")
}


// 9. Replacing Substrings
// .replace() and .replaceAll().
str = "Javascript is Fun! Fun and Easy to Learn Javascript"
console.log(str.replace("Javascript", "ReactJS"))
console.log(str.replaceAll(/javascript/gi, "ReactJS"))


// 10. Splitting Strings
// .split()
numStr = "0123456789"
fruitsStr = "Apple,Banana,Orange,Mango"
console.log(numStr.split(""))
console.log(fruitsStr.split(","))

str1 = name
str2 = new String()


/* 1. reverse 
   2. check palindrom
   3.  count the number of vowels in
   4. 


*/