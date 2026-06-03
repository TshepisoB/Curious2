$(document).ready(function () {
    
    // 1. Initial greeting trigger when browser loads your index framework
    console.log("Welcome to Malesa Tshepiso Brian's Engineering Portfolio.");

    // 2. jQuery Custom Interaction: Smooth mouseover feedback on about containers
    $(".about-card").mouseover(function() {
        $(this).css("border-color", "#00f5d4");
    });
    
    $(".about-card").mouseout(function() {
        $(this).css("border-color", "#1f1f23");
    });

    // 3. jQuery Event: Animate project cards dynamically on user interaction click
    $(".project-card").click(function() {
        $(this).fadeOut(100).fadeIn(100);
    });

    // 4. Form intercept event checking completion rules before allowing submission
    $("form").submit(function(event) {
        // Find input contents inside form context
        var clientName = $("#firstname").val();
        
        if (clientName !== "") {
            // Display an alert window confirmation block mimicking class task styles
            alert("Thank you " + clientName + "! Redirecting your default mail application to finalize dispatch.");
            
            // Pop dynamic HTML response data into the UI notification div
            $("#feedbackMessage").html("<p>Form validation cleared. Connection established!</p>");
        }
    });

    // Native JavaScript: Select the buttons for mobile tracking
    const menuBtn = document.querySelector(".mobile-menu-btn");
    const navLinks = document.querySelector(".nav-links");

    // Click event to toggle the mobile drawer using standard class modification
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }

    // jQuery Action: Instantly clear the overlay when an internal anchor link is pressed
    $(".nav-links a").click(function() {
        if ($(window).width() <= 768) {
            $(".nav-links").removeClass("active");
        }
    });

    // --- Simple Profile Card Hover Effect ---
    $(".profile-frame").mouseover(function() {
        // Slightly scale up the image circle smoothly on hover
        $(this).css("transform", "scale(1.05)");
    });

    $(".profile-frame").mouseout(function() {
        // Return back to standard presentation scale
        $(this).css("transform", "scale(1.0)");
    });
});