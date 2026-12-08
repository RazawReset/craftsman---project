
import { saveProfile } from "./supabase.js";

// 1. Find the registration form
const registerForm = document.getElementById("register-form");

// 2. Listen for the form submission
registerForm.addEventListener("submit", async function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // 3. Collect the values from the form
    const profileData = {
        role: document.getElementById("reg-role").value,
        name: document.getElementById("reg-name").value,
        city: document.getElementById("reg-city").value,
        job: document.getElementById("reg-job").value,
        phone: document.getElementById("reg-phone").value,
        description: document.getElementById("reg-description").value
    };

    // 4. Send the information to Supabase
    const savedProfile = await saveProfile(profileData);

    // 5. Check whether saving worked
    if (savedProfile === null) {
        alert("هەڵەیەک ڕوویدا! تکایە دووبارە هەوڵ بدەرەوە.");
        return;
    }

    alert("تۆمارکردن بە سەرکەوتوویی تەواو بوو!");

    // Clear the form
    registerForm.reset();

});
