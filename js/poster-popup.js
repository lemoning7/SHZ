document.addEventListener("DOMContentLoaded", function () {
    const popup = document.getElementById("posterPopup");
    const closeButton = document.getElementById("posterClose");
    const hideToday = document.getElementById("hideToday");

    const today = new Date().toLocaleDateString("ko-KR");

    if (localStorage.getItem("posterHideDate") !== today) {
        popup.style.display = "flex";
    }

    closeButton.addEventListener("click", function () {
        if (hideToday.checked) {
            localStorage.setItem("posterHideDate", today);
        }

        popup.style.display = "none";
    });
});