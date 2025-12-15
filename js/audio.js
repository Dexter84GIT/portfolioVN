const audio = () => {
    const el = document.querySelector('.headphones');
    const text = document.querySelector('.headphones-link')
    const playing = false; // текущее состояние плеера

    const player = new Audio('wp-content/themes/portfolio/audio/resistance.mp3');
    player.preload = "auto";

    const playPause = () => {
      if(playing) {
        player.pause();
        text.innerHTML = `
            <span>Послушать</span> музыку
        `
      } else {
        player.play();
        text.innerHTML = `
            <span>Выключить</span> музыку
        `
      }
      playing = !playing;
    }
    player.addEventListener('ended', () => { // слушаем окончание трека
      playing = false;
    });
    el.addEventListener('click', playPause); // слушаем нажатие на кнопку
}
audio()