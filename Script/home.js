import { products } from "../Data/data.js";

const bestSellerGrid = document.getElementById("js-home-bestSeller");
const localImages = {
  1: "../Image/Shoe/air1.jpg",
  2: "../Image/Shoe/Nike-air-black.jpg",
  3: "../Image/Shoe/samba.jpg",
  4: "../Image/Shoe/air2.jpg",
};
const fallbackImage = "../Image/Shoe/air2.jpg";

bestSellerGrid.innerHTML = products
  .slice(0, 6)
  .map(
    (product) => `
      <a href="Infor-Each-product.html" data-product-id="${product.Id}">
        <div class="third-product">
          <img src="${localImages[product.Id] || product.Image}" alt="${product.Name}" loading="lazy" />
          <h6>${product.Name}</h6>
          <div class="third-price">
            <p>$${product.price}</p>
            <span class="size">${product.Category}</span>
          </div>
        </div>
      </a>
    `,
  )
  .join("");

bestSellerGrid.querySelectorAll("img").forEach((image) => {
  image.addEventListener(
    "error",
    () => {
      image.src = fallbackImage;
    },
    { once: true },
  );
});

bestSellerGrid.addEventListener("click", (event) => {
  const productLink = event.target.closest("a[data-product-id]");
  if (productLink) {
    localStorage.setItem("productID", productLink.dataset.productId);
  }
});
