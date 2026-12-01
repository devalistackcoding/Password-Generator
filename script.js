const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const symbols = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let pwLength = document.getElementById("password-length");
let noSymbols = document.getElementById("symbols");
let noNumbers = document.getElementById("numbers");
let generateBtn = document.getElementById("generate-btn")

let result1El = document.getElementById("result1-el");
let result2El = document.getElementById("result2-el");

let errorMsg = document.querySelector(".error-container");
let errorBtn = document.querySelector(".error-btn");

function passwordGenerator(charrs, charrLength){
    let password = "";
    if(pwLength.value < 15)
    {
        for (let i = 0; i < charrLength; i++){
            let randomIndex = Math.floor(Math.random() * charrs.length);
            password += charrs[randomIndex];
        }
        return password;
    }else{
        errorMsg.style.display = "flex";
    }
}


generateBtn.addEventListener("click", function(){
    let pool = [...characters];
    let length = Number(pwLength.value) || 15;

    if(!noNumbers.checked){
        pool.push(...numbers);
    }

    if(!noSymbols.checked){
        pool.push(...symbols);
    }

    result1El.textContent = passwordGenerator(pool, length);
    result2El.textContent = passwordGenerator(pool, length);

})

errorBtn.addEventListener("click", function(){
    errorMsg.style.display = "none";
})