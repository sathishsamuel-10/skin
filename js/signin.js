 document.getElementById("signupForm").addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const otp = document.getElementById("otp").value;

        if(name && email && phone && otp){
            alert("Form Submitted Successfully!");
        } else {
            alert("Please fill all fields.");
        }
    });