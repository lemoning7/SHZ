
const PASSWORD = "1214";

// 비밀번호 확인
function checkPassword() {

    const input =
        document.getElementById("password").value;

    if (input === PASSWORD) {

        // 로그인 상태 저장
        sessionStorage.setItem("schoolzoneLoggedIn", "true");

        // 원래 접속하려던 페이지가 있는지 확인
        const params = new URLSearchParams(location.search);
        const nextPage = params.get("next");

        // GitHub Pages의 프로젝트 경로 확인
        const basePath = location.pathname
            .replace(/\/index\.html$/, "")
            .replace(/\/$/, "");

        // 원래 페이지가 같은 사이트 내부 주소인지 확인
        if (
            nextPage &&
            nextPage.startsWith(basePath + "/") &&
            nextPage !== basePath + "/index.html"
        ) {

            location.href = nextPage;

        } else {

            // 원래 주소가 없다면 메인 페이지로 이동
            location.href = basePath + "/main/home.html";

        }

    } else {

        document.getElementById("error-message")
            .innerText =
            "비밀번호가 올바르지 않습니다.";

    }
}


// 엔터키를 눌러도 비밀번호 확인
document.getElementById("password")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            checkPassword();

        }

    });


// 비밀번호 보이기 / 숨기기
const toggleButton =
    document.getElementById("togglePassword");

toggleButton.addEventListener("click", function() {

    const pw =
        document.getElementById("password");

    if (pw.type === "password") {

        pw.type = "text";

    } else {

        pw.type = "password";

    }

});


// 화면을 처음 클릭했을 때 실행
document.addEventListener("click", function() {

    // 안내 문구 숨기기
    document.getElementById("click-guide").style.display = "none";

    // 비밀번호 화면 나타내기
    document.querySelector(".container").classList.add("show");

    // 배경음악 재생
    const bgm = document.getElementById("bgm");

    bgm.volume = 0.6;

    bgm.play().catch(() => {});

}, { once: true });
