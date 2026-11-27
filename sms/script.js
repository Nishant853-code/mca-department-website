let allNotices = [];

// Build cards for faculty and advisors
function showFaculty(list, id) {
  let html = "";
  for (let p of list) {
    html += `<div class="card">
               <div class="circle">${p.initial}</div>
               <h3>${p.name}</h3>
               <p class="post">${p.role}</p>
               ${p.info ? `<p>${p.info}</p>` : ""}
               <p class="email">${p.contact}</p>
             </div>`;
  }
  document.getElementById(id).innerHTML = html;
}

// Fetch data from data.json
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    allNotices = data.notices;
    document.getElementById("notices").innerHTML = allNotices.join("  |  ");
    showFaculty(data.faculty, "faculty-list");
    showFaculty(data.advisors, "advisor-list");
  })
  .catch(() => alert("Open index.html using VS Code Live Server"));

// Open & close popup login box
function openLogin(type) {
  document.getElementById("login-box").style.display = "flex";
  document.getElementById("user-form").style.display = type === "user" ? "block" : "none";
  document.getElementById("admin-form").style.display = type === "admin" ? "block" : "none";
}

function closeLogin() {
  document.getElementById("login-box").style.display = "none";
}

// User login (shows Welcome + Logout in top right)
function checkUser(e) {
  e.preventDefault();
  let id = document.getElementById("userid").value;
  let pass = document.getElementById("userpass").value;

  if (id === "student" && pass === "1234") {
    e.target.reset();
    closeLogin();
    document.getElementById("login-area").innerHTML =
      `<span>Welcome, <b>${id}</b></span>
       <button type="button" class="login-btn" onclick="logout()">Logout</button>`;
  } else {
    alert("Wrong User ID or Password");
  }
}

// Admin login (shows Add Notice + Logout in top right)
function checkAdmin(e) {
  e.preventDefault();
  let id = document.getElementById("adminid").value;
  let pass = document.getElementById("adminpass").value;

  if (id === "admin" && pass === "admin123") {
    e.target.reset();
    closeLogin();
    document.getElementById("login-area").innerHTML =
      `<button type="button" class="login-btn" onclick="addNotice()">+ Add Notice</button>
       <button type="button" class="login-btn" onclick="logout()">Logout</button>`;
  } else {
    alert("Wrong Admin ID or Password");
  }
}

// Admin can add a live notice to the moving ticker
function addNotice() {
  let text = prompt("Enter new notice:");
  if (text) {
    allNotices.unshift(text);
    document.getElementById("notices").innerHTML = allNotices.join("  |  ");
  }
} 

// Reset top-right corner back to login buttons
function logout() {
  document.getElementById("login-area").innerHTML =
    `<button type="button" class="login-btn" onclick="openLogin('user')">User Login</button>
     <button type="button" class="login-btn" onclick="openLogin('admin')">Admin Login</button>`;
}

// Enquiry form alert
function sendEnquiry(e) {
  e.preventDefault();
  alert("Thank you, " + document.getElementById("name").value + "! We will contact you soon.");
  e.target.reset();
}