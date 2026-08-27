const enterButton = document.getElementById("enterButton");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");
const musicText = document.getElementById("musicText");

const particles = document.getElementById("particles");

const fileError = document.getElementById("fileError");
const errorText = document.getElementById("errorText");

let musicPlaying = false;


/* =========================================
   TAKE YOUR TIME BUTTON
========================================= */

enterButton.addEventListener("click", function () {

    // Start the song IMMEDIATELY from the user's click
    music.volume = 0.7;

    music.currentTime = 0;

    music.play()
        .then(() => {
            musicPlaying = true;
            musicText.textContent = "Playing our song";
            musicButton.classList.add("playing");
        })
        .catch((error) => {
            console.log("Music error:", error);
            musicText.textContent = "Tap to play ♪";
        });


    // Reveal the website
    mainContent.classList.add("visible");

    // Scroll to the appreciation section
    setTimeout(() => {
        mainContent.scrollIntoView({
            behavior: "smooth"
        });
    }, 200);

});


/* =========================================
   MUSIC BUTTON
========================================= */

musicButton.addEventListener("click", function () {

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        musicText.textContent = "Play our song";

        musicButton.classList.remove("playing");

    } else {

        music.play()
            .then(() => {

                musicPlaying = true;

                musicText.textContent = "Playing our song";

                musicButton.classList.add("playing");

            })
            .catch((error) => {

                console.log("Music error:", error);

                musicText.textContent = "Tap to play ♪";

            });

    }

});


/* =========================================
   PARTICLES
========================================= */

function createParticles() {

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.bottom =
            Math.random() * -100 + "px";

        particle.style.animationDuration =
            Math.random() * 10 + 10 + "s";

        particle.style.animationDelay =
            Math.random() * 10 + "s";

        particle.style.transform =
            `scale(${Math.random() + 0.5})`;

        particles.appendChild(particle);

    }

}

createParticles();


/* =========================================
   IMAGE CHECK
========================================= */

const images = document.querySelectorAll("img");

images.forEach((image) => {

    image.addEventListener("error", () => {

        image.style.display = "none";

        const parent = image.parentElement;

        parent.style.background =
            "linear-gradient(135deg, #210912, #3a1421)";

        const message = document.createElement("div");

        message.style.position = "absolute";
        message.style.inset = "0";
        message.style.display = "flex";
        message.style.alignItems = "center";
        message.style.justifyContent = "center";
        message.style.textAlign = "center";
        message.style.padding = "20px";
        message.style.color = "#d6aebb";
        message.style.fontFamily = "DM Sans, sans-serif";
        message.style.fontSize = "13px";

        message.innerHTML =
            `Image not found:<br><strong>${image.getAttribute("src")}</strong>`;

        parent.style.position = "relative";

        parent.appendChild(message);

        fileError.classList.remove("hidden");

        errorText.innerHTML =
            "The website can't find one of the pictures.<br><br>" +
            "Make sure these are in the SAME folder as index.html:<br><br>" +
            "<strong>momo1.jpeg</strong><br>" +
            "<strong>momo2.jpeg</strong><br>" +
            "<strong>momo3.jpeg</strong>";

    });

});


/* =========================================
   IMAGE SCROLL EFFECT
========================================= */

const allImages = document.querySelectorAll(
    ".memory-image img, .gallery-card img, .floating-photo img"
);

window.addEventListener("scroll", () => {

    allImages.forEach((image) => {

        const rect = image.getBoundingClientRect();

        const windowHeight = window.innerHeight;

        if (
            rect.top < windowHeight &&
            rect.bottom > 0
        ) {

            const progress =
                (windowHeight - rect.top) /
                (windowHeight + rect.height);

            const movement =
                (progress - 0.5) * 12;

            image.style.transform =
                `scale(1.03) translateY(${movement}px)`;

        }

    });

});


/* =========================================
   SPACEBAR MUSIC CONTROL
========================================= */

document.addEventListener("keydown", (event) => {

    if (event.code === "Space") {

        event.preventDefault();

        if (musicPlaying) {

            music.pause();

            musicPlaying = false;

            musicText.textContent = "Play our song";

            musicButton.classList.remove("playing");

        } else {

            music.play()
                .then(() => {

                    musicPlaying = true;

                    musicText.textContent = "Playing our song";

                    musicButton.classList.add("playing");

                });

        }

    }

});