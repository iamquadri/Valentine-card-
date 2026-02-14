

document.addEventListener("DOMContentLoaded", function () {

    const name = "MY GRACE?";

    const retryBtn = document.getElementById("retryBtn");
    const errorPage = document.getElementById("errorPage");
    const valentinePage = document.getElementById("valentinePage");
    const question = document.getElementById("question");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const typewriter = document.getElementById("typewriter");

    // Floating hearts background
    function createFloatingHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart-float");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }

    setInterval(createFloatingHeart, 500);

    // Retry button
    if (retryBtn) {
        retryBtn.addEventListener("click", function () {
            errorPage.classList.add("hidden");
            valentinePage.classList.remove("hidden");
            question.textContent = `WILL YOU BE MY VALENTINE, ${name} 💖`;
        });
    }

    // YES button
    if (yesBtn) {
        yesBtn.addEventListener("click", function () {
            launchConfetti();
            setTimeout(() => {
                window.location.href = "love.html";
            }, 2000);
        });
    }

    // NO button shrinks
    // if (noBtn) {
    //     noBtn.addEventListener("click", function () {
    //         let currentSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
    //         noBtn.style.fontSize = (currentSize - 2) + "px";
    //     });
    // }


    if (noBtn) {
    noBtn.addEventListener("mouseover", function () {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

        noBtn.style.position = "absolute";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
    });
}



    // Typewriter (love page only)
    if (typewriter) {
        const message = `My sweet ${name}, ❤️
You make my world brighter every single day.
Choosing you is the easiest YES of my life.
QUADRI love you endlessly. 💕`;

        let i = 0;
        function typing() {
            if (i < message.length) {
                typewriter.innerHTML += message.charAt(i);
                i++;
                setTimeout(typing, 50);
            }
        }
        typing();
    }

    // Confetti
    function launchConfetti() {
        for (let i = 0; i < 120; i++) {
            const confetti = document.createElement("div");
            confetti.style.position = "fixed";
            confetti.style.width = "8px";
            confetti.style.height = "8px";
            confetti.style.backgroundColor =
                "hsl(" + Math.random() * 360 + ",100%,50%)";
            confetti.style.top = "0";
            confetti.style.left = Math.random() * window.innerWidth + "px";
            confetti.style.borderRadius = "50%";
            confetti.style.zIndex = "9999";

            document.body.appendChild(confetti);

            let fall = setInterval(() => {
                confetti.style.top =
                    parseFloat(confetti.style.top) + 5 + "px";
                if (parseFloat(confetti.style.top) > window.innerHeight) {
                    clearInterval(fall);
                    confetti.remove();
                }
            }, 20);
        }
    }

});