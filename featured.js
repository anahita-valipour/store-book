const saleTab = document.querySelector("#sale-tab");
const mostViewedTab = document.querySelector("#most-viewed-tab");
const featuredTab = document.querySelector("#featured-tab");
    const ziroShopping = document.querySelector("#ziro-shopping");
import { FavoritList } from "./favoriteList.js";
import { addToCard } from "./shopcart.js";
const favoriteBook = new FavoritList();
const fetchfeaturedBooks = async (url) => {
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error("network not ok");
    }
    const data = await response.json();

    const featuredBooksGrid = document.querySelector("#featured-books__grid");
featuredBooksGrid.innerHTML=""
    data.forEach((book) => {
         const isFavorite = favoriteBook.hasBook(book.id);
      const articleElement = document.createElement("article");
      articleElement.dataset.id = book.id;
      articleElement.classList.add("fbook");

      articleElement.innerHTML = `  
 
          <img class="fbook__img" src="${book.image}" alt="${book.title}" />
            <div class="fbook__info">
              <p class="fbook__format" >${book.format}</p>
              <h3 class="fbook__title" >${book.title}</h3>
              <p class="fbook__author">${book.author}</p>
              <p class="fbook__price" > ${book.price}</p>
            </div>
<div class="fbook__actions">
  <button type="button" aria-label="Add to cart" class="add-card">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <path d="M4 8h16l1 12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2L4 8Z" />
      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
    </svg>
  </button>

  <button type="button" aria-label="Add to wishlist"
class="wishlist-btn${isFavorite ? " is-active" : ""}" >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22 3.6 13.8C-.7 9.6 1.7 2.5 7 2.5c2.2 0 4.1 1.3 5 3.1.9-1.8 2.8-3.1 5-3.1 5.3 0 7.7 5.3 3.4 11.3L12 22Z" />
    </svg>
  </button>
</div>


      
       `;
         const cartButton = articleElement.querySelector(".add-card");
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
      featuredBooksGrid.appendChild(articleElement);
    });
  } catch (err) {
    console.log(err);
  }
};
fetchfeaturedBooks(
  "https://abzardeveloper.com/wp-json/bookstore/v1/books?isFeatured=true&limit=12",
);
featuredTab.addEventListener(
  "click",()=>
      fetchfeaturedBooks(
 "https://abzardeveloper.com/wp-json/bookstore/v1/books?isFeatured=true&limit=12",
  )
  
);
saleTab.addEventListener(
  "click",()=>
      fetchfeaturedBooks(
    "https://abzardeveloper.com/wp-json/bookstore/v1/books?onSale=true&limit=12",
  )
  
);
mostViewedTab.addEventListener(
  "click",
()=>  fetchfeaturedBooks(
    "https://abzardeveloper.com/wp-json/bookstore/v1/books?sortBy=views&order=desc&limit=12",
  )
);
