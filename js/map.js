/* Harbour View Hotel - interactive map behaviour (jQuery) */
$(function () {
  // Content for each clickable area. Edit the text here, not in the HTML.
  var areas = {
    lobby: { name: "Lobby", floor: "Ground floor",
      desc: "Your welcome to the hotel, with a 24-hour front desk and a quiet harbour-view lounge.",
      features: ["24-hour reception and concierge", "Luggage storage", "Free Wi-Fi and lounge seating"],
      hours: "Open 24 hours" },
    rooms: { name: "Rooms", floor: "",
      desc: "Choose from three room types, from solo stays to family trips.",
      items: [
        { title: "Standard Single Room", meta: "\u00a380 per night \u00b7 Up to 1 guest",
          text: "A comfortable and practical room designed for solo travellers. Ideal for guests looking for a relaxing and convenient place to stay." },
        { title: "Deluxe Double Room", meta: "\u00a3120 per night \u00b7 Up to 2 guests",
          text: "A spacious and welcoming room suitable for couples or friends. Designed to provide a comfortable stay with additional space to relax." },
        { title: "Family Suite", meta: "\u00a3180 per night \u00b7 Up to 4 guests",
          text: "A larger accommodation option designed for families and small groups. Offers extra space and comfort for guests travelling together." }
      ],
      features: [], hours: "" },
    restaurant: { name: "Restaurant", floor: "Ground floor",
      desc: "Seasonal dishes made with local seafood and produce, served for breakfast, lunch and dinner.",
      features: ["Breakfast buffet", "Vegetarian and gluten-free menu", "Private dining on request"],
      hours: "Daily 7am to 10pm" },
    spa: { name: "Spa", floor: "Floor 2",
      desc: "A calm space for massage, facials and relaxation, with a sauna and steam room.",
      features: ["Massage and facial treatments", "Sauna and steam room", "Treatments booked in advance"],
      hours: "Daily 9am to 8pm" },
    rooftop: { name: "Rooftop terrace", floor: "Top floor",
      desc: "Open-air terrace with panoramic views of the harbour, serving drinks and light bites.",
      features: ["Panoramic harbour views", "Evening drinks and small plates", "Weather-dependent opening"],
      hours: "Daily 12pm to 11pm" }
  };

  var $zones = $(".zone");
  var $content = $("#panel-content");
  var order = $zones.map(function () { return this.id; }).get();

  // Respect reduced-motion settings by switching jQuery animations off
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { $.fx.off = true; }

  // Fill the info panel with an area's details, with a fade transition
  function showInfo(id) {
    var a = areas[id];
    $content.stop(true, true).fadeOut(150, function () {
      $("#area-name").text(a.name);
      $("#area-floor").text(a.floor);
      $("#area-desc").text(a.desc);
      $("#area-hours").text(a.hours || "");
      // Optional list of sub-items (used for the three room types)
      var $items = $("#area-items").empty();
      $.each(a.items || [], function (i, it) {
        $items.append($('<div class="room-item">')
          .append($("<h3>").text(it.title))
          .append($('<p class="meta">').text(it.meta))
          .append($("<p>").text(it.text)));
      });
      var $list = $("#area-features").empty();
      $.each(a.features, function (i, f) { $list.append($("<li>").text(f)); });
      $content.fadeIn(300);
    });
  }

  // Mark one zone as selected (class for styling, aria-pressed for screen readers)
  function selectZone(id) {
    $zones.removeClass("selected").attr("aria-pressed", "false");
    $("#" + id).addClass("selected").attr("aria-pressed", "true");
    showInfo(id);
  }

  $zones.on("click", function () { selectZone(this.id); });

  $zones.on("keydown", function (e) {
    var i = order.indexOf(this.id);
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectZone(this.id);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      $("#" + order[(i + 1) % order.length]).focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      $("#" + order[(i - 1 + order.length) % order.length]).focus();
    }
  });

  // Select the lobby by default so the panel is never empty on first visit
  selectZone("lobby");
});
