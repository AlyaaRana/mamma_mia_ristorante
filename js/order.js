document.addEventListener("DOMContentLoaded", function() {
    const orderForm = document.getElementById("orderForm");

    orderForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        
        let isValid = true;

        const nameInput = document.getElementById("inputName").value;
        const phoneInput = document.getElementById("inputPhone").value;
        const addressInput = document.getElementById("inputAddress").value;
        
        const errorName = document.getElementById("errorName");
        const errorPhone = document.getElementById("errorPhone");
        const errorAddress = document.getElementById("errorAddress");
        const errorService = document.getElementById("errorService");
        const errorPayment = document.getElementById("errorPayment");

        errorName.style.display = "none";
        errorPhone.style.display = "none";
        errorAddress.style.display = "none";
        errorService.style.display = "none";
        errorService.innerText = "";
        errorPayment.style.display = "none";
        errorPayment.innerText = "";

        if (nameInput.trim() === "") {
            errorName.style.display = "block";
            isValid = false;
        }

        let isPhoneValid = true;
        if (phoneInput.trim() === "") {
            isPhoneValid = false;
        } else if (phoneInput.length < 10) {
            isPhoneValid = false;
        } else {
            for (let i = 0; i < phoneInput.length; i++) {
                if (isNaN(phoneInput[i]) || phoneInput[i] === " ") {
                    isPhoneValid = false;
                    break;
                }
            }
        }

        if (!isPhoneValid) {
            errorPhone.style.display = "block";
            isValid = false;
        }

        if (addressInput.trim() === "") {
            errorAddress.style.display = "block";
            isValid = false;
        }

        const serviceOptions = document.getElementsByName("service");
        let isServiceSelected = false;
        for (let i = 0; i < serviceOptions.length; i++) {
            if (serviceOptions[i].checked) {
                isServiceSelected = true;
                break;
            }
        }
        
        if (!isServiceSelected) {
            errorService.innerText = "Please select Pick-up or Delivery option.";
            errorService.style.display = "block";
            isValid = false;
        }

        const paymentOptions = document.getElementsByName("payment");
        let isPaymentSelected = false;
        for (let i = 0; i < paymentOptions.length; i++) {
            if (paymentOptions[i].checked) {
                isPaymentSelected = true;
                break;
            }
        }
        
        if (!isPaymentSelected) {
            errorPayment.innerText = "Please select a payment method.";
            errorPayment.style.display = "block";
            isValid = false;
        }

        if (isValid) {
            alert("Order placed successfully! Grazie!");
            orderForm.reset();
        }
    });
});