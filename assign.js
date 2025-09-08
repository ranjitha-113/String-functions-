const strlen = document.getElementById("Length")


function findLength()
{
    let str = document.getElementById("text").value
    let length = str.length
    strlen.innerText= "Length: " + length
}





const strUpperCase = document.getElementById("Uppercase")

function upperCase() 
{
    let str = document.getElementById("text").value 
    let upper = str.toUpperCase();
    document.getElementById("Uppercase").innerText = "Uppercase: " + upper
}



const strLowerCase = document.getElementById("Lowercase")

function lowerCase()
{
    let str = document.getElementById("text").value
    let lower = str.toLowerCase();
    document.getElementById("Lowercase").innerText = "Lowercase: " + lower
}



const strMiddleCharacter = document.getElementById("Middlecharacter")

function middleCharacter() 
{
    let str = document.getElementById("text").value
    let length = str.length

    if (length == 0)
    {
        strMiddleCharacter.innerText = "Middlecharacter:"
        return
    }

    let middle = Math.floor(length / 2)

    if (length % 2 === 0) 
    {
        strMiddleCharacter.innerText = "Middlecharacter: " + str[middle - 1] + str[middle]
    } 
    else 
    {
        strMiddleCharacter.innerText = "Middlecharacter: " + str[middle]
    }
}




const strtotalWords = document.getElementById("Totalwords")

function totalWords() 
{
    let str = document.getElementById("text").value
    let words

    if (str !== "") 
    {
        words=1
        for (let i = 0; i < str.length; i++) 
        {
            if (str[i] === " ") 
            {
                words++; 
            }
        }
        strtotalWords.innerText = "Totalwords: " + words;
    }  
}




const strVowelCount = document.getElementById("Vowelcount")
const strConsonantCount = document.getElementById("Consonants")


function VowelCountAndConsonantCount()
{
    let str = document.getElementById("text").value
    let count = 0
    let consonant = 0

    for (let i=0;i<str.length;i++) 
    {
        let char = str[i]
        if (char == "a" || char == "e" || char == "i" || char == "o" || char == "u") 
        {
            count++
        }
        else if(char >= "a" && char <= "z") 
        {
            consonant++
        }
        strVowelCount.innerText = "Vowelcount: " + count
        strConsonantCount.innerText = "Consonantcount: " + consonant
    }
}


const strCamelCase = document.getElementById("camelCase")

function camelCase() 
{
    let str = document.getElementById("text").value
    let camel = ""
    
    for (let i=0;i<str.length;i++) 
    {
        if (str[i] == " ") 
        {
            i++;
            if (i<str.length) 
            {
                camel = camel + str[i].toUpperCase()
            }
        } 
        else 
        {
           camel = camel + str[i]
        }
    }

    strCamelCase.innerText = "camelCase: " + camel
}


