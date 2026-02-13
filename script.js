const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const msg = document.getElementById("msg");
const song = document.getElementById("song");
const question = document.getElementById("question");
const container = document.querySelector(".container");
const loveLetter = document.getElementById("loveLetter");


noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});


yesBtn.addEventListener("click", () => {

    // move old content to corner & make small
    container.classList.add("small");
    question.classList.add("moveUp");

    // remove buttons
    yesBtn.style.display = "none";
    noBtn.style.display = "none";


    msg.innerHTML = "Yayyyy! I Love You So Much ❤️";

    // show love letter
    loveLetter.style.display = "block";

    // play music
    song.currentTime = 0;
    song.play().catch(e => console.log(e));

    // confetti shower
    confetti({
        particleCount: 200,
        spread: 200,
        origin: { y: 0.6 }
    });

    setInterval(() => {
        confetti({
            particleCount: 60,
            spread: 120,
            origin: { y: -0.1 }
        });
    }, 500);
});
