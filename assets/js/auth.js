window.TennisAuth = (() => {
  const USERS = "tennis-users";
  const SESSION = "tennis-session";
  const BOOKS = "tennis-bookings";

  const read = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  };

  const users = () => read(USERS);
  const saveUsers = (list) => localStorage.setItem(USERS, JSON.stringify(list));

  const current = () => {
    const email = localStorage.getItem(SESSION);
    if (!email) return null;
    return users().find((user) => user.email === email) || null;
  };

  const register = ({ name, email, password }) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName) return { ok: false, message: "نام را وارد کنید." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, message: "ایمیل معتبر نیست." };
    }
    if (password.length < 6) {
      return { ok: false, message: "رمز باید حداقل ۶ کاراکتر باشد." };
    }
    const list = users();
    if (list.some((user) => user.email === cleanEmail)) {
      return { ok: false, message: "با این ایمیل قبلاً حساب ساخته شده." };
    }
    list.push({ name: cleanName, email: cleanEmail, password });
    saveUsers(list);
    localStorage.setItem(SESSION, cleanEmail);
    return { ok: true };
  };

  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const user = users().find((item) => item.email === cleanEmail && item.password === password);
    if (!user) return { ok: false, message: "ایمیل یا رمز اشتباه است." };
    localStorage.setItem(SESSION, user.email);
    return { ok: true };
  };

  const logout = () => localStorage.removeItem(SESSION);

  const updateProfile = ({ name, email, currentPassword, nextPassword }) => {
    const user = current();
    if (!user) return { ok: false, message: "اول وارد شوید." };
    if (user.password !== currentPassword) {
      return { ok: false, message: "رمز فعلی اشتباه است." };
    }
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName) return { ok: false, message: "نام را وارد کنید." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, message: "ایمیل معتبر نیست." };
    }
    if (nextPassword && nextPassword.length < 6) {
      return { ok: false, message: "رمز جدید باید حداقل ۶ کاراکتر باشد." };
    }
    const list = users();
    if (list.some((item) => item.email === cleanEmail && item.email !== user.email)) {
      return { ok: false, message: "این ایمیل برای حساب دیگری است." };
    }
    const next = list.map((item) =>
      item.email === user.email
        ? {
            name: cleanName,
            email: cleanEmail,
            password: nextPassword || item.password,
          }
        : item
    );
    saveUsers(next);
    localStorage.setItem(SESSION, cleanEmail);
    return { ok: true };
  };

  const bookings = () => read(BOOKS);
  const saveBookings = (list) => localStorage.setItem(BOOKS, JSON.stringify(list));

  const book = (date, time) => {
    const user = current();
    if (!user) return { ok: false, message: "اول وارد شوید." };
    const list = bookings();
    if (list.some((item) => item.date === date && item.time === time)) {
      return { ok: false, message: "این ساعت گرفته شده." };
    }
    list.push({ email: user.email, date, time });
    saveBookings(list);
    return { ok: true };
  };

  const cancel = (date, time) => {
    const user = current();
    if (!user) return { ok: false, message: "اول وارد شوید." };
    saveBookings(
      bookings().filter(
        (item) => !(item.email === user.email && item.date === date && item.time === time)
      )
    );
    return { ok: true };
  };

  const requireUser = (nextPage) => {
    if (!current()) {
      const safeNext = nextPage === "reserve.html" ? "reserve.html" : "reserve.html";
      location.replace(`./account.html?next=${encodeURIComponent(safeNext)}`);
      return false;
    }
    return true;
  };

  return {
    current,
    register,
    login,
    logout,
    updateProfile,
    bookings,
    book,
    cancel,
    requireUser,
  };
})();
