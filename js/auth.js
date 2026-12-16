
import { supabase } from "./supabase.js";
import { CITIES, CRAFTSMEN_JOBS, WORKERS_JOBS } from "./data.js";
import { translations } from "./translations.js";

let currentLanguage = "ku";

let activeUser = null;
let activeProfile = null;

window.addEventListener("languageChanged", function(event) {
    currentLanguage = event.detail;
});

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

const myProfileDetails = document.getElementById("my-profile-details");

const editProfileBtn = document.getElementById("edit-profile-btn");
const deleteProfileBtn = document.getElementById("delete-profile-btn");
const editProfileForm = document.getElementById("edit-profile-form");
const cancelEditBtn = document.getElementById("cancel-edit-btn");


// Show the account section
accountButton.addEventListener("click", function() {
    accountSection.hidden = false;

    accountChoices.hidden = false;
    loginForm.hidden = true;
    signupForm.hidden = true;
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




showSignupBtn.addEventListener("click", function() {
    accountChoices.hidden = true;
    loginForm.hidden = true;
    signupForm.hidden = false;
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
    activeProfile = profile;

    // Hide all sections first
    searchSection.hidden = true;
    registerSection.hidden = true;
    accountSection.hidden = true;
    myProfileSection.hidden = false;

    if (activeProfile) {

        // The user already has a profile
       
myProfileDetails.innerHTML = `
    <p>Name: ${activeProfile.name}</p>
    <p>Role: ${activeProfile.role}</p>
    <p>City: ${activeProfile.city}</p>
    <p>Job: ${activeProfile.job}</p>
    <p>Phone: ${activeProfile.phone}</p>
    <p>Description: ${activeProfile.description}</p>

    <hr>

    <h3>Availability</h3>

    <button id="availability-btn" type="button">
        ${activeProfile.is_available ? "Available for work" : "Not available"}
    </button>
`;



const availabilityBtn = document.getElementById("availability-btn");

availabilityBtn.addEventListener("click", async function() {

    const newAvailability = !activeProfile.is_available;

    const { data, error } = await supabase
        .from("profiles")
        .update({ is_available: newAvailability })
        .eq("id", activeProfile.id)
        .eq("user_id", activeUser.id)
        .select()
        .single();

    if (error) {
        alert(error.message);
        return;
    }

    activeProfile = data;

    availabilityBtn.textContent = activeProfile.is_available
        ? "Available for work"
        : "Not available";

});


    } else {

        // The user doesn't have a profile yet
        registerSection.hidden = false;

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

    await openUserPage(data.user);
});


// Edit button
editProfileBtn.addEventListener("click", function() {

    if (!activeProfile) return;

    document.getElementById("edit-name").value = activeProfile.name;
    document.getElementById("edit-phone").value = activeProfile.phone;
    document.getElementById("edit-description").value =
        activeProfile.description || "";

    const editCity = document.getElementById("edit-city");

    populateEditSelect(editCity, CITIES);
    editCity.value = activeProfile.city;

    const editJob = document.getElementById("edit-job");

    let jobs;

    if (activeProfile.role === "craftsman") {
        jobs = CRAFTSMEN_JOBS;
    } else {
        jobs = WORKERS_JOBS;
    }

    populateEditSelect(editJob, jobs);
    editJob.value = activeProfile.job;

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

    const updatedProfile = {
        name: document.getElementById("edit-name").value.trim(),
        city: document.getElementById("edit-city").value,
        job: document.getElementById("edit-job").value,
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

    activeProfile = savedProfile;

   myProfileDetails.innerHTML = `
    <p>Name: ${activeProfile.name}</p>
    <p>Role: ${activeProfile.role}</p>
    <p>City: ${activeProfile.city}</p>
    <p>Job: ${activeProfile.job}</p>
    <p>Phone: ${activeProfile.phone}</p>
    <p>Description: ${activeProfile.description}</p>

    <hr>

    <h3>Availability</h3>

    <button id="availability-btn" type="button">
        ${activeProfile.is_available ? "Available for work" : "Not available"}
    </button>
`;

const availabilityBtn = document.getElementById("availability-btn");

availabilityBtn.addEventListener("click", async function() {

    const newAvailability = !activeProfile.is_available;

    const { data, error } = await supabase
        .from("profiles")
        .update({ is_available: newAvailability })
        .eq("id", activeProfile.id)
        .eq("user_id", activeUser.id)
        .select()
        .single();

    if (error) {
        alert(error.message);
        return;
    }

    activeProfile = data;

    availabilityBtn.textContent = activeProfile.is_available
        ? "Available for work"
        : "Not available";

});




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


// Restore the user's page after refreshing
async function restoreUserPage() {

    const { data, error } = await supabase.auth.getSession();

    if (error) {
        console.error("Error checking session:", error);
        return;
    }

    if (data.session) {

        await openUserPage(data.session.user);

    } else {

        searchSection.hidden = false;
    }
}supabase.auth.onAuthStateChange(function(event, session) {

    if (event === "PASSWORD_RECOVERY") {

        searchSection.hidden = true;
        registerSection.hidden = true;
        accountSection.hidden = true;
        myProfileSection.hidden = true;

        resetPasswordSection.hidden = false;
    }

});




restoreUserPage();
