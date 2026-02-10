
const audio = document.getElementById("audio");
const play = document.getElementById("play");
const player = document.getElementById("player");
      
play.onclick = () => {
    if (audio.paused) {
    audio.play();
    play.textContent = "❚❚";
    player.classList.add("playing");
    } else {
    audio.pause();
    play.textContent = "▶";
    player.classList.remove("playing");
    }
};
      
audio.onended = () => {
    play.textContent = "▶";
    player.classList.remove("playing");
};

      
      