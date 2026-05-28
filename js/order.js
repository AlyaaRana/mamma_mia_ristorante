document.addEventListener("DOMContentLoaded", function () {
    // Load and display cart items
    const checkoutItemsContainer = document.getElementById("checkoutItemsContainer");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutTotal = document.getElementById("checkoutTotal");
    
    let shoppingCart = JSON.parse(localStorage.getItem("mammaMiaCart")) || [];
    
    function displayCheckoutItems() {
        if (!checkoutItemsContainer) return;
        
        checkoutItemsContainer.innerHTML = "";
        let subtotal = 0;
        
        if (shoppingCart.length === 0) {
            checkoutItemsContainer.innerHTML = '<p class="checkout-empty">Your cart is empty.</p>';
            updateTotals(0);
            return;
        }
        
        shoppingCart.forEach(function (item) {
            // Parse price (remove "Rp. " and convert to number)
            const priceStr = item.price.replace("Rp. ", "").replace(/\./g, "");
            const priceNum = parseInt(priceStr) || 0;
            const itemTotal = priceNum * item.qty;
            subtotal += itemTotal;
            
            const checkoutItemHTML = [
                '<article class="checkout-item">',
                '  <img src="' + item.image + '" alt="' + item.name + '" class="checkout-item-img">',
                '  <div class="checkout-item-info">',
                '    <h4>' + item.name + '</h4>',
                '    <p class="checkout-price">' + item.price + ' <span class="checkout-qty-label">x' + item.qty + '</span></p>',
                '  </div>',
                '</article>'
            ].join("");
            
            checkoutItemsContainer.innerHTML += checkoutItemHTML;
        });
        
        updateTotals(subtotal);
    }
    
    function updateTotals(subtotal) {
        const deliveryFee = 5000;
        const total = subtotal + deliveryFee;
        
        // Format price to Rp format
        function formatPrice(num) {
            return "Rp. " + num.toLocaleString("id-ID");
        }
        
        if (checkoutSubtotal) {
            checkoutSubtotal.innerText = formatPrice(subtotal);
        }
        if (checkoutTotal) {
            checkoutTotal.innerText = formatPrice(total);
        }
    }
    
    // Display items on page load
    displayCheckoutItems();

    const orderForm = document.getElementById("orderForm");

    orderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;

        const nameInput    = document.getElementById("inputName").value;
        const emailInput   = document.getElementById("inputEmail").value;
        const phoneInput   = document.getElementById("inputPhone").value;
        const addressInput = document.getElementById("inputAddress").value;

        const errorName    = document.getElementById("errorName");
        const errorEmail   = document.getElementById("errorEmail");
        const errorPhone   = document.getElementById("errorPhone");
        const errorAddress = document.getElementById("errorAddress");
        const errorService = document.getElementById("errorService");
        const errorPayment = document.getElementById("errorPayment");

        errorName.style.display    = "none";
        errorEmail.style.display   = "none";
        errorPhone.style.display   = "none";
        errorAddress.style.display = "none";
        errorService.style.display = "none";
        errorService.innerText     = "";
        errorPayment.style.display = "none";
        errorPayment.innerText     = "";

        if (nameInput.trim().length < 3) {
            errorName.style.display = "block";
            isValid = false;
        }

        let isEmailValid = false;
        const emailTrimmed = emailInput.trim();
        if (emailTrimmed.length > 0) {
            let atCount = 0;
            let atIndex = -1;
            for (let i = 0; i < emailTrimmed.length; i++) {
                if (emailTrimmed[i] === "@") {
                    atCount++;
                    atIndex = i;
                }
            }
            if (atCount === 1 && atIndex > 0 && atIndex < emailTrimmed.length - 1) {
                let domainPart = "";
                for (let i = atIndex + 1; i < emailTrimmed.length; i++) {
                    domainPart += emailTrimmed[i];
                }
                let dotIndex = -1;
                for (let i = 0; i < domainPart.length; i++) {
                    if (domainPart[i] === ".") {
                        dotIndex = i;
                        break;
                    }
                }
                if (dotIndex > 0 && dotIndex < domainPart.length - 1) {
                    isEmailValid = true;
                }
            }
        }
        if (!isEmailValid) {
            errorEmail.style.display = "block";
            isValid = false;
        }

        let isPhoneValid = true;
        const phoneTrimmed = phoneInput.trim();
        if (phoneTrimmed.length < 10 || phoneTrimmed.length > 13) {
            isPhoneValid = false;
        } else {
            for (let i = 0; i < phoneTrimmed.length; i++) {
                const ch = phoneTrimmed[i];
                if (ch < "0" || ch > "9") {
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

        const serviceOptions  = document.getElementsByName("service");
        let isServiceSelected = false;
        for (let i = 0; i < serviceOptions.length; i++) {
            if (serviceOptions[i].checked) {
                isServiceSelected = true;
                break;
            }
        }
        if (!isServiceSelected) {
            errorService.innerText     = "Please select Pick-up or Delivery option.";
            errorService.style.display = "block";
            isValid = false;
        }

        const paymentOptions  = document.getElementsByName("payment");
        let isPaymentSelected = false;
        for (let i = 0; i < paymentOptions.length; i++) {
            if (paymentOptions[i].checked) {
                isPaymentSelected = true;
                break;
            }
        }
        if (!isPaymentSelected) {
            errorPayment.innerText     = "Please select a payment method.";
            errorPayment.style.display = "block";
            isValid = false;
        }

        if (isValid) {
            alert("Order placed successfully! Grazie, " + nameInput.trim() + "!");
            localStorage.removeItem("mammaMiaCart");
            orderForm.reset();
            window.location.href = "index.html";
        }
    });
});
