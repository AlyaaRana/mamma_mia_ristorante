document.addEventListener("DOMContentLoaded", function () {
    const filterButtons       = document.querySelectorAll(".cat-pill");
    const menuCards           = document.querySelectorAll(".menu-card-pro");

    if (filterButtons.length > 0) {
        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                filterButtons.forEach(function (btn) { btn.classList.remove("active"); });
                this.classList.add("active");

                const selectedCategory = this.getAttribute("data-filter");

                menuCards.forEach(function (card) {
                    const cardCategory = card.getAttribute("data-category");
                    if (selectedCategory === cardCategory) {
                        card.style.display  = "flex";
                        card.style.opacity  = "0";
                        setTimeout(function () {
                            card.style.opacity    = "1";
                            card.style.transition = "opacity 0.3s ease";
                        }, 50);
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
        filterButtons[0].click();
    }

    const fabCart            = document.getElementById("fabCart");
    const cartPopup          = document.getElementById("cartPopup");
    const cartItemsContainer = document.getElementById("cartItemsContainer");
    const addToCartButtons   = document.querySelectorAll(".add-cart-btn");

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
        addToCartButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const card      = this.closest(".menu-card-pro");
                const itemName  = card.querySelector("h3").innerText;
                const itemPrice = card.querySelector(".menu-price").innerText;
                const itemImage = card.querySelector("img").src;

                const existingItem = shoppingCart.find(function (item) { return item.name === itemName; });

                if (existingItem) {
                    existingItem.qty++;
                } else {
                    shoppingCart.push({ name: itemName, price: itemPrice, image: itemImage, qty: 1 });
                }

                // Create flying item element
                createFlyingItem(button, itemImage);
                
                // Card pulse effect
                card.classList.add("item-added");
                setTimeout(function () {
                    card.classList.remove("item-added");
                }, 600);

                // Show notification badge
                showCartNotificationBadge();

                cartPopup.classList.add("show");
                updateCartUI();
            });
        });
    }

    function createFlyingItem(button, itemImage) {
        // Get button position
        const buttonRect = button.getBoundingClientRect();
        const buttonX = buttonRect.left + buttonRect.width / 2;
        const buttonY = buttonRect.top + buttonRect.height / 2;

        // Get FAB cart position
        const fabCart = document.getElementById("fabCart");
        const fabRect = fabCart.getBoundingClientRect();
        const fabX = fabRect.left + fabRect.width / 2;
        const fabY = fabRect.top + fabRect.height / 2;

        // Calculate translation distance
        const tx = fabX - buttonX;
        const ty = fabY - buttonY;

        // Create flying item element
        const flyingItem = document.createElement("div");
        flyingItem.className = "flying-item";
        flyingItem.style.left = buttonX + "px";
        flyingItem.style.top = buttonY + "px";
        flyingItem.style.width = "60px";
        flyingItem.style.height = "60px";
        flyingItem.style.backgroundImage = "url('" + itemImage + "')";
        flyingItem.style.backgroundSize = "cover";
        flyingItem.style.backgroundPosition = "center";
        
        // Set CSS variables for dynamic animation
        flyingItem.style.setProperty("--tx", tx + "px");
        flyingItem.style.setProperty("--ty", ty + "px");

        document.body.appendChild(flyingItem);

        // Remove after animation completes
        setTimeout(function () {
            flyingItem.remove();
        }, 800);
    }

    function showCartNotificationBadge() {
        const fabCart = document.getElementById("fabCart");
        
        // Remove existing badge
        const existingBadge = fabCart.querySelector(".fab-cart-badge");
        if (existingBadge) {
            existingBadge.remove();
        }
        
        // Create new badge
        const badge = document.createElement("div");
        badge.className = "fab-cart-badge";
        badge.innerText = "!";
        fabCart.appendChild(badge);
        
        // Auto remove badge after 3 seconds
        setTimeout(function () {
            if (badge && badge.parentNode) {
                badge.classList.add("fade-out");
                setTimeout(function () {
                    if (badge && badge.parentNode) {
                        badge.remove();
                    }
                }, 500);
            }
        }, 3000);
    }

    function updateCartUI() {
        if (!cartItemsContainer) return;

        localStorage.setItem("mammaMiaCart", JSON.stringify(shoppingCart));
        cartItemsContainer.innerHTML = "";

        if (shoppingCart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
            return;
        }

        shoppingCart.forEach(function (item) {
            const cartItemHTML = [
                '<article class="cart-item">',
                '  <img src="' + item.image + '" alt="' + item.name + '" class="cart-item-img">',
                '  <div class="cart-item-info">',
                '    <h3>' + item.name + '</h3>',
                '    <p class="cart-price">' + item.price + ' <span class="cart-qty-label">x' + item.qty + '</span></p>',
                '    <div class="cart-controls">',
                '      <button class="ctrl-btn minus" data-name="' + item.name + '">-</button>',
                '      <span class="cart-qty-count">' + item.qty + '</span>',
                '      <button class="ctrl-btn plus" data-name="' + item.name + '">+</button>',
                '    </div>',
                '  </div>',
                '</article>'
            ].join("\n");
            cartItemsContainer.insertAdjacentHTML("beforeend", cartItemHTML);
        });

        attachCartControlsEvents();
    }

    function attachCartControlsEvents() {
        document.querySelectorAll(".cart-controls .plus").forEach(function (button) {
            button.addEventListener("click", function () {
                const item = shoppingCart.find(function (i) { return i.name === button.getAttribute("data-name"); });
                if (item) { item.qty++; updateCartUI(); }
            });
        });

        document.querySelectorAll(".cart-controls .minus").forEach(function (button) {
            button.addEventListener("click", function () {
                const itemIndex = shoppingCart.findIndex(function (i) { return i.name === button.getAttribute("data-name"); });
                if (itemIndex > -1) {
                    shoppingCart[itemIndex].qty--;
                    if (shoppingCart[itemIndex].qty === 0) { shoppingCart.splice(itemIndex, 1); }
                    updateCartUI();
                }
            });
        });
    }

    if (cartItemsContainer) {
        updateCartUI();
    }

    const checkoutContainer = document.getElementById("checkoutItemsContainer");
    const checkoutSubtotal  = document.getElementById("checkoutSubtotal");
    const checkoutTotal     = document.getElementById("checkoutTotal");

    if (checkoutContainer) {
        if (shoppingCart.length === 0) {
            checkoutContainer.innerHTML = '<p class="cart-empty cart-empty-error">Your cart is empty. Please select a menu first.</p>';
            const submitBtn = document.querySelector("button[type='submit']");
            if (submitBtn) {
                submitBtn.disabled                = true;
                submitBtn.classList.add("disabled");
            }
        } else {
            let subtotalAmount = 0;
            const deliveryFee  = 5000;

            checkoutContainer.innerHTML = "";

            shoppingCart.forEach(function (item) {
                let cleanPrice = "";
                for (let i = 0; i < item.price.length; i++) {
                    if (!isNaN(item.price[i]) && item.price[i] !== " ") {
                        cleanPrice += item.price[i];
                    }
                }
                const priceNumber = parseInt(cleanPrice);
                subtotalAmount += (priceNumber * item.qty);

                const article       = document.createElement("article");
                article.className   = "cart-item";
                article.innerHTML   = [
                    '<img src="' + item.image + '" alt="' + item.name + '" class="cart-item-img">',
                    '<div class="cart-item-info">',
                    '  <h3>' + item.name + '</h3>',
                    '  <p class="cart-price">' + item.price + ' <span class="cart-qty-label">x' + item.qty + '</span></p>',
                    '</div>'
                ].join("\n");
                checkoutContainer.appendChild(article);
            });

            const totalAmount = subtotalAmount + deliveryFee;
            if (checkoutSubtotal) { checkoutSubtotal.innerText = "Rp. " + subtotalAmount.toLocaleString("id-ID"); }
            if (checkoutTotal)    { checkoutTotal.innerText    = "Rp. " + totalAmount.toLocaleString("id-ID"); }
        }
    }
});
