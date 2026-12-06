

$(function () {
  var $steps = $("#steps .step");
  var total = $steps.length;
  var shown = 0;

  var $next = $("#nextBtn");
  var $reset = $("#resetBtn");
  var $progressBar = $("#progressBar");
  var $progressTrack = $("#progressTrack");
  var $progressText = $("#progressText");
  var $progressPercent = $("#progressPercent");
  var $finish = $("#finishMsg");
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  
  $steps.hide().css("opacity", 0);
  $finish.prop("hidden", true);

  function duration(milliseconds) {
    if (typeof HVH !== "undefined" && typeof HVH.time === "function") {
      return HVH.time(milliseconds);
    }
    return reduceMotion ? 0 : milliseconds;
  }

  function updateProgress() {
    var percent = total ? Math.round((shown / total) * 100) : 0;

    $progressBar.css("width", percent + "%");
    $progressTrack.attr("aria-valuenow", shown);
    $progressText.text(shown + " of " + total + " moments explored");
    $progressPercent.text(percent + "%");

    $(".stay-milestones li").each(function (index) {
      $(this)
        .toggleClass("is-complete", index < shown)
        .toggleClass("is-current", index === shown && shown < total);
    });

    if (shown === 0) {
      $next.text("Explore first moment").prop("disabled", false);
    } else if (shown < total) {
      $next.text("Explore next moment").prop("disabled", false);
    } else {
      $next.text("Journey completed").prop("disabled", true);
      $finish.prop("hidden", false).hide().fadeIn(duration(350));
    }
  }

  function revealNext() {
    if (shown >= total) return;

    var $step = $steps.eq(shown);
    shown += 1;

    $step
      .stop(true, true)
      .css({ opacity: 0, display: "block" })
      .animate(
        { opacity: 1 },
        {
          duration: duration(450),
          complete: function () {
            $step.attr("tabindex", "-1").trigger("focus");
          }
        }
      );

    updateProgress();
  }

  function resetJourney() {
    $steps.stop(true, true).hide().css("opacity", 0);
    $finish.stop(true, true).prop("hidden", true).hide();
    shown = 0;
    updateProgress();
    $next.trigger("focus");
  }

  $next.on("click", revealNext);
  $reset.on("click", resetJourney);

 
  $(document).on("keydown", function (event) {
    var target = event.target;
    var tag = target && target.tagName ? target.tagName.toLowerCase() : "";
    var isTyping = tag === "input" || tag === "textarea" || tag === "select" ||
      (target && target.isContentEditable);

    if (!event.altKey && !event.ctrlKey && !event.metaKey &&
        !isTyping && (event.key === "n" || event.key === "N")) {
      event.preventDefault();
      revealNext();
    }
  });

  updateProgress();
});
