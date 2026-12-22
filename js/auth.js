import { supabase } from "./supabase.js";
import { CITIES, CRAFTSMEN_JOBS, WORKERS_JOBS, JOB_GROUPS } from "./data.js";
import { translations } from "./translations.js";

let currentLanguage = "ku";

let activeUser = null;
let activeProfile = null;

// Remember which professional the customer wants to review
let reviewReturnProfileId =
    sessionStorage.getItem("reviewReturnProfileId");

window.addEventListener("reviewAuthRequested", function(event) {

    reviewReturnProfileId = event.detail.profileId;

    // Hide other sections
    searchSection.hidden = true;
    publicProfileSection.hidden = true;
    myProfileSection.hidden = true;
    registerSection.hidden = true;

    // Show account choices
    accountSection.hidden = false;
    accountChoices.hidden = false;

    signupForm.hidden = true;
    loginForm.hidden = true;
    backToAccountBtn.hidden = true;

});



window.addEventListener("languageChanged", function(event) {
    currentLanguage = event.detail;
});



function populateEditCheckboxes( container,items,selectedJobs = [],
    role = activeProfile.role
) {
    container.replaceChildren();

    const groups = JOB_GROUPS[role] || [];

    groups.forEach(group => {
        const details = document.createElement("details");
        const summary = document.createElement("summary");

        summary.textContent = group.id;
        details.appendChild(summary);

        const groupJobs = items.filter(item =>
            group.jobs.includes(item.id)
        );

        groupJobs.forEach(item => {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.name = "edit-jobs";
            checkbox.value = item.id;
            checkbox.checked = selectedJobs.includes(item.id);

            label.append(
                checkbox,
                document.createTextNode(
                    item[currentLanguage] ?? item.ku
                )
            );

            details.appendChild(label);
        });

        container.appendChild(details);
    });
}



function populateEditCityCheckboxes(container, items, selectedCities = []) {
    container.replaceChildren();

    for (const governorate of items) {
        const details = document.createElement("details");
        const summary = document.createElement("summary");

        // Show the governorate in the selected language
        summary.textContent =
            governorate[currentLanguage] ?? governorate.ku;

        details.appendChild(summary);

        // Show the places inside this governorate
        for (const place of governorate.places) {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.name = "edit-cities";
            checkbox.value = place.id;
            checkbox.checked = selectedCities.includes(place.id);

            label.append(
                checkbox,
                document.createTextNode(
                    place[currentLanguage] ?? place.ku
                )
            );

            details.appendChild(label);
        }

        container.appendChild(details);
    }
}



function getProfileNames(ids, items) {
    return (ids || [])
        .map(id => {
            const item = items.find(item => item.id === id);
            return item ? (item[currentLanguage] ?? item.ku) : id;
        })
        .join(", ");
}


function renderMyProfileDetails() {

    const profileCities = activeProfile.cities?.length
        ? activeProfile.cities
        : [activeProfile.city];

    const profileJobs = activeProfile.jobs?.length
        ? activeProfile.jobs
        : [activeProfile.job];

    const availableJobs = activeProfile.role === "craftsman"
        ? CRAFTSMEN_JOBS
        : WORKERS_JOBS;

    myProfileDetails.innerHTML = `
        <p>Name: ${activeProfile.name}</p>
        <p>Role: ${activeProfile.role}</p>
        <p>City: ${getProfileNames(profileCities, CITIES)}</p>
        <p>Job: ${getProfileNames(profileJobs, availableJobs)}</p>
        <p>Phone: ${activeProfile.phone}</p>
        <p>Description: ${activeProfile.description}</p>

       ${activeProfile.is_available ? "Available for work" : "Not available for work"}

        <button id="toggle-availability-btn" type="button">
            ${activeProfile.is_available ? "Set Not Available" : "Set Available"}
        </button>
    `;

    const availabilityBtn = document.getElementById("toggle-availability-btn");

    availabilityBtn.addEventListener("click", async function() {

        availabilityBtn.disabled = true;

        const newAvailability = !activeProfile.is_available;


        console.log("OLD VALUE:", activeProfile.is_available);
console.log("NEW VALUE:", newAvailability);




        const { data: updatedProfile, error } = await supabase
            .from("profiles")
            .update({ is_available: newAvailability })
            .eq("id", activeProfile.id)
            .eq("user_id", activeUser.id)
            .select()
            .single();

        if (error) {
            console.error("Availability update failed:", error);
            alert("Could not update availability.");
            availabilityBtn.disabled = false;
            return;
        }

        activeProfile = updatedProfile;

        console.log("VALUE SAVED IN DATABASE:", updatedProfile.is_available);

        

        renderMyProfileDetails();
    });
}



function populateEditSelect(selectElement, items) {
    selectElement.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = translations[currentLanguage].choose;
    selectElement.append(placeholder);

    for (const item of items) {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = item[currentLanguage] ?? item.ku;
        selectElement.append(option);
    }
}


// Get our HTML elements
const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

const accountButton = document.getElementById("show-account-btn");

const accountChoices = document.getElementById("account-choices");

const customerAccountInfo = document.getElementById("customer-account-info");
const customerSignOutBtn = document.getElementById("customer-sign-out-btn");

const createProfessionalProfileBtn = document.getElementById("create-professional-profile-btn");
const showLoginBtn = document.getElementById("show-login-btn");
const showSignupBtn = document.getElementById("show-signup-btn");
const backToAccountBtn = document.getElementById("back-to-account-btn");




const forgotPasswordBtn = document.getElementById("forgot-password-btn");
const resetPasswordSection = document.getElementById("reset-password-section");
const resetPasswordForm = document.getElementById("reset-password-form");

const signOutBtn = document.getElementById("sign-out-btn");


const searchSection = document.getElementById("search-section");
const registerSection = document.getElementById("register-section");
const accountSection = document.getElementById("account-section");
const myProfileSection = document.getElementById("my-profile-section");

const publicProfileSection = document.getElementById("public-profile-section");

const myProfileDetails = document.getElementById("my-profile-details");
const profilePhotoInput = document.getElementById("profile-photo-input");

const myProfilePhoto = document.getElementById("my-profile-photo");
const editProfileBtn = document.getElementById("edit-profile-btn");
const editRoleSelect = document.getElementById("edit-role");

const deleteProfileBtn = document.getElementById("delete-profile-btn");
const editProfileForm = document.getElementById("edit-profile-form");
const cancelEditBtn = document.getElementById("cancel-edit-btn");


// Upload a profile photo
profilePhotoInput.addEventListener("change", async function() {

    // Make sure the user has a profile
    if (!activeUser || !activeProfile) {
        alert("Please create your profile first.");
        return;
    }

    // Get the selected photo
    const file = profilePhotoInput.files[0];

    if (!file) return;

    // Check the file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        alert("Please choose a JPG, PNG, or WEBP image.");
        profilePhotoInput.value = "";
        return;
    }

    // Check the file size (300 KB maximum)
    if (file.size > 300 * 1024) {
        alert("Your photo must be smaller than 300 KB.");
        profilePhotoInput.value = "";
        return;
    }

    // Create a folder and filename for this user
    const filePath = `${activeUser.id}/profile.${file.name.split(".").pop()}`;

    // Upload the photo to Supabase Storage
    const { error: uploadError } = await supabase.storage
        .from("profile-photos")
        .upload(filePath, file, {
            upsert: true,
            contentType: file.type
        });

    if (uploadError) {
        console.error(uploadError);
        alert("Photo upload failed: " + uploadError.message);
        return;
    }

    // Get the public URL of the photo
    const { data: urlData } = supabase.storage
        .from("profile-photos")
        .getPublicUrl(filePath);

    const photoUrl = urlData.publicUrl;

    // Save the photo URL in the user's profile
    const { data: savedProfile, error: updateError } = await supabase
        .from("profiles")
        .update({ photo_url: photoUrl })
        .eq("id", activeProfile.id)
        .eq("user_id", activeUser.id)
        .select()
        .single();

    if (updateError) {
        console.error(updateError);
        alert("Photo uploaded, but saving its URL failed: " + updateError.message);
        return;
    }

   

    // Display the new photo
    myProfilePhoto.src = photoUrl;
    myProfilePhoto.hidden = false;

    alert("Profile photo uploaded successfully!");

});





// Show the account section
accountButton.addEventListener("click", async function() {

    if (activeUser) {
        await openUserPage(activeUser);
        return;
    }

    searchSection.hidden = true;
    registerSection.hidden = true;
    publicProfileSection.hidden = true;
    myProfileSection.hidden = true;

    accountSection.hidden = false;

       // Reset the account screen
    accountChoices.hidden = false;
    customerAccountInfo.hidden = true;
    signupForm.hidden = true;
    loginForm.hidden = true;
    backToAccountBtn.hidden = true;
});


showLoginBtn.addEventListener("click", function() {
    accountChoices.hidden = true;
    signupForm.hidden = true;
    loginForm.hidden = false;
    backToAccountBtn.hidden = false;
});


forgotPasswordBtn.addEventListener("click", async function() {

    const email = document.getElementById("login-email").value.trim();

    if (!email) {
        alert("Please enter your email first.");
        return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin
});

    if (error) {
        alert(error.message);
        return;
    }

    alert("Password recovery email sent! Please check your inbox.");
});

resetPasswordForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const newPassword = document.getElementById("new-password").value;

    const { error } = await supabase.auth.updateUser({
        password: newPassword
    });

    if (error) {
        alert(error.message);
        return;
    }

    alert("Your password has been changed successfully!");

    resetPasswordForm.reset();
    resetPasswordSection.hidden = true;
    accountSection.hidden = false;
    accountChoices.hidden = false;
});



// Show the normal signup form
showSignupBtn.addEventListener("click", function() {
    accountChoices.hidden = true;
    loginForm.hidden = true;
    signupForm.hidden = false;
    customerAccountInfo.hidden = true;
    backToAccountBtn.hidden = false;
});







backToAccountBtn.addEventListener("click", function() {
    accountChoices.hidden = false;

    signupForm.hidden = true;
    loginForm.hidden = true;

    backToAccountBtn.hidden = true;
});



// Sign up
signupForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;

    // Remember the professional the customer wants to review
    if (reviewReturnProfileId) {
        sessionStorage.setItem("reviewReturnProfileId", reviewReturnProfileId);
    }

    
    
    const { error } = await supabase.auth.signUp({
    email: email,
    password: password
});


    if (error) {
        alert(error.message);
        return;
    }

    alert("Account created! Check your email to confirm it.");

    signupForm.reset();
});


// Show the user's profile or registration form
async function openUserPage(user) {

    const { data: profile, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

    if (error) {
        console.error("Error finding profile:", error);
        alert("Something went wrong. Please try again.");
        return;
    }

    activeUser = user;
    activeProfile = null;
    activeProfile = profile;

    // Hide all sections first
    searchSection.hidden = true;
    registerSection.hidden = true;
    accountSection.hidden = true;
    myProfileSection.hidden = false;

    if (activeProfile) {

        // The user already has a profile

        // Show the saved profile photo
const profilePhoto = document.getElementById("my-profile-photo");

if (activeProfile.photo_url) {
    profilePhoto.src = activeProfile.photo_url;
    profilePhoto.hidden = false;
} else {
    profilePhoto.hidden = true;
}


       


renderMyProfileDetails();





  } else {

    // The user is a customer without a professional profile

    myProfileSection.hidden = true;
    searchSection.hidden = true;
    registerSection.hidden = true;
    publicProfileSection.hidden = true;

    accountSection.hidden = false;

    accountChoices.hidden = true;
    customerAccountInfo.hidden = false;

    signupForm.hidden = true;
    loginForm.hidden = true;
    backToAccountBtn.hidden = true;

}

}


// Login
loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert(error.message);
        return;
    }

   
    alert("You signed in successfully!");

// Remember the signed-in customer
activeUser = data.user;

// If they came here to write a review
if (reviewReturnProfileId) {

    activeProfile = null;

    accountSection.hidden = true;
    registerSection.hidden = true;
    myProfileSection.hidden = true;
    searchSection.hidden = true;

   // Return to the professional's public profile
publicProfileSection.hidden = false;

window.dispatchEvent(new CustomEvent("returnToReviewProfile", {
    detail: { profileId: reviewReturnProfileId }
}));

reviewReturnProfileId = null;
sessionStorage.removeItem("reviewReturnProfileId");
return;
}



// Otherwise, use the normal account flow
await openUserPage(data.user);

});



// Edit button
editProfileBtn.addEventListener("click", function() {

    if (!activeProfile) return;

    editRoleSelect.value = activeProfile.role;

    document.getElementById("edit-name").value = activeProfile.name;
    document.getElementById("edit-phone").value = activeProfile.phone;
    document.getElementById("edit-description").value =
        activeProfile.description || "";

    // Get the city checkbox container
    const editCitiesContainer =
        document.getElementById("edit-cities-container");

    // Get the saved cities
    const selectedCities =
        activeProfile.cities?.length
            ? activeProfile.cities
            : [activeProfile.city];

    // Display all cities and check the saved ones
    populateEditCityCheckboxes(
        editCitiesContainer,
        CITIES,
        selectedCities
    );

    // Get the profession checkbox container
    const editJobsContainer =
        document.getElementById("edit-jobs-container");

    let availableJobs;

   if (editRoleSelect.value === "craftsman") {
    availableJobs = CRAFTSMEN_JOBS;
} else {
    availableJobs = WORKERS_JOBS;
}



editRoleSelect.addEventListener("change", function() {
    let availableJobs;

    if (editRoleSelect.value === "craftsman") {
        availableJobs = CRAFTSMEN_JOBS;
    } else {
        availableJobs = WORKERS_JOBS;
    }

    populateEditCheckboxes(
        document.getElementById("edit-jobs-container"),
        availableJobs,
        [],
        editRoleSelect.value
    );
});



    // Get the saved professions
    const selectedJobs = activeProfile.jobs?.length
    ? activeProfile.jobs
    : [activeProfile.job];

    // Display professions and check the saved ones
    populateEditCheckboxes(
        editJobsContainer,
        availableJobs,
        selectedJobs
    );

    myProfileDetails.hidden = true;
    editProfileBtn.hidden = true;
    editProfileForm.hidden = false;
});



// Cancel editing
cancelEditBtn.addEventListener("click", function() {

    editProfileForm.hidden = true;
    myProfileDetails.hidden = false;
    editProfileBtn.hidden = false;
});


// Save profile changes
editProfileForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!activeProfile || !activeUser) return;

    // Collect all checked professions
const selectedJobs = Array.from(
    document.querySelectorAll('input[name="edit-jobs"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});

// Make sure at least one profession is selected
if (selectedJobs.length === 0) {
    alert("Please choose at least one profession.");
    return;
}



// Collect all selected cities
const selectedCities = Array.from(
    document.querySelectorAll('input[name="edit-cities"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});

// Make sure at least one city is selected
if (selectedCities.length === 0) {
    alert("Please choose at least one city.");
    return;
}





// Prepare the updated profile
const updatedProfile = {
    name: document.getElementById("edit-name").value.trim(),

    // Save all selected cities
    cities: selectedCities,

    // Keep the old city column updated
    city: selectedCities[0],

    // Save all selected professions
    jobs: selectedJobs,

    // Keep the old profession column updated
    job: selectedJobs[0],

    phone: document.getElementById("edit-phone").value.trim(),
    description: document.getElementById("edit-description").value.trim()
};


    const { data: savedProfile, error } = await supabase
        .from("profiles")
        .update(updatedProfile)
        .eq("id", activeProfile.id)
        .eq("user_id", activeUser.id)
        .select()
        .single();

    if (error) {
        console.error("Error updating profile:", error);
        alert(error.message);
        return;
    }

    
// Update the active profile with the newly saved data
activeProfile = savedProfile;
renderMyProfileDetails();





    editProfileForm.hidden = true;
    myProfileDetails.hidden = false;
    editProfileBtn.hidden = false;

    alert("Profile updated successfully!");
});


// Delete profile
deleteProfileBtn.addEventListener("click", async function() {

    if (!activeProfile || !activeUser) return;

    const confirmed = confirm(
        "Are you sure you want to delete your profile? This cannot be undone."
    );

    if (!confirmed) return;

    const { error } = await supabase
        .from("profiles")
        .delete()
        .eq("id", activeProfile.id)
        .eq("user_id", activeUser.id);

    if (error) {
        console.error("Error deleting profile:", error);
        alert(error.message);
        return;
    }

    alert("Your profile has been deleted!");

    activeProfile = null;

    myProfileSection.hidden = true;
    searchSection.hidden = false;
});


// Sign out
signOutBtn.addEventListener("click", async function() {

    const confirmed = confirm("Are you sure you want to sign out?");

    if (!confirmed) return;

    const { error } = await supabase.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    activeUser = null;
    activeProfile = null;

    alert("You have signed out!");

    myProfileSection.hidden = true;
    accountSection.hidden = true;
    registerSection.hidden = true;
    editProfileForm.hidden = true;

    searchSection.hidden = false;
});

// Customer sign out
customerSignOutBtn.addEventListener("click", async function() {

    const confirmed = confirm("Are you sure you want to sign out?");

    if (!confirmed) return;


    const { error } = await supabase.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    activeUser = null;
    activeProfile = null;

    customerAccountInfo.hidden = true;
    accountSection.hidden = true;

    accountChoices.hidden = false;
    searchSection.hidden = false;

});


// Create a professional profile
createProfessionalProfileBtn.addEventListener("click", function() {

    accountSection.hidden = true;
    customerAccountInfo.hidden = true;

    searchSection.hidden = true;
    myProfileSection.hidden = true;
    publicProfileSection.hidden = true;

    registerSection.hidden = false;

});

// Restore the user's page after refreshing
async function restoreUserPage() {

    const { data, error } = await supabase.auth.getSession();

    if (error) {
        console.error("Error checking session:", error);
        return;
    }


    const returningToReview = Boolean(reviewReturnProfileId);
    if (data.session) {

        // Remember the signed-in user
        activeUser = data.session.user;

        // Load their profile without opening My Profile
        const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("*")
            .eq("user_id", activeUser.id)
            .maybeSingle();

        if (profileError) {
            console.error("Error loading profile:", profileError);
            return;
        }

        activeProfile = profile;

        // If the customer was returning to write a review
if (reviewReturnProfileId) {

    accountSection.hidden = true;
    registerSection.hidden = true;
    myProfileSection.hidden = true;
    searchSection.hidden = true;
    publicProfileSection.hidden = false;

    window.dispatchEvent(new CustomEvent("returnToReviewProfile", {
        detail: { profileId: reviewReturnProfileId }
    }));

    reviewReturnProfileId = null;
    sessionStorage.removeItem("reviewReturnProfileId");
}


    }

   // Show the correct page after refreshing
if (returningToReview && data.session) {
    searchSection.hidden = true;
    publicProfileSection.hidden = false;
    myProfileSection.hidden = true;
} else {
    searchSection.hidden = false;
    publicProfileSection.hidden = true;
    myProfileSection.hidden = true;
}


}

supabase.auth.onAuthStateChange(function(event, session) {

    if (event === "PASSWORD_RECOVERY") {

        searchSection.hidden = true;
        registerSection.hidden = true;
        accountSection.hidden = true;
        myProfileSection.hidden = true;

        resetPasswordSection.hidden = false;
    }

});




restoreUserPage();