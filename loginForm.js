////////// login ////////
const ziroShopping = document.querySelector("#ziro-shopping");
function showNotification(message, type = "success") {
  const notification = document.querySelector("#notification");
  notification.innerHTML = message;
  notification.className =
    type === "error" ? "notification show error" : "notification show";

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

document.querySelector("#login-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const userName = document.querySelector("#login-username").value;
  const passWord = document.querySelector("#login-password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(
    (user) => user.userName === userName && user.passWord === passWord,
  );

  if (validUser) {
    const token = btoa(JSON.stringify({ userName, exp: Date.now() + 86400000 }));
    localStorage.setItem("token", token);
    localStorage.setItem("userName", userName);
    showNotification("Login successful");
    window.location.href = "index.html";
 
  } else {
showNotification("Incorrect username or password", "error");
  }
});
