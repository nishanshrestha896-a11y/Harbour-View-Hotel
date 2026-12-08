
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const emptyMessage = document.getElementById("bookingEmpty");
  const bookingDetails = document.getElementById("bookingDetails");

  if (!emptyMessage || !bookingDetails) return;

  const bookings = window.HVH ? HVH.load() : [];

  if (!bookings.length) {
    emptyMessage.hidden = false;
    bookingDetails.hidden = true;
    return;
  }

  const booking = bookings[bookings.length - 1];
  const room = HVH.ROOMS[booking.room];

  document.getElementById("guestName").textContent =
    booking.name || booking.guestName || "Guest";

  document.getElementById("bookingReference").textContent =
    booking.id || booking.bookingId || "Not available";

  document.getElementById("bookingStatus").textContent =
    booking.status || "Pending";

  document.getElementById("roomType").textContent =
    room ? room.name : "Room not available";

  document.getElementById("guestCount").textContent =
    booking.guests || "Not available";

  document.getElementById("checkInDate").textContent =
    booking.checkIn || "Not available";

  document.getElementById("checkOutDate").textContent =
    booking.checkOut || "Not available";

  const stayNights = HVH.nights(booking.checkIn, booking.checkOut);

  document.getElementById("stayNights").textContent =
    stayNights + (stayNights === 1 ? " night" : " nights");

  document.getElementById("stayTotal").textContent =
    "£" + Number(booking.total || booking.totalPrice || 0).toFixed(2);

  emptyMessage.hidden = true;
  bookingDetails.hidden = false;
});
