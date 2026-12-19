
const historyTab = document.querySelector("#history-tab");
const scienceMathTab = document.querySelector("#science-math-tab");
const romanceTab = document.querySelector("#romance-tab");
    const ziroShopping = document.querySelector("#ziro-shopping");
import { FavoritList } from "./favoriteList.js";
import { addToCard } from "./shopcart.js";
const favoriteBook = new FavoritList();

const fetchNewRealsess = async (url) => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("network not ok");
    }

    const data = await response.json();
    console.log(data);

    const newReleasesGrid = document.querySelector("#new-releases__grid");

    newReleasesGrid
      .querySelectorAll(".product")
      .forEach((book) => book.remove());

    data.forEach((book) => {
      
      const isFavorite = favoriteBook.hasBook(book.id);

      const articleElement = document.createElement("article");
      articleElement.classList.add("product");

      articleElement.innerHTML = `
        <img class="product__img" src="${book.image}" alt="${book.title}" />

        <p class="product__format">Hardcover</p>
        <h3 class="product__title">${book.title}</h3>
        <p class="product__author">${book.author}</p>
        <p class="product__price">${book.price}</p>

        <div class="product__actions">
          <button
            type="button"
            
class="wishlist-btn${isFavorite ? " is-active" : ""}" 
            aria-label="Add to favorites"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
            </svg>
          </button>

          <button
            type="button"
            class="cart-btn"
            aria-label="Add to cart"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
            </svg>
          </button>
        </div>
      `;
  const cartButton = articleElement.querySelector(".cart-btn");
  if (!cartButton) return;
  cartButton.addEventListener("click",()=>{
    addToCard(book)
    
  const countShopCart = JSON.parse(localStorage.getItem("bookshopLibrary"));

  if (countShopCart) {
    ziroShopping.textContent = countShopCart.length;
  }

  })
    const heartButton = articleElement.querySelector(".wishlist-btn");

heartButton.addEventListener("click", () => {
  if (favoriteBook.hasBook(book.id)) {
    favoriteBook.removeBook(book.id);
  } else {
    favoriteBook.addBook(book);
  }

  heartButton.classList.toggle("is-active", favoriteBook.hasBook(book.id));
})
      newReleasesGrid.appendChild(articleElement);
    });
  } catch (err) {
    console.log(err);
  }
};

fetchNewRealsess(
  "https://abzardeveloper.com/wp-json/bookstore/v1/books?categoryId=6&sortBy=publishedDate&order=desc",
);

scienceMathTab.addEventListener("click", () =>
  fetchNewRealsess(
    "https://abzardeveloper.com/wp-json/bookstore/v1/books?categoryId=7&sortBy=publishedDate&order=desc",
  ),
);

romanceTab.addEventListener("click", () =>
  fetchNewRealsess(
    "https://abzardeveloper.com/wp-json/bookstore/v1/books?categoryId=3&sortBy=publishedDate&order=desc",
  ),
);

historyTab.addEventListener("click", () =>
  fetchNewRealsess(
    "https://abzardeveloper.com/wp-json/bookstore/v1/books?categoryId=6&sortBy=publishedDate&order=desc",
  ),
);
