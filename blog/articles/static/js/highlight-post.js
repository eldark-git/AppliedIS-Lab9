$(document).ready(function () {
  $(".one-post").hover(
    function (event) {
      $(event.currentTarget)
        .find(".one-post-shadow")
        .animate({ opacity: "0.20" }, 250);
    },
    function (event) {
      $(event.currentTarget)
        .find(".one-post-shadow")
        .animate({ opacity: "0" }, 250);
    },
  );

  var logoImg = $(".logo");
  var originalWidth = logoImg.width();

  logoImg.hover(
    function () {
      $(this).animate({ width: originalWidth + 40 }, 250);
    },
    function () {
      $(this).animate({ width: originalWidth }, 250);
    },
  );
});
