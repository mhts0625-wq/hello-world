// Get the elements that we want to control.
const planet = document.getElementById('planet');
const message = document.getElementById('message');
const music = document.getElementById('music');
const audio = document.getElementById('audio');

// Show a greeting when the planet is clicked.
planet.addEventListener('click', function () {
    message.textContent = 'Greetings from planet Earth!';
});

// Start or stop the music when the music button is clicked.
music.addEventListener('click', async function () {
    if (audio.paused) {
        try {
            await audio.play();
            music.textContent = 'Pause music';
            music.setAttribute('aria-pressed', 'true');
        } catch (error) {
            message.textContent = 'Music could not be started. Please try again.';
        }
    } else {
        audio.pause();
        music.textContent = 'Play music';
        music.setAttribute('aria-pressed', 'false');
    }
});
