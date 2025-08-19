// =>JQUERY Effects , Animations
// =>Jquery and CSS3 Transitions and Animations

//1.jQuery: Show and Hide Effect 
//Create a button that toggles the visibility of a 'div' using jQuery's '.hide()' and '.show()' methods.
$("#toggleVisibility").click(function(){
    if($("#myDiv").is(":visible")){
        $("#myDiv").hide();
    }
    else{
        $("#myDiv").show();
    }
});
//Output:The red 'div' will disappear and reappear when the button is clicked.

//2. jQuery : Fade In and Fade Out
//Create two buttons to fadein and fade out a 'div' using jQuery's '.fadeIn()' and '.fadeOut()' methods.
//Output:The green 'div' will fade out when "Fade Out" is clicked and the fade back in when "Fade In" is clicked.
$("#fadeOutButton").click(function(){
    $('#fadeDiv').fadeOut("slow");
});
$("#fadeInButton").click(function(){
    $("#fadeDiv").fadeIn("slow");
});

//3.jQuery: Slide Up and Slide Down
//Use jQuery to create buttons that slide a 'div' up and down using '.slideUp() and '.slideDown()'.
$("#slideUpButton").click(function(){
    $("#slideDiv").slideUp("slow");
});
$("#slideDownButton").click(function(){
    $("#slideDiv").slideDown("slow");
});
//Output:The blue 'div' will slide up when "Slide Up " is clicked and slide down when "Slide Down" is clicked.

//4.jQuery : Animation Height and Width
//Animate the height and width of a 'div' when a button is clicked using the '.animate()' method.
$("#animateButton").click(function(){
    $("#animateDiv").animate({
        width: "200px",
        height:"200px"
    },1000);
});
//Output:The 'div' will grow in size to 200px by 200px over 1 second when the button is clicked .

//5.jQuery: Multiple Animations
//Create a button that triggers multiple animations on a 'div' (e.g.,change height,width,and opacity) using '.animate()'.
$("#multiAnimateButton").click(function(){
    $("#multiAnimateDiv").animate({
        width:"200px",
        height:"200px",
        opacity:0.5
    },1000);
});
//Output:The div will change its width and height to 200px and reduce its opacity to 0.5 over 1 second when the button is clicked.

//6.jQuery : Toggle Animation
//Use the '.toggle()' method to toggle the visibility of a 'div'with animation when a button is clicked.
$("#toggleButton").click(function(){
    $("#toggleDiv").toggle("slow");
});
//Outut: The 'div' will toggle between visible  and invisible with an animation when the button is clicked.

//7.CSS3 Transition with jQuery
//Apply a CSS3 transition to change the background color of  a 'div' on hover using jQuery.
$("#cssDiv").hover(function(){
    $(this).css("background-color","lightblue");
},function(){
    $(this).css("background-color","coral");
});
//Output: The 'div' will smoothly transition its background color to lightblue on hover and back to coral when the mouse leaves.

//8.jQuery : Slide Toggle
//Use jQuery '.slideToggle()' method to toggle the sliding effect of a 'div' when a button is clicked.
$("#slideToggleButton").click(function(){
    $("#slideToggleDiv").slideToggle("slow");
});
//Output: The pink 'div' will slide up and slide down when the button is clicked.

//9.jQuery : Fade Toggle
// Use jQuery's  '.fadeToggle()' method to toggle the fading effect of a 'div' when a button is clicked.
$("#fadeToggleButton").click(function(){
    $("#fadeToggleDiv").fadeToggle("slow");
});
//Output: The sky blue 'div' will fade in and out when the button is clicked.