# 📚 Bookworm Bookstore

A responsive bookstore storefront inspired by the Bookworm WooCommerce theme, built with HTML, CSS, and vanilla JavaScript.

## 📖 Description

Bookworm is a front-end portfolio project with a storefront, a searchable book catalog, and an account demo. The storefront loads book collections from a REST API. The wishlist and shopping cart use browser storage to keep selected books available across pages.

## ✨ Features

- Responsive storefront with desktop navigation and a mobile hamburger menu
- API-powered book collections for best sellers, featured books, biographies, and new releases
- Interactive collection tabs and Swiper carousels
- Book search with category and price-range filters, sorting, and a reset option
- Object-oriented wishlist built with the `FavoritList` class, with favorite indicators, a quick-access panel, and localStorage persistence
- Shopping cart with an item count, quantity controls, item removal, and a running total
- Demo registration, sign-in, and sign-out using browser storage

## 🛠️ Technologies

- HTML5 and CSS3
- CSS Grid, Flexbox, and media queries
- Vanilla JavaScript and ES modules
- Fetch API, REST API, and localStorage
- Swiper 11 via CDN

## 🔗 Live Demo

The planned GitHub Pages address is https://anahita-valipour.github.io/store-book/. The link will work once the repository is published and GitHub Pages is enabled.

## 📸 Preview

[![Bookworm project overview showing search, account, cart, wishlist, and storefront screens](./screenshots/project-overview.jpg)](./screenshots/project-overview.jpg)

Select the overview to open it at full size, or browse the individual screenshots below.

The storefront, search, cart, and wishlist previews use sample catalog data because the external API did not respond during capture.

### Storefront

| Mobile homepage | Desktop homepage |
| :---: | :---: |
| ![Bookworm homepage on mobile](./screenshots/mobile.png) | ![Bookworm homepage on desktop](./screenshots/desktop.png) |

| Mobile navigation | Featured book collections |
| :---: | :---: |
| ![Open mobile navigation menu](./screenshots/mobile-menu.png) | ![Featured books and collection tabs](./screenshots/book-collections.png) |

### Search and Filters

| Mobile search results | Desktop search results |
| :---: | :---: |
| ![Book catalog search results on mobile](./screenshots/search-mobile.png) | ![Desktop book search with category filters, price range, and sorting](./screenshots/search-desktop.png) |

### Account

| Sign in | Sign up |
| :---: | :---: |
| ![Sign-in form](./screenshots/sign-in.png) | ![Registration form](./screenshots/sign-up.png) |

### Shopping Cart and Wishlist

| Shopping cart | Wishlist |
| :---: | :---: |
| ![Shopping cart overlay with quantity controls and total](./screenshots/cart.png) | ![Wishlist panel and a selected favorite in search results](./screenshots/wishlist.png) |

## 📁 Project Structure

```text
store-book/
├── index.html           # Storefront
├── search.html          # Catalog and search results
├── account.html         # Account demo
├── style.css
├── search.css
├── account.css
├── index.js
├── categories.js
├── bestSales.js
├── biographies.js
├── favoriteauthors.js
├── featured.js
├── newreleases.js
├── swiper.js
├── saearch.js           # Search, filtering, and sorting
├── favoriteList.js      # Wishlist storage
├── wishlist.js          # Wishlist panel
├── shopcart.js          # Cart overlay and controls
├── account.js
├── loginForm.js
├── authenation.js
├── imges/               # Storefront images
├── screenshots/
│   ├── project-overview.jpg
│   ├── book-collections.png
│   ├── cart.png
│   ├── desktop.png
│   ├── mobile-menu.png
│   ├── mobile.png
│   ├── search-desktop.png
│   ├── search-mobile.png
│   ├── sign-in.png
│   ├── sign-up.png
│   └── wishlist.png
└── README.md
```

## 🚀 How to Run

Open the project folder in VS Code and start **Live Server** from `index.html`. With Python installed, you can also run the following command from the project folder.

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser. The book catalog and Swiper assets require an internet connection.

## 🎯 Learning Goals

- Build responsive storefront layouts with Grid, Flexbox, and media queries
- Fetch API data and render it dynamically with JavaScript
- Combine search, filtering, and sorting on a single results page
- Organize page behavior into JavaScript modules
- Manage cart and wishlist state with localStorage
- Practice encapsulation by keeping wishlist data and save logic private inside a JavaScript class
- Integrate tabs and carousels into a storefront

## 👩‍💻 Author

**Anahita Valipour** · [GitHub](https://github.com/anahita-valipour)

## 📄 Project Use

Built for educational and portfolio purposes. The account flow is a browser-only demo. Use sample credentials when trying it.
