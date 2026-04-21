function switchSection(section) {
  document.querySelectorAll(".card").forEach(card => card.classList.add("hidden"));
  if (section === "login") document.getElementById("loginSection").classList.remove("hidden");
  if (section === "register") document.getElementById("registerSection").classList.remove("hidden");
  if (section === "user") document.getElementById("userDashboard").classList.remove("hidden");
  if (section === "admin") document.getElementById("adminDashboard").classList.remove("hidden");
}

// Register user
async function registerUser() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  const response = await fetch("http://localhost:5000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.text();
  alert(data);
}

// Login user
async function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const role = document.getElementById("loginRole").value;

  const response = await fetch("http://localhost:5000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, role }),
  });

  if (response.ok) {
    const data = await response.json();
    alert(data.message);
  } else {
    alert("Login failed!");
  }
}

function loadUserDashboard(email) {
  document.getElementById("userName").textContent = email;
  const menu = [
    { name: "Idli", price: 30 },
    { name: "Dosa", price: 40 },
    { name: "Tea", price: 10 },
    { name: "Fried Rice", price: 70 },
  ];

  const list = document.getElementById("userMenuList");
  list.innerHTML = menu
    .map(item => `<div class='menu-item'><span>${item.name}</span><span>₹${item.price}</span></div>`)
    .join("");

  switchSection("user");
}

function loadAdminDashboard(email) {
  const menu = [
    { name: "Puri", price: 35 },
    { name: "Paneer Rice", price: 80 },
    { name: "Coffee", price: 20 },
  ];

  const list = document.getElementById("adminMenuList");
  list.innerHTML = menu
    .map(item => `<div class='menu-item'><span>${item.name}</span><span>₹${item.price}</span></div>`)
    .join("");

  switchSection("admin");
}

function addItem() {
  const name = prompt("Enter item name:");
  const price = prompt("Enter price:");
  if (name && price) alert(`Item ${name} (₹${price}) added successfully!`);
}

function logout() {
  alert("Logged out!");
  switchSection("login");
}
