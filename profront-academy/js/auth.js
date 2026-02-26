// Ro'yxatdan o'tish
function register(event) {
  event.preventDefault();

  const name = document.getElementById("name")?.value;
  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;
  const confirmPassword = document.getElementById("confirmPassword")?.value;

  // Validatsiya
  if (!name || !email || !password || !confirmPassword) {
    showAlert("Barcha maydonlarni to'ldiring", "danger");
    return;
  }

  if (password !== confirmPassword) {
    showAlert("Parollar mos kelmadi", "danger");
    return;
  }

  if (password.length < 6) {
    showAlert("Parol kamida 6 belgidan iborat bo'lishi kerak", "danger");
    return;
  }

  // Email formatini tekshirish
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showAlert("Noto'g'ri email format", "danger");
    return;
  }

  // Foydalanuvchi borligini tekshirish
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const userExists = users.some((u) => u.email === email);

  if (userExists) {
    showAlert("Bu email allaqachon ro'yxatdan o'tgan", "danger");
    return;
  }

  // Yangi foydalanuvchi yaratish
  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    enrolledCourses: ["HTML5 Masterclass", "CSS3 Advanced"],
    progress: {
      "HTML5 Masterclass": 80,
      "CSS3 Advanced": 0,
    },
    certificates: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // Avtomatik kirish
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", JSON.stringify(newUser));

  showAlert("Ro'yxatdan o'tish muvaffaqiyatli!", "success");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1500);
}

// Kirish
function login(event) {
  event.preventDefault();

  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  if (!email || !password) {
    showAlert("Email va parolni kiriting", "danger");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    showAlert("Email yoki parol noto'g'ri", "danger");
    return;
  }

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", JSON.stringify(user));

  showAlert("Kirish muvaffaqiyatli!", "success");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1500);
}

// Chiqish
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");
  showAlert("Chiqish muvaffaqiyatli!", "success");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}

// Test foydalanuvchi yaratish
function createTestUser() {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  // Test foydalanuvchi mavjudligini tekshirish
  if (!users.some((u) => u.email === "test@email.com")) {
    const testUser = {
      id: 1,
      name: "Test Foydalanuvchi",
      email: "test@email.com",
      password: "123456",
      enrolledCourses: ["HTML5 Masterclass", "CSS3 Advanced"],
      progress: {
        "HTML5 Masterclass": 80,
        "CSS3 Advanced": 45,
      },
      certificates: ["HTML5 Masterclass"],
      createdAt: new Date().toISOString(),
    };

    users.push(testUser);
    localStorage.setItem("users", JSON.stringify(users));
  }
}

// Test foydalanuvchini yaratish
createTestUser();
