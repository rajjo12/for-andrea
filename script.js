const loveButton = document.getElementById("loveButton");
const surprise = document.getElementById("surprise");

loveButton.addEventListener("click", function() {

    surprise.classList.toggle("hidden");

    if (!surprise.classList.contains("hidden")) {
        loveButton.innerHTML = "You are special ❤️";
    } else {
        loveButton.innerHTML = "Click for a surprise 💌";
    }

});

// Floating hearts animation

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}

setInterval(createHeart, 400);