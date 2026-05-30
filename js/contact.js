const form = document.getElementById("contactForm");

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      let isValid = true;

      // Inputs
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();

      // Error Elements
      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const phoneError = document.getElementById("phoneError");
      const messageError = document.getElementById("messageError");

      // Reset errors
      nameError.style.display = "none";
      emailError.style.display = "none";
      phoneError.style.display = "none";
      messageError.style.display = "none";

      // Name Validation
      if(name === ""){
        nameError.style.display = "block";
        isValid = false;
      }

      // Email Validation
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

      if(!email.match(emailPattern)){
        emailError.style.display = "block";
        isValid = false;
      }

      // Phone Validation
      const phonePattern = /^[0-9]{10,15}$/;

      if(!phone.match(phonePattern)){
        phoneError.style.display = "block";
        isValid = false;
      }

      // Message Validation
      if(message === ""){
        messageError.style.display = "block";
        isValid = false;
      }

      // Success
      if(isValid){
        alert("Message Sent Successfully!");
        form.reset();
      }
    });