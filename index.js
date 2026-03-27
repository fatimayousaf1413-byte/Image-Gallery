const images = document.querySelectorAll(".gallery img");
const lightBox = document.querySelector(".light-box");
const lightBoxImg = document.querySelector(".light-box img");
const closeBtn = document.querySelector(".close-btn");

images.forEach((image) => {
    image.addEventListener('click', (e) => {
        lightBox.classList.add("show")
        lightBoxImg.src = image.src
    })
});

closeBtn.addEventListener('click', (e) => {
    lightBox.classList.remove("show")
});

lightBox.addEventListener('click', (e) => {
    if (e.target == lightBox) {
        lightBox.classList.remove("show")
    }
});