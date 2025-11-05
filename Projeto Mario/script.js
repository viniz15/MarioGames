const mario = document.querySelector(".mario")
const pipe = document.querySelector(".pipe")
const clouds = document.querySelector(".clouds")
var placar = document.querySelector(".pontos")
var pontuação = 0
var pontosMaximos = pontuação
const musica = new Audio('mario.mp3')
musica.volume = 0.2
var loop

// função de pular
const jump = () =>  {
    mario.classList.add('jump')
    if (!mario.src.includes('game-over.png') ) {
        mario.src = 'images/mario_jump.png'
    }
    
    setTimeout (()=>{
        mario.classList.remove('jump')
        if (!mario.src.includes('game-over.png') ) {
            mario.src = 'images/mario.gif'
        }
    },500)
}

document.addEventListener('keydown', jump)

function startGame() {
    //tocar musica (navegador não permite auto play)
    musica.play()

    
    let loopPoint = setInterval(() => {
        function pontos() {
            placar.innerHTML=`${pontuação += 1}`
        }
        pontos()
    }, 100);

    loop = setInterval(() => {
        const pipePosition = +getComputedStyle(pipe).left.replace('px',"")
        const marioPosition = +getComputedStyle(mario).bottom.replace('px',"")
        const cloudsPosition = getComputedStyle(clouds).left
        
        
        // detectar colisão
        if (pipePosition <= 120 &&pipePosition > -10 && marioPosition < 100 ) {
            musica.pause()
            musica.currentTime = 0

            clearInterval(loopPoint)

            pipe.style.animation = 'none'
            clouds.style.animation = 'none'
            mario.classList.add('game-over')
            
            pipe.style.left = `${pipePosition}px`
            clouds.style.left = cloudsPosition        
            console.log(`Y_Position ${pipePosition}`)
            console.log(`X_position ${marioPosition}`)
    
            mario.src = 'images/game-over.png'
            mario.style.width = '80px'
            mario.style.marginLeft = '5vw'

            if (pontosMaximos < pontuação) {
                pontosMaximos = pontuação
            }
            
            clearInterval(loop)
        }
    }, 10);
}

function restart() {
    //zera o placar
    pontuação = 0
    placar.innerHTML=`${pontuação}`

    //zera as animações e o mario
    pipe.style.animation = 'pipe_animation 2s infinite linear'
    pipe.style.left = ''

    clouds.style.animation = 'sky_move 12s infinite linear'
    clouds.style.left = ''

    mario.src = 'images/mario.gif'
    mario.style.width = '150px'
    mario.style.marginLeft = '0'
    mario.classList.remove('game-over')


    startGame()
}

startGame()