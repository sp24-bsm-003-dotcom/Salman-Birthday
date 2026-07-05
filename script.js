// ======================================
// HAPPY BIRTHDAY SALLU ❤️
// ======================================

// -------------------------
// TYPEWRITER SETTINGS
// -------------------------

const text = "Happy Birthday Sallu ❤️";
let i = 0;

// -------------------------
// LOVE LETTER
// -------------------------

const letter = `My Dearest Sallu ❤️,

Happy Birthday, my love...

Before anything else...

I want to say I'm sorry.

I'm sorry for every moment I made you upset.

I'm sorry for every misunderstanding,
every unnecessary argument,
and every time I failed to express how much you truly mean to me.

Please know that none of those moments
could ever change what I feel for you.

Since 16 March,
you've become one of the most beautiful parts of my life.

You became my comfort.

My happiness.

My safe place.

Whenever life feels heavy,
you're the person my heart searches for.

Every time I hear
"Until I Found You",

I smile because it reminds me of us.

Thank you for choosing me.

Thank you for staying.

Thank you for loving me,
even when I wasn't easy to understand.

If I could give you one gift today...

It would be letting you see yourself through my eyes.

You'd finally know

how special,

how handsome,

how kind,

and how deeply loved you really are.

Happy Birthday My Angry Bird ❤️

I promise to keep loving you,

supporting you,

annoying you,

laughing with you,

and making memories with you.

Forever.

Always.

❤️

Forever Yours,

Fariii 🌙❤️`;

let letterIndex = 0;
let letterStarted = false;

// ======================================
// PASSWORD
// ======================================

function checkPassword() {

    let pass = document.getElementById("password").value;

    if (pass === "16-03") {

        document.getElementById("lock-screen").style.display = "none";
        document.getElementById("website").style.display = "block";

        createStars();

        setInterval(createHeart, 700);

        setInterval(createShootingStar, 4000);

        i = 0;
        document.getElementById("typing").innerHTML = "";

        document.getElementById("journeyBtn").style.display = "none";

        typeWriter();

    } else {

        document.getElementById("error").innerHTML =
            "❤️ That's not our special date.";

    }

}

// ======================================
// HERO TYPEWRITER
// ======================================

function typeWriter() {

    const typing = document.getElementById("typing");

    if (i < text.length) {

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter, 100);

    }

    else {

        setTimeout(function () {

            document.getElementById("journeyBtn").style.display = "inline-block";

        }, 800);

    }

}

// ======================================
// TWINKLING STARS
// ======================================

function createStars() {

    for (let i = 0; i < 250; i++) {

        const star = document.createElement("div");

        star.classList.add("star");

        star.style.left = Math.random() * window.innerWidth + "px";

        star.style.top = Math.random() * window.innerHeight + "px";

        star.style.animationDelay = Math.random() * 5 + "s";

        document.body.appendChild(star);

    }

}

// ======================================
// SHOOTING STAR
// ======================================

function createShootingStar() {

    const star = document.createElement("div");

    star.classList.add("shooting-star");

    star.style.left = Math.random() * window.innerWidth + "px";

    star.style.top = Math.random() * 300 + "px";

    document.body.appendChild(star);

    setTimeout(function () {

        star.remove();

    }, 3000);

}

// ======================================
// FLOATING HEARTS
// ======================================

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(function () {

        heart.remove();

    }, 7000);

}

// ======================================
// OPEN LOVE LETTER
// ======================================

function openLetter() {

    if (letterStarted) return;

    letterStarted = true;

    document.querySelector(".envelope-flap").style.transform =
        "rotateX(180deg)";

    document.querySelector(".wax-seal").style.opacity = "0";

    setTimeout(function () {

        document.getElementById("paper").style.display = "block";

        letterIndex = 0;

        document.getElementById("letterText").innerHTML = "";

        typeLetter();

        const music = document.getElementById("loveSong");

        if (music) {

            music.play().catch(() => {

                console.log("Music autoplay blocked.");

            });

        }

    }, 900);

}

// ======================================
// LETTER TYPEWRITER
// ======================================

function typeLetter() {

    const target = document.getElementById("letterText");

    if (letterIndex < letter.length) {

        target.innerHTML += letter.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeLetter, 45);

    }

}