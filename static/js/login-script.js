document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent actual form submission

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const remember = document.getElementById("rememberMe").checked;

  if (username === "" || password === "") {
    alert("Please enter both username and password.");
  } else {
    alert(`Logging in as ${username}.\nRemember Me: ${remember}`);
    // Here you can implement actual login logic
  }
});
