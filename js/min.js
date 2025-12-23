$(function () {

  // ضروري لمن اعص على اشي يوديني ع جزء معين في الصفحة

  // $("#go-speakers").on("click", function (e) {
  //   e.preventDefault();
  //   $("html, body").animate(
  //     {
  //       scrollTop: $("#speakers").offset().top,
  //     },
  //     400
  //   ); // سرعة التمرير
  // });


  $("#go-speakers").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate(
      {
        scrollTop: $("#speakers").offset().top,
      },
      400
    ); // سرعة التمرير
  });


  
  $(".bar").on("click", function () {
    $(".aside").animate(
      {
        right: "0",
        width: "100%",
      },
      700
    );
  });

  $(".bar2").on("click", function () {
    $(".aside").animate(
      {
        right: "-250px",
        width: "250px",
      },
      1000
    );
  });

  $(".day").on("click", function () {
    $(this).addClass("actev").siblings().removeClass("actev");
  });
});
