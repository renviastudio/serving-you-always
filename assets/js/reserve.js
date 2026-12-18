const user = TennisAuth.current();
if (!user) {
  TennisAuth.requireUser("reserve.html");
} else {
  document.querySelector("#hello").textContent = `${user.name}، روز و ساعت زمین را انتخاب کنید.`;

  const hours = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
  ];
  const dayFormat = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  const upcoming = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + index);
    const iso = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return { iso, label: dayFormat.format(date) };
  });

  let selected = upcoming[0].iso;
  const daysEl = document.querySelector("#days");
  const hoursEl = document.querySelector("#hours");
  const notice = document.querySelector("#notice");

  const say = (text, ok) => {
    notice.textContent = text;
    notice.classList.remove("hidden", "text-[#ffd0c2]", "text-[#d7ffe8]");
    notice.classList.add(ok ? "text-[#d7ffe8]" : "text-[#ffd0c2]");
  };

  const renderDays = () => {
    daysEl.replaceChildren(
      ...upcoming.map((day) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = day.label;
        button.className =
          "shrink-0 rounded-full px-4 py-2 text-sm " +
          (day.iso === selected ? "bg-ivory font-medium text-ink" : "bg-white/10 text-white");
        button.addEventListener("click", () => {
          selected = day.iso;
          notice.classList.add("hidden");
          renderDays();
          renderHours();
        });
        return button;
      })
    );
  };

  const renderHours = () => {
    const taken = TennisAuth.bookings().filter((item) => item.date === selected);
    hoursEl.replaceChildren(
      ...hours.map((time) => {
        const booking = taken.find((item) => item.time === time);
        const mine = booking && booking.email === user.email;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "rounded-2xl px-3 py-4 text-sm font-medium";
        if (!booking) {
          button.className += " bg-ivory text-ink";
          button.textContent = time;
        } else if (mine) {
          button.className += " bg-court text-white";
          button.textContent = `${time} · رزرو شما`;
        } else {
          button.className += " cursor-not-allowed bg-white/15 text-white/45";
          button.textContent = `${time} · گرفته شده`;
          button.disabled = true;
        }
        button.addEventListener("click", () => {
          const result = mine ? TennisAuth.cancel(selected, time) : TennisAuth.book(selected, time);
          if (!result.ok) {
            say(result.message, false);
            return;
          }
          say(mine ? "رزرو لغو شد." : `ساعت ${time} برای شما ثبت شد.`, true);
          renderHours();
        });
        return button;
      })
    );
  };

  renderDays();
  renderHours();
}
