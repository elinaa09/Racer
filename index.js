const startButton = document.getElementById('startButton')
const clickSound = document.getElementById('clickSound')

startButton.addEventListener('click', () => {
    const clickSound = document.getElementById('clickSound')
    clickSound.play()
    window.location.href = 'racer.html'
}
)
