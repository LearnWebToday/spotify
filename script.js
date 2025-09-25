// initial variables
let songItemContainer = document.querySelector('.songItemContainer');
let volumeSlider = document.getElementById('volumeSlider');
let songIndex = 0;
let audioElement = new Audio('./songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from( document.getElementsByClassName('songItem'));
let songs = [
    { songName: "warriyo-Mortals", filePath: "./songs/1.mp3", coverPath: "./covers/1.jpg", category: "Electronic"},
    { songName: "Cielo - Huma Huma", filePath: "./songs/2.mp3", coverPath: "./covers/2.jpg", category: "Instrumental"},
    { songName: "DEAF KEV - Invisible", filePath: "./songs/3.mp3", coverPath: "./covers/3.jpg", category: "Electronic"},
    { songName: "Different Heaven", filePath: "./songs/4.mp3", coverPath: "./covers/4.jpg", category: "Electronic"},
    { songName: "JanJI- Heroes-Tonight", filePath: "./songs/5.mp3", coverPath: "./covers/5.jpg", category: "Electronic"},
    { songName: "Hona Tha Pyar", filePath: "./songs/6.mp3", coverPath: "./covers/6.jpg", category: "Bollywood"},
    { songName: "Ishq Ishq", filePath: "./songs/7.mp3", coverPath: "./covers/7.jpg", category: "Bollywood"},
    { songName: "Pal Pal Jeena", filePath: "./songs/8.mp3", coverPath: "./covers/8.jpg", category: "Bollywood"},
    { songName: "Saiyara Tu Saiyara", filePath: "./songs/9.mp3", coverPath: "./covers/9.jpg", category: "Bollywood"},
    { songName: "Mushq Honda Rya", filePath: "./songs/10.mp3", coverPath: "./covers/10.jpg", category: "Folk"},
]
// Function to display songs in the list
const displaySongs = (songsToDisplay) => {
    songItemContainer.innerHTML = ""; 
    songsToDisplay.forEach((song, i) => {
        let songItem = document.createElement('div');
        songItem.classList.add('songItem');
        songItem.innerHTML = `
            <img src="${song.coverPath}" alt="${i}">
            <span class="songName">${song.songName}</span>
            <span class="songlistplay">
                <span class="timestamp">
                    <i id="${songs.indexOf(song)}" class="songItemPlay fa-regular fa-2x fa-circle-play"></i>
                </span>
            </span>
        `;
        songItemContainer.appendChild(songItem);
    });
    addEventListenersToPlayButtons();
}

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
}


const addEventListenersToPlayButtons = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.addEventListener('click', (e) => {
            makeAllPlays();
            songIndex = parseInt(e.target.id);
            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-circle-pause');
            audioElement.src = songs[songIndex].filePath;
            masterSongName.innerText = songs[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();
            gif.style.opacity = 1;
            masterPlay.classList.remove('fa-circle-play');
            masterPlay.classList.add('fa-circle-pause');
        });
    });
}

// audioElement.play();

// Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
         gif.style.opacity = 0;
    }
})


// listen to events
audioElement.addEventListener('timeupdate', ()=>{
    // update seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    myProgressBar.value = progress;

})

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})




document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex>=9){
        songIndex = 0;
    }
    else{
        songIndex += 1;
    }
      audioElement.src = `songs/${songIndex+1}.mp3`; 
      masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    
})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0;
    }
    else{
        songIndex -= 1;
    }
        audioElement.src = `songs/${songIndex+1}.mp3`; 
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    
})

// Search Functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keyup', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredSongs = songs.filter(song => {
        return song.songName.toLowerCase().includes(searchTerm);
    });
    displaySongs(filteredSongs);
});

// Category Functionality
const categoryButtons = document.querySelectorAll('.catBtn');
categoryButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Active button style
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        const category = e.target.getAttribute('data-category');
        if (category === 'All') {
            displaySongs(songs);
        } else {
            const categorizedSongs = songs.filter(song => song.category === category);
            displaySongs(categorizedSongs);
        }
    });
});


// Initial display of all songs on page load
displaySongs(songs);

 
volumeSlider.addEventListener('change', ()=>{
    audioElement.volume = volumeSlider.value / 100;
})
 