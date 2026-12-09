const bgMusic = new Audio("../assets/bg.mp3");
bgMusic.loop = true;
bgMusic.play().catch(() => {});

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



