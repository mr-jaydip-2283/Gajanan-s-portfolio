/*==============================Toggle style switcher========================= */

const styleSwithcerToggle = document.querySelector(".style-switcher-toggler");
styleSwithcerToggle.addEventListener("click",() =>{
    document.querySelector(".style-switcher").classList.toggle("open");
})

// hide style--switcher on scroll

window.addEventListener("scroll",()=>{
    if(document.querySelector(".style-switcher").classList.contains("open"))
    {
        document.querySelector(".style-switcher").classList.remove("open");
    }
})

/*==============================Theme colors========================= */
const alternateStyles=document.querySelectorAll(".alternate-style");
function setActiveStyle(color)
{
    alternateStyles.forEach((style) => {
        if(color===style.getAttribute("title"))
        {
            style.removeAttribute("disabled");
        }
        else
        {
            style.setAttribute("disabled","true");
        }
    })
}

/*==============================Theme light and mode========================= */
const daynight=document.querySelector(".day-night");
daynight.addEventListener("click", () =>{
    daynight.querySelector("i").classList.toggle("bi-sun")
    daynight.querySelector("i").classList.toggle("bi-moon")
    document.body.classList.toggle("dark");
})
window.addEventListener("load", () =>{
    if(document.body.classList.contains("dark"))
    {
        daynight.querySelector("i").classList.add("bi-sun")
    }
    else{
        daynight.querySelector("i").classList.add("bi-moon")
    }
})



// Initialize EmailJS with your User ID
(function () {
    emailjs.init("bvHN3fqCLhGZFeWjG1_s-"); // Replace with your EmailJS Public Key (User ID)
})();

// Add an event listener to the send button
document.getElementById('sendButton').addEventListener('click', function (e) {
    e.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validate form inputs
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields before sending the message.');
        return;
    }

    // EmailJS parameters
    const templateParams = {
        from_name: name,
        from_email: email,
        subject: subject,
        message: message
    };

    // Send email using EmailJS
    emailjs.send('service_g6tpxse', 'template_qfyapc4', templateParams)
        .then(function (response) {
            alert('Message sent successfully!');
            console.log('SUCCESS!', response.status, response.text);
        })
        .catch(function (error) {
            alert('Failed to send the message. Please try again.');
            console.log('FAILED...', error);
        });
});
