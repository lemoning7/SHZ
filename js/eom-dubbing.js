document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("dubbingSearch");
    const searchButton = document.getElementById("dubbingSearchBtn");
    const searchMessage = document.getElementById("dubbingSearchMessage");

    let highlightedRows = [];

    // 검색 강조 해제
    function clearHighlight() {
        highlightedRows.forEach(function (row) {
            row.classList.remove("search-highlight");
        });

        highlightedRows = [];
    }

    // 검색 기능
    function searchDubbing() {

        const keyword = searchInput.value.trim().toLowerCase();

        clearHighlight();
        searchMessage.textContent = "";

        if (keyword === "") {
            searchMessage.textContent = "검색할 작품명이나 제목을 입력해 주세요.";
            return;
        }

        const rows = document.querySelectorAll(".dubbing-table tbody tr");
        let foundRows = [];
        let foundCategories = [];

        rows.forEach(function (row) {

            const rowText = row.textContent.toLowerCase();

            const aliasMatch = Object.entries(dubbingAliases).some(function ([name, aliases]) {
                return rowText.includes(name.toLowerCase()) &&
                    aliases.some(alias => alias.toLowerCase().includes(keyword));
            });

        if (rowText.includes(keyword) || aliasMatch) {
                foundRows.push(row);

                const category = row.closest(".dubbing-category");

                if (category && !foundCategories.includes(category)) {
                    foundCategories.push(category);
                }
            }

        });

        if (foundRows.length === 0) {
            searchMessage.textContent = "검색 결과가 없습니다.";
            return;
        }

        // 검색 결과가 속한 분야 열기
        foundCategories.forEach(function (category) {
            category.open = true;
        });

        // 검색 결과 작품 전체 강조
        foundRows.forEach(function (row) {
            const workNameCell = row.querySelector(".work-name-cell");

            if (workNameCell) {
                const rowspan = Number(workNameCell.getAttribute("rowspan")) || 1;

                workNameCell.classList.add("search-highlight");

                let currentRow = row;

                for (let i = 0; i < rowspan; i++) {
                    currentRow.classList.add("search-highlight");

                    currentRow.querySelectorAll("td").forEach(function (cell) {
                        cell.classList.add("search-highlight");
                    });

                    currentRow = currentRow.nextElementSibling;
                }
            } else {
                row.classList.add("search-highlight");

                row.querySelectorAll("td").forEach(function (cell) {
                    cell.classList.add("search-highlight");
                });
            }
        });

highlightedRows = document.querySelectorAll(".search-highlight");

        // 첫 번째 검색 결과로 이동
        setTimeout(function () {
            foundRows[0].scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 100);

        searchMessage.textContent =
            foundRows.length + "개의 검색 결과를 찾았습니다.";
    }

    const dubbingAliases = {
    "귀멸의 칼날": ["귀칼"],
    "강철의 연금술사": ["강연금"],
    "나의 히어로 아카데미아": ["나히아"],
    "슬램덩크": ["슬덩"],
    "시간을 달리는 소녀": ["시달소"],
    "진격의 거인": ["진격거"],
    "쿠키런 킹덤": ["쿠킹덤"],
    "하루만 네가 되고 싶어": ["하네되"]
    };

    // 검색 버튼
    searchButton.addEventListener("click", searchDubbing);

    // Enter 키 검색
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchDubbing();
        }
    });

    // 다른 곳을 클릭하면 강조 해제
    document.addEventListener("click", function (event) {

        if (event.target.closest("#dubbingSearchBtn")) {
            return;
        }

        clearHighlight();
    });

});