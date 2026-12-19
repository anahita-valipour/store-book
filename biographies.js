


import { FavoritList } from "./favoriteList.js";
import { addToCard } from "./shopcart.js";
    const ziroShopping = document.querySelector("#ziro-shopping");
const wishList = new FavoritList();
const fetchcBiographiesBooks= async () => {
  try {
    const response = await fetch("https://abzardeveloper.com/wp-json/bookstore/v1/books?categoryId=5");

    if (!response.ok) {
      throw new Error("network not ok");
    }
    const data = await response.json();

    const biographiesBooksDiv = document.querySelector("#biographies-books");
  
    data.forEach((book) => {
      const isFavorite = wishList.hasBook(book.id);
      const articleElement = document.createElement("article");
          articleElement.dataset.id = book.id;
      articleElement.classList.add("swiper-slide");
      articleElement.classList.add("bio");

      articleElement.innerHTML = `  
             <img class="bio__img" src="${book.image}" alt="${book.title}" />
                <div class="bio__info">
                  <p class="bio__format">${book.format}</p>
                  <h3 class="bio__title">${book.title}</h3>
                  <p class="bio__author">${book.author}</p>
                  <p class="bio__price">${book.price}</p>
<div class="pcard__actions bio__actions">
  <button
    type="button"
class="pcard__btn wishlist-btn${isFavorite ? " is-active" : ""}"
    aria-label="Wishlist"
    aria-pressed="${isFavorite}"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  </button>

  <button
    type="button"
class="pcard__btn add-card"

    aria-label="Add to cart"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true">
      <path d="M2 3h3l3 13h11l3-10H6" />
      <circle cx="9" cy="21" r="1" />
      <circle cx="18" cy="21" r="1" />
    </svg>
  </button>
</div>
       `;
         const cartButton = articleElement.querySelector(".add-card");
         if (!cartButton) return;
         cartButton.addEventListener("click",()=>{
           addToCard(book)
         })
           const heartButton = articleElement.querySelector(".wishlist-btn");

heartButton.addEventListener("click", () => {
  if (wishList.hasBook(book.id)) {
    wishList.removeBook(book.id);
  } else {
    wishList.addBook(book);
    
  const countShopCart = JSON.parse(localStorage.getItem("bookshopLibrary"));

  if (countShopCart) {
    ziroShopping.textContent = countShopCart.length;
  }

  }

  const isFavorite = wishList.hasBook(book.id);
  heartButton.classList.toggle("is-active", isFavorite);

});
      biographiesBooksDiv.appendChild(articleElement);
    });
  } catch (err) {
    console.log(err);
  }
};
fetchcBiographiesBooks();