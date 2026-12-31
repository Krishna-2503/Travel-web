function getEl(id) {
  return document.getElementById(id);
}

let loginMsg = getEl("loginMsg");
let exploreInput = getEl("exploreInput");
let exploreMsg = getEl("exploreMsg");

// 1. Plan This Trip buttons
document.querySelectorAll(".card .small-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    let trip = btn.closest(".card").querySelector("h3").textContent;
    loginMsg.textContent = "Selected: " + trip + " — login to continue!";
    getEl("login").scrollIntoView({ behavior: "smooth" });
  });
});

// 2. Explore tags click
document.querySelectorAll(".tag-btn").forEach((tag) => {
  tag.addEventListener("click", () => {
    exploreInput.value = tag.textContent;
    exploreMsg.textContent = "Great pick! Ready to explore " + tag.textContent + ".";
  });
});

// 3. Explore form submit
getEl("exploreForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let place = exploreInput.value.trim();
  exploreMsg.textContent = place ? "Exploring " + place + "!" : "Please enter a place.";
});

// 4. Login form submit
getEl("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let username = getEl("loginUsername").value.trim();
  let email = getEl("loginEmail").value.trim();
  let pass = getEl("loginPassword").value.trim();

  if (!username || !email || !pass) {
    loginMsg.textContent = "Please fill username, email and password.";
  } else if (pass.length < 6) {
    loginMsg.textContent = "Password must be at least 6 characters.";
  } else {
    loginMsg.textContent = "Welcome back, " + username + "!";
    document.querySelector(".nav-login").textContent = username;
    getEl("loginPassword").value = "";
  }
});

//dark mode button 

getEl("darkModeBtn").addEventListener("click" , (e) => {
    document.body.classList.toggle("dark");
})
