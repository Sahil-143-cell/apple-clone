
// STEP 1: Select all Buy buttons

let buyButtons = document.querySelectorAll(".buy-btn");


// STEP 2: Add click event to each button

buyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let productName = button.getAttribute("data-product");

        alert("You selected: " + productName);

    });

});


// STEP 3: Display current year in footer

let year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// STEP 4: Display message in console

console.log("Apple Clone Website Loaded Successfully!");