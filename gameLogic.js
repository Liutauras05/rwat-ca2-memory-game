// The gameLogic.js file contains the memory game calculations that retrieve the number of rows
// and columns, calculates the matching pairs required, whether two cards are
// the same shape and colour and calculates the average number of clicks and returns it 
// to the user.

// Gets the number of rows and columns from the board size
export function getBoardDimensions(size) {
    return size.split('x').map(Number);
}

// Calculates how many matching pairs the game needs
export function getTotalPairs(rows, columns) {
    return (rows * columns) / 2;
}

// Checks whether two cards have the same shape and colour
export function cardsMatch(firstCard, secondCard) {
    return (
        firstCard.getAttribute('type') === secondCard.getAttribute('type') &&
        firstCard.getAttribute('colour') === secondCard.getAttribute('colour')
    );
}

// Calculates the average number of clicks and returns it to the user
export function calculateAverageClicks(totalClicks, numberOfGames) {
    return totalClicks / numberOfGames;
}
