import { products } from "../Data/data.js";
import { cart } from "./cart.js";
let wishlistIds = JSON.parse(localStorage.getItem("wishlist")) || [];
const wishList = document.getElementById("js-wishlish");
const savedProducts = products.filter((product) =>
  wishlistIds.includes(product.Id),
);
savedProducts.forEach((product) => {
  wishList.innerHTML += ` <div >
    <div
      class="hero-text js-product-container"
        data-product-id="${product.Id}"
    >        
      <img src="${product.Image}" alt="${product.Name}" />
      <button type="button" data-product-id="${product.Id}" class="fa-solid fa-heart product-heart js-product-heart" title="Remove from wishlist" aria-label="Remove ${product.Name} from wishlist"></button>
      <h4>${product.Name}</h4>  
      <span>1 Color</span>
    </div> 
     <div class='price'>
        <p>$${product.price}</p>        
        <button data-product-id="${product.Id}"  class='js-addTocart'>Add to Cart</button>
      </div>  
  </div>   `;
});

if (savedProducts.length === 0) {
  wishList.innerHTML = "<p>Your wishlist is empty.</p>";
}

document.querySelectorAll(".js-product-heart").forEach((heart) => {
  heart.addEventListener("click", (event) => {
    event.stopPropagation();
    const productId = Number(heart.dataset.productId);
    if (wishlistIds.includes(productId)) {
      wishlistIds = wishlistIds.filter((id) => id !== productId);
      localStorage.setItem("wishlist", JSON.stringify(wishlistIds));
      heart.closest(".js-product-container").parentElement.remove();
    }

    if (!wishList.querySelector(".js-product-container")) {
      wishList.innerHTML = "<p>Your wishlist is empty.</p>";
    }
  });
});

document.querySelectorAll(".js-addTocart").forEach((addtoCart) => {
  addtoCart.addEventListener("click", () => {
    let productId = Number(addtoCart.dataset.productId);
    cart.push(productId);
    localStorage.setItem("addtocart", JSON.stringify(cart));
  });
});
