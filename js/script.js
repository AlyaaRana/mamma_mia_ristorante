document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".cat-pill");
    const menuCards = document.querySelectorAll(".menu-card-pro");

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener("click", function () {
                filterButtons.forEach(btn => btn.classList.remove("active"));
                this.classList.add("active");

                const selectedCategory = this.getAttribute("data-filter");

                menuCards.forEach(card => {
                    const cardCategory = card.getAttribute("data-category");
                    if (selectedCategory === cardCategory) {
                        card.style.display = "flex";
                        card.style.opacity = "0";
                        setTimeout(() => { card.style.opacity = "1"; card.style.transition = "opacity 0.3s ease"; }, 50);
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
        filterButtons[0].click(); 
    }

    const fabCart = document.getElementById("fabCart");
    const cartPopup = document.getElementById("cartPopup");
    const cartItemsContainer = document.getElementById("cartItemsContainer");
    const addToCartButtons = document.querySelectorAll(".add-cart-btn");

    let shoppingCart = JSON.parse(localStorage.getItem("mammaMiaCart")) || [];

    if (fabCart && cartPopup) {
        fabCart.addEventListener("click", function (event) {
            event.stopPropagation();
            cartPopup.classList.toggle("show");
        });

        document.addEventListener("click", function (event) {
            if (!cartPopup.contains(event.target) && cartPopup.classList.contains("show") && event.target !== fabCart) {
                cartPopup.classList.remove("show");
            }
        });

        cartPopup.addEventListener("click", function (event) {
            event.stopPropagation();
        });
    }

    if (addToCartButtons.length > 0) {
        addToCartButtons.forEach(button => {
            button.addEventListener("click", function () {
                const card = this.closest(".menu-card-pro");
                const itemName = card.querySelector("h3").innerText;
                const itemPrice = card.querySelector(".menu-price").innerText;
                const itemImage = card.querySelector("img").src;

                const existingItem = shoppingCart.find(item => item.name === itemName);

                if (existingItem) {
                    existingItem.qty++;
                } else {
                    shoppingCart.push({ name: itemName, price: itemPrice, image: itemImage, qty: 1 });
                }

                cartPopup.classList.add("show");
                updateCartUI(); 
            });
        });
    }

    function updateCartUI() {
        if (!cartItemsContainer) return;

        localStorage.setItem("mammaMiaCart", JSON.stringify(shoppingCart));

        cartItemsContainer.innerHTML = "";

        if (shoppingCart.length === 0) {
            cartItemsContainer.innerHTML = `<p style="text-align: center; color: #888; font-size: 0.9rem;">Your cart is empty.</p>`;
            return;
        }

        shoppingCart.forEach(item => {
            const cartItemHTML = `
                <article class="cart-item" style="display: flex; gap: 15px; margin-bottom: 15px; align-items: center;">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                    <div class="cart-item-info" style="flex: 1;">
                        <h3 style="font-size: 0.9rem; margin: 0 0 5px 0;">${item.name}</h3>
                        <p class="cart-price" style="font-size: 0.85rem; margin: 0; color: var(--mamma-red); font-weight: bold;">
                            ${item.price} <span style="color:#666; font-weight: normal;">x${item.qty}</span>
                        </p>
                        <div class="cart-controls" style="margin-top: 8px; display: flex; align-items: center; gap: 10px;">
                            <button class="ctrl-btn minus" data-name="${item.name}" style="padding: 2px 8px; border-radius: 4px; cursor: pointer;">-</button>
                            <span style="font-size: 0.9rem;">${item.qty}</span>
                            <button class="ctrl-btn plus" data-name="${item.name}" style="padding: 2px 8px; border-radius: 4px; cursor: pointer;">+</button>
                        </div>
                    </div>
                </article>
            `;
            cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
        });

        attachCartControlsEvents();
    }

    function attachCartControlsEvents() {
        document.querySelectorAll(".cart-controls .plus").forEach(button => {
            button.addEventListener("click", function () {
                const item = shoppingCart.find(i => i.name === this.getAttribute("data-name"));
                if (item) { item.qty++; updateCartUI(); }
            });
        });

        document.querySelectorAll(".cart-controls .minus").forEach(button => {
            button.addEventListener("click", function () {
                const itemIndex = shoppingCart.findIndex(i => i.name === this.getAttribute("data-name"));
                if (itemIndex > -1) {
                    shoppingCart[itemIndex].qty--;
                    if (shoppingCart[itemIndex].qty === 0) shoppingCart.splice(itemIndex, 1);
                    updateCartUI();
                }
            });
        });
    }

    if (cartItemsContainer) {
        updateCartUI();
    }

    const checkoutContainer = document.getElementById("checkoutItemsContainer");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutTotal = document.getElementById("checkoutTotal");

    if (checkoutContainer) {
        if (shoppingCart.length === 0) {
            checkoutContainer.innerHTML = "<p style='color: red; text-align: center;'>Your cart is empty. Please select a menu first.</p>";
            const submitBtn = document.querySelector("button[type='submit']");
            if(submitBtn) {
                submitBtn.disabled = true;
                submitBtn.style.backgroundColor = "#ccc";
            }
        } else {
            let subtotalAmount = 0;
            const deliveryFee = 5000;

            checkoutContainer.innerHTML = ""; 

            shoppingCart.forEach(item => {
                let cleanPrice = "";
                for (let i = 0; i < item.price.length; i++) {
                    if (!isNaN(item.price[i]) && item.price[i] !== " ") {
                        cleanPrice += item.price[i];
                    }
                }
                let priceNumber = parseInt(cleanPrice);
                subtotalAmount += (priceNumber * item.qty);

                const article = document.createElement("article");
                article.className = "cart-item";
                article.style.cssText = "display: flex; gap: 15px; margin-bottom: 20px;";
                article.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">
                    <div class="cart-item-info">
                        <h3 style="font-size: 1rem; margin: 0 0 5px 0;">${item.name}</h3>
                        <p class="cart-price" style="margin: 0; font-weight: bold;">${item.price} <span style="font-size: 0.8em; color: #666; font-weight: normal;">x${item.qty}</span></p>
                    </div>
                `;
                checkoutContainer.appendChild(article);
            });

            let totalAmount = subtotalAmount + deliveryFee;

            if (checkoutSubtotal) checkoutSubtotal.innerText = "Rp. " + subtotalAmount.toLocaleString('id-ID');
            if (checkoutTotal) checkoutTotal.innerText = "Rp. " + totalAmount.toLocaleString('id-ID');
        }
    }

    const orderForm = document.getElementById('orderForm');

    if (orderForm) {
        orderForm.addEventListener('submit', function (event) {
            event.preventDefault();
            let isValid = true;

            const nameInput = document.getElementById('inputName');
            const errorName = document.getElementById('errorName');
            if (nameInput.value.trim() === "") {
                errorName.style.display = "block";
                isValid = false;
            } else {
                errorName.style.display = "none";
            }

            const phoneInput = document.getElementById('inputPhone');
            const errorPhone = document.getElementById('errorPhone');
            const phoneVal = phoneInput.value.trim();
            if (phoneVal === "" || phoneVal.length < 10 || isNaN(phoneVal)) {
                errorPhone.style.display = "block";
                isValid = false;
            } else {
                errorPhone.style.display = "none";
            }

            const serviceOptions = document.getElementsByName('service');
            const errorService = document.getElementById('errorService');
            let isServiceSelected = false;
            for (let i = 0; i < serviceOptions.length; i++) {
                if (serviceOptions[i].checked) { isServiceSelected = true; break; }
            }
            if (!isServiceSelected) {
                errorService.innerText = "Please select Pick-up or Delivery.";
                errorService.style.display = "block";
                isValid = false;
            } else {
                errorService.style.display = "none";
            }

            const paymentOptions = document.getElementsByName('payment');
            const errorPayment = document.getElementById('errorPayment');
            let isPaymentSelected = false;
            for (let i = 0; i < paymentOptions.length; i++) {
                if (paymentOptions[i].checked) { isPaymentSelected = true; break; }
            }
            if (!isPaymentSelected) {
                errorPayment.innerText = "Please select a payment method.";
                errorPayment.style.display = "block";
                isValid = false;
            } else {
                errorPayment.style.display = "none";
            }

            if (isValid) {
                alert("Order successfully placed! Grazie, " + nameInput.value + "!");
                orderForm.reset();
                
                localStorage.removeItem("mammaMiaCart");
                shoppingCart = [];
                
                window.location.href = "index.html"; 
            }
        });
    }

});