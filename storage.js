
(function () {
  "use strict";

  const STORAGE_KEY = "hvhBookings";

  const ROOMS = {
    single: { name: "Standard Single Room", price: 80 },
    double: { name: "Deluxe Double Room", price: 120 },
    family: { name: "Family Suite", price: 180 }
  };

  function loadBookings() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const bookings = saved ? JSON.parse(saved) : [];

      return Array.isArray(bookings) ? bookings : [];
    } catch (error) {
      console.error("Could not load bookings:", error);
      return [];
    }
  }

  function saveBooking(booking) {
    if (!booking || !booking.bookingId) {
      throw new Error("Invalid booking information.");
    }

    const bookings = loadBookings();

    const savedBooking = {
      ...booking,
      id: booking.bookingId,
      name: booking.guestName,
      total: booking.totalPrice,
      status: "Pending"
    };

    bookings.push(savedBooking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));

    return savedBooking;
  }

  function nights(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(checkIn + "T00:00:00");
    const end = new Date(checkOut + "T00:00:00");

    return Math.max(
      0,
      Math.round((end - start) / 86400000)
    );
  }

  window.BookingStorage = {
    saveBooking: saveBooking,
    getBookings: loadBookings
  };

  // Compatibility with the Your Stay page.
  window.HVH = {
    load: loadBookings,
    ROOMS: ROOMS,
    nights: nights
  };
})();
