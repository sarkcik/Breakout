const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const overlay = document.getElementById("overlay");
const startBtn = document.getElementById("startBtn");

let score = 0;
let lives = 3;

const paddle = {
    x: 380,
    y: 570,
    width: 140,
    height: 15,
    speed: 8
};

const ball = {
    x: 450,
    y: 550,
    r: 8,
    dx: 4,
    dy: -4
};

let left = false;
let right = false;

const bricks = [];

for(let r=0;r<6;r++){
    for(let c=0;c<8;c++){
        bricks.push({
            x:30+c*105,
            y:40+r*35,
            w:90,
            h:20,
            alive:true
        });
    }
}

document.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"||e.key==="a") left=true;
    if(e.key==="ArrowRight"||e.key==="d") right=true;
});

document.addEventListener("keyup",e=>{
    if(e.key==="ArrowLeft"||e.key==="a") left=false;
    if(e.key==="ArrowRight"||e.key==="d") right=false;
});

startBtn.onclick=()=>{
    overlay.classList.add("hidden");
    requestAnimationFrame(gameLoop);
};

function gameLoop(){

    if(left) paddle.x -= paddle.speed;
    if(right) paddle.x += paddle.speed;

    if(paddle.x < 0) paddle.x = 0;
    if(paddle.x > canvas.width - paddle.width)
        paddle.x = canvas.width - paddle.width;

    ball.x += ball.dx;
    ball.y += ball.dy;

    if(ball.x < ball.r || ball.x > canvas.width - ball.r)
        ball.dx *= -1;

    if(ball.y < ball.r)
        ball.dy *= -1;

    if(
        ball.y + ball.r > paddle.y &&
        ball.x > paddle.x &&
        ball.x < paddle.x + paddle.width
    ){
        ball.dy = -Math.abs(ball.dy);
    }

    if(ball.y > canvas.height){
        lives--;
        livesText.textContent = lives;

        ball.x = 450;
        ball.y = 550;
        ball.dx = 4;
        ball.dy = -4;

        if(lives <= 0){
            alert("게임 오버!");
            location.reload();
        }
    }

    bricks.forEach(brick=>{

        if(!brick.alive) return;

        if(
            ball.x > brick.x &&
            ball.x < brick.x + brick.w &&
            ball.y > brick.y &&
            ball.y < brick.y + brick.h
        ){
            brick.alive = false;
            ball.dy *= -1;
            score += 100;
            scoreText.textContent = score;
        }

    });

    if(bricks.every(b=>!b.alive)){
        alert("🎉 클리어!");
        location.reload();
    }

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="dodgerblue";
    ctx.fillRect(
        paddle.x,
        paddle.y,
        paddle.width,
        paddle.height
    );

    ctx.beginPath();
    ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);
    ctx.fillStyle="white";
    ctx.fill();

    bricks.forEach(brick=>{
        if(brick.alive){
            ctx.fillStyle="orange";
            ctx.fillRect(
                brick.x,
                brick.y,
                brick.w,
                brick.h
            );
        }
    });

    requestAnimationFrame(gameLoop);
}