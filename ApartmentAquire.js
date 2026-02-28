// Wait for the DOM to be fully loaded
$(document).ready(function() {
    
    // Handle Login/Sign Up Form Submission
    $('#authModal form').submit(function(event) {
        // Prevent the default form submission behavior
        event.preventDefault();

        // Get values from input fields
        const email = $('#email').val();
        const password = $('#password').val();

        // Basic Validation
        if (email === "" || password === "") {
            alert("Please fill in both email and password fields.");
            return;
        }

        // Determine if login or signup was clicked
        // Note: For simplicity, this assumes a basic action. 
        // Real implementation would require checking which button was clicked.
        alert(`Thank you! Processing action for: ${email}`);

        // Close the modal after submission
        $('#authModal').modal('hide');

        // Clear the form fields
        $('#authModal form')[0].reset();
    });
});