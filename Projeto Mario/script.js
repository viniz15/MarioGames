const mario = document.querySelector(".mario")
const pipe = document.querySelector(".pipe")

const jump = () =>  {
    mario.classList.add('jump')
    
    setTimeout (()=>{
        mario.classList.remove('jump')
    },500)
}

document.addEventListener('keydown', jump)

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft
    const marioPosition = +getComputedStyle(mario).bottom.replace('px',"")
    

    if (pipePosition <= 120 &&pipePosition > 0 && marioPosition < 80 ) {
        pipe.style.animation = 'none'
        console.log(`Y_Position ${pipePosition}`)
        console.log(`X_position ${marioPosition}`)
    }

}, 10);