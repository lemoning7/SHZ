const albumPhotos = document.querySelectorAll(".album-photo");

const photoModal = document.getElementById("photo-modal");
const modalImage = document.getElementById("modal-image");
const closeModal = document.getElementById("close-modal");
const downloadPhoto = document.getElementById("download-photo");

albumPhotos.forEach(photo => {
  photo.addEventListener("click", function () {
    modalImage.src = this.src;

    downloadPhoto.href = this.src;
    downloadPhoto.download = this.src.split("/").pop();

    photoModal.classList.add("active");
  });
});

closeModal.addEventListener("click", function () {
  photoModal.classList.remove("active");
});

photoModal.addEventListener("click", function (e) {
  if (e.target === photoModal) {
    photoModal.classList.remove("active");
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    photoModal.classList.remove("active");
  }
});