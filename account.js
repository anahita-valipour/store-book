////////// register ////////




function showNotification(message, type = "success") {
  const notification = document.querySelector("#notification");
  notification.innerHTML = message;
  notification.className =
    type === "error" ? "notification show error" : "notification show";

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

document.querySelector("#register-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const userName = document.querySelector("#register-username").value;
  const passWord = document.querySelector("#register-password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const regesterUser = users.find((user) => user.userName === userName);

  if (regesterUser) {
    showNotification("This user is already registered", "error");
    return;
  }

  users.push({ userName, passWord });
  localStorage.setItem("users", JSON.stringify(users));

  showNotification("Registration successful");
});
