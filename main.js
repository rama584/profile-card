// Import from mathUtils.js
import { add, multiply } from './mathUtils.js';
import greet from './mathUtils.js';

// Import from profileCard.js
import { createProfileCard } from './profileCard.js';

// Test math functions
console.log("Add:", add(5, 3));
console.log("Multiply:", multiply(4, 6));
greet("Rama");

// Handle profile button click
document.getElementById("addProfile").addEventListener("click", () => {
    const name = prompt("Enter Name:");
    const role = prompt("Enter Role:");
    if (name && role) {
        createProfileCard(name, role);
    }
});
