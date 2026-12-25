import { products } from "../Data/data.js";
import { cart } from "./cart.js";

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
const cardDetails = document.getElementById("card-details");
const cardInputs = cardDetails.querySelectorAll("input");
const paymentOptions = checkoutForm.querySelectorAll('input[name="payment"]');

const taxRate = 0.075;
const promoCode = "STEP10";
let promoApplied = false;

const validCart = cart
  .map(Number)
  .filter((productId) => products.some((product) => product.Id === productId));
if (validCart.length !== cart.length) {
  cart.splice(0, cart.length, ...validCart);
  localStorage.setItem("addtocart", JSON.stringify(cart));
}

function renderCart() {
  const cartSizes = JSON.parse(localStorage.getItem("cartSizes")) || {};
  const productCounts = new Map();
  cart.forEach((productId) => {
    productCounts.set(productId, (productCounts.get(productId) || 0) + 1);
  });

  cartContainer.innerHTML = "";
  productCounts.forEach((quantity, productId) => {
    const product = products.find((item) => item.Id === productId);
    if (!product) {
      return;
    }

    cartContainer.insertAdjacentHTML(
      "beforeend",
      `<div class="cart-item" data-product-id="${product.Id}">
        <div class="product-image">
          <img src="${product.Image}" alt="${product.Name}" />
        </div>
        <div class="product-info">
          <div>
            <h3>${product.Name}</h3>
            <p>Black / White &nbsp; · &nbsp; Size ${cartSizes[product.Id] || "42"}</p>
          </div>
          <strong>$${product.price}</strong>
          <div class="quantity-control">
            <button type="button" class="quantity-button js-quantity-minus" aria-label="Decrease quantity of ${product.Name}">−</button>
            <span class="quantity js-quantity">${quantity}</span>
            <button type="button" class="quantity-button js-quantity-plus" aria-label="Increase quantity of ${product.Name}">+</button>
          </div>
        </div>
      </div>`,
    );
  });

  if (cart.length === 0) {
    cartContainer.innerHTML =
      '<p class="empty-cart">Your cart is empty. <a href="Allproduct.html">Continue shopping</a></p>';
  }

  updateSummary();
}

function formatMoney(cents) {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function updateSummary() {
  const itemCount = cart.length;
  const subtotalCents = cart.reduce((total, productId) => {
    const product = products.find((item) => item.Id === productId);
    return total + (product ? Math.round(Number(product.price) * 100) : 0);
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
  if (button.classList.contains("js-quantity-plus")) {
    cart.push(productId);
  } else if (button.classList.contains("js-quantity-minus")) {
    const cartIndex = cart.indexOf(productId);
    if (cartIndex !== -1) {
      cart.splice(cartIndex, 1);
    }
  } else {
    return;
  }

  localStorage.setItem("addtocart", JSON.stringify(cart));
  renderCart();
});

promoButton.addEventListener("click", () => {
  const enteredCode = promoInput.value.trim().toUpperCase();
  if (cart.length === 0) {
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

function updatePaymentFields() {
  const cardSelected = checkoutForm.querySelector(
    'input[name="payment"]:checked',
  ).value === "card";

  cardDetails.hidden = !cardSelected;
  cardInputs.forEach((input) => {
    input.disabled = !cardSelected;
    input.required = cardSelected;
    input.setCustomValidity("");
  });
}

paymentOptions.forEach((option) => {
  option.addEventListener("change", updatePaymentFields);
});

function isValidCardNumber(value) {
  const digits = value.replace(/[\s-]/g, "");
  if (!/^\d{13,19}$/.test(digits)) {
    return false;
  }

  let sum = 0;
  let shouldDouble = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function validateCardDetails() {
  const [numberInput, nameInput, expiryInput, cvcInput] = cardInputs;
  const cardNumber = numberInput.value.trim();
  const expiry = expiryInput.value.trim();
  const cvc = cvcInput.value.trim();

  numberInput.setCustomValidity(
    cardNumber && !isValidCardNumber(cardNumber)
      ? "Enter a valid card number."
      : "",
  );
  nameInput.setCustomValidity(
    nameInput.value.trim() ? "" : "Enter the name shown on the card.",
  );

  const expiryMatch = expiry.match(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2}|\d{4})$/);
  let validExpiry = false;
  if (expiryMatch) {
    const month = Number(expiryMatch[1]);
    const yearValue = Number(expiryMatch[2]);
    const year = expiryMatch[2].length === 2 ? 2000 + yearValue : yearValue;
    const now = new Date();
    validExpiry =
      year > now.getFullYear() ||
      (year === now.getFullYear() && month >= now.getMonth() + 1);
  }
  expiryInput.setCustomValidity(
    expiry && !validExpiry
      ? "Enter a valid future expiry date (MM/YY)."
      : "",
  );
  cvcInput.setCustomValidity(
    cvc && !/^\d{3,4}$/.test(cvc)
      ? "Enter a 3- or 4-digit security code."
      : "",
  );
}

cardInputs.forEach((input) => {
  input.addEventListener("input", () => input.setCustomValidity(""));
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  checkoutMessage.textContent = "";

  if (cart.length === 0) {
    checkoutMessage.textContent = "Your cart is empty. Add an item before placing an order.";
    checkoutMessage.dataset.status = "error";
    return;
  }

  if (checkoutForm.querySelector('input[name="payment"]:checked').value === "card") {
    validateCardDetails();
  }
  if (!checkoutForm.reportValidity()) {
    return;
  }

  const orderNumber = `SS-${Date.now().toString(36).toUpperCase()}`;
  cart.splice(0, cart.length);
  localStorage.setItem("addtocart", JSON.stringify(cart));
  localStorage.removeItem("cartSizes");
  promoApplied = false;
  promoInput.value = "";
  promoMessage.textContent = "";
  delete promoMessage.dataset.status;
  checkoutForm.reset();
  updatePaymentFields();
  renderCart();

  checkoutMessage.textContent = `Demo order ${orderNumber} complete. No payment was processed.`;
  checkoutMessage.dataset.status = "success";
});

updatePaymentFields();
renderCart();
