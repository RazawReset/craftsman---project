import { supabase } from "./supabase.js";
import { CITIES, CRAFTSMEN_JOBS, WORKERS_JOBS, JOB_GROUPS } from "./data.js";
import { translations } from "./translations.js";
import { showConfirm, showNotification } from "./notifications.js";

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

//this

window.addEventListener("languageChanged", function(event) {
    currentLanguage = event.detail;

    if (activeProfile && !editProfileForm.hidden) {
        editProfileBtn.click();
    }

    if (activeProfile && !myProfileDetails.hidden) {
        renderMyProfileDetails();
    }
});



function populateEditCheckboxes( container,items,selectedJobs = [],
    role = activeProfile.role
) {
    container.replaceChildren();

    const groups = JOB_GROUPS[role] || [];

    groups.forEach(group => {
        const details = document.createElement("details");
        const summary = document.createElement("summary");

        summary.textContent = group[currentLanguage] ?? group.ku;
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
    const allItems = items.flatMap(item =>
        item.places ? item.places : [item]
    );

    return (ids || [])
        .map(id => {
            const item = allItems.find(item => item.id === id);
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

    myProfileDetails.replaceChildren();

    function addProfileLine(label, value) {
        const paragraph = document.createElement("p");
        paragraph.textContent = `${label}: ${value ?? ""}`;
        myProfileDetails.appendChild(paragraph);
    }

    addProfileLine(
        translations[currentLanguage].name,
        activeProfile.name
    );

    addProfileLine(
        translations[currentLanguage].role,
        activeProfile.role === "craftsman"
            ? translations[currentLanguage].craftsman
            : translations[currentLanguage].worker
    );

    addProfileLine(
        translations[currentLanguage].city,
        getProfileNames(profileCities, CITIES)
    );

    addProfileLine(
        translations[currentLanguage].job,
        getProfileNames(profileJobs, availableJobs)
    );

    addProfileLine(
        translations[currentLanguage].phone,
        activeProfile.phone
    );

    addProfileLine(
        translations[currentLanguage].description,
        activeProfile.description
    );

    const availabilityText = document.createElement("p");
    availabilityText.textContent = activeProfile.is_available
        ? translations[currentLanguage].available
        : translations[currentLanguage].unavailable;

    myProfileDetails.appendChild(availabilityText);

    const availabilityBtn = document.createElement("button");
    availabilityBtn.id = "toggle-availability-btn";
    availabilityBtn.type = "button";
    availabilityBtn.textContent = activeProfile.is_available
        ? translations[currentLanguage].setNotAvailable
        : translations[currentLanguage].setAvailable;

    myProfileDetails.appendChild(availabilityBtn);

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
            showNotification(translations[currentLanguage].profileUpdateError, "error");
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
        showNotification(translations[currentLanguage].profileRequiredForPhoto, "error");
        return;
    }

    // Get the selected photo
    const file = profilePhotoInput.files[0];

    if (!file) return;

    // Check the file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
       showNotification(translations[currentLanguage].invalidPhotoType, "error");
        profilePhotoInput.value = "";
        return;
    }

    // Check the file size (300 KB maximum)
    if (file.size > 300 * 1024) {
        showNotification(translations[currentLanguage].photoTooLarge, "error");
        profilePhotoInput.value = "";
        return;
    }

    // Create a folder and filename for this user
    const extension = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
}[file.type];

const filePath = `${activeUser.id}/profile.${extension}`;

    // Upload the photo to Supabase Storage
    const { error: uploadError } = await supabase.storage
        .from("profile-photos")
        .upload(filePath, file, {
            upsert: true,
            contentType: file.type
        });

    if (uploadError) {
        console.error(uploadError);
        showNotification(translations[currentLanguage].photoUploadError, "error");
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
       
        return;
    }

   

    // Display the new photo
    myProfilePhoto.src = photoUrl;
    myProfilePhoto.hidden = false;

    showNotification(translations[currentLanguage].photoUploaded, "success");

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
        showNotification(translations[currentLanguage].forgotPasswordEmailRequired, "error");
        return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin
});

    if (error) {
        showNotification(translations[currentLanguage].passwordResetError, "error");
        return;
    }

    showNotification(translations[currentLanguage].passwordResetEmailSent, "success");
});

resetPasswordForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const newPassword = document.getElementById("new-password").value;

    const { error } = await supabase.auth.updateUser({
        password: newPassword
    });

    if (error) {
       showNotification(translations[currentLanguage].passwordUpdateError, "error");
        return;
    }

    showNotification(translations[currentLanguage].passwordUpdateSuccess, "success");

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

    if (reviewReturnProfileId) {
        sessionStorage.setItem("reviewReturnProfileId", reviewReturnProfileId);
    }

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: { emailRedirectTo: location.origin + location.pathname }
    });

    if (error) {
        showNotification(translations[currentLanguage].signupError, "error");
        return;
    }

    document.getElementById("signup-message").hidden = Boolean(data.session);

    if (data.session) {
        showNotification(translations[currentLanguage].accountCreated, "success");
    }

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
        showNotification(translations[currentLanguage].profileLoadError, "error");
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
    try {
        const photoUrl = new URL(activeProfile.photo_url);

        if (
            photoUrl.protocol === "https:" &&
            photoUrl.origin === "https://dvfsaroyphvofyfyoodk.supabase.co" &&
            photoUrl.pathname.startsWith(
                "/storage/v1/object/public/profile-photos/"
            )
        ) {
            profilePhoto.src = photoUrl.href;
            profilePhoto.hidden = false;
        } else {
            profilePhoto.hidden = true;
        }

    } catch (error) {
        profilePhoto.hidden = true;
    }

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
        const key = error.code === "email_not_confirmed" ? "checkEmail" : "loginError";
        showNotification(translations[currentLanguage][key], "error");
        return;
    }

    showNotification(translations[currentLanguage].loginSuccess, "success");
    activeUser = data.user;

    // If they came here to write a review, go back to that profile
    if (reviewReturnProfileId) {
        activeProfile = null;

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
        return;
    }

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

    // Accept Iraqi mobile and landline numbers
const phone = document.getElementById("edit-phone").value
    .trim();

const phoneDigits = phone.replace(/\D/g, "");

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

const selectedJobs = Array.from(
    document.querySelectorAll('input[name="edit-jobs"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});

// Make sure at least one profession is selected
if (selectedJobs.length === 0) {
    showNotification(translations[currentLanguage].jobRequired, "error");return;
}



// Collect all selected cities
const selectedCities = Array.from(
    document.querySelectorAll('input[name="edit-cities"]:checked')
).map(function(checkbox) {
    return checkbox.value;
});

// Make sure at least one city is selected
if (selectedCities.length === 0) {
showNotification(translations[currentLanguage].cityRequired, "error");
    return;
}


// Check that the selected role is valid
const selectedRole = editRoleSelect.value;

if (!["craftsman", "worker"].includes(selectedRole)) {
    showNotification(translations[currentLanguage].roleRequired, "error");
    return;
}

// Check that all selected jobs belong to the selected role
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

// Check that all selected cities are valid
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




// Prepare the updated profile
const updatedProfile = {
    role: selectedRole,

    name: document.getElementById("edit-name").value.trim(),

    // Save all selected cities
    cities: selectedCities,

    // Keep the old city column updated
    city: selectedCities[0],

    // Save all selected professions
    jobs: selectedJobs,

    // Keep the old profession column updated
    job: selectedJobs[0],

    phone: "0" + nationalNumber,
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
        showNotification(translations[currentLanguage].profileUpdateError, "error");
        return;
    }

    
// Update the active profile with the newly saved data
activeProfile = savedProfile;
renderMyProfileDetails();





    editProfileForm.hidden = true;
    myProfileDetails.hidden = false;
    editProfileBtn.hidden = false;

    showNotification(translations[currentLanguage].profileUpdateSuccess, "success");
});



// Delete profile
deleteProfileBtn.addEventListener("click", async function() {

    if (!activeProfile || !activeUser) return;

    const confirmed = await showConfirm(
        () => translations[currentLanguage].profileDeleteConfirm
    );

    if (!confirmed) return;

    // Remember the photo path before deleting the profile
    const oldPhotoUrl = activeProfile.photo_url;

    // Delete the professional profile
    const { error } = await supabase
        .from("profiles")
        .delete()
        .eq("id", activeProfile.id)
        .eq("user_id", activeUser.id);

    if (error) {
        console.error("Error deleting profile:", error);
        showNotification(
            translations[currentLanguage].profileUpdateError,
            "error"
        );
        return;
    }

    // Delete the old photo from Storage
    if (oldPhotoUrl) {

        const extension = oldPhotoUrl
            .split("?")[0]
            .split(".")
            .pop();

        const filePath = `${activeUser.id}/profile.${extension}`;

        const { error: photoError } = await supabase.storage
            .from("profile-photos")
            .remove([filePath]);

        if (photoError) {
            console.error("Error deleting profile photo:", photoError);

            showNotification(
                "Profile deleted, but the old photo could not be deleted.",
                "error"
            );
        }
    }

    showNotification(
        translations[currentLanguage].profileDeleteSuccess,
        "success"
    );

    activeProfile = null;

    myProfileSection.hidden = true;
    searchSection.hidden = true;
    publicProfileSection.hidden = true;
    registerSection.hidden = true;

    accountSection.hidden = false;
    accountChoices.hidden = true;
    customerAccountInfo.hidden = false;

    signupForm.hidden = true;
    loginForm.hidden = true;
    backToAccountBtn.hidden = true;

});


// Sign out
signOutBtn.addEventListener("click", async function() {

    const confirmed = await showConfirm(
    () => translations[currentLanguage].signOutConfirm
);

    if (!confirmed) return;

    const { error } = await supabase.auth.signOut();

    if (error) {
    showNotification(translations[currentLanguage].signOutError, "error");
    return;
}

    activeUser = null;
    activeProfile = null;

   showNotification(translations[currentLanguage].signOutSuccess, "success");

    myProfileSection.hidden = true;
    accountSection.hidden = true;
    registerSection.hidden = true;
    editProfileForm.hidden = true;

    searchSection.hidden = false;
});

// Customer sign out
customerSignOutBtn.addEventListener("click", async function() {

   const confirmed = await showConfirm(
    () => translations[currentLanguage].signOutConfirm
);

    if (!confirmed) return;


    const { error } = await supabase.auth.signOut();

   if (error) {
    showNotification(translations[currentLanguage].signOutError, "error");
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
createProfessionalProfileBtn.addEventListener("click", async function() {

    if (!activeUser) {
        showNotification("Please sign in first.", "error");
        return;
    }

    // Check whether this user already has a professional profile
    const { data: profile, error } = await supabase
        .from("profiles")
        .select("id")
        .eq("user_id", activeUser.id)
        .maybeSingle();

    if (error) {
        console.error("Profile check failed:", error);
        showNotification("Could not check your profile.", "error");
        return;
    }

    if (profile) {
        showNotification("You already have a professional profile.", "error");
        await openUserPage(activeUser);
        return;
    }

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



restoreUserPage().then(function () {
    const id = new URLSearchParams(location.search).get("profile");
    if (id) {
        window.dispatchEvent(new CustomEvent("returnToReviewProfile", {
            detail: { profileId: id }
        }));
    }
});