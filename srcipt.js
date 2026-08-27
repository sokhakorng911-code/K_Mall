const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const cartClose = document.querySelector("#cart-close");

cartIcon.addEventListener("click", () => {
  cart.classList.add("active");
});

cartClose.addEventListener("click", () => {
  cart.classList.remove("active");
});

// Add to Cart
const addCartButtons = document.querySelectorAll(".add-cart");
const cartContent = document.querySelector(".cart-content");

addCartButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const productBox = event.target.closest(".product-box");

    addToCart(productBox);
  });
});

// Add Product To Cart
function addToCart(productBox) {
  const productImgSrc = productBox.querySelector("img").src;
  const productTitle = productBox.querySelector(".product-title").textContent;
  const productPrice = productBox.querySelector(".price").textContent;

  const cartItems = cartContent.querySelectorAll(".cart-product-title");

  for (let item of cartItems) {
    if (item.textContent.trim() === productTitle.trim()) {
      alert("This item is already in the cart.");

      return;
    }
  }

  // Create Cart Box
  const cartBox = document.createElement("div");

  cartBox.classList.add("cart-box");

  cartBox.innerHTML = `
        <img src="${productImgSrc}" class="cart-img">

        <div class="cart-detail">

            <h2 class="cart-product-title">
                ${productTitle}
            </h2>

            <span class="cart-price">
                ${productPrice}
            </span>

            <div class="cart-quantity">

                <button class="decrement">-</button>

                <span class="number">1</span>

                <button class="increment">+</button>

            </div>

        </div>

        <i class="ri-delete-bin-line cart-remove"></i>
    `;

  // Add cart box to cart content
  cartContent.appendChild(cartBox);

  // Remove Product
  cartBox.querySelector(".cart-remove").addEventListener("click", () => {
    cartBox.remove();

    updateCartCount(-1);

    updateTotalPrice();
  });

  // Quantity
  const numberElement = cartBox.querySelector(".number");

  const decrementButton = cartBox.querySelector(".decrement");

  cartBox.querySelector(".cart-quantity").addEventListener("click", (event) => {
    let quantity = parseInt(numberElement.textContent);

    // Decrement
    if (event.target.classList.contains("decrement") && quantity > 1) {
      quantity--;
    }

    // Increment
    if (event.target.classList.contains("increment")) {
      quantity++;
    }

    numberElement.textContent = quantity;

    // Change decrement color
    decrementButton.style.color = quantity === 1 ? "#999" : "#333";

    // Update total
    updateTotalPrice();
  });

  updateCartCount(1);

  // Update total after adding product
  updateTotalPrice();
}

// Update Total Price
const updateTotalPrice = () => {
  const totalPriceElement = document.querySelector(".total-price");

  const cartBoxes = cartContent.querySelectorAll(".cart-box");

  let total = 0;

  cartBoxes.forEach((cartBox) => {
    const priceElement = cartBox.querySelector(".cart-price");

    const quantityElement = cartBox.querySelector(".number");

    const price = parseFloat(priceElement.textContent.replace("$", ""));

    const quantity = parseInt(quantityElement.textContent);

    total += price * quantity;
  });

  totalPriceElement.textContent = `$${total.toFixed(2)}`;
};

let cartItemCount = 0;

const updateCartCount = (change) => {
  const updateCartCountBadge = document.querySelector(".cart-item-count");

  cartItemCount += change;

  if (cartItemCount > 0) {
    updateCartCountBadge.style.visibility = "visible";

    updateCartCountBadge.textContent = cartItemCount;
  } else {
    updateCartCountBadge.style.visibility = "hidden";

    updateCartCountBadge.textContent = "";
  }
};
