import { FavoritList } from "./favoriteList.js";
const wishList = new FavoritList();
const wishlistToggle = document.querySelector("#wishlist-toggle");  

    wishlistToggle.addEventListener("click",()=>{
  
      const miniFavoriteList=document.querySelector("#mini-favoriteList")
      miniFavoriteList.hidden =!miniFavoriteList.hidden
      miniFavoriteList.innerHTML=""
      wishList.getBook().forEach((book)=>{

        const divListFav=document.createElement("div")
      divListFav.classList.add("mini-cart__item")
divListFav.innerHTML=`            
                         <h3 class="mini-cart__title">${book.title}</h3>
                       <p class="mini-cart__price">${book.price}</p>
                    <p class="mini-cart__empty" id="wishlist-empty">
                    </p>
          
                   `
                   miniFavoriteList.append(divListFav)
      })
    })
