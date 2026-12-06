
document.addEventListener("DOMContentLoaded", function () {
  const loading = document.getElementById("bookingLoading");
  const empty = document.getElementById("bookingEmpty");
  const error = document.getElementById("bookingError");
  const details = document.getElementById("bookingDetails");

  function show(element) {
    element.hidden = false;
  }

  function hide(element) {
    element.hidden = true;
  }

  function displayDate(date) {
    if (!date) return "Not provided";

    const parsed = new Date(date + "T00:00:00");

    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function displayMoney(amount) {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP"
    }).format(Number(amount) || 0);
  }

  try {
    if (!window.HVH || typeof HVH.load !== "function") {
      throw new Error("Booking storage is unavailable");
    }

    const bookings = HVH.load();

    hide(loading);

    if (!Array.isArray(bookings) || bookings.length === 0) {
      show(empty);
      return;
    }

    const booking = bookings[bookings.length - 1];

    const room = HVH.ROOMS
      ? HVH.ROOMS[booking.room]
      : null;

    document.getElementById("guestName").textContent =
      booking.name || "Guest";

    document.getElementById("bookingReference").textContent =
      booking.id ? "Booking reference: " + booking.id : "";

    document.getElementById("bookingStatus").textContent =
      booking.status || "Pending";

    document.getElementById("roomType").textContent =
      room && room.name ? room.name : booking.room || "Not provided";

    document.getElementById("guestCount").textContent =
      booking.guests || "Not provided";

    document.getElementById("checkInDate").textContent =
      displayDate(booking.checkIn);

    document.getElementById("checkOutDate").textContent =
      displayDate(booking.checkOut);

    document.getElementById("stayTotal").textContent =
      displayMoney(booking.total);

    let nights = 0;

    if (typeof HVH.nights === "function") {
      nights = HVH.nights(booking.checkIn, booking.checkOut);
    }

    document.getElementById("stayNights").textContent =
      nights + (nights === 1 ? " night" : " nights");

    if (booking.requests) {
      document.getElementById("specialRequests").textContent =
        booking.requests;

      show(document.getElementById("specialRequestsWrap"));
    }

    show(details);

  } catch (err) {
    console.error("Your Stay booking error:", err);
    hide(loading);
    show(error);
  }
});
