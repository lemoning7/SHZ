
(function () {
  const scriptURL = new URL(document.currentScript.src);
  const basePath = scriptURL.pathname.replace(/\/js\/auth-guard\.js$/, "");

  const isLoggedIn =
    sessionStorage.getItem("schoolzoneLoggedIn") === "true";

  if (!isLoggedIn) {
    const currentURL =
      location.pathname + location.search + location.hash;

    const loginURL =
      basePath + "/index.html?next=" +
      encodeURIComponent(currentURL);

    location.replace(loginURL);
  }
})();
