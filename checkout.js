// ==========================
// Holly's Nail Atelier
// checkout.js
// ==========================

const form = document.getElementById("orderForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;

    if(name === "" || email === ""){
        alert("Please complete the required fields.");
        return;
    }

    alert(
`💖 Thank you for your order, ${name}!

Your custom nail request has been received.

This website is currently in demo mode, so payment has not been processed yet.

You'll be able to connect Stripe or PayPal later.`
    );

    form.reset();

});