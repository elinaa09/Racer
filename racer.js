const bgMusic = new Audio("../assets/bg.mp3");
bgMusic.loop = true;
bgMusic.play().catch(() => {});

//playersize
const playerW = 50;
const playerH = 80;
let playerX = 250;


