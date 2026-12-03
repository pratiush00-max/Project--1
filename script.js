let togglebtn= document.getElementById("toggle-btn");
togglebtn.addEventListener('click', function(){
  document.body.classList.toggle("dark-theme");
});
const adminBtn = document.getElementById("admin-login");
const adminSection = document.getElementById("Admin-section");

adminBtn.addEventListener("click", function() {

    adminSection.style.display = "block";

    adminSection.scrollIntoView({
        behavior: "smooth"
    });

});

const eventBtn = document.getElementById("event_btn");
const event_Section = document.getElementById("our-events");

eventBtn.addEventListener("click", function() {

    event_Section.scrollIntoView({
        behavior: "smooth"
    });

});

const browse_eventBtn = document.getElementById("browse_eventBtn");

browse_eventBtn.addEventListener("click", function() {

    event_Section.scrollIntoView({
        behavior: "smooth"
    });

});

const loginBtn = document.getElementById("login-register");
const loginSection = document.getElementById("login-section");

loginBtn.addEventListener("click", function() {

    loginSection.style.display = "block";

    loginSection.scrollIntoView({
        behavior: "smooth"
    });

});

const registerBtns = document.querySelectorAll(".register-btn");
const registrationForm = document.getElementById("registeration-form");

registerBtns.forEach(function(btn) {

    btn.addEventListener("click", function() {

        registrationForm.style.display = "block";

        registrationForm.scrollIntoView({
            behavior: "smooth"
        });

    });

});


const aboutBtn = document.getElementById("about-btn");
const aboutSection = document.getElementById("about");

aboutBtn.addEventListener("click", function() {

    aboutSection.scrollIntoView({
        behavior: "smooth"
    });

});

let db_url="https://script.google.com/macros/s/AKfycbxFrlGyxARqueHBJ-QIXpcrkFN3HuJiHF9PXyzVqO8CZARKAHzu98I1ts3S6TTqTXw/exec";

let control_of_registeration_form = document.getElementById("reg-form");
control_of_registeration_form.addEventListener("submit",async function(event){

    event.preventDefault();    
    let name=document.getElementById("name_input").value;
    let email=document.getElementById("email_input").value;
    let events=document.getElementById("select-event").value;

    try{
        let response=await fetch(
            db_url,
            {
                method:"POST",
                headers:{
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body:JSON.stringify({
                    action:"save_registration",
                    name:name,
                    email:email,
                    event:events
                })

            }
        )
        let result = await response.json();
        console.log("Server Response:", result);

        if (result.success) {

            alert(
                    "Registration Successful!\n\n" +
                    "Your Registration ID: " + result.registrationId
            );

            

        } else {
                alert("Registration Failed: " + result.message);
            }
       
    }
    catch(error){
        console.error(error);
    }
    
});


let control_of_admin_form = document.getElementById("Admin-form");
let control_of_admin_section = document.getElementById("Admin-section");
let control_of_user_responses_section = document.getElementById("user_responses");
control_of_admin_form.addEventListener("submit", async function(event){
    event.preventDefault();
    let username_admin = document.getElementById("admin-username").value;
    let password_admin = document.getElementById("admin-password").value;

    try {
        let response=await fetch(
            db_url,
            {
                method:"POST",
                headers:{
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body:JSON.stringify({
                    action:"login",
                    username:username_admin,
                    password:password_admin
                    
                })

            }
        )
        let result = await response.json();
        if (result.success) {

            alert("access granted");
            control_of_admin_section.style.display="none";
            control_of_user_responses_section.style.display="block";
        } 
        else {
                alert("access denied");
            }
       
    }
    catch(error){
        console.log(error);
    }
});



async function get_registrations() {

    try {

        let response = await fetch(db_url);
        let result = await response.json();

        console.log("Registered Students:", result);

        if (!result.success) {
            alert("Could not fetch registrations!");
            return;
        }

        let container = document.getElementById("user-messages");

        container.innerHTML = "";

        result.registrations.forEach(student => {

            let div = document.createElement("div");

            div.innerHTML = `
                <p>Name: ${student.name}</p>
                <p>Email: ${student.email}</p>
                <p>Event: ${student.event}</p>
                <p>Registration ID: ${student.registrationId || "Not available"}</p>
                <p>Date: ${student.date}</p>
                <hr>
            `;

            container.appendChild(div);

        });

    } catch (error) {
        console.error(error);
    }
}

get_registrations();
