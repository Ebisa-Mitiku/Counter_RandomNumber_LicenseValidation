let myCheckBox = document.getElementById("myCheckBox")
let myVisaBtn = document.getElementById("myVisaBtn")
let myMasterCardBtn = document.getElementById("myMasterCardBtn")
let myPaypalBtn = document.getElementById("myPaypalBtn")
let mySubmit = document.getElementById("mySubmit")
let subscribeResult = document.getElementById("subscribeResult")
let paymentResult = document.getElementById("paymentResult")

mySubmit.onclick = function(){
    if (myCheckBox.checked) {
        subscribeResult.textContent = "Your are subscribed";
    }
    else {
         subscribeResult.textContent = "Your  NOT subscribed";
        
    }
    if (myVisaBtn.checked) {
         paymentResult.textContent = "Your are paying with Visa!";
    }
    else if (myMasterCardBtn.checked) {
         paymentResult.textContent = "Your are paying with Mastercard!";
    }
    else if (myPaypalBtn.checked) {
         paymentResult.textContent = "Your are paying with Paypal!";
    }
    else {
         paymentResult.textContent = "Your must select payment method!";
    }
 }


