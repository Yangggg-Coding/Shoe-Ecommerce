import { products } from "../Data/data.js";
import { addToCart, getCartQuantity } from "./cart.js";
import { readString } from "./storage.js";

const productContainer = document.getElementById("js-all");
const params = new URLSearchParams(window.location.search);
const storedProductId = params.has("id")
  ? NaN
  : Number(readString("productID"));
const productId = params.has("id") ? Number(params.get("id")) : storedProductId;
const product = products.find((item) => item.Id === productId);

if (!product) {
  productContainer.innerHTML = `
    <section class="product-not-found">
      <h1>We couldn't find that shoe.</h1>
      <p>Choose a product from the catalog to see its details.</p>
      <a href="Allproduct.html">Browse all shoes</a>
    </section>
  `;
} else {
  const fallbackImage = "../Image/Shoe/air2.jpg";
  document.title = `${product.Name} | Sneaker Step`;
  productContainer.innerHTML = `
    <section class="hero">
      <div class="hero-flex">
        <div class="hero-text">
          <img src="${product.Image}" alt="${product.Name}" />
          <div class="mini-post">
            <img src="${product.Image}" alt="${product.Name} side view" />
            <img src="${product.Image}" alt="${product.Name} detail view" />
            <img src="${product.Image}" alt="${product.Name} sole view" />
          </div>
        </div>
        <div class="left-hero">
          <p>${product.Brand} · ${product.Gender}</p>
          <h1>${product.Name}</h1>
          <p class="product-category">${product.Category}</p>
          <span>$${product.price.toFixed(2)}</span>
          <p id="size-label">Choose a size</p>
          <div class="left-flex" aria-labelledby="size-label">
            ${product.variants
              .map(
                (variant, index) => `
                  <button
                    type="button"
                    class="size-option js-size-option${index === 0 ? " is-selected" : ""}"
                    aria-pressed="${index === 0}"
                    data-size="${variant.size}"
                    data-stock="${variant.stock}"
                  >${variant.size}</button>
                `,
              )
              .join("")}
            <div class="quantity-control">
              <button type="button" class="quantity-button js-quantity-minus" aria-label="Decrease quantity">−</button>
              <span class="quantity js-quantity" aria-live="polite">1</span>
              <button type="button" class="quantity-button js-quantity-plus" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="js-addTocart">Add to Cart</button>
          </div>
          <p class="stock-message js-stock-message" aria-live="polite"></p>
          <p class="cart-feedback js-cart-feedback" role="status" aria-live="polite"></p>
        </div>
      </div>
    </section>
    <section class="product-description">
      <div>
        <h2>Product details</h2>
        <p>${product.Name} by ${product.Brand}. Browse the catalog for more styles and details.</p>
        <dl>
          <div><dt>Category</dt><dd>${product.Category}</dd></div>
          <div><dt>Collection</dt><dd>${product.Gender}</dd></div>
        </dl>
      </div>
      <img src="${product.Image}" alt="${product.Name}" loading="lazy" />
    </section>
  `;

  const quantityDisplay = productContainer.querySelector(".js-quantity");
  const sizeOptions = [...productContainer.querySelectorAll(".js-size-option")];
  const stockMessage = productContainer.querySelector(".js-stock-message");
  const quantityButtons = productContainer.querySelectorAll(
    ".js-quantity-minus, .js-quantity-plus",
  );
  productContainer.querySelectorAll("img").forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        image.src = fallbackImage;
      },
      { once: true },
    );
  });
  const getSelectedSize = () =>
    Number(
      productContainer.querySelector(".js-size-option.is-selected").dataset
        .size,
    );
  const updateStockMessage = () => {
    const selectedOption = sizeOptions.find(
      (option) => Number(option.dataset.size) === getSelectedSize(),
    );
    const quantity = Number(quantityDisplay.textContent);
    const remaining =
      Number(selectedOption.dataset.stock) -
      getCartQuantity(product.Id, getSelectedSize());
    quantityButtons.forEach((button) => {
      button.disabled = button.classList.contains("js-quantity-minus")
        ? quantity <= 1
        : quantity >= Math.max(remaining, 1);
    });
    const addButton = productContainer.querySelector(".js-addTocart");
    addButton.disabled = remaining <= 0;
    stockMessage.textContent =
      remaining > 0
        ? `${remaining} available in size ${getSelectedSize()}.`
        : `Size ${getSelectedSize()} is out of stock.`;
  };

  sizeOptions.forEach((option) => {
    option.addEventListener("click", () => {
      sizeOptions.forEach((sizeOption) => {
        const selected = sizeOption === option;
        sizeOption.classList.toggle("is-selected", selected);
        sizeOption.setAttribute("aria-pressed", String(selected));
      });
      quantityDisplay.textContent = "1";
      updateStockMessage();
    });
  });

  quantityButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.classList.contains("js-quantity-plus") ? 1 : -1;
      const selectedOption = sizeOptions.find(
        (option) => Number(option.dataset.size) === getSelectedSize(),
      );
      const remaining =
        Number(selectedOption.dataset.stock) -
        getCartQuantity(product.Id, getSelectedSize());
      const max = Math.max(remaining, 1);
      quantityDisplay.textContent = String(
        Math.min(
          max,
          Math.max(1, Number(quantityDisplay.textContent) + direction),
        ),
      );
      updateStockMessage();
    });
  });

  productContainer
    .querySelector(".js-addTocart")
    .addEventListener("click", () => {
      const quantity = Number(quantityDisplay.textContent);
      const added = addToCart(product.Id, getSelectedSize(), quantity);
      productContainer.querySelector(".js-cart-feedback").textContent = added
        ? `Added ${added} pair${added === 1 ? "" : "s"} in size ${getSelectedSize()}.`
        : `No more stock is available in size ${getSelectedSize()}.`;
      updateStockMessage();
    });

  updateStockMessage();
}
