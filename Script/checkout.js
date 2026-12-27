import { products } from "../Data/data.js";
import { cart, getCartItemCount, setCartQuantity, clearCart } from "./cart.js";

const cartContainer = document.getElementById("js-cart-item");
const cartCount = document.querySelector(".js-item-count");
const subtotalElement = document.querySelector(".js-subtotal");
const discountRow = document.querySelector(".js-discount-row");
const discountElement = document.querySelector(".js-discount");
const taxElement = document.querySelector(".js-fee");
const totalElement = document.querySelector(".js-total");
const checkoutForm = document.getElementById("checkout-form");
const placeOrderButton = checkoutForm.querySelector(".place-order");
const checkoutMessage = document.getElementById("checkout-message");
const promoInput = document.getElementById("promo-input");
const promoButton = document.getElementById("promo-button");
const promoMessage = document.getElementById("promo-message");

const taxRate = 0.075;
const promoCode = "STEP10";
let promoApplied = false;

function formatMoney(cents) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function renderCart() {
  cartContainer.innerHTML = cart
    .map((line) => {
      const product = products.find((item) => item.Id === line.productId);
      const variant = product?.variants.find((item) => item.size === line.size);
      if (!product || !variant) {
        return "";
      }

      return `
        <div class="cart-item" data-product-id="${product.Id}" data-size="${line.size}" data-stock="${variant.stock}">
          <div class="product-image">
            <img src="${product.Image}" alt="${product.Name}" />
          </div>
          <div class="product-info">
            <div>
              <h3>${product.Name}</h3>
              <p>Size ${line.size}</p>
            </div>
            <strong>${formatMoney(Math.round(product.price * 100))}</strong>
            <div class="quantity-control">
              <button type="button" class="quantity-button js-quantity-minus" aria-label="Decrease quantity of ${product.Name}, size ${line.size}">−</button>
              <span class="quantity js-quantity">${line.quantity}</span>
              <button type="button" class="quantity-button js-quantity-plus" aria-label="Increase quantity of ${product.Name}, size ${line.size}"${line.quantity >= variant.stock ? " disabled" : ""}>+</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  if (cart.length === 0) {
    cartContainer.innerHTML =
      '<p class="empty-cart">Your cart is empty. <a href="Allproduct.html">Continue shopping</a></p>';
  }

  updateSummary();
}

function updateSummary() {
  const itemCount = getCartItemCount();
  const subtotalCents = cart.reduce((total, line) => {
    const product = products.find((item) => item.Id === line.productId);
    return total + (product ? Math.round(product.price * 100) * line.quantity : 0);
  }, 0);
  const discountCents = promoApplied ? Math.round(subtotalCents * 0.1) : 0;
  const taxableCents = subtotalCents - discountCents;
  const taxCents = Math.round(taxableCents * taxRate);
  const totalCents = taxableCents + taxCents;

  cartCount.textContent = `${itemCount} ${itemCount === 1 ? "Item" : "Items"}`;
  subtotalElement.textContent = formatMoney(subtotalCents);
  discountElement.textContent = `−${formatMoney(discountCents)}`;
  discountRow.hidden = discountCents === 0;
  taxElement.textContent = formatMoney(taxCents);
  totalElement.textContent = formatMoney(totalCents);
  placeOrderButton.disabled = itemCount === 0;
  promoButton.disabled = itemCount === 0;
  promoInput.disabled = itemCount === 0;
}

cartContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const cartItem = button.closest(".cart-item");
  const productId = Number(cartItem.dataset.productId);
  const size = Number(cartItem.dataset.size);
  const quantity = Number(cartItem.querySelector(".js-quantity").textContent);

  if (button.classList.contains("js-quantity-plus")) {
    setCartQuantity(productId, size, quantity + 1);
  } else if (button.classList.contains("js-quantity-minus")) {
    setCartQuantity(productId, size, quantity - 1);
  }
});

promoButton.addEventListener("click", () => {
  const enteredCode = promoInput.value.trim().toUpperCase();
  if (getCartItemCount() === 0) {
    promoMessage.textContent = "Add an item before applying a promo code.";
    promoMessage.dataset.status = "error";
    return;
  }

  if (enteredCode !== promoCode) {
    promoApplied = false;
    promoMessage.textContent = "That promo code is not valid.";
    promoMessage.dataset.status = "error";
    updateSummary();
    return;
  }

  promoApplied = true;
  promoMessage.textContent = "STEP10 applied — 10% off your subtotal.";
  promoMessage.dataset.status = "success";
  updateSummary();
});

promoInput.addEventListener("input", () => {
  promoMessage.textContent = "";
  delete promoMessage.dataset.status;
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  checkoutMessage.textContent = "";

  if (getCartItemCount() === 0) {
    checkoutMessage.textContent = "Your cart is empty. Add an item before placing an order.";
    checkoutMessage.dataset.status = "error";
    return;
  }

  if (!checkoutForm.reportValidity()) {
    return;
  }

  const orderNumber = `SS-DEMO-${Date.now().toString(36).toUpperCase()}`;
  clearCart();
  promoApplied = false;
  promoInput.value = "";
  promoMessage.textContent = "";
  delete promoMessage.dataset.status;
  checkoutForm.reset();
  renderCart();

  checkoutMessage.textContent = `Demo order ${orderNumber} complete. No order was sent and no payment was processed.`;
  checkoutMessage.dataset.status = "success";
});

window.addEventListener("cartchange", renderCart);
renderCart();
