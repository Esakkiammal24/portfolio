
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let successMsg = document.getElementById("successMsg");

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the fields!");
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        alert("Enter a valid email address.");
        return;
    }

    // Success
    successMsg.innerText = "Your message has been sent successfully! 😊";
    successMsg.style.display = "block";

    // reset form
    document.getElementById("contactForm").reset();
});
