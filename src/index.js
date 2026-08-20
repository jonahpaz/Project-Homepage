import "./styles.css";
import createCard from "./Card.js"

import battleshipImage from "./images/battleship.png"
import chessImage from "./images/chess.png"
import libraryImage from "./images/library.png"
import restaurantPageImage from "./images/restaurant-page.png"
import ticTacToeImage from "./images/tic-tac-toe.png"
import toDoListAppImage from "./images/to-do-list.png"
import weatherAppImage from "./images/weather-app.png"

const projects = document.querySelector('.projects');

const cards = [
    // (src, projectName, githubRepoLink, livePreviewLink, description)
    // [
    //     battleshipImage,
    //     'Battleship game',
    //     'https://github.com/jonahpaz/Project-Battleship',
    //     'https://jonahpaz.github.io/Project-Battleship/',
    //     'Short description  of the project.<br>Just a couple of sentences will do.',
    // ],
    [
        chessImage,
        'Chess game',
        'https://github.com/jonahpaz/chess',
        'https://jonahpaz.github.io/chess/',
        'This is not part of the odin project but I love chess.',
    ],
    [
        libraryImage,
        'Library app',
        'https://github.com/jonahpaz/odin-library',
        'https://jonahpaz.github.io/odin-library/',
        'Short description  of the project.<br>Just a couple of sentences will do.',
    ],
    [
        restaurantPageImage,
        'Restaurant page',
        'https://github.com/jonahpaz/restaurant-page',
        'https://jonahpaz.github.io/restaurant-page/',
        'Short description  of the project.<br>Just a couple of sentences will do.',
    ],
    [
        ticTacToeImage,
        'Tic Tac Toe game',
        'https://github.com/jonahpaz/Tic-Tac-Toe',
        'https://jonahpaz.github.io/Tic-Tac-Toe/',
        'Short description  of the project.<br>Just a couple of sentences will do.',
    ],
    [
        toDoListAppImage,
        'To-do list',
        'https://github.com/jonahpaz/to-do-list/tree/main/src',
        'https://jonahpaz.github.io/to-do-list/',
        'Short description  of the project.<br>Just a couple of sentences will do.',
    ],
    [
        weatherAppImage,
        'Weather app',
        'https://github.com/jonahpaz/weather-app',
        'https://jonahpaz.github.io/weather-app/',
        'Short description  of the project.<br>Just a couple of sentences will do.',
    ],
];

cards.forEach(card => createCard(...card));

document.querySelectorAll('a').forEach(link => {
    link.addEventListener('dragstart', (e) => e.preventDefault());
});