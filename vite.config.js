import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectFile = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        redirect: projectFile("./index.html"),
        home: projectFile("./Page/index.html"),
        catalog: projectFile("./Page/Allproduct.html"),
        checkout: projectFile("./Page/CheckOut.html"),
        product: projectFile("./Page/Infor-Each-product.html"),
        wishlist: projectFile("./Page/WishList.html"),
      },
    },
  },
});
