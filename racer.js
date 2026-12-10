const raceMusic = new Audio("assets/raceaudio.mp3");
raceMusic.loop = true;
raceMusic.play().catch(() => {});

const crashMusic = new Audio("assets/bg.mp3");
crashMusic.loop = true;

// browsers block music until the player does something, so try again on the first key
document.addEventListener("keydown", function() {

    if (!gameover) {
        raceMusic.play().catch(() => {});
    }
},{ once: true });


// the menu page saves the level, we read it here
const level = localStorage.getItem("difficulty") || "normal";

const levels = {
    easy:   { startSpeed: 4, maxSpeed: 10, maxCars: 2, speedUpEvery: 5 },
    normal: { startSpeed: 6, maxSpeed: 14, maxCars: 3, speedUpEvery: 3 },
    hard:   { startSpeed: 8, maxSpeed: 16, maxCars: 4, speedUpEvery: 2 }
};

const settings = levels[level] || levels.normal;

const scale = 1.3;

// canvas
const canvas = document.getElementById("board");
const ctx    = canvas.getContext("2d");

canvas.width  = 500 * scale;
canvas.height = 500 * scale;

const laneGap = 100 * scale;
const leftLane = 150 * scale;
const centerLane =250 * scale;
const rightLane  = 350 * scale;
const lanes = [leftLane, centerLane, rightLane];

let markerY = 0;

//playersize
const playerW = 50* scale;
const playerH = 80* scale;
let playerX = centerLane;
let playerY = 400* scale;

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
        playerX = playerX - laneGap;
     }

     if (e.code =="ArrowRight" && playerX < rightLane) {
        playerX = playerX + laneGap;
    }
 
});


//add a new opponent car
function addCar(){
      
    const randomLane = lanes[Math.floor(Math.random() * lanes.length)];

// pick a random car from the spritesheet
    const randomCol = Math.floor(Math.random() * sheetCols);
    const randomRow = Math.floor(Math.random() * sheetRows);

    const newCar= {
        x:   randomLane,
        y:   -100* scale,
        w:   50* scale,
        h:   80* scale,
        col: randomCol,
        row: randomRow
    };

    cars.push(newCar);
}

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
    const fireSize = 60 * scale;
     ctx.drawImage(fireImage, crashX - fireSize / 2, crashY - fireSize / 2, fireSize, fireSize);
}


function drawLaneMarkers() {
    ctx.fillStyle = "white";
    for (let y = -100; y < canvas.height; y += laneGap) {
      ctx.fillRect(leftLane   + 45 *scale, y + markerY, 10*scale, 50*scale);
      ctx.fillRect(centerLane + 45 *scale, y + markerY, 10*scale, 50*scale);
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

    raceMusic.pause();
    crashMusic.currentTime = 0;
    crashMusic.play().catch(() => {});
 
    if (score > highScore) {
        highScore = score;
        localStorage.setItem(scoreKey, highScore);
    
    }
     document.getElementById("high-score").textContent = highScore;
     document.getElementById("final-score").textContent = score;
     document.getElementById("final-high").textContent  = highScore;
     document.getElementById("game-over-screen").classList.remove("hidden");
    }

function  restartGame() {
    playerX = centerLane;
    playerY = 400 * scale;
    cars = [];
    score = 0;
    speed = settings.startSpeed;
    gameover = false;
    markerY = 0;

    crashMusic.pause();
    raceMusic.currentTime =0;
    raceMusic.play().catch(() => {});

    document.getElementById("current-score").textContent = score;
    document.getElementById("game-over-screen").classList.add("hidden");
}

function drawEverything() {
    ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
    drawLaneMarkers();
    drawCars();
    drawPlayer();

    if (gameover) {
        drawFire();
    }
}

function update() {

    if (gameover) {
        drawEverything();
        return;
    }

// animate lane markers
 markerY = markerY + speed * 2 * scale;
  if (markerY >= laneGap) {
        markerY = 0;
  }

//move each car down
for (let i = 0; i < cars.length; i++) {

    cars[i].y = cars[i].y + speed *scale;


    if (isCrashing(cars[i])) {
        doGameOver();
        drawEverything();
        return;
    }

if (cars[i].y - cars[i].h / 2 > canvas.height) {
     cars.splice(i, 1);
     i = i - 1;
     score = score + 1;
     document.getElementById("current-score").textContent = score;
 
 // go faster every few cars, but not past the level's max speed
        if (score % settings.speedUpEvery == 0 && speed < settings.maxSpeed) {
            speed = speed + 1;

        }
    }
}


// add new car if fewer than level allows
if (cars.length < settings.maxCars) {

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
