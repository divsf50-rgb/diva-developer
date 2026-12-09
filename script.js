
const music = document.getElementById("portfolioMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async function () {
    if (music.paused) {
        try {
            await music.play();
            musicButton.innerHTML = "Ⅱ Hentikan Musik";
        } catch (error) {
            alert("File musik belum ditemukan!");
        }
    } else {
        music.pause();
        musicButton.innerHTML = "♫ Putar Musik";
    }
});
