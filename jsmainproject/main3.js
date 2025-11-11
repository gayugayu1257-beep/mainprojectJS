const audioPlayer = document.getElementById('audioPlayer');
const songTitle = document.getElementById('songTitle');
const durationDisplay = document.getElementById('duration');
const volumeControl = document.getElementById('volume');

const songs = [
    { title: "Track 1 - Calm Vibes", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { title: "Track 2 - Chill Beat", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { title: "Track 3 - Piano Mood", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let currentSongIndex = 0;

// Load the first song
function loadSong(index) {
    const song = songs[index];
    audioPlayer.src = song.src;
    songTitle.textContent = `🎵 Now Playing: ${song.title}`;
}

loadSong(currentSongIndex);

// Play song
function playSong() {
    audioPlayer.play();
}

// Pause song
function pauseSong() {
    audioPlayer.pause();
}

// Stop song
function stopSong() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
}

// Next song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

// Previous song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

// Volume control
volumeControl.addEventListener('input', () => {
    audioPlayer.volume = volumeControl.value;
});

// Display current time & duration
audioPlayer.addEventListener('timeupdate', () => {
    const current = formatTime(audioPlayer.currentTime);
    const total = formatTime(audioPlayer.duration);
    durationDisplay.textContent = `Duration: ${current} / ${total}`;
});

function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
