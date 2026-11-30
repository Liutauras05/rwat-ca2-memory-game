// This js file runs the memory game and displays the results
// The code is responsible for the memory card game 
import { ShapeCard } from './shapecard.js';
import { db } from './firebase.js';

import {
    collection,
    addDoc,
    getDocs,
    serverTimestamp
} from 'firebase/firestore';

import {
    getBoardDimensions,
    getTotalPairs,
    cardsMatch,
    calculateAverageClicks
} from './gameLogic.js';


class MemoryGame extends HTMLElement {

    constructor() {
        super();
    }

    connectedCallback() {

        const size = this.getAttribute('size') || '3x4';
        const [rows, columns] = getBoardDimensions(size);

        const totalPairs = getTotalPairs(rows, columns);

        // This code generates the HTML for the cards, including the matching pairs
        // ShapeCard is imported because it provides us with individual card functionality,
        // which removes the need to recreate the card generation and its existing flip methods.

        const cards = ShapeCard.getUniqueRandomCardsAsHTML(totalPairs, true);

        this.innerHTML = `
            <h1 style="text-align: center;">Memory Game</h1>

            <p style="text-align: center;">
                Clicks: <span class="click-count">0</span>
            </p>

            <div class="game-board" style="
                display: grid;
                grid-template-columns: repeat(${columns}, 100px);
                gap: 15px;
                justify-content: center;
                margin-top: 20px;
            ">
                ${cards}
            </div>

            <p class="message" style="text-align: center;"></p>

            <div style="text-align: center; margin-top: 20px;">
                <button class="average-button">Show average clicks</button>
                <p class="average-result"></p>
            </div>
        `;

        let clicks = 0;
        let firstCard = null;
        let secondCard = null;
        let matchedPairs = 0;
        let lockBoard = false;

        this.querySelector('.average-button').addEventListener('click', async () => {

            try {
                const results = await getDocs(collection(db, 'gameResults'));

                if (results.empty) {
                    this.querySelector('.average-result').textContent =
                        'No game results saved yet.';
                    return;
                }

                let totalClicks = 0;

                results.forEach(doc => {
                    totalClicks += doc.data().clicks;
                });

                const average = calculateAverageClicks(totalClicks, results.size);

                this.querySelector('.average-result').textContent =
                    `Average clicks: ${average.toFixed(1)}`;

            } catch (error) {
                console.error('Error getting average:', error);
                this.querySelector('.average-result').textContent =
                    'Could not load average clicks.';
            }

        });

        this.querySelectorAll('shape-card').forEach(card => {

            card.addEventListener('click', () => {

                if (lockBoard || card === firstCard || card.isFaceUp()) {
                    return;
                }

                card.flip();

                clicks++;
                this.querySelector('.click-count').textContent = clicks;

                if (firstCard === null) {
                    firstCard = card;
                    return;
                }

                secondCard = card;
                lockBoard = true;

                const isMatch = cardsMatch(firstCard, secondCard);

                if (isMatch) {

                    matchedPairs++;

                    firstCard = null;
                    secondCard = null;
                    lockBoard = false;

                    if (matchedPairs === totalPairs) {

                        this.querySelector('.message').textContent =
                            'Congratulations! You won!';

                        // Save the completed game to Firestore
                        addDoc(collection(db, 'gameResults'), {
                            clicks: clicks,
                            completedAt: serverTimestamp()
                        })
                        .then(() => {
                            console.log('Game result saved!');
                        })
                        .catch(error => {
                            console.error('Error saving game:', error);
                        });
                    }

                } else {

                    setTimeout(() => {
                        firstCard.flip();
                        secondCard.flip();

                        firstCard = null;
                        secondCard = null;
                        lockBoard = false;

                    }, 1000);

                }

            });

        });

    }
}

customElements.define('memory-game', MemoryGame);



