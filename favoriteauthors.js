const fetchFavoriteAuthors = async () => {
  try {
    const response = await fetch(
      "https://abzardeveloper.com/wp-json/bookstore/v1/authors?isFeatured=true",
    );

    if (!response.ok) {
      throw new Error("network not ok");
    }
    const data = await response.json();

    const favoriteAuthorDiv = document.querySelector("#favorite-authors");

    data.forEach((book) => {
      const divElement = document.createElement("div");
      divElement.classList.add("swiper-slide");
      divElement.classList.add("author");

      divElement.innerHTML = `  
                <img class="author__img" src="${book.image}" alt="${book.name}" />
 <h3 class="author__name">${book.name}</h3>
                <p class="Published__books">${book.publishedBooksCount} Published Books</p>
       `;
      favoriteAuthorDiv.appendChild(divElement);
    });
  } catch (err) {
    console.log(err);
  }
};
fetchFavoriteAuthors();
