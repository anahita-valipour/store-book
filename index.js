import "./categories.js";
import "./bestSales.js";
import "./featured.js";
import "./biographies.js";
import "./newreleases.js";
import "./wishlist.js";


const ziroShopping = document.querySelector("#ziro-shopping");
window.addEventListener("DOMContentLoaded", () => {
  const countShopCart = JSON.parse(localStorage.getItem("bookshopLibrary"));
  console.log(countShopCart);
  if (countShopCart) {
    ziroShopping.textContent = countShopCart.length;
  }
});
