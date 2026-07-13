// Select all buttons that have the class "drum"
var buttons = document.querySelectorAll(".drum");

// Loop through every drum button
for (var i = 0; i < buttons.length; i++) {

    // Add a click event listener to each button
    buttons[i].addEventListener("click", function () {

        // Get the letter inside the clicked button (w, a, s, d, j, k, l)
        var buttonInnerHTML = this.innerHTML;

        // Play the corresponding sound
        makeSound(buttonInnerHTML);

        // Animate the button
        buttonAnimation(buttonInnerHTML);

    });

}

// Listen for keyboard key presses
document.addEventListener("keydown", function (event) {

    // event.key contains the key that was pressed
    // Example: pressing "w" gives event.key = "w"
    makeSound(event.key);

    // Animate the corresponding button
    buttonAnimation(event.key);

});

// Function to play the correct sound
function makeSound(key) {

    // Check which key was pressed/clicked
    switch (key) {

        case "w":
            new Audio("./sounds/crash.mp3").play();
            break;

        case "a":
            new Audio("./sounds/kick-bass.mp3").play();
            break;

        case "s":
            new Audio("./sounds/snare.mp3").play();
            break;

        case "d":
            new Audio("./sounds/tom-1.mp3").play();
            break;

        case "j":
            new Audio("./sounds/tom-2.mp3").play();
            break;

        case "k":
            new Audio("./sounds/tom-3.mp3").play();
            break;

        case "l":
            new Audio("./sounds/tom-4.mp3").play();
            break;

        // Runs if any other key is pressed
        default:
            console.log(key);

    }

}

// Function to animate the button
function buttonAnimation(currentKey) {

    // Find the button whose class matches the key
    // Example: currentKey = "w" -> document.querySelector(".w")
    var activeButton = document.querySelector("." + currentKey);

    // Make sure the button exists
    if (activeButton) {

        // Add the "pressed" CSS class
        activeButton.classList.add("pressed");

        // Wait 100 milliseconds
        setTimeout(function () {

            // Remove the "pressed" class
            activeButton.classList.remove("pressed");

        }, 100);

    }

}