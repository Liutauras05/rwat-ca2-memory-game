// This is a test file to ensure that the memory game fulfils all the 
// requirements for the assignment. It consists of 4 tests.
import {
    getBoardDimensions,
    getTotalPairs,
    cardsMatch,
    calculateAverageClicks
} from './gameLogic.js';

// Test 1: Check that the dimensions of the board are read correctly
test('gets the correct board dimensions', () => {
    expect(getBoardDimensions('3x4')).toEqual([3, 4]);
});

// Test 2: Check that the correct number of pairs is calculated
test('calculates the correct number of pairs', () => {
    expect(getTotalPairs(3, 4)).toBe(6);
});

// Test 3: Check that two cards with the same shape and color match
test('checks whether two cards match', () => {
    const firstCard = {
        getAttribute: (attribute) => {
            return attribute === 'type' ? 'circle' : 'red';
        }
    };

    const secondCard = {
        getAttribute: (attribute) => {
            return attribute === 'type' ? 'circle' : 'red';
        }
    };

    expect(cardsMatch(firstCard, secondCard)).toBe(true);
});

// Test 4: This checks that the average number of clicks is calculated correctly 
test('calculates the average number of clicks', () => {
    expect(calculateAverageClicks(56, 2)).toBe(28);
});
