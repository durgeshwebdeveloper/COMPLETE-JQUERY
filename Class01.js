// =>First JQuery Program
// => Types of Selectors
// =>Adding Content to a Page

// =>Working with tags and tag Attributes
// =>Event Hadling

//1.Basic jQuery Program
// Write a simple jQuery program that changes the text of a paragraph when button is clicked.
$("#changeText").click(function(){
    $("#myParagraph").text("Text Changed!")
})
//Output When the button is clicked , the paragraph text change to "Text Changed!"

//2.jQuery Selector: ID
//Use jQuery to change the background color of a 'div' with the id 'box' to yellow.
$("#box").css("background-color",'yellow');
//Output:The blue box changes its background color to yellow.

//3.jQuery Selector: Class
//Change the text color of all elements with the class 'myClass'to red using jQuery.
$(".myClass").css("color","red");
//Output:Both paragraphs with class 'myClass' will have red Text.

//4.jQuery Selector : Tag 
// Change the text color of all 'h1' elements on the page to green using jQuery.
$("h1").css("color","green")
//Output:All 'h1' elements will  have green text.

//5.Add HTML Content
//Use jQuery to add a new paragraph with the text "New Content added!" to a 'div' when a button is clicked.
$("#addContent").click(function(){
    $("#contentDiv").append("<p>New content added!</p>")
})
//Output:  A new paragraph will be added inside the 'div' when the button is clicked

//6.Prepend Content
// Write a jQuery program that adds a paragraph at the beginning of a 'div' when button is clicked.
$("#prependContent").click(function(){
    $("#contentDiv1").prepend("<p>Prepend Content!</p>")
});
//Output:A new paragraph is added before the existing content inside the 'div' when the button is clicked.

//7.jQuery Attribute Getter
// Write a program that alerts the value of the 'src' attribute of an image when a button is clicked.
$("#showSrc").click(function(){
    alert($("#myImage").attr("src"));
});
//Output:When the button is clicke , an alert  shows the value of the image's 'src' attribute ("example.jgp").

//8.jQuery Attribute Setter 
// Write a jQuery program that changes the 'src' of an image to a new image when a button is clicked.
$("#changeImage").click(function(){
    $("#myImage1").attr("src","2.jpg");
});
//Output:The iimage source changes to 'newimage.jpg' when the button is clicked.

//9.Hide element with jQuery 
//Write a jQuery program that hides  a 'div' when a button is clicked.
$("#hideDiv").click(function(){
    $("#myDiv").hide();
});
//Output:The red 'div' will be hidden when the button is clicked.

//10.Show element with jQuery
// Write a jQuery program that hides and then shows a 'div' using buttons.
$("#hideDiv1").click(function(){
    $("#myDiv1").hide();
});
$("#showDiv").click(function(){
    $("#myDiv1").show();
});
//Output:The 'div' will be hidden when "Hide Div" is clisked and shown ageain when "Show Div" is clicked.

//11.jQuery Event : Mouseover
//Change the background color of a 'div' when the mouse hovers over it.
$("#myDiv2").mouseover(function(){
    $(this).css("background-color", "yellow");
});
//Output: The background color changes to yellow when the mouse hovers the 'div' and back to lightblue when the mouse leave.

