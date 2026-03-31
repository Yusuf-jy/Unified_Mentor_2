import { auth } from "./firebase.js";
import { RecaptchaVerifier, signInWithPhoneNumber } 
from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

let confirmationResult;

// Setup Recaptcha
function setupRecaptcha() {
  window.recaptchaVerifier = new RecaptchaVerifier(
    auth,
    "recaptcha-container",
    {
      size: "normal",
      callback: () => {
        console.log("Recaptcha Verified");
      }
    }
  );
}


// Send OTP
window.sendOTP = async function () {

  const phoneNumber = document.getElementById("phone").value;

  try {
    setupRecaptcha();

    await window.recaptchaVerifier.render();

    confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumber,
      window.recaptchaVerifier
    );

    document.getElementById("message").innerText = "OTP Sent Successfully!";

  } catch (error) {
    console.error(error); // IMPORTANT
    document.getElementById("message").innerText = error.message;
  }
};


// Verify OTP
window.verifyOTP = async function () {

  const code = document.getElementById("otp").value;

  try {
    await confirmationResult.confirm(code);
    document.getElementById("message").innerText = "Phone Verified! Order Confirmed 🎉";

    confirmOrder();

  } catch (error) {
    document.getElementById("message").innerText = "Invalid OTP!";
  }
};

// Your order confirmation logic
function confirmOrder(){
   console.log("Order Confirmed");
}