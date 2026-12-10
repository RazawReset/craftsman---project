import { saveProfile, phoneExists } from "./supabase.js";

// 1. Find the registration form
const registerForm = document.getElementById("register-form");
const registerButton = document.getElementById("register-submit-btn");

const searchSection = document.getElementById("search-section");
const registerSection = document.getElementById("register-section");

// 2. Listen for the form submission
registerForm.addEventListener("submit", async function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // 3. Collect the values from the form
    const profileData = {
        role: document.getElementById("reg-role").value,
        name: document.getElementById("reg-name").value.trim(),
        city: document.getElementById("reg-city").value,
        job: document.getElementById("reg-job").value,
        phone: document.getElementById("reg-phone").value
        .replace(/\s/g, "")
        .trim(),
            
        description: document.getElementById("reg-description").value

        
    };

    // Check if the name is empty
if (profileData.name === "") {
    alert("تکایە ناوت بنووسە!");
    return;
}
// Check if the phone number already exists
const exists = await phoneExists(profileData.phone);

if (exists === null) {
    alert("هەڵەیەک ڕوویدا! تکایە دووبارە هەوڵ بدەرەوە.");
    return;
}

if (exists === true) {
    alert("ئەم ژمارەی تەلەفۆنە پێشتر تۆمارکراوە!");
    return;
}
                // 4. Send the information to Supabase
            // Disable the button while saving
           registerButton.disabled = true;
registerButton.textContent = "چاوەڕێ بکە...";

let savedProfile = null;

try {
    savedProfile = await saveProfile(profileData);

} catch (error) {
    console.error("Registration error:", error);

   

} finally {
    registerButton.disabled = false;
    registerButton.textContent = "تۆمارکردن";
}


    // 5. Check whether saving worked
    if (savedProfile === null) {
        alert("هەڵەیەک ڕوویدا! تکایە دووبارە هەوڵ بدەرەوە.");
        return;
    }

    alert("تۆمارکردن بە سەرکەوتوویی تەواو بوو!");

    // Clear the form
    registerForm.reset();
    // Go to the search section
searchSection.hidden = false;
registerSection.hidden = true;

// Tell the search system that a new profile was registered
window.dispatchEvent(new Event("profileRegistered"));
});


