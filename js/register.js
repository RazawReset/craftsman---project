import { supabase, saveProfile, phoneExists } from "./supabase.js";
import { translations } from "./translations.js";
import { CITIES, CRAFTSMEN_JOBS, WORKERS_JOBS } from "./data.js";
import { showNotification } from "./notifications.js";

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
    showNotification(translations[currentLanguage].pleaseSignIn, "error");
    return;
}

const selectedRole = document.getElementById("reg-role").value;

if (!["craftsman", "worker"].includes(selectedRole)) {
    showNotification(translations[currentLanguage].roleRequired, "error");
    return;
}

   
// Collect all selected professions
const selectedJobs = Array.from(
    document.querySelectorAll('input[name="reg-jobs"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});


const validJobs = selectedRole === "craftsman"
    ? CRAFTSMEN_JOBS
    : WORKERS_JOBS;

const validJobIds = validJobs.map(function(job) {
    return job.id;
});

if (!selectedJobs.every(function(jobId) {
    return validJobIds.includes(jobId);
})) {
    showNotification(translations[currentLanguage].jobRequired, "error");
    return;
}




// Collect all selected cities
const selectedCities = Array.from(
    document.querySelectorAll('input[name="reg-cities"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});



const validCityIds = CITIES.flatMap(function(governorate) {
    return governorate.places.map(function(place) {
        return place.id;
    });
});

if (!selectedCities.every(function(cityId) {
    return validCityIds.includes(cityId);
})) {
    showNotification(translations[currentLanguage].cityRequired, "error");
    return;
}






// Collect the registration information
const profileData = {
    user_id: user.id,
    role: selectedRole,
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
    showNotification(translations[currentLanguage].cityRequired, "error");
    return;
}

// Check that at least one profession was selected
if (profileData.jobs.length === 0) {
    showNotification(translations[currentLanguage].jobRequired, "error");
    return;
}


    // Check if the name is empty

// Check if the name is empty
if (profileData.name === "") {
    showNotification(translations[currentLanguage].nameRequired, "error");
    return;
}

// Check if the phone number is empty
if (profileData.phone === "") {
    showNotification(translations[currentLanguage].phoneRequired, "error");
    return;
}


// Accept Iraqi mobile and landline numbers
const phoneDigits = profileData.phone.replace(/\D/g, "");

let nationalNumber = phoneDigits;

if (nationalNumber.startsWith("00964")) {
    nationalNumber = nationalNumber.slice(5);
} else if (nationalNumber.startsWith("964")) {
    nationalNumber = nationalNumber.slice(3);
} else if (nationalNumber.startsWith("0")) {
    nationalNumber = nationalNumber.slice(1);
}

if (!/^\d{8,10}$/.test(nationalNumber)) {
    showNotification(
        translations[currentLanguage].invalidIraqiPhone,
        "error"
    );
    return;
}

// Save the phone number in one standard Iraqi format
profileData.phone = "0" + nationalNumber;

// Check if the phone number already exists
const exists = await phoneExists(profileData.phone);

if (exists === null) {
    showNotification(translations[currentLanguage].saveError, "error");
    return;
}

if (exists === true) {
    showNotification(translations[currentLanguage].phoneExists, "error");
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
           showNotification(translations[currentLanguage].invalidPhotoType, "error");
            return;
        }

        if (file.size > 300 * 1024) {
           showNotification(translations[currentLanguage].photoTooLarge, "error");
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
    showNotification(translations[currentLanguage].saveError, "error");

} finally {
    registerButton.disabled = false;
    registerButton.textContent = translations[currentLanguage].register;
}


    // 5. Check whether saving worked
    if (savedProfile === null) {
    showNotification(translations[currentLanguage].saveError, "error");
    return;
}

    showNotification(translations[currentLanguage].success, "success");
    registerForm.reset();
    // Go to the search section
searchSection.hidden = false;
registerSection.hidden = true;

// Tell the search system that a new profile was registered
window.dispatchEvent(new Event("profileRegistered"));
});
