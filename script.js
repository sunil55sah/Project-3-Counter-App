// Step 1: Select elements
const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// Step 2: Initialize counter variable
let count = 0;

// Step 3: Add event listeners for each button

// Increase button
increaseBtn.addEventListener("click", function() {
  count++; // Increase count by 1
  countDisplay.innerText = count; // Update display
});

// Decrease button
decreaseBtn.addEventListener("click", function() {
  count--; // Decrease count by 1
  countDisplay.innerText = count; // Update display
});

// Reset button
resetBtn.addEventListener("click", function() {
  count = 0; // Set count back to 0
  countDisplay.innerText = count; // Update display
});
