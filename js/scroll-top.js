const topButton = document.createElement("button");

topButton.id = "topButton";
topButton.className = "top-button";
topButton.setAttribute("aria-label", "맨 위로 이동");
topButton.textContent = "↑";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 버튼을 만들고 싶을 때 마다

// HTML /head 안에 아래 코드를,
// <link rel="stylesheet" href="../../css/scroll-top.css">

//  HTML /body 바로 위에 아래 코드를 넣어주면 됨
// <script src="../../js/scroll-top.js"></script>