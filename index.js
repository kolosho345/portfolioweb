
(function(){
    emailjs.init({publicKey:"mfddS4q-toWxpx2s_",

    });
})();





const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");



menuToggle.addEventListener("click", function(event){
   console.log("menu clicked");
    navLinks.classList.toggle("active");
});

const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const subjectValue = subjectInput.value.trim();
    const messageValue = messageInput.value.trim();

    if (nameValue === "") {

        formStatus.textContent = "Please enter your name!";
        formStatus.style.color = "red";

        return;
    }

    if(emailValue === ""){
    formStatus.textContent = "please enter your email!";
    formStatus.style.color ="red";

    return;
 }

 if(!emailInput.validity.valid){
    formStatus.textContent = "please enter valid email!";
    formStatus.style.color = "red";

    return;
 }

 if(subjectValue ===""){
    formStatus.textContent ="please enter a subject!";
    formStatus.style.color = "red";

    return;

}
if(messageValue ===""){
    formStatus.textContent = "please type you message ";
    formStatus.style.color ="red";
    return;
}

 // SEND EMAIL USING EMAILJS

formStatus.textContent = "Sending message...";
formStatus.style.color = "purple";

emailjs.send(
    "service_03pszai",
    "template_vm7glho",
    {
        name: nameValue,
        email: emailValue,
        subject: subjectValue,
        message: messageValue
    }
)
.then(function(response) {

    formStatus.textContent = "Message sent successfully!";
    formStatus.style.color = "green";

    contactForm.reset();

})
.catch(function(error) {

    formStatus.textContent = "Failed to send message. Please try again.";
    formStatus.style.color = "red";

    console.log("Error status:", error.status);
    console.log("Error details:", error.text);

    // console.log("EmailJS error:", error);

});


});

