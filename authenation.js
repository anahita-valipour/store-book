function manageAuth() {
  const authSection = document.querySelector("#authSection");
  const token = localStorage.getItem("token");

  if (!authSection) return;

  if (token) {
    const username = localStorage.getItem("userName");

    authSection.innerHTML = `
      <div class="user-menu-container">
        <button id="userIcon" type="button" aria-label="User menu"
                aria-controls="userMenu" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="1.5"
               stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="6.5" r="5" />
            <path d="M2 23v-1a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v1H2Z" />
          </svg>
        </button>

        <div id="userMenu" class="user-menu" hidden>
          <p class="user-menu__row">
            <span id="userMenuName"></span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="1.5" aria-hidden="true">
              <circle cx="12" cy="7" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2Z" />
            </svg>
          </p>

          <button id="logoutButton" class="user-menu__row" type="button">
            <span>خروج</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="1.5" stroke-linecap="round"
                 stroke-linejoin="round" aria-hidden="true">
              <path d="M10 4H5v16h5M9 12h12m-4-4 4 4-4 4" />
            </svg>
          </button>
        </div>
      </div>
    `;

    authSection.querySelector("#userMenuName").textContent = username || "User";

    const userIcon = authSection.querySelector("#userIcon");
    const userMenu = authSection.querySelector("#userMenu");

    userIcon.addEventListener("click", () => {
      userMenu.hidden = !userMenu.hidden;

    });

    authSection.querySelector("#logoutButton").addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("userName");
      location.href="index.html"
      // localStorage.removeItem("bookshopLibrary")
    });
  } else {
    authSection.innerHTML = `
      <a href="./account.html" aria-label="Account">
        <svg width="24" height="24" viewBox="0 0 24 24"
             fill="none" stroke="currentColor" stroke-width="1.5"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="6.5" r="5" />
          <path d="M2 23v-1a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v1H2Z" />
        </svg>
      </a>
    `;
  }
}

manageAuth();
