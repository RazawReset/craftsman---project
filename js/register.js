import { supabase, saveProfile, phoneExists } from "./supabase.js";
import { translations } from "./translations.js";

let currentLanguage = "ku";

window.addEventListener("languageChanged", function(event) {
    currentLanguage = event.detail;
});

// 1. Find the registration form
const registerForm = document.getElementById("register-form");
const registerButton = document.getElementById("register-submit-btn");

const registerPhotoInput = document.getElementById("reg-photo-input");

const searchSection = document.getElementById("search-section");
const registerSection = document.getElementById("register-section");

// 2. Listen for the form submission
registerForm.addEventListener("submit", async function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Find the currently signed-in user
const { data: { user }, error } = await supabase.auth.getUser();

if (error || !user) {
    alert(translations[currentLanguage].pleaseSignIn);
    return;
}


   
// Collect all selected professions
const selectedJobs = Array.from(
    document.querySelectorAll('input[name="reg-jobs"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});

// Collect all selected cities
const selectedCities = Array.from(
    document.querySelectorAll('input[name="reg-cities"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});

// Collect the registration information
const profileData = {
    user_id: user.id,
    role: document.getElementById("reg-role").value,
    name: document.getElementById("reg-name").value.trim(),

    // Save all selected cities
    cities: selectedCities,

    // Keep the first city in the old column for compatibility
    city: selectedCities[0] || "",

    // Save all selected professions
    jobs: selectedJobs,

    // Keep the first profession in the old column
    job: selectedJobs[0] || "",

    phone: document.getElementById("reg-phone").value
        .replace(/\s/g, "")
        .trim(),

    description: document.getElementById("reg-description").value
};

// Check that at least one city was selected
if (profileData.cities.length === 0) {
    alert(translations[currentLanguage].cityRequired);
    return;
}

// Check that at least one profession was selected
if (profileData.jobs.length === 0) {
    alert(translations[currentLanguage].jobRequired);
    return;
}


    // Check if the name is empty

// Check if the name is empty
if (profileData.name === "") {
    alert(translations[currentLanguage].nameRequired);
    return;
}

// Check if the phone number is empty
if (profileData.phone === "") {
    alert(translations[currentLanguage].phoneRequired);
    return;
}

// Check if the phone number already exists
const exists = await phoneExists(profileData.phone);

if (exists === null) {
    alert(translations[currentLanguage].saveError);
    return;
}

if (exists === true) {
    alert(translations[currentLanguage].phoneExists);
    return;
}
                // 4. Send the information to Supabase
            // Disable the button while saving
           registerButton.disabled = true;
registerButton.textContent = translations[currentLanguage].saving;

let savedProfile = null;

try {
    // Get the selected photo (if the user chose one)
    const file = registerPhotoInput.files[0];

    if (file) {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
           alert(translations[currentLanguage].invalidPhotoType);
            return;
        }

        if (file.size > 300 * 1024) {
           alert(translations[currentLanguage].photoTooLarge);
            return;
        }

        const extension = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp"
        }[file.type];

        const filePath = `${user.id}/profile.${extension}`;

        // Upload photo
        const { error: uploadError } = await supabase.storage
            .from("profile-photos")
            .upload(filePath, file, {
                upsert: true,
                contentType: file.type
            });

        if (uploadError) {
            throw uploadError;
        }

        // Get public photo URL
        const { data: urlData } = supabase.storage
            .from("profile-photos")
            .getPublicUrl(filePath);

        // Add photo URL to profile information
        profileData.photo_url = urlData.publicUrl;
    }

    // Save profile with its photo URL
    savedProfile = await saveProfile(profileData);

} catch (error) {
    console.error("Registration error:", error);
    alert(translations[currentLanguage].saveError);

} finally {
    registerButton.disabled = false;
    registerButton.textContent = translations[currentLanguage].register;
}


    // 5. Check whether saving worked
    if (savedProfile === null) {
        alert(translations[currentLanguage].saveError);
        return;
    }

    alert(translations[currentLanguage].success);
    registerForm.reset();
    // Go to the search section
searchSection.hidden = false;
registerSection.hidden = true;

// Tell the search system that a new profile was registered
window.dispatchEvent(new Event("profileRegistered"));
});
