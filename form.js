const form = document.querySelector("#booking-form");
const roomSelect = document.querySelector("#room");
const guestsInput = document.querySelector("#guests");
const checkInInput = document.querySelector("#check-in");
const checkOutInput = document.querySelector("#check-out");
const priceText = document.querySelector("#price");
const message = document.querySelector("#form-message");
const confirmation = document.querySelector("#booking-confirmation");
const summary = document.querySelector("#booking-summary");
const roomParams = new URLSearchParams(window.location.search);
const selectedRoomParam = roomParams.get("room");

const roomAliases = {
  standard: "single",
  deluxe: "double",
  family: "family"
};

if (selectedRoomParam && roomAliases[selectedRoomParam]) {
  roomSelect.value = roomAliases[selectedRoomParam];
}

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP"
});

function selectedRoom() {
  return roomSelect.options[roomSelect.selectedIndex];
}

function numberOfNights() {
  if (!checkInInput.value || !checkOutInput.value) {
    return 0;
  }

  const start = new Date(`${checkInInput.value}T00:00:00`);
  const end = new Date(`${checkOutInput.value}T00:00:00`);

  return Math.round((end - start) / 86400000);
}

function updateEstimate() {
  const room = selectedRoom();
  const nights = numberOfNights();
  const rate = Number(room.dataset.price || 0);

  if (!rate || nights < 1) {
    priceText.textContent = "Choose a room and valid dates to see your estimate.";
    return;
  }

  const total = rate * nights;
  const nightWord = nights === 1 ? "night" : "nights";

  priceText.textContent =
    `${pounds.format(rate)} × ${nights} ${nightWord} = ${pounds.format(total)}`;
}

function validateBooking() {
  message.textContent = "";

  const room = selectedRoom();
  const nights = numberOfNights();
  const guests = Number(guestsInput.value);
  const capacity = Number(room.dataset.capacity || 0);

  if (!form.reportValidity()) {
    return false;
  }

  if (!room.value) {
    message.textContent = "Please choose a room.";
  } else if (guests > capacity) {
    message.textContent =
      `This room can hold up to ${capacity} ${capacity === 1 ? "guest" : "guests"}. Please change the room or guest number.`;
  } else if (nights < 1) {
    message.textContent = "Check-out must be after check-in.";
  } else {
    return true;
  }

  return false;
}

function addSummaryLine(label, value) {
  const line = document.createElement("p");
  const strong = document.createElement("strong");

  strong.textContent = `${label}: `;
  line.append(strong, document.createTextNode(value));
  summary.append(line);
}

[roomSelect, guestsInput, checkInInput, checkOutInput].forEach((field) => {
  field.addEventListener("input", updateEstimate);
  field.addEventListener("change", updateEstimate);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateBooking()) {
    return;
  }

  const room = selectedRoom();
  const nights = numberOfNights();

  const booking = {
    bookingId: `H${Date.now()}`,
    guestName: document.querySelector("#name").value.trim(),
    guestEmail: document.querySelector("#email").value.trim(),
    room: room.value,
    roomName: room.textContent.split(" — ")[0].trim(),
    guests: Number(guestsInput.value),
    checkIn: checkInInput.value,
    checkOut: checkOutInput.value,
    nights: nights,
    pricePerNight: Number(room.dataset.price),
    totalPrice: Number(room.dataset.price) * nights,
    createdAt: new Date().toISOString()
  };

  try {
    window.BookingStorage.saveBooking(booking);
  } catch (error) {
    message.textContent =
      "We couldn’t save your booking in this browser. Please try again.";
    return;
  }

  summary.replaceChildren();
  addSummaryLine("Guest", booking.guestName);
  addSummaryLine("Room", booking.roomName);
  addSummaryLine("Guests", String(booking.guests));
  addSummaryLine("Check-in", booking.checkIn);
  addSummaryLine("Check-out", booking.checkOut);
  addSummaryLine("Nights", String(booking.nights));
  addSummaryLine("Estimated total", pounds.format(booking.totalPrice));

  confirmation.hidden = false;
});

updateEstimate();
