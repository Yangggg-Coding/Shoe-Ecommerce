import { products } from "../Data/data.js";
import { addToCart } from "./cart.js";
import { readWishlist, saveWishlist } from "./storage.js";

const productGrid = document.querySelector(".heroGrid");
const searchInput = document.querySelector("#product-search");
const resultsMessage = document.querySelector("#catalog-results");
const initialSearch = new URLSearchParams(window.location.search).get("q") || "";
const validProductIds = new Set(products.map((product) => product.Id));

function displayAllProduct(search = "") {
  const query = search.trim().toLowerCase();
  const visibleProducts = products.filter((shoe) =>
    `${shoe.Name} ${shoe.Brand} ${shoe.Category} ${shoe.Gender}`
      .toLowerCase()
      .includes(query),
  );

  productGrid.innerHTML = visibleProducts
    .map(
      (shoe) => `
    <div >
      <div
        class="hero-text js-product-container"
          data-product-id="${shoe.Id}"
          role="link"
          tabindex="0"
          aria-label="View ${shoe.Name} details"
      >        
        <img src="${shoe.Image}" alt="${shoe.Name}" />
        <button type="button" data-product-id="${shoe.Id}" class="fa-regular fa-heart product-heart js-product-heart" title="Add to wishlist" aria-label="Add ${shoe.Name} to wishlist"></button>
        <h4>${shoe.Name}</h4>  
        <span>1 Color</span>
      </div> 
       <div class='price'>
          <p>$${shoe.price}</p>        
          <button data-product-id="${shoe.Id}"  class='js-addTocart'>Add to Cart</button>
        </div>  
    </div>      
    `,
    )
    .join("");

  resultsMessage.textContent = visibleProducts.length
    ? `${visibleProducts.length} ${visibleProducts.length === 1 ? "shoe" : "shoes"} found`
    : "No shoes match your search. Try another name, brand, or style.";

  document.querySelectorAll(".js-product-container").forEach((product) => {
    const openProduct = () => {
      window.location.href = `Infor-Each-product.html?id=${product.dataset.productId}`;
    };
    product.addEventListener("click", openProduct);
    product.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        openProduct();
      }
    });
  });

  attachAddToCartHandlers();
  addWishlistListeners();
}

searchInput.value = initialSearch;
displayAllProduct(initialSearch);
searchInput.addEventListener("input", () => displayAllProduct(searchInput.value));

function attachAddToCartHandlers() {
  document.querySelectorAll(".js-addTocart").forEach((addtoCart) => {
    addtoCart.addEventListener("click", () => {
      const productId = Number(addtoCart.dataset.productId);
      const added = addToCart(productId);
      addtoCart.textContent = added ? "Added" : "Out of stock";
      window.setTimeout(() => {
        addtoCart.textContent = "Add to Cart";
      }, 1200);
    });
  });
}

function addWishlistListeners() {
  const wishlist = readWishlist(validProductIds);

  document.querySelectorAll(".js-product-heart").forEach((heart) => {
    const productId = Number(heart.dataset.productId);
    const isSaved = wishlist.includes(productId);
    heart.classList.toggle("fa-solid", isSaved);
    heart.classList.toggle("fa-regular", !isSaved);
    heart.setAttribute("aria-label", isSaved ? "Remove from wishlist" : "Add to wishlist");

    heart.addEventListener("click", (event) => {
      event.stopPropagation();
      const currentWishlist = readWishlist(validProductIds);
      const productIndex = currentWishlist.indexOf(productId);
      if (productIndex === -1) {
        currentWishlist.push(productId);
      } else {
        currentWishlist.splice(productIndex, 1);
      }
      saveWishlist(currentWishlist);
      const saved = currentWishlist.includes(productId);
      heart.classList.toggle("fa-solid", saved);
      heart.classList.toggle("fa-regular", !saved);
      heart.setAttribute(
        "aria-label",
        saved ? "Remove from wishlist" : "Add to wishlist",
      );
    });
  });
}
