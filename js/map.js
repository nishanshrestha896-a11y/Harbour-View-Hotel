/* Harbour View Hotel - interactive map behaviour (jQuery) */
$(function () {
  // Content for each clickable area. Edit the text here, not in the HTML.
  var areas = {
    lobby: { name: "Lobby", floor: "Location shown on map", image: "https://www.mygayhotels.com/photos/10834/la-maison-champs-elysees-fr-002-24693-1110x700.jpg", imageAlt: "Illustrative hotel reception desk",
      desc: "The lobby is the hotel’s main arrival and shared area. Select another area on the map to explore more of the hotel.",
      features: [], hours: "" },
    rooms: { name: "Rooms", floor: "", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85", imageAlt: "Comfortable hotel bedroom",
      desc: "Choose from three room types, from solo stays to family trips.",
      items: [
        { title: "Standard Single Room", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80", meta: "\u00a380 per night \u00b7 Up to 1 guest",
          text: "A comfortable and practical room designed for solo travellers. Ideal for guests looking for a relaxing and convenient place to stay." },
        { title: "Deluxe Double Room", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80", meta: "\u00a3120 per night \u00b7 Up to 2 guests",
          text: "A spacious and welcoming room suitable for couples or friends. Designed to provide a comfortable stay with additional space to relax." },
        { title: "Family Suite", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=700&q=80", meta: "\u00a3180 per night \u00b7 Up to 4 guests",
          text: "A larger accommodation option designed for families and small groups. Offers extra space and comfort for guests travelling together." }
      ],
      features: [], hours: "" },
    restaurant: { name: "Restaurant", floor: "Location shown on map", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85", imageAlt: "Elegant hotel restaurant dining area",
      desc: "The hotel restaurant area is shown here. Please check with the hotel for its menu, available services and opening times.",
      features: [], hours: "" },
    spa: { name: "Spa & Wellness", floor: "Wellness area", image: "https://purespadirect.com/cdn/shop/articles/Best_Practices_for_Maintaining_a_Clean_and_Safe_Massage_Studio.png?v=1729147318", imageAlt: "Peaceful spa and wellness area with a pool and relaxation facilities",
      desc: "Unwind in the hotel's dedicated spa and wellness area. Enjoy a calm atmosphere designed for rest, relaxation and self-care after a busy day.",
      features: ["Massage and treatment rooms", "Sauna and steam-room experience", "Relaxation lounge", "Indoor pool and wellness facilities"],
      hours: "Please contact reception for treatment availability and opening times." },
    rooftop: { name: "Rooftop Terrace", floor: "Top floor · Open-air terrace", image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1000&q=85", imageAlt: "Open-air rooftop swimming pool and terrace with city views",
      desc: "Head up to the rooftop for an open-air escape above the hotel. Relax beside the rooftop pool, enjoy the outdoor seating and take in the surrounding city views. This is a rooftop leisure space, not a guest bedroom.",
      features: ["Outdoor rooftop swimming pool", "Sun loungers and comfortable seating", "Open-air terrace with city views", "Relaxing space for guests"],
      hours: "Please check with reception for rooftop access and opening times." }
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
      $("#area-image").attr("src", a.image).attr("alt", a.imageAlt || a.name).show();
      $("#area-name").text(a.name);
      $("#area-floor").text(a.floor);
      $("#area-desc").text(a.desc);
      $("#area-hours").text(a.hours || "");
      // Optional list of sub-items (used for the three room types)
      var $items = $("#area-items").empty();
      $.each(a.items || [], function (i, it) {
        $items.append($('<div class="room-item">')
          .append($("<img>").attr("src", it.image).attr("alt", it.title).addClass("room-item-photo"))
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
