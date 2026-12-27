// Select all images and filter buttons
const imageBoxes = document.querySelectorAll(".image-box");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxStage = document.querySelector(".lightbox-stage");

let currentImages = [];
let currentIndex = 0;

// 1. Image filtering
function filterImages(category) {
    closeLightbox();

    filterButtons.forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.filter === category);
    });

    imageBoxes.forEach(function (box) {
        if (category === "all" || box.dataset.category === category) {
            box.style.display = "block";
        } else {
            box.style.display = "none";
        }
    });
}

// 2. Open image & 3D Interactive Card Tilt
imageBoxes.forEach(function (box) {
    // 3D mouse tilt effect on hover
    box.addEventListener("mousemove", function (event) {
        const rect = box.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -12;
        const rotateY = ((x - centerX) / centerX) * 12;

        box.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.03)`;
    });

    box.addEventListener("mouseleave", function () {
        box.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)";
    });

    // Open in 3D lightbox
    box.addEventListener("click", function () {
        currentImages = Array.from(imageBoxes).filter(function (item) {
            return item.style.display !== "none";
        });

        currentIndex = currentImages.indexOf(box);
        showImage();
        lightbox.style.display = "flex";
    });
});

// 3. Show selected image with 3D entrance replay
function showImage() {
    if (currentImages.length === 0) return;

    const selected = currentImages[currentIndex].querySelector("img");
    lightboxImage.src = selected.src;
    lightboxImage.alt = selected.alt;

    if (lightboxStage) {
        lightboxStage.style.animation = "none";
        void lightboxStage.offsetWidth;
        lightboxStage.style.animation = "popIn3D 0.38s cubic-bezier(0.22, 1, 0.36, 1)";
    }
}

// 4. Next and Previous
function changeImage(direction) {
    currentIndex = currentIndex + direction;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    showImage();
}

// 5. Close image
function closeLightbox() {
    lightbox.style.display = "none";
}

// 6. Close when clicking outside
lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// 7. Keyboard controls
document.addEventListener("keydown", function (event) {
    if (lightbox.style.display === "flex") {
        if (event.key === "ArrowRight") {
            changeImage(1);
        }

        if (event.key === "ArrowLeft") {
            changeImage(-1);
        }

        if (event.key === "Escape") {
            closeLightbox();
        }
    }
});
box.addEventListener("mouseleave", function () {
        box.style.transform = "";
    });