document.addEventListener("DOMContentLoaded", () => {





const artistData = [
    { name: "Henrique e Juliano", image: "https://i.ibb.co/wCpHtfQ/artista-henrique-juliano.jpg" },
    { name: "Jorge & Mateus", image: "https://i.ibb.co/2WfJ8tD/artista-jorge-mateus.jpg" },
    { name: "Zé Neto & Cristiano", image: "https://i.ibb.co/7z7CZ69/artista-ze-neto.jpg" },
    { name: "Djavan", image: "https://i.scdn.co/image/ab67616d0000b27325b58a31f35a0878c3254a23" },
    { name: "Hirai Momo",  image: "https://i.pinimg.com/736x/54/1a/42/541a42265d32ab73544281ac889fada0.jpg" },
    { name: "BIBI", image: "https://i.scdn.co/image/ab6761610000e5ebd7102187f27111bf9361de09" },
];

const albumsData = [
    { name: "White Noise (Sleep & Relaxation Sounds)", artist: "Sleepy John" , image: "https://i.ibb.co/WBgGp5q/album-white-noise.jpg " },
    { name: "HIT ME HARD AND SOFT", artist: "Billie Eilish" , image: "https://i.ibb.co/G3kXhXc/album-hit-me.jpg" },
    { name: "TEN:The Story Goes On", artist: "TWICE" , image: "https://i.scdn.co/image/ab67616d00001e02e06d7e6502cecdd78032cd13" },
    { name: "STRATEGY", artist: "TWICE" , image: "https://i.scdn.co/image/ab67616d0000b27314b36986d80fda14e6b400e7" },
    { name: "CAJU", artist: "Liniker" , image: "https://i.ibb.co/B3b0N7H/album-caju.jpg" },
    { name: "O Céu Explica Tudo (Ao Vivo)", artist: "Henrique & Juliano" , image: "https://i.ibb.co/BfbL8VL/album-ceu-explica.jpg" }
];

const artistGrid = document.querySelector(".artists");
const albumsGrid = document.querySelector(".albums");

artistData.forEach(artist => {
    const artistCard = document.createElement("div");
    artistCard.classList.add("artist-card");
    artistCard.innerHTML = `
        <img src="${artist.image}" alt="imagem do ${artist.name}">
        <div>
        <h3>${artist.name}</h3>
        <p>Artista</p>
        </div>
    `;
    artistGrid.appendChild(artistCard);});

albumsData.forEach(albums => {
    const albumsCard = document.createElement("div");
    albumsCard.classList.add("albums-card");
    albumsCard.innerHTML = `
        <img src="${albums.image}" alt="imagem do ${albums.name}">
        <div>
        <h3>${albums.name}</h3>
        <p>${albums.artist}</p>
        </div>
    `;
    albumsGrid.appendChild(albumsCard);});


});