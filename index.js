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

startButton.addEventListener('click', () => {
    const clickSound = document.getElementById('clickSound')
    clickSound.play()
    window.location.href = 'racer.html'
}
)
