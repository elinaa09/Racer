const bgMusic = new Audio("../assets/bg.mp3");
bgMusic.loop = true;
bgMusic.play().catch(() => {});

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

const bgImage = new Image;
const playerImage = new Image; 
const sheetImage = new Image;
const fireImage   = new Image();

bgImage.src     = "carbg.png";
playerImage.src = "car.png";
sheetImage.src  = "othercar.png";
fireImage.src   = "fire.png";


// spritesheet info
const sheetCols = 4
const sheetRows = 4;
const cellW     = 310;
const cellH     = 480;

let cars = [];

let score    = 0;
let speed    = 4;
let gameover = false;
let crashX   = 0;
let crashY   = 0;

let highScore = 0;

const saved = localStorage.getItem("racerHighScore");
if (saved){
    highScore = parseInt(saved);
}


document.getElementById("high-score").textContent = highScore;

//keyboard input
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

     // frozen frame when game is over
    if (gameover) {
        drawPlayer();
        drawCars();
        drawFire();
        return;
    }


