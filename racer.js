const bgMusic = new Audio("assets/raceaudio.mp3");
bgMusic.loop = true;
bgMusic.play().catch(() => {});

// browsers block music until the player does something, so try again on the first key
document.addEventListener("keydown", function() {
    bgMusic.play().catch(() => {});
}, { once: true });


// the menu page saves the level, we read it here
const level = localStorage.getItem("difficulty") || "normal";

const levels = {
    easy: {startspeed:3, maxSpeed: 8,  maxCars: 2, speedUpEvery: 5 },
    normal: { startSpeed: 4, maxSpeed: 11, maxCars: 2, speedUpEvery: 3 },
    hard: { startSpeed: 6, maxSpeed:14, maxCars: 3, speedUpEvery: 2 }
};

const settings = levels[level] || levels.normal;

// canvas
const canvas = document.getElementById("board");
const ctx    = canvas.getContext("2d");

canvas.width  = 500;
canvas.height = 500;

const leftLane = 150;
const centerLane =250;
const rightLane  = 350;
const lanes = [leftLane, centerLane, rightLane];

let markerY = 0;

//playersize
const playerW = 50;
const playerH = 80;
let playerX = 250;
let playerY = 400;

const bgImage = new Image();
const playerImage = new Image(); 
const sheetImage = new Image();
const fireImage   = new Image();

bgImage.src     = "assets/carbg.png";
playerImage.src = "assets/car.png";
sheetImage.src  = "assets/othercar.png";
fireImage.src   = "assets/fire.png";


// spritesheet info
const sheetCols = 4;
const sheetRows = 4;
const cellW     = 310;
const cellH     = 480;

let cars = [];

let score    = 0;
let speed    = settings.startSpeed;
let gameover = false;
let crashX   = 0;
let crashY   = 0;


// each level keeps its own high score
const scoreKey = "racerHighScore_" + level;
let highScore = 0;

const saved = localStorage.getItem(scoreKey);
if (saved) {
    highScore = parseInt(saved);
}

document.getElementById("high-score").textContent = highScore;
document.getElementById("level-name").textContent = level;

//keyboard 
document.addEventListener("keydown", function(e) {

    if (gameover) {
         return;
    }

     if (e.code == "ArrowLeft" && playerX > leftLane) {
        playerX = playerX - 100;
     }

     if (e.code =="ArrowRight" && playerX < rightLane) {
        playerX = playerX + 100;
    }
 
});


//add a new opponent car
function addCar(){
      
    const randomLane = lanes[Math.floor(Math.random() * lanes.length)];
}


// pick a random car from the spritesheet
    const randomCol = Math.floor(Math.random() * sheetCols);
    const randomRow = Math.floor(Math.random() * sheetRows);

    const newCar= {
         x:   randomLane,
         y:   -100,
         w:   50,
         h:   80,
         col: randomCol,
         row: randomRow
    };

    cars.push(newCar);


function  drawCarFromSheet(car) {

    // where to draw on the canvas
    const drawX = car.x - car.w / 2;
    const drawY = car.y - car.h / 2;

     // where to cut from on the spritesheet
    const srcX = car.col * cellW;
    const srcY = car.row * cellH;

    ctx.drawImage(
         sheetImage,
         srcX, srcY, cellW, cellH,
           drawX, drawY, car.w, car.h  // draw on canvas
    );
}

function drawPlayer() {
    ctx.drawImage(playerImage, 
    playerX - playerW / 2,
    playerY - playerH / 2,
    playerW, playerH);
}

function drawCars(){
    for (let i = 0; i < cars.length; i++) {
        drawCarFromSheet(cars[i]);
    }
}

function drawFire() {
    ctx.drawImage(fireImage, crashX - 40, crashY - 40, 80, 80);
}

function drawLaneMarkers() {
    ctx.fillStyle = "white";
    for (let y = -100; y < canvas.height; y += 100) {
      ctx.fillRect(leftLane   + 45, y + markerY, 10, 50);
      ctx.fillRect(centerLane + 45, y + markerY, 10, 50);
    }
}


function isCrashing(car) {

    const playerLeft   = playerX - playerW / 2;
    const playerRight  = playerX + playerW / 2;
    const playerTop    = playerY - playerH / 2;
    const playerBottom = playerY + playerH / 2;

    const carLeft = car.x - car.w / 2;
    const carRight  = car.x + car.w / 2;
    const carTop = car.y - car.h / 2;
    const carBottom = car.y + car.h / 2;

    const hitsX = playerLeft < carRight  && playerRight  > carLeft;
    const hitsY = playerTop < carBottom && playerBottom > carTop;

     return hitsX && hitsY;
}

function doGameOver() {

    gameover = true;
    crashX   = playerX;
    crashY = playerY - playerH / 2;
 
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("driveHighScore", highScore);
    }
     document.getElementById("high-score").textContent = highScore;
     document.getElementBId("final-score").textContent = score;
     document.getElementById("final-high").textContent  = highScore;
     document.getElementById("game-over-screen").classList.remove("hidden");
    }

function  restartGame() {
    playerX = 250;
    playerY = 400;
    cars = [];
    score = 0;
    speed = settings.startSpeed;
    gameover = false;
    markerY = 0;

    document.getElementById("current-score").textContent = score;
    document.getElementById("game-over-screen").classList.add("hidden");
}

function update() {
    if (gameover) {
        drawEverything();
        return;
    }

// animate lane markers
 markerY = markerY + speed * 2;
  if (markerY >= 100) {
        markerY = 0;
  }

   ctx.fillStyle = "white";
    for (let y = -100; y < canvas.height; y += 100) {
        ctxfillRect(leftLane   + 45, y + markerY, 10, 50);
        ctxfillRect(centerLane + 45, y + markerY, 10, 50);
    }


   // move each car down
     for (let i = 0; i < cars.length; i++) {
         cars[i].y = cars[i].y + speed;
         
        if (isCrashing(cars[i])) {
             doGameOver();
             return;

        }

            //move each car down
              for (let i = 0; i < cars.length; i++) {

                 cars[i].y = cars[i].y + speed;

                 if (isCrashing(cars[i])) {
                    doGameOver();
                    return;
                 }

                 if (cars[i].y - cars[i].h / 2 > canvas.height) {
            cars.splice(i, 1);
            i = i - 1;
            score = score + 1;
            document.getElementById("current-score").textContent = score;
 
            if (score % 3 == 0) {
                speed = speed + 1;
            }
        }
    }

    // car left the screen: point for you
    if (cars[i].y - cars[i].h / 2 > canvas.height) {
        cars.splice(i, 1);
        i = i -1;
        score = score + 1;
        document.getElementById("current-score").texContent = score;

        // go faster every
        if (score % settings.speedUpEvery == 0 && speed < settings.maxSpeed) {
                speed = speed + 1;
        }
    }
}

    // add new car if fewer than 2 on screen
    if (cars.length < 2) {

       let topIsClear = true;

       for (let i = 0; i < cars.length; i++) {
        if (cars[i].y < cars[i].h * 1.5) {
                topIsClear = false;
        }
    }

    if (topIsClear) {
          addCar();
    }
}
 drawEverything();
}
setInterval(update, 1000 / 60);
