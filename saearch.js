import { fetchcategoryBooks } from "./categories.js";
import { FavoritList } from "./favoriteList.js";
import { addToCard } from "./shopcart.js";
    const ziroShopping = document.querySelector("#ziro-shopping");
const hambergerMenu = document.querySelector("#hamberger-menu");
const mobileMenu = document.querySelector("#mobile-menu");
const mobileMenuClose = document.querySelector("#mobile-menu__close");
const searchInput = document.querySelector("#search");
const sortFilter = document.querySelector("#sort-filter");
const categoryList = document.querySelector("#category__list");
const clearFilter = document.querySelector("#clear");
const minPrice = document.querySelector("#min-price");
const maxPrice = document.querySelector("#max-price");
const priceFilter = document.querySelector("#price-filter");
const reasultDiv = document.querySelector("#results__grid");
const textResult = document.querySelector("#text-result");
const priceError = document.querySelector("#price-error");

let selectedCategoryId = "";
let dataBooks;
let minPriceValue = null;
let maxPriceValue = null;
const wishList = new FavoritList();
hambergerMenu.addEventListener("click", () => {
  mobileMenu.style.display = "block";
});

mobileMenuClose.addEventListener("click", () => {
  mobileMenu.style.display = "none";
});

// search.html?q=last
const params = new URLSearchParams(location.search);
const query = params.get("q");
searchInput.value = query;

const fetchBooks = async () => {
  const apiParams = new URLSearchParams();
  const query = searchInput.value.trim();
  if (query) {
    apiParams.set("search", query);
  }
  if (selectedCategoryId) {
    apiParams.set("categoryId", selectedCategoryId);
  }
  if (sortFilter.value) {
    const [sortBy, order] = sortFilter.value.split("|");
    apiParams.set("sortBy", sortBy);
    apiParams.set("order", order);
  }
  // `https://abzardeveloper.com/wp-json/bookstore/v1/books?search=${query}&categoryId=2&sortBy=x&order=dec`
  try {
const response = await fetch(
  `https://abzardeveloper.com/wp-json/bookstore/v1/books?${apiParams}`,
);

    if (!response.ok) {
      throw new Error("network not ok");
    }
    const data = await response.json();

    dataBooks = data.filter((item) => {
      if (minPriceValue !== null || maxPriceValue !== null) {
        return (
          item.price >= Number(minPriceValue) &&
          item.price <= Number(maxPriceValue)
        );
      } else {
        return item.price;
      }
    });

    showBook();
  } catch (err) {
    console.log(err);
  }
};
fetchBooks();

function showBook() {
  textResult.hidden = dataBooks.length !== 0;
  reasultDiv.innerHTML = "";



  dataBooks.forEach((book) => {

const isFavorite = wishList.hasBook(book.id);

    const articleElement = document.createElement("article");
    articleElement.dataset.id = book.id;
    articleElement.classList.add("pcard");

    articleElement.innerHTML = `
      <img class="pcard__img" src="${book.image}" alt="${book.title}" />

      <p class="pcard__format">Kindle</p>

      <h3 class="pcard__title">${book.title}</h3>

      <p class="pcard__author">${book.author}</p>

      <p class="pcard__price">${book.price}</p>

      <div class="pcard__actions">

<button type="button" class="pcard__btn pcard__btn--cart add-card">
          <svg class="icon" width="24" height="24">
            <use href="#i-bag"/>
          </svg>
        </button>

        <button type="button" class="pcard__btn">
          <svg class="icon" width="22" height="22">
            <use href="#i-compare"/>
          </svg>
        </button>

        <button type="button"
          class="pcard__btn btn-favorite ${isFavorite ? "is-active" : ""}"
          aria-label="Add to wishlist">

          <svg class="icon" width="24" height="24">
            <use href="#i-heart"/>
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

    reasultDiv.appendChild(articleElement);
  });
}

async function categoryFilters() {
  const fetchCategoryData = await fetchcategoryBooks();

  categoryList.addEventListener("click", (e) => {
    const link = e.target.closest("[data-category-slug]");
    const slug = link.dataset.categorySlug;
    const category = fetchCategoryData.find((data) => data.slug === slug);
    selectedCategoryId = category.id;
    fetchBooks();
  });
}
categoryFilters();
sortFilter.addEventListener("change", fetchBooks);
clearFilter.addEventListener("click", () => {
  searchInput.value = "";
  sortFilter.value = "salesCount|desc";
  selectedCategoryId = "";
  location.href = location.pathname;
  minPriceValue = null;
  maxPriceValue = null;
  fetchBooks();
});


let book;
document.addEventListener("click", (e) => {
  const heartIcon = e.target.closest(".btn-favorite");
  if (!heartIcon) return;
  const bookcard = heartIcon.closest(".pcard");
  console.log(bookcard);
  book = {
    id: bookcard.dataset.id,
    image: bookcard.querySelector("img").src,
    title: bookcard.querySelector(".pcard__title").textContent,
    author: bookcard.querySelector(".pcard__author").textContent,
    price: bookcard.querySelector(".pcard__price").textContent,
  };
 

  if (heartIcon.classList.contains("is-active")) {
    heartIcon.classList.remove("is-active");
   
    wishList.removeBook(book.id);

  } else {
    heartIcon.classList.add("is-active");
  console.log("Book before saving:", book);
    wishList.addBook(book);
  
  }
    uppdateFavoriteBooks()
});

function uppdateFavoriteBooks() {
  const favoritesList = document.querySelector("#favorites-list");

  favoritesList.innerHTML = "";

  wishList.getBook().forEach((book) => {
    const li = document.createElement("li");
    li.innerHTML = `
  <h3>${book.title}</h3>
  <p>${book.author}</p>
  `;
    favoritesList.appendChild(li);
  });
}

priceFilter.addEventListener("click", () => {
  const min = minPrice.value;
  const max = maxPrice.value;
  priceError.textContent = "";

  if (min !== "" && max !== "" && Number(min) > Number(max)) {
    priceError.textContent =
  "The minimum price must be less than or equal to the maximum price."
    return;
  }

  minPriceValue = min;
  maxPriceValue = max;
  fetchBooks();
});



    uppdateFavoriteBooks()
