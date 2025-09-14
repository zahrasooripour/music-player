let audio, play_btn, next_btn, prev_btn, playlist_index, title,
    poster, artists, muteBtn, scroll_slider, volume_slider,
    scrollTo, scrolling = false, currentTimeText,
    durationTimeText, playlist_status, dir,
    playlist, ext, playlist_artist, repeat, random;

dir = "music/";
playlist = ["Erfan Tahmasbi - Emshab", "Alireza Ghorbani - Parvaze Ghooha", "Roozbeh Bemani - Bala Boland", "Erfan Tahmasbi - Rah"];
title = ["Emshab", "Tasian", "Balaboland", "Rah"];
artists = ["Erfan Tahmasbi", "Alireza Ghorbani", "Roozbeh Bemani", "Erfan Tahmasbi"];
poster = ["picture/erfantahmasbi.jpg", "picture/alireza-ghorbani.jpg", "picture/roozbehbemani.jpg", "picture/erfan-tahmasbi.jpg"];
ext = ".mp3";

play_btn = document.getElementById("play_pausebtn");
next_btn = document.getElementById("next_btn");
prev_btn = document.getElementById("prev_btn");
muteBtn = document.getElementById("muteBtn");
scroll_slider = document.getElementById("scroll_slider");
volume_slider = document.getElementById("volume_slider");
currentTimeText = document.getElementById("currentTimeText");
durationTimeText = document.getElementById("durationTimeText");
playlist_artist = document.getElementById("playlist_artist");
playlist_status = document.getElementById("playlist_status");
repeat = document.getElementById("repeat");
random = document.getElementById("random");

playlist_index = 0;

audio = new Audio();
audio.src = dir + playlist[0] + ext;
audio.loop = false;
audio.addEventListener("loadedmetadata", scrollTimeUpdate);

playlist_status.innerHTML = title[playlist_index];
playlist_artist.innerHTML = artists[playlist_index];

play_btn.addEventListener("click", playPause);
next_btn.addEventListener("click", nextSong);
prev_btn.addEventListener("click", prevSong);
muteBtn.addEventListener("click", mute);
scroll_slider.addEventListener('mousedown', function (event) {
    scrolling = true;
    scroll(event);
});
scroll_slider.addEventListener('mousemove', function (event) {
    scroll(event);
});
scroll_slider.addEventListener("input", function () {
    let seekto = audio.duration * (scroll_slider.value / 100);
    audio.currentTime = seekto;
});
volume_slider.addEventListener('mousemove', setVolume);
audio.addEventListener("timeupdate", function () {
    scrollTimeUpdate();
});
audio.addEventListener("ended", function () {
    switchTrack();
});
repeat.addEventListener('click', loop);
random.addEventListener('click', playRandomSong);

function fetchMusicDetails() {
    $("#play_pausebtn img").attr("src", "picture/icons8-pause-40.png");
    $("#bg_image").attr("src", poster[playlist_index]);
    $("#cover_image").attr("src", poster[playlist_index]);
    playlist_status.innerHTML = title[playlist_index];
    playlist_artist.innerHTML = artists[playlist_index];
    audio.src = dir + playlist[playlist_index] + ext;
    audio.addEventListener("loadedmetadata", scrollTimeUpdate);
    audio.play();
}

function playPause() {
    if (audio.paused) {
        audio.play();
        $("#play_pausebtn img").attr("src", "picture/icons8-pause-40.png");
    } else {
        audio.pause();
        $("#play_pausebtn img").attr("src", "picture/icons8-play-40.png");
    }
}

function nextSong() {
    playlist_index++;
    if (playlist_index > playlist.length - 1) {
        playlist_index = 0;
    }
    fetchMusicDetails();
}

function prevSong() {
    playlist_index--;
    if (playlist_index < 0) {
        playlist_index = playlist.length - 1;
    }
    fetchMusicDetails();
}

function mute() {
    if (audio.muted) {
        audio.muted = false;
        $("#muteBtn img").attr("src", "picture/icons8-speaker-40.png");
    } else {
        audio.muted = true;
        $("#muteBtn img").attr("src", "picture/icons8-mute-40.png");
    }
}

function scroll(event) {
    if (audio.duration == 0) {
        null;
    } else {
        if (scrolling) {
            scroll_slider.value = event.clientX - scroll_slider.offsetLeft;
            scrollTo = audio.duration * (scroll_slider.value / 100);
            audio.currentTime = scrollTo;
        }
    }
}

function setVolume() {
    audio.volume = volume_slider.value / 100;
}

function scrollTimeUpdate() {
    if (audio.duration) {
        let updateScroll = audio.currentTime * (100 / audio.duration);
        scroll_slider.value = updateScroll;
        var currentMins = Math.floor(audio.currentTime / 60);
        var currentSecs = Math.floor(audio.currentTime - currentMins * 60);
        var durationMins = Math.floor(audio.duration / 60);
        var durationSecs = Math.floor(audio.duration - durationMins * 60);
        if (currentSecs < 10) {
            currentSecs = "0" + currentSecs;
        }
        if (currentMins < 10) {
            currentMins = "0" + currentMins;
        }
        if (durationSecs < 10) {
            durationSecs = "0" + durationSecs;
        }
        currentTimeText.innerHTML = currentMins + ":" + currentSecs;
        durationTimeText.innerHTML = durationMins + ":" + durationSecs;
    } else {
        currentTimeText.innerHTML = "00" + ":" + "00";
        durationTimeText.innerHTML = "00" + ":" + "00";
    }
}

function switchTrack() {
    if (playlist_index == (playlist.length - 1)) {
        playlist_index = 0;
    } else {
        playlist_index++;
    }
    fetchMusicDetails();
}

function loop() {
    if (audio.loop) {
        audio.loop = false;
        $("#repeat img").attr("src", "picture/icons8-repeat-40.png");
    } else {
        audio.loop = true;
        $("#repeat img").attr("src", "picture/icons8-repeat-one-40 (1).png");
    }
}

function getRandomNumber(min, max) {
    let step1 = max - min + 1;
    let step2 = Math.random() * step1;
    let result = Math.floor(step2) + min;
    return result;
}

function playRandomSong() {
    let randomIndex = getRandomNumber(0, playlist.length - 1);
    playlist_index = randomIndex;
    fetchMusicDetails();
}