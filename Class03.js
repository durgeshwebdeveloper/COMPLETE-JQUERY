// =>Photo-Slider
// =>jQuery UI
// =>JQUERY VALIDATION

//1.Create a Basic Photo Slider
// Crete a basic image slider using the Slick jQuery plugin.
$("document").ready(function(){
    $(".slider").slick();
});
//Output: The image will slide automatically using the Slick slider plugin.

//2.Photo Slider with Dots and Arrows
//Modify the photo slider to inlcude dots and arrows for navigation.
$(document).ready(function(){
    $(".slider1").slick({
        dots:true,
        arrows:true
    });
});
//Output: The image slider will have navigation dots and arrows.

//3.Autoplay Photo Slider
//Add autoplay functionality to the image slider with a speed of 3 seconds.
$(document).ready(function(){
    $(".slider2").slick({
        autoplay:true,
        autoplaySpeed:3000
    });
});
// Output: The images will slide automatically every 3 seconds.

//4.Fade Effect Photo Slider 
//Create a photo slider that fades images in and out instead of sliding.
$(document).ready(function(){
    $(".slider3").slick({
        fade:true,
        autoplay:true,
        autoplaySpeed:2000
    });
});
//Ouput: The images will fade in and out every 2 seconds.

//5.Multiple image Slider.
//Create a slider that shows 3 images at a time.
$(document).ready(function(){
    $(".slider4").slick({
        slidesToShow:3,
        slidesToScroll:1,
        autoplay:true,
        autoplaySpeed:2000
    });
});
//Output:Three images will be displayed at a time,scrolling through the set automatically.

//6.Draggable Element, with jQuery UI.
//Use jQuery UI to make a 'div' draggable.
$(document).ready(function(){
    $("#draggable").draggable();
});
//Output: The 'div' can be dragged around the page using the mouse.

//7.Resizable Element with jQuery UI
//Use jQuery UI to make a 'div' resizable.
$(document).ready(function(){
    $("#resizable").resizable();
});
//Output:The 'div' can be resized by dragging its corner.

//8.jQuery UI Datepicker
// Implement a datepicker using jQuery UI.
$(document).ready(function(){
    $("#datepicker").datepicker();
});
//Output: A date picker will pop up when the input field is clicked.