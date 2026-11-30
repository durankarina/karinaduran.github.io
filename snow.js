const snow = document.getElementById("snow");

function createSnowflake() {

    const flake = document.createElement("div");

    flake.classList.add("snowflake");

    flake.innerHTML = "❄";

    flake.style.left = Math.random() * 100 + "vw";

    flake.style.opacity = Math.random();

    flake.style.fontSize = (Math.random() * 15 + 10) + "px";

    flake.style.animationDuration = (Math.random() * 3 + 3) + "s";

    snow.appendChild(flake);

    setTimeout(() => {
        flake.remove();
    }, 10000);
}

setInterval(createSnowflake, 50);