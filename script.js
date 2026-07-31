const decrease = document.getElementById("decreaseBtn");
const reset = document.getElementById("resetBtn");
const increase = document.getElementById("increaseBtn");
const countLabel = document.getElementById("count");

let count = 0

increase.onclick = function () {
    count++;
    countLabel.textContent = count;
}

decrease.onclick = function () {
    count--;
    countLabel.textContent = count;
}

reset.onclick = function () {
    count=0;
    countLabel.textContent = count;
}


let click = document.getElementById("generate");
let display = document.getElementById("myh3")
let randomNum;
let max;
let min;


click.onclick = function () {
    max = Number(document.getElementById("maxInput").value);
    min = Number(document.getElementById("minInput").value);
    if (min > max){
        window.alert(` Invalid Input!
            Make sure that lower bound do not exceed upper bound!`)
    }
    else {
        randomNum = Math.floor(Math.random() * (max - min)) + min
        display.textContent = randomNum;}
 

}



let check = document.getElementById("check");
let ans = document.getElementById("myh4");

check.onclick = function () {
    let age = document.getElementById("age").value;
    
    if (age > 100) {
        ans.textContent = "You are too old to have license!";
        
    }
    else if (age == 0) {
        ans.textContent = "You too child! You are just born!";
    }
    else if (age < 0) {
       ans.textContent="Age can't be negative"
    }
    else if (age >= 16) {
        ans.textContent="You are old enough to drive";
    
    }
 
    else {
        ans.textContent = "You must be 16+ to have a license!";
    }

    
}



