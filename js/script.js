// my jquery code

$(document).ready(function () {

    // page fades in
    $(".container").hide().fadeIn(1000);

    // name slides down on home page
    $(".welcome h1").hide().slideDown(1000);

    // changing text on home page
    var words = ["CSE Student", "Future Software Engineer", "Problem Solver"];
    var i = 0;
    setInterval(function () {
        i++;
        if (i == words.length) {
            i = 0;
        }
        $("#tagline").fadeOut(300, function () {
            $(this).text(words[i]).fadeIn(300);
        });
    }, 2500);

    // show project details
    $(".show-btn").click(function () {
        $(this).next().slideToggle();
    });

    // open activities
    $(".title").click(function () {
        $(this).next().slideToggle();
    });

    // box moves a little on hover
    $(".box").hover(function () {
        $(this).stop().animate({ marginLeft: "10px" }, 200);
    }, function () {
        $(this).stop().animate({ marginLeft: "0px" }, 200);
    });

});
