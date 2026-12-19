const cartLink = document.querySelector("#cart-link");
const ziroShopping = document.querySelector("#ziro-shopping");
const closeCart = document.querySelector("#close-cart");
const cartOverlay = document.querySelector("#cart-overlay");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartEmpty = document.querySelector("#cart-empty");
const cartMessage = document.querySelector("#cart-message");
let cartMessageTimer;
let bookShop = [];

const getbookShop = localStorage.getItem("bookshopLibrary");
if (getbookShop != null) {
  bookShop = JSON.parse(getbookShop);
}

cartLink.addEventListener("click", (e) => {
  e.preventDefault();
  cartOverlay.hidden = false;
  renderCart();
});

closeCart.addEventListener("click", () => {
  cartOverlay.hidden = true;
});

export function addToCard(book) {
  const hasBook = bookShop.find((item) => item.id === book.id);

  if (hasBook) {
    hasBook.quantity++;
  } else {
    bookShop.push({ ...book, quantity: 1 });
  }
  localStorage.setItem("bookshopLibrary", JSON.stringify(bookShop));
  renderCart();

  clearTimeout(cartMessageTimer);

  cartMessage.textContent = "Added to cart";
  cartMessage.classList.add("is-visible");

  cartMessageTimer = setTimeout(() => {
    cartMessage.classList.remove("is-visible");
  }, 1500);
}

function renderCart() {
  cartItems.innerHTML = "";

  if (bookShop.length === 0) {
    cartEmpty.hidden = false;
    cartTotal.textContent = 0;
    ziroShopping.textContent = 0;
    return;
  }

  cartEmpty.hidden = true;

  bookShop.forEach((item) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.title}">

        <div class="cart-item__title">
          ${item.title}
        </div>

        <div class="cart-item__price">
          ${item.price}
        </div>

        <div class="cart-item__quantity">
          ${item.quantity}
        </div>

        <div class="cart-item__subtotal">
          ${item.price * item.quantity}
        </div>

        <div class="cart-item__actions">
          <button type="button" class="increase-quantity">+</button>
          <button type="button" class="decrease-quantity">-</button>
    <button type="button" class="remove-book" aria-label="Remove book">
  <svg width="20" height="20" viewBox="0 0 24 24"
       fill="none" stroke="currentColor" stroke-width="1.5"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 6h18M9 6V3h6v3M5 6l1 14h12l1-14M10 10v6m4-6v6" />
  </svg>
</button>
        </div>
      </div>
    `;

    cartItems.append(div);
  });

  const totalBook = bookShop.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  ziroShopping.textContent = totalBook;

  const totalCard = bookShop.reduce((sum, item) => {
    return sum + item.quantity * item.price;
  }, 0);

  cartTotal.textContent = totalCard;
}

cartItems.addEventListener("click", (e) => {
  const cartItem = e.target.closest(".cart-item");

  if (!cartItem) return;

  const idBook = cartItem.dataset.id;

  const findBook = bookShop.find((item) => String(item.id) === String(idBook));

  if (!findBook) return;

  if (e.target.closest(".increase-quantity")) {
    findBook.quantity++;
  } else if (e.target.closest(".decrease-quantity")) {
    if (findBook.quantity === 1) {
      bookShop = bookShop.filter((item) => String(item.id) !== String(idBook));
    } else {
      findBook.quantity--;
    }
  } else if (e.target.closest(".remove-book")) {
    bookShop = bookShop.filter((item) => String(item.id) !== String(idBook));
  } else {
    return;
  }

  renderCart();
});
