const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// ---------- SIGNUP ----------
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch("/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();
      message.textContent = data.message;

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("name", data.name);
        window.location.href = "home.html";
      }
    } catch (err) {
      console.error(err);
      message.textContent = "Server not reachable!";
    }
  });
}

// ---------- LOGIN ----------
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      message.textContent = data.message;

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("name", data.name);
        window.location.href = "home.html";
      }
    } catch (err) {
      console.error(err);
      message.textContent = "Server not reachable!";
    }
  });
}
