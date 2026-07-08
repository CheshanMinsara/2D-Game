function controller(event) {
    //alert(event.key);

    // Game Start

    if (event.key == "Enter") {
        if (runWorker == 0) {
            run();
            runSound.play(); // Start playing the sound when the animation starts
            updateScore();
            moveBackground();
            //generateFlames();
            flameLocations.forEach(generateFlames);
        }
    }

    // Jump

    if (event.key == " ") {
        if (jumpworker == 0) {
            if (runWorker != 0) { // Not Equal to 0 (!=)

                clearInterval(runWorker); // Stop the run animation
                //runWorker = 0;
                runSound.pause(); // Pause the run sound when the animation stops
                jump();
                jumpSound.play(); // Start playing the sound when the animation starts
            }
        }
    }
}

// Add Sounds

var runSound = new Audio("GameResources/run.mp3");
runSound.loop = true; // Loop the sound

var jumpSound = new Audio("GameResources/jump.mp3");

var deadSound = new Audio("GameResources/dead.mp3");

// Add Run Animation

var runImageNumber = 1;
var runWorker = 0;

function run() {
    runWorker = setInterval(() => {
        runImageNumber = runImageNumber + 1;

        if (runImageNumber == 9) {
            runImageNumber = 1;
        }
        document.getElementById("boy").src = "GameResources/run" + runImageNumber + ".png";
    }, 120); // Added interval time
}

// Add Jump Animation

var jumpImageNumber = 1;
var jumpworker = 0;
var boyMarginTop = 315;

function jump() {
    jumpworker = setInterval(() => {
        jumpImageNumber = jumpImageNumber + 1;

        if (jumpImageNumber < 8) {
            boyMarginTop = boyMarginTop - 30;
        }

        if (jumpImageNumber > 7) {
            boyMarginTop = boyMarginTop + 30;
        }

        document.getElementById("boy").style.marginTop = boyMarginTop + "px";

        if (jumpImageNumber == 13) {
            jumpImageNumber = 1;
            clearInterval(jumpworker); // Stop the jump animation
            jumpworker = 0;
            run(); // Start the run animation again
            runSound.play(); // Start playing the sound when the animation starts
        }
        document.getElementById("boy").src = "GameResources/jump" + jumpImageNumber + ".png";
    }, 120); // Added interval time
}

// Score

var score = 0;
var scoreWorker = 0;

function updateScore() {
    scoreWorker = setInterval(() => {
        if (score == 3000) {
            alert("You Win !");
            window.location.reload();
        }
        score = score + 10;
        document.getElementById("score").innerHTML = score;
    }, 100); // Update score every 100ms
}

// Move Background

var a = 0;
var backgroundWorker = 0;

function moveBackground() {
    backgroundWorker = setInterval(() => {
        a = a - 20;
        document.getElementById("background").style.backgroundPositionX = a + "px";
    }, 100);
}

// Dead Animation

var deadImageNumber = 0;
var deadWorker = 0;

function dead() {
    deadWorker = setInterval(() => {
        deadImageNumber = deadImageNumber + 1;

        if (deadImageNumber == 11) {
            clearInterval(deadWorker);
            alert("You Lost, Try Again !");
            window.location.reload();
        }

        document.getElementById("boy").src = "GameResources/dead" + deadImageNumber + ".png";
    }, 100);
}

// Flames

var flameLocations = [800, 1400, 2000, 2600, 3000, 3500, 3900, 4400, 4800, 5400, 5700];
var flameWorker = 0;

function generateFlames(h) {

    var flame = document.createElement("img");
    flame.src = "GameResources/flame.gif";
    flame.className = "flame";
    flame.style.marginLeft = h + "px";
    document.getElementById("background").appendChild(flame);

    flameWorker = setInterval(() => {
        if (flameWorker !== 0) {
            h = h - 20;
            flame.style.marginLeft = h + "px";
        }

        if (h == -200) {
            if (jumpworker == 0) {
                clearInterval(runWorker);
                clearInterval(jumpworker);
                clearInterval(scoreWorker);
                clearInterval(backgroundWorker);
                clearInterval(flameWorker);
                runSound.pause();
                dead();
                deadSound.play();
            }
        }
    }, 100);
}

// End