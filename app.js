// ---------- Helper functions ----------

// localStorage-la irundhu users-ai edukkum
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || {};
}

// users-ai localStorage-la save pannum
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Password-ai ragasiya code-aa maathum (simple hash)
function hashPassword(password) {
  let h = 5381;
  for (const c of password) {
    h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
  }
  return "h" + h.toString(16);
}

// Message-ai kaattum (ok = true na green, false na red)
function showMessage(id, text, ok) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "message " + (ok ? "success" : "error");
}

// ---------- REGISTER ----------
function registerUser() {
  const username = document.getElementById("regUser").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPass").value;
  const users = getUsers();

  if (username === "") {
    showMessage("regMsg", "Username required", false);
    return;
  }
  if (username in users) {
    showMessage("regMsg", "Username already exists", false);
    return;
  }
  const emailRule = /^[\w.+-]+@[\w-]+\.[\w.-]+$/;
  if (!emailRule.test(email)) {
    showMessage("regMsg", "Invalid email", false);
    return;
  }
  const strong = password.length >= 8 &&
                 /[A-Z]/.test(password) &&
                 /[a-z]/.test(password) &&
                 /\d/.test(password);
  if (!strong) {
    showMessage("regMsg", "Weak password (8+ chars, capital, small, number)", false);
    return;
  }

  // Ellaam sari na save pannu
  users[username] = { email: email, password: hashPassword(password) };
  saveUsers(users);

  showMessage("regMsg", "Registration successful! Opening login page...", true);
  setTimeout(function () {
    window.location.href = "login.html";   // login page open aagum
  }, 1500);
}

// ---------- LOGIN ----------
function loginUser() {
  const username = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value;
  const users = getUsers();

  if (!(username in users)) {
    showMessage("loginMsg", "User not found", false);
    return;
  }
  if (users[username].password !== hashPassword(password)) {
    showMessage("loginMsg", "Invalid password", false);
    return;
  }

  // Login success: yaaru login panraanga nu gnabagam vaikkum
  sessionStorage.setItem("currentUser", username);
  window.location.href = "form.html";
}
// ---------- PAGE PROTECTION ----------
// Login pannaama form/data page-ku vandha login page-ku anuppum
function checkLogin() {
  if (!sessionStorage.getItem("currentUser")) {
    window.location.href = "login.html";
  }
}

function logout() {
  sessionStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// ---------- FORM DATA ----------
function getEntries() {
  return JSON.parse(localStorage.getItem("formData")) || [];
}

// Submit click aana data-va store pannum
function saveForm(event) {
  event.preventDefault();   // page refresh aagaama thadukkum

  const entry = {
    user: sessionStorage.getItem("currentUser"),
    name: document.getElementById("fName").value.trim(),
    phone: document.getElementById("fPhone").value.trim(),
    dept: document.getElementById("fDept").value,
    message: document.getElementById("fMsg").value.trim(),
    time: new Date().toLocaleString()
  };

  const entries = getEntries();
  entries.push(entry);
  localStorage.setItem("formData", JSON.stringify(entries));

  window.location.href = "data.html";   // data page open aagum
}

// Store aana data-va table-la kaattum
function showData() {
  const entries = getEntries();
  const body = document.getElementById("dataBody");

  if (entries.length === 0) {
    document.getElementById("emptyMsg").textContent = "No data stored yet.";
    return;
  }

  entries.forEach(function (e, i) {
    const row = document.createElement("tr");
    [i + 1, e.user, e.name, e.phone, e.dept, e.message, e.time].forEach(function (value) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    body.appendChild(row);
  });
}