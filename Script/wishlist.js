import { products } from "../Data/data.js";
import { addToCart } from "./cart.js";
import { readWishlist, saveWishlist } from "./storage.js";

const wishlistContainer = document.getElementById("js-wishlist");
const validProductIds = new Set(products.map((product) => product.Id));
let wishlistIds = readWishlist(validProductIds);

function renderWishlist() {
  const savedProducts = products.filter((product) =>
    wishlistIds.includes(product.Id),
  );

  if (savedProducts.length === 0) {
    wishlistContainer.innerHTML =
      '<p class="empty-wishlist">Your wishlist is empty. <a href="Allproduct.html">Browse shoes</a></p>';
    return;
  }

  wishlistContainer.innerHTML = savedProducts
    .map(
      (product) => `
        <div>
          <div class="hero-text">
            <a class="wishlist-product-link" href="Infor-Each-product.html?id=${product.Id}">
              <img src="${product.Image}" alt="${product.Name}" loading="lazy" />
              <h4>${product.Name}</h4>
            </a>
            <button type="button" data-product-id="${product.Id}" class="fa-solid fa-heart product-heart js-product-heart" title="Remove from wishlist" aria-label="Remove ${product.Name} from wishlist"></button>
            <span>1 Color</span>
          </div>
          <div class="price">
            <p>$${product.price.toFixed(2)}</p>
            <button type="button" data-product-id="${product.Id}" class="js-addTocart">Add to Cart</button>
          </div>
        </div>
      `,
    )
    .join("");

  wishlistContainer.querySelectorAll(".js-product-heart").forEach((heart) => {
    heart.addEventListener("click", () => {
      const productId = Number(heart.dataset.productId);
      wishlistIds = wishlistIds.filter((id) => id !== productId);
      saveWishlist(wishlistIds);
      renderWishlist();
    });
  });

  wishlistContainer.querySelectorAll(".js-addTocart").forEach((button) => {
    button.addEventListener("click", () => {
      const added = addToCart(Number(button.dataset.productId));
      button.textContent = added ? "Added" : "Out of stock";
      window.setTimeout(() => {
        button.textContent = "Add to Cart";
      }, 1200);
    });
  });
}

renderWishlist();
