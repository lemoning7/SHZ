document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("gameSearch");
    const searchButton = document.getElementById("gameSearchBtn");
    const searchMessage = document.getElementById("gameSearchMessage");

    const headings = document.querySelectorAll(".alphabet-heading");
    const groups = document.querySelectorAll(".game-group");
    const mainHeadings = document.querySelectorAll(".alphabet-main-heading");

    // 처음에는 모든 게임 목록 접기
    groups.forEach(function (group) {
        group.hidden = true;
        group.classList.remove("open");
    });

    let highlightedGame = [];

// 화면 클릭 시 검색 강조 해제
document.addEventListener("click", function (event) {

    // 검색 버튼을 누른 경우에는 강조 유지
    if (event.target.closest("#gameSearchBtn")) {
        return;
    }

    highlightedGame.forEach(function (game) {
        game.classList.remove("search-highlight");
    });

    highlightedGame = [];
});

    // 상위 카테고리 열기
    function openSection(section) {
        section.classList.add("open");

        const mainHeading = section.previousElementSibling;

        if (mainHeading && mainHeading.classList.contains("alphabet-main-heading")) {
            mainHeading.classList.add("active");
        }
    }

    // 상위 카테고리 닫기
    function closeSection(section) {
        section.classList.remove("open");

        const mainHeading = section.previousElementSibling;

        if (mainHeading && mainHeading.classList.contains("alphabet-main-heading")) {
            mainHeading.classList.remove("active");
        }

        section.querySelectorAll(".game-group").forEach(function (group) {
            closeGroup(group);
        });
    }

    // 게임 목록 열기
    function openGroup(group) {
        group.hidden = false;
        group.classList.add("open");

        const heading = group.previousElementSibling;

        if (heading && heading.classList.contains("alphabet-heading")) {
            heading.classList.add("active");
        }

        // 소속된 상위 카테고리도 열기
        const section = group.closest(".alphabet-section");

        if (section) {
            openSection(section);
        }
    }

    // 게임 목록 닫기
    function closeGroup(group) {
        group.hidden = true;
        group.classList.remove("open");

        const heading = group.previousElementSibling;

        if (heading && heading.classList.contains("alphabet-heading")) {
            heading.classList.remove("active");
        }
    }

    // 한글 / 영어 상위 카테고리 클릭
    mainHeadings.forEach(function (heading) {

        heading.addEventListener("click", function () {

            const section = heading.nextElementSibling;

            if (!section || !section.classList.contains("alphabet-section")) {
                return;
            }

            if (section.classList.contains("open")) {
                closeSection(section);
            } else {
                openSection(section);
            }

        });

    });

    // 글자별 목록 클릭
    headings.forEach(function (heading) {

        heading.addEventListener("click", function () {

            const group = heading.nextElementSibling;

            if (!group || !group.classList.contains("game-group")) {
                return;
            }

            if (group.hidden) {
                openGroup(group);
            } else {
                closeGroup(group);
            }

        });

    });

    // 게임 별칭 등록
    const gameAliases = {
        "마인크래프트 (Minecraft)": ["마크"],
        "리그 오브 레전드 (League of Legends)": ["롤"],
        "전략적 팀 전투": ["롤체"],
        "Grand Theft Auto4 (GTA4)": ["그타"],
        "Grand Theft Auto5 (GTA5)": ["그타"],
        "브이알챗 (VRChat)": ["브챗"],
        "젠레스 존 제로": ["젠존제"],
        "콜 오브 듀티 (Call of Duty)": ["콜옵"],
        "파피 플레이타임2 (Poppy Playtime2)": ["뽀삐", "빠삐"],
        "파피 플레이타임3 (Poppy Playtime3)": ["뽀삐", "빠삐"],
        "파피 플레이타임4 (Poppy Playtime4)": ["뽀삐", "빠삐"],
        "파피 플레이타임5 (Poppy Playtime5)": ["뽀삐", "빠삐"],
        "펍지: 배틀그라운드 (PUBG: BATTLEGROUNDS)": ["배그"],
        "호그와트 레거시 (Hogwarts Legacy)": ["해리포터"],
        "포테이토 플리즈 (POTATO PLEASE)": ["감자"],
        "피크 (PEAK)": ["등산"],
        "더브 나이트 라이브 (Dub Night Live)": ["더빙", "더빙게임"]
    };

// 게임 검색
    function searchGame() {

    const keyword = searchInput.value.trim().toLowerCase();

    document.querySelectorAll(".game-item").forEach(function (item) {
        item.classList.remove("search-highlight");
    });

    searchMessage.textContent = "";

    if (keyword === "") {
        searchMessage.textContent = "검색할 게임 이름을 입력해 주세요.";
        return;
    }

    const gameItems = document.querySelectorAll(".game-item");

    let foundGames = [];
    let foundGroups = [];

    gameItems.forEach(function (item) {

        const name = item.querySelector(".game-name");

        if (!name) return;

        const gameName = name.textContent.trim();
        const lowerGameName = gameName.toLowerCase();

        let isMatch = lowerGameName.includes(keyword);

        const aliases = gameAliases[gameName] || [];

        aliases.forEach(function (alias) {
            if (alias.toLowerCase().includes(keyword)) {
                isMatch = true;
            }
        });

        if (isMatch) {
            foundGames.push(item);

            const group = item.closest(".game-group");

            if (group && !foundGroups.includes(group)) {
                foundGroups.push(group);
            }
        }

    });

    if (foundGames.length === 0) {
        searchMessage.textContent = "검색 결과가 없습니다.";
        return;
    }

    // 검색된 게임이 속한 목록 모두 열기
    foundGroups.forEach(function (group) {
        openGroup(group);
    });

    // 검색된 게임 모두 강조하기
foundGames.forEach(function (game) {
    game.classList.add("search-highlight");
    });

    highlightedGame = foundGames;

    setTimeout(function () {
        foundGames[0].scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 100);

    searchMessage.textContent = foundGames.length + "개의 검색 결과를 찾았습니다.";
}

    // 검색 버튼
    searchButton.addEventListener("click", searchGame);

    // Enter 키 검색
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchGame();
        }
    });

    // 빠른 이동 버튼
    document.querySelectorAll(".game-nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const targetHeading = document.querySelector(targetId);

            if (!targetHeading) return;

            const targetGroup = targetHeading.nextElementSibling;

            if (targetGroup && targetGroup.classList.contains("game-group")) {
                openGroup(targetGroup);
            }

        });

    });

});