const requested = new URLSearchParams(location.search).get("next");
const nextPage = requested === "reserve.html" ? "reserve.html" : "reserve.html";

const gate = document.querySelector("#gate");
const profile = document.querySelector("#profile");
const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const loginTab = document.querySelector("#tab-login");
const registerTab = document.querySelector("#tab-register");

const activeTab = "rounded-full bg-ivory px-4 py-2 font-medium text-ink";
const idleTab = "rounded-full px-4 py-2 text-white/80";

const showError = (node, message) => {
  node.textContent = message;
  node.classList.remove("hidden");
};

const showProfile = (user) => {
  gate.classList.add("hidden");
  profile.classList.remove("hidden");
  document.querySelector("#profile-name").textContent = user.name;
  document.querySelector("#profile-email").textContent = user.email;
  document.querySelector("#edit-name").value = user.name;
  document.querySelector("#edit-email").value = user.email;
  document.querySelector("#avatar").textContent = user.name.trim().charAt(0);
};

const showLogin = () => {
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
  loginTab.className = activeTab;
  registerTab.className = idleTab;
};

const showRegister = () => {
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
  registerTab.className = activeTab;
  loginTab.className = idleTab;
};

const user = TennisAuth.current();
if (user) showProfile(user);

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(loginForm);
  const result = TennisAuth.login(data.get("email"), data.get("password"));
  if (!result.ok) {
    showError(document.querySelector("#login-error"), result.message);
    return;
  }
  location.href = nextPage;
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(registerForm);
  const result = TennisAuth.register({
    name: data.get("name"),
    email: data.get("email"),
    password: data.get("password"),
  });
  if (!result.ok) {
    showError(document.querySelector("#register-error"), result.message);
    return;
  }
  location.href = nextPage;
});

document.querySelector("#profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = document.querySelector("#profile-message");
  const result = TennisAuth.updateProfile({
    name: data.get("name"),
    email: data.get("email"),
    currentPassword: data.get("currentPassword"),
    nextPassword: data.get("nextPassword"),
  });
  message.classList.remove("hidden", "text-[#ffd0c2]", "text-[#d7ffe8]");
  message.textContent = result.ok ? "پروفایل ذخیره شد." : result.message;
  message.classList.add(result.ok ? "text-[#d7ffe8]" : "text-[#ffd0c2]");
  if (result.ok) {
    event.currentTarget.currentPassword.value = "";
    event.currentTarget.nextPassword.value = "";
    showProfile(TennisAuth.current());
  }
});

document.querySelector("#logout").addEventListener("click", () => {
  TennisAuth.logout();
  location.href = "./account.html";
});
