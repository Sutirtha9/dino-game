const dino = document.querySelector(".dino");
const cactuses = document.querySelector(".cactuses");
const gameFrame = document.querySelector(".gameFrame");
const scoreBoard = document.querySelector("#score");
const highScoreText = document.querySelector("#highScore");
const gameOverBoard = document.querySelector(".gameOver");
const restartBtn = document.querySelector('#restart');
const homeScr = document.querySelector('.homeScr');

let highScore = 0;
let paused = true;
let score = 0;
const cactusImages = 
[
  "images/cactus1.png",
  "images/cactus2.png",
  "images/cactus3.png",
  "images/cactus4.png",
  "images/cactus5.png"
];

//fetching high score from localstorage
if((localStorage.getItem('highScore')) != null)
{
    highScore = localStorage.getItem('highScore');
    highScoreText.innerHTML = "HI : " + highScore;
}

// //fetching last played character
// let params = new URLSearchParams(window.location.search);
// if(params.get('player') != null)
// {
//     dino.querySelector('ion-icon').setAttribute('name', params.get('player'));
//     dino.style.color = params.get('color');
//     document.querySelector('.main .gameFrame .platform').style.boxShadow = `0rem 0rem 1rem 0.1rem ${params.get('color')}`;
//     gameStart();
// }

//character selecting
homeScr.querySelectorAll('.icons ion-icon').forEach(icon =>
{
    icon.addEventListener('click', ()=>
    {
        dino.querySelector('ion-icon').setAttribute('name', icon.getAttribute('name'));
        dino.style.color = icon.style.color;
        document.querySelector('.main .gameFrame .platform').style.boxShadow = `0rem 0rem 1rem 0.1rem ${icon.style.color}`;
        gameStart();
    });
});

//game start function
const gameStart = () =>
{
    homeScr.style.visibility = 'hidden';
    gameFrame.style.visibility = 'visible';
    paused = false;
    setTimeout(spawnCactus(), 1000);
}

//jump functionality
document.addEventListener("keydown", (e) =>
{
    if(e.code == 'Space' && !dino.classList.contains("jump"))
    {
        dino.classList.add('jump');
        setTimeout(() =>
        {
            dino.classList.remove("jump");
        }, 675);
    }
});

//spawn cactus function
const spawnCactus = () =>
{
    //creating an cactus(img element)
    const cactus = document.createElement('img');
    cactus.src = cactusImages[Math.floor(Math.random() * cactusImages.length)];
    cactus.classList.add('cactus');

    cactus.style.height = (Math.random() * 3 + 4) + 'rem';
    cactus.style.width = 'auto';

    cactus.style.right = 0;
    cactuses.append(cactus);

    //movement function
    let pos = 1;
    const move = setInterval(() =>
    {
        score++;
        scoreBoard.innerHTML = score; 
        
        pos = pos + 1;
        cactus.style.right = pos + "%";

        //collision detection
        detectCollision(dino, cactus);

        if(paused)
          clearInterval(move);

        if(pos >= 100)
        {
            clearInterval(move);
            cactus.remove();
        }
    }, 20);
    if(!paused)
      setTimeout(spawnCactus, Math.random() * 1000 + 750); //1sec - 2.5sec


}

//to start the cactus spawning
if(!paused)
  setTimeout(spawnCactus, 1000);

//collision detection function
const detectCollision = (player, obs) =>
{
    //getting the bounds(size and coordinates) of the player and the obstacle
    const playerRect = player.getBoundingClientRect();
    const obstacleRect = obs.getBoundingClientRect();

    //main collision detection logic
    if(playerRect.x + playerRect.width >= obstacleRect.x &&
       playerRect.y + playerRect.height >= obstacleRect.y &&
       playerRect.x < obstacleRect.x + obstacleRect.width &&
       playerRect.y < obstacleRect.y + obstacleRect.height)
    {
        gameOver();
    }
}

//game over function
const gameOver = () =>
{
    paused = true;

    //animations
    dino.classList.add('destroy');
    gameOverBoard.classList.add('show');
    scoreBoard.classList.add('slide');
    highScoreText.classList.add('slide');

    if(score > highScore)
    {
        highScore = score;
        localStorage.setItem('highScore', highScore);
    }
}
//restart button functionality
restartBtn.addEventListener('click', () =>
{
    // //setting the last played character in the updated url
    // let url = new URL(window.location);
    // url.searchParams.set('player', dino.querySelector('ion-icon').getAttribute('name'));
    // url.searchParams.set('color', dino.style.color);

    // window.location.href = url.toString();
    window.location.reload();

});
