const inputParaElmt = document.getElementById("inputPara")
const resultElmt = document.getElementById("result")


function toCapitalize(){
    const str = inputParaElmt.value

    resultElmt.textContent = str.toUpperCase()
}
function toSmallCase(){
    const str = inputParaElmt.value
    resultElmt.textContent = str.toLowerCase()
}
function countSpaces(){
    const str = inputParaElmt.value
    let spacesInStr = 0
    const len = str.length
    for(let i=0; i<len; i++){
        if(str.charAt(i) == "\u0020"){ 
            spacesInStr++
        }
    }
    resultElmt.textContent = spacesInStr
}
function replaceSpaceWithHyphen(){
    const str = inputParaElmt.value
    newStrArray = str.split(" ")
    newStr = newStrArray.join("-")
    resultElmt.textContent = newStr
}
function countLines(){
    const str = inputParaElmt.value
    let countOfLines = 0
    const len = str.length
    for(let i= 0; i<len ;i++){
        if(str.charAt(i) == "\n"){
            countOfLines++
        }
    }
    resultElmt.textContent = countOfLines + 1
}

function countVowels(){
    const str = inputParaElmt.value
    let vowelCount = 0
    const vowels = "aeiouAEIOU"

    len = str.length
    for(let i=0; i<len;i++){
        if(vowels.includes(str.charAt(i))){
            vowelCount++
        }
    }
    resultElmt.textContent = vowelCount
}

function countConsonents(){
    const str = inputParaElmt.value
    consonents  = "bcdfghjklmnpqrstvwxyzBCDEFGHJKLMNPQRSTVWXYZ"
    let consonentsCount = 0
    len = str.length
    for(let i=0; i<len;i++){
        if(consonents.includes(str.charAt(i))){
            consonentsCount++
        }
    }
    resultElmt.textContent = consonentsCount
}
