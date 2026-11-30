// 메인 이미지 슬라이드
const sliderTrack = document.getElementById("sliderTrack");

if (sliderTrack) {
  const slides = Array.from(sliderTrack.querySelectorAll("img"));
  const dotsArea = document.getElementById("slideDots");
  const prevButton = document.getElementById("prevSlide");
  const nextButton = document.getElementById("nextSlide");
  let currentSlide = 0;
  let slideTimer;

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `${index + 1}번 이미지 보기`);
    dot.addEventListener("click", () => {
      showSlide(index);
      restartTimer();
    });
    dotsArea.appendChild(dot);
  });

  const dots = Array.from(dotsArea.querySelectorAll("button"));

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === currentSlide);
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function restartTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(nextSlide, 4000);
  }

  nextButton.addEventListener("click", () => {
    nextSlide();
    restartTimer();
  });

  prevButton.addEventListener("click", () => {
    prevSlide();
    restartTimer();
  });

  showSlide(0);
  restartTimer();
}

// 달력
const calendarDays = document.getElementById("calendarDays");

if (calendarDays) {
  const monthLabel = document.getElementById("monthLabel");
  const selectedDateLabel = document.getElementById("selectedDate");
  const scheduleList = document.getElementById("scheduleList");
  const prevMonthButton = document.getElementById("prevMonth");
  const nextMonthButton = document.getElementById("nextMonth");

  const today = new Date();
  let displayedYear = today.getFullYear();
  let displayedMonth = today.getMonth();
  let selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  function dateKey(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function showSelectedSchedule(date) {
    const key = dateKey(date.getFullYear(), date.getMonth(), date.getDate());
    const events = schedules[key] || [];
    selectedDateLabel.textContent =
      `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;

    scheduleList.innerHTML = "";

    if (events.length === 0) {
      const item = document.createElement("li");
      item.textContent = "등록된 일정이 없습니다.";
      scheduleList.appendChild(item);
      return;
    }

    events.forEach((eventText) => {
      const item = document.createElement("li");
      item.textContent = eventText;
      scheduleList.appendChild(item);
    });
  }

  function renderCalendar() {
    monthLabel.textContent = `${displayedYear}년 ${displayedMonth + 1}월`;
    calendarDays.innerHTML = "";

    const firstDay = new Date(displayedYear, displayedMonth, 1).getDay();
    const lastDate = new Date(displayedYear, displayedMonth + 1, 0).getDate();
    const previousMonthLastDate = new Date(displayedYear, displayedMonth, 0).getDate();

    for (let i = 0; i < 42; i++) {
      let dayNumber;
      let cellDate;
      let isOtherMonth = false;

      if (i < firstDay) {
        dayNumber = previousMonthLastDate - firstDay + i + 1;
        cellDate = new Date(displayedYear, displayedMonth - 1, dayNumber);
        isOtherMonth = true;
      } else if (i >= firstDay + lastDate) {
        dayNumber = i - (firstDay + lastDate) + 1;
        cellDate = new Date(displayedYear, displayedMonth + 1, dayNumber);
        isOtherMonth = true;
      } else {
        dayNumber = i - firstDay + 1;
        cellDate = new Date(displayedYear, displayedMonth, dayNumber);
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.textContent = dayNumber;

      const key = dateKey(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate());

      if (isOtherMonth) button.classList.add("other-month");
      if (key === dateKey(today.getFullYear(), today.getMonth(), today.getDate())) {
        button.classList.add("today");
      }
      if (key === dateKey(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate())) {
        button.classList.add("selected");
      }
      if (schedules[key] && schedules[key].length > 0) {
        button.classList.add("has-event");
      }

      button.addEventListener("click", () => {
        selectedDate = cellDate;
        displayedYear = cellDate.getFullYear();
        displayedMonth = cellDate.getMonth();
        renderCalendar();
        showSelectedSchedule(selectedDate);
      });

      calendarDays.appendChild(button);
    }
  }

  prevMonthButton.addEventListener("click", () => {
    displayedMonth--;
    if (displayedMonth < 0) {
      displayedMonth = 11;
      displayedYear--;
    }
    renderCalendar();
  });

  nextMonthButton.addEventListener("click", () => {
    displayedMonth++;
    if (displayedMonth > 11) {
      displayedMonth = 0;
      displayedYear++;
    }
    renderCalendar();
  });

  renderCalendar();
  showSelectedSchedule(selectedDate);
}
