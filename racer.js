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
const lanes      = [leftLane, centerLane, rightLane];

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

