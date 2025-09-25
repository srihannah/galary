// script.js

// Select all seats
const seats = document.querySelectorAll('.row .seat:not(.occupied)');
const confirmButton = document.getElementById('confirm-button');
const info = document.getElementById('selection-info');

// To store selected seats
let selectedSeats = [];

// Seat click event
seats.forEach((seat, index) => {
  seat.addEventListener('click', () => {
    // Toggle seat selection
    if (seat.classList.contains('selected')) {
      seat.classList.remove('selected');
      selectedSeats = selectedSeats.filter(num => num !== index + 1);
    } else {
      seat.classList.add('selected');
      selectedSeats.push(index + 1);
    }
  });
});

// Confirm button click
confirmButton.addEventListener('click', () => {
  if (selectedSeats.length === 0) {
    info.textContent = "❌ No seats selected!";
    info.style.color = "red";
  } else {
    info.innerHTML = `✅ You have selected <b>${selectedSeats.length}</b> seat(s): 
    ${selectedSeats.join(', ')}`;
    info.style.color = "green";
  }
});
