const hambergerMenu = document.querySelector("#hamberger-menu");
const mobileMenu = document.querySelector("#mobile-menu");
const mobileMenuClose= document.querySelector("#mobile-menu__close")


  hambergerMenu.addEventListener("click", () => {
    mobileMenu.style.display = "block";
  });
  mobileMenuClose.addEventListener("click", () => {
    mobileMenu.style.display = "none";
  });

export const fetchcategoryBooks = async () => {
  try {
    const response = await fetch(
      "https://abzardeveloper.com/wp-json/bookstore/v1/categories?limit=5",
    );

    if (!response.ok) {
      throw new Error("network not ok");
    }
    const data = await response.json();

    
    return data
  } catch (err) {
    console.log(err);
  }
};



async function renderBookCategory() {

  let dataBooks=await fetchcategoryBooks();
  const categoriesDiv = document.querySelector("#categories__grid");
  categoriesDiv.innerHTML=""
  dataBooks.forEach((book) => {
    const elementA = document.createElement("a");
    elementA.classList.add("category");
    elementA.classList.add(book.slug);

    elementA.innerHTML = `               
            <img class="category__icon" width="64" height="64" src="${book.image}">
            <h3 class="category__title">${book.name}</h3>
            <span class="category__link">Shop Now</span>`;
    categoriesDiv.appendChild(elementA);
  });
}

if( document.querySelector("#categories__grid")){
renderBookCategory() 
}
