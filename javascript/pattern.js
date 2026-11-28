//Write a function printSquare(n) that prints a square of n x n asterisks.
//Example for n = 5:

function printSquare(n) {
    for (i = 1; i <= n; i++) {
        line = ''
        for (j = 1; j <= n; j++) {
            line += " *" // line = line+"*"
        }
        console.log(line)
    }
}
printSquare(5)
console.log("----------------------------")

// Write a function printTriangle(n) to print a right-angled triangle of height n.
// Example for n = 5
function printTriangle(n){
    for(let i=1; i<=n;i++){
        line = ''
        for(let j=1; j<=i; j++){
            line += " *"
        }
    console.log(line)
    }
}
printTriangle(5)
console.log("----------------------------")

// Write a function printInvertedTriangle(n) to print an inverted right-angled triangle of height n.
// Example for n = 5:

function printInvertedTriangle(n){
    for(let i=1; i<=n;i++){
        line = ''
        for(let j=n; j>=i; j--){
            line += " *"
        }
        console.log(line)
    }
}
printInvertedTriangle(5)

console.log("----------------------------")

function printPyramid(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}
//   n =5
// no               i    line    k   line         j    line 
// 1st ite of i     1.    ''     1    ' '
//                               2    '  '
//                               3    '   '
//                               4    '    '
//                               5
//                                                 1      '    * '
//                                                 2



// k <= n-i 3                                                
// 2nd ite of i     2.    ''     1    ' '
//                               2    '  '
//                               3.   '   '
//                               4
//                                                 1     '   * '
//                                                 2     '   * * '
//                                                 3
// k <= 2 
// 3rd ite i        3.    ''     1    ' '
//                               2    '  '
//                               3 
//                                                 1     '  * '
//                                                 2.    '  * * '
//                                                 3.    '  * * * '
//                                                 4


printPyramid(5)
// '    * '
// '   * * '
// '  * * * '
console.log("----------------------------")

function printDiamond(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
    for(let i=n-1;i>=1;i--){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}
printDiamond(5)