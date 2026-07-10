let song = document.getElementById("song");

function playSong()
{
    song.play();
}

function pauseSong()
{
    song.pause();
}

function stopSong()
{
    song.pause();
    song.currentTime = 0;
}