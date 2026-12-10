const startButton = document.getElementById('startButton')
const clickSound = document.getElementById('clickSound')
const levelButtons = document.querySelectorAll('.level')

let difficulty = localStorage.getItem('difficulty') || 'normal'

function showSelected() {
    levelButtons.forEach((button) => {
        if (button.dataset.level === difficulty) {
            button.classList.add('selected')
            } else {
            button.classList.remove('selected')
        }
    })
}
showSelected()

// one function that plays the click sound
function playClick(){
    clickSound.currentTime = 0
    clickSound.play().catch((error) => console.log('click sound problem:',error))
} 


levelButtons.forEach((button) => {
    button.addEventListener('click', () => {
        difficulty = button.dataset.level
        localStorage.setItem('difficulty' , difficulty)
        showSelected()
        playClick()
    })
})


startButton.addEventListener('click', () => {
    playClick()
    setTimeout(() => {
    window.location.href = 'racer.html'
    }, 500) 
  })