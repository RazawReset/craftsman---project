


import { supabase, fetchProfiles, listenForNewProfiles } from "./supabase.js";
import { CRAFTSMEN_JOBS, WORKERS_JOBS, CITIES } from "./data.js";
import { translations } from "./translations.js";
import { showNotification, showConfirm } from "./notifications.js";


// ==================================
// 1. FIND HTML ELEMENTS
// ==================================

const searchSection = document.getElementById("search-section");

const publicProfileSection = document.getElementById("public-profile-section");

const publicProfileDetails = document.getElementById("public-profile-details");

const backToSearchButton = document.getElementById("back-to-search-btn");

const resultsList = document.getElementById("results-list");
const roleFilter = document.getElementById("filter-role");

const searchInput = document.getElementById("search-input");
const suggestionsList = document.getElementById("suggestions-list");

const governorateFilter = document.getElementById("filter-governorate");
const cityFilter = document.getElementById("filter-city");
const jobFilter = document.getElementById("filter-job");

// Profiles available for search suggestions
let allProfiles = [];
let currentLanguage = "ku";

let cachedReviewSummaries = new Map();
// ==================================
// SEARCH HELPERS
// ==================================

// Find a city by its ID
function getCityName(cityId) {

    for (const governorate of CITIES) {

        const place = governorate.places.find(function(item) {
            return item.id === cityId;
        });

        if (place) {
            return place[currentLanguage] ?? place.ku;
        }
    }

    return "";
}


// Get ALL cities belonging to one profile
function getCityNames(profile) {

    // Use the new cities array.
    // If it is empty, use the old city field.
    const cityIds = Array.isArray(profile.cities) && profile.cities.length > 0
        ? profile.cities
        : [profile.city];

    // Convert city IDs into translated names
    return cityIds
        .map(function(cityId) {
            return getCityName(cityId);
        })
        .filter(Boolean)
        .join(", ");
}





// Find a profession by its ID
function getJobName(jobId) {

    const allJobs = [...CRAFTSMEN_JOBS, ...WORKERS_JOBS];

    const job = allJobs.find(function(item) {
        return item.id === jobId;
    });

    return job ? (job[currentLanguage] ?? job.ku) : "";
}

// Get ALL professions belonging to one profile
function getJobNames(profile) {

    // Use the new jobs array.
    // If it is empty, use the old job field.
    const jobIds = Array.isArray(profile.jobs) && profile.jobs.length > 0
        ? profile.jobs
        : [profile.job];

    // Convert profession IDs into translated names
    return jobIds
        .map(function(jobId) {
            return getJobName(jobId);
        })
        .filter(Boolean)
        .join(", ");
}




// ==================================
// OPEN A PUBLIC PROFESSIONAL PROFILE
// ==================================

function openPublicProfile(profile) {

        window.currentPublicProfile = profile;



    // Display the professional's information

   publicProfileDetails.replaceChildren();

// Profile photo
if (profile.photo_url) {
    try {
        const photoUrl = new URL(profile.photo_url);

        if (
            photoUrl.protocol === "https:" &&
            photoUrl.origin === "https://dvfsaroyphvofyfyoodk.supabase.co" &&
            photoUrl.pathname.startsWith("/storage/v1/object/public/profile-photos/")
        ) {
            const photo = document.createElement("img");
            photo.src = photoUrl.href;
            photo.alt = translations[currentLanguage].profilePhoto;
            photo.width = 150;
            publicProfileDetails.appendChild(photo);
        }
    } catch (error) {
        console.warn("Invalid profile photo URL.");
    }
}

// Name
const name = document.createElement("h2");
name.textContent = profile.name || "";
publicProfileDetails.appendChild(name);

// Role
const role = document.createElement("p");
role.textContent =
    `${translations[currentLanguage].role}: ${
        profile.role === "craftsman"
            ? translations[currentLanguage].craftsman
            : translations[currentLanguage].worker
    }`;
publicProfileDetails.appendChild(role);

// City
const city = document.createElement("p");
city.textContent =
    `${translations[currentLanguage].city}: ${getCityNames(profile)}`;
publicProfileDetails.appendChild(city);

// Job
const job = document.createElement("p");
job.textContent =
    `${translations[currentLanguage].job}: ${getJobNames(profile)}`;
publicProfileDetails.appendChild(job);

// Phone
const phone = document.createElement("p");
phone.textContent =
    `${translations[currentLanguage].phone}: ${profile.phone || ""}`;
publicProfileDetails.appendChild(phone);

// Description
const description = document.createElement("p");
description.textContent = profile.description || "";
publicProfileDetails.appendChild(description);



    // Hide Search and show the public profile
    searchSection.hidden = true;
    publicProfileSection.hidden = false;

    // Load this professional's reviews
     loadProfessionalReviews(profile);
}


// Return to a professional's profile after customer sign-in
window.addEventListener("returnToReviewProfile", async function(event) {

    const profileId = event.detail.profileId;

    const { data: profile, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", profileId)
        .single();

    if (error) {
        console.error("Could not reopen profile:", error);
        return;
    }

    openPublicProfile(profile);

});


// ==================================
// LOAD REVIEWS FOR A PROFESSIONAL
// ==================================

async function loadProfessionalReviews(profile) {

    const reviewsList = document.getElementById("reviews-list");
    const reviewsSummary = document.getElementById("reviews-summary");

    // Show a loading message
    reviewsList.textContent = translations[currentLanguage].loadingReviews;

    // Get reviews belonging to this professional
    const { data: reviews, error } = await supabase
        .from("reviews")
        .select("id, reviewer_id, rating, comment, created_at")
        .eq("profile_id", profile.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Could not load reviews:", error);
        reviewsList.textContent = translations[currentLanguage].couldNotLoadReviews;
        return;
    }

    // No reviews yet
   if (reviews.length === 0) {
    reviewsSummary.textContent = "⭐ " + translations[currentLanguage].noReviewsYet;
    reviewsList.textContent = translations[currentLanguage].beFirstToReview;
    return;
}

    // Calculate average rating
    const total = reviews.reduce(function(sum, review) {
        return sum + review.rating;
    }, 0);

    const average = (total / reviews.length).toFixed(1);

    // Display rating summary
    reviewsSummary.textContent =
       `⭐ ${average}/5 (${reviews.length} ${translations[currentLanguage].reviews})`

    // Display individual reviews
    reviewsList.innerHTML = "";
  const { data: sessionData } = await supabase.auth.getSession();



const currentUser = sessionData.session?.user;
    for (const review of reviews) {

        const reviewCard = document.createElement("div");

        const stars = "⭐".repeat(review.rating);

     const reviewTitle = document.createElement("h3");
reviewTitle.textContent = `${stars} ${review.rating}/5`;

const reviewText = document.createElement("p");
reviewText.textContent = review.comment || "";

reviewCard.append(reviewTitle, reviewText);



if (currentUser && currentUser.id === review.reviewer_id) {

    const editButton = document.createElement("button");
    editButton.textContent = translations[currentLanguage].edit;
    editButton.type = "button";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = translations[currentLanguage].delete;
    deleteButton.type = "button";

    reviewCard.append(editButton, deleteButton);

editButton.addEventListener("click", function() {

    const editBox = document.createElement("div");



    const ratingSelect = document.createElement("select");

for (let i = 1; i <= 5; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = "⭐".repeat(i) + ` (${i}/5)`;

    if (i === review.rating) {
        option.selected = true;
    }

    ratingSelect.append(option);
}



    const commentInput = document.createElement("textarea");
    commentInput.value = review.comment || "";
    commentInput.placeholder = translations[currentLanguage].editCommentPlaceholder;


    const saveButton = document.createElement("button");
    saveButton.textContent = translations[currentLanguage].save;

    const cancelButton = document.createElement("button");
    cancelButton.textContent = translations[currentLanguage].cancel;

    editBox.append(ratingSelect, commentInput, saveButton, cancelButton);
    reviewCard.append(editBox);

    editButton.disabled = true;

    cancelButton.addEventListener("click", function() {
        editBox.remove();
        editButton.disabled = false;
    });

    saveButton.addEventListener("click", async function() {

        const editedComment = commentInput.value.trim();

        if (editedComment.length > 1000) {
    showNotification(
        translations[currentLanguage].reviewCommentTooLong,
        "error"
    );
    return;
}


if (editedComment === "") {
    showNotification(
        translations[currentLanguage].reviewCommentRequired,
        "error"
    );
    return;
}

        const { error } = await supabase
            .from("reviews")
            
            .update({
    comment: editedComment,
    rating: Number(ratingSelect.value)
})


            .eq("id", review.id)
            .eq("reviewer_id", currentUser.id);

        if (error) {
             showNotification(
            translations[currentLanguage].reviewError + ": " + error.message,
            "error"
        );
            return;
        }

      await loadProfessionalReviews(profile);
   await loadProfiles();
    });

});
    

    deleteButton.addEventListener("click", async function() {



   const confirmed = await showConfirm(
    () => translations[currentLanguage].deleteReviewConfirm
);

if (!confirmed) return;


    const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", review.id)
        .eq("reviewer_id", currentUser.id);

    if (error) {
       showNotification(
    translations[currentLanguage].reviewError + ": " + error.message,
    "error"
);
        return;
    }

    await loadProfessionalReviews(profile);
     await loadProfiles();

});

}

        reviewsList.append(reviewCard);
    }
}






// Go back to Search
document.addEventListener("click", function(event) {

    const backButton = event.target.closest("#back-to-search-btn");

    if (!backButton) return;

    publicProfileSection.hidden = true;
    searchSection.hidden = false;

});




const ratingStars = document.getElementById("rating-stars");
const selectedRatingText = document.getElementById("selected-rating");


const reviewComment = document.getElementById("review-comment");
const commentCounter = document.getElementById("comment-counter");

const submitReviewBtn = document.getElementById("submit-review-btn");
const reviewMessage = document.getElementById("review-message");


// Remember the customer's selected rating
let selectedRating = 0;



// ==================================
// SELECT A STAR RATING
// ==================================

ratingStars.addEventListener("click", function(event) {

    const clickedStar = event.target.closest("button[data-rating]");

    if (!clickedStar) return;

    selectedRating = Number(clickedStar.dataset.rating);

    // Update the stars
    const allStars = ratingStars.querySelectorAll("button");

    allStars.forEach(function(star) {

        const starNumber = Number(star.dataset.rating);

        star.textContent = starNumber <= selectedRating ? "★" : "☆";

    });

    // Show the selected rating
    selectedRatingText.textContent =
    `${translations[currentLanguage].ratingSelected}: ${selectedRating}/5`;

});


// Submit a review
submitReviewBtn.addEventListener("click", async function() {

    const profile = window.currentPublicProfile;

    if (!profile) {
        reviewMessage.textContent = translations[currentLanguage].mustOpenProfile;
        return;
    }

    // Check whether the visitor is signed in
const { data, error } = await supabase.auth.getSession();

if (error) {
    reviewMessage.textContent = translations[currentLanguage].reviewError;
    return;
}

const user = data.session?.user;

// If not signed in, ask them to create an account or sign in
if (!user) {
    window.dispatchEvent(new CustomEvent("reviewAuthRequested", {
        detail: { profileId: profile.id }
    }));

    return;
}

    // Prevent users from reviewing their own professional profile
if (user.id === profile.user_id) {
    reviewMessage.textContent = translations[currentLanguage].cannotReviewOwnProfile;
    return;
}

// Make sure a rating was selected
if (selectedRating === 0) {
    reviewMessage.textContent = translations[currentLanguage].chooseRatingError;
    return;
}

// Get the customer's comment
const comment = reviewComment.value.trim();

if (comment === "") {
    reviewMessage.textContent =
        translations[currentLanguage].reviewCommentRequired;
    return;
}


// Save the review in Supabase
const { error: reviewError } = await supabase
    .from("reviews")
    .insert({
        profile_id: profile.id,
        reviewer_id: user.id,
        rating: selectedRating,
        comment: comment
    });

if (reviewError) {
    console.error("Review error:", reviewError);
    reviewMessage.textContent = translations[currentLanguage].reviewError;
    return;
}

// Show success and clear the form
reviewMessage.textContent = translations[currentLanguage].reviewSubmitted;

selectedRating = 0;
reviewComment.value = "";
commentCounter.textContent = "0 / 1000";
selectedRatingText.textContent = translations[currentLanguage].noRatingSelected;

ratingStars.querySelectorAll("button").forEach(function(star) {
    star.textContent = "☆";
});

// Reload the reviews
await loadProfessionalReviews(profile);

});


// ==================================
// REVIEW COMMENT COUNTER
// ==================================

reviewComment.addEventListener("input", function() {

    const currentLength = reviewComment.value.length;

    commentCounter.textContent = `${currentLength} / 1000`;

});

// ==================================
// CITY DROPDOWN
// ==================================


function fillCityDropdown() {

    governorateFilter.innerHTML = "";

    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = translations[currentLanguage].chooseGovernorate;

    governorateFilter.append(firstOption);

    for (const governorate of CITIES) {

        const option = document.createElement("option");

        option.value = governorate.id;
        option.textContent = governorate[currentLanguage] ?? governorate.ku;

        governorateFilter.append(option);
    }

    cityFilter.innerHTML = "";

    const placeOption = document.createElement("option");
    placeOption.value = "";
    placeOption.textContent = translations[currentLanguage].choosePlace;

    cityFilter.append(placeOption);

    cityFilter.hidden = true;
}





function fillPlaceDropdown(governorateId) {

    cityFilter.innerHTML = "";

    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = translations[currentLanguage].choosePlace;

    cityFilter.append(firstOption);

    const selectedGovernorate = CITIES.find(function(governorate) {
        return governorate.id === governorateId;
    });

    if (!selectedGovernorate) {
        cityFilter.hidden = true;
        return;
    }

    for (const place of selectedGovernorate.places) {

        const option = document.createElement("option");

        option.value = place.id;
        option.textContent = place[currentLanguage] ?? place.ku;

        cityFilter.append(option);
    }

    cityFilter.hidden = false;
}


governorateFilter.addEventListener("change", function() {

    fillPlaceDropdown(governorateFilter.value);

    cityFilter.value = "";

    loadProfiles();
});

// Fill the city dropdown when the page opens
fillCityDropdown();

console.log("Governorates:", governorateFilter.options.length);
console.log("Governorate dropdown:", governorateFilter);


// ==================================
// PROFESSION DROPDOWN
// ==================================

function fillJobDropdown() {

    const words = translations[currentLanguage];

    jobFilter.innerHTML = "";

    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = words.allJobs;

    jobFilter.append(firstOption);

    const selectedRole = roleFilter.value;

    let jobs = [];

    if (selectedRole === "craftsman") {
        jobs = CRAFTSMEN_JOBS;
    }
    else if (selectedRole === "worker") {
        jobs = WORKERS_JOBS;
    }
    else {
        jobs = [...CRAFTSMEN_JOBS, ...WORKERS_JOBS];
    }

    for (const job of jobs) {

        const option = document.createElement("option");

        option.value = job.id;
        option.textContent = job[currentLanguage];

        jobFilter.append(option);
    }
}

// Fill the profession dropdown when the page opens
fillJobDropdown();






// ==================================
// GET REVIEW SUMMARIES
// ==================================

async function getReviewSummaries() {

    // Get all reviews from Supabase
    const { data: reviews, error } = await supabase
        .from("reviews")
        .select("profile_id, rating");

    if (error) {
        console.error("Could not load reviews:", error);
        return new Map();
    }

    // Store rating totals for each professional
    const summaries = new Map();

    for (const review of reviews) {

        if (!summaries.has(review.profile_id)) {
            summaries.set(review.profile_id, {
                total: 0,
                count: 0
            });
        }

        const summary = summaries.get(review.profile_id);

        summary.total += review.rating;
        summary.count++;
    }

    // Calculate average ratings
    for (const summary of summaries.values()) {
        summary.average = Math.round(
            (summary.total / summary.count) * 10
        ) / 10;
    }

    return summaries;
}



// ==================================
// 2. LOAD AND DISPLAY PROFILES
// ==================================

async function loadProfiles(useCache = false) {
    

    
    // Show loading message
    if (!useCache) {
    resultsList.textContent = translations[currentLanguage].loadingProfiles;
}

    // Get profiles from Supabase
    const profiles = useCache && allProfiles.length > 0
    ? allProfiles
    : await fetchProfiles();

if (!useCache || cachedReviewSummaries.size === 0) {
    cachedReviewSummaries = await getReviewSummaries();
}

const reviewSummaries = cachedReviewSummaries;

    console.log(profiles);

    allProfiles = profiles;


    
    // ==================================
    // FILTER PROFILES
    // ==================================

const selectedRole = roleFilter.value;
const selectedGovernorate = governorateFilter.value;
const selectedCity = cityFilter.value;
const selectedJob = jobFilter.value;
const searchText = searchInput.value.trim().toLowerCase();

    const filteredProfiles = profiles.filter(function(profile) {

        // Check the selected role
        const matchesRole =
            selectedRole === "" || profile.role === selectedRole;

        // Check the selected city
        // Get all cities belonging to this profile
                const profileCities = Array.isArray(profile.cities) && profile.cities.length > 0
                    ? profile.cities
                    : [profile.city];

                
                    
                    // Check whether the selected governorate matches
const selectedGovernorateData = CITIES.find(function(governorate) {
    return governorate.id === selectedGovernorate;
});

const governoratePlaces = selectedGovernorateData
    ? selectedGovernorateData.places.map(function(place) {
        return place.id;
    })
    : [];

const matchesGovernorate =
    selectedGovernorate === "" ||
    profileCities.some(function(cityId) {
        return governoratePlaces.includes(cityId);
    });

// Check whether the selected place matches
const matchesCity =
    selectedCity === "" ||
    profileCities.includes(selectedCity);





       // Get all professions belonging to this profile
            const profileJobs = Array.isArray(profile.jobs) && profile.jobs.length > 0
                ? profile.jobs
                : [profile.job];

            // Check whether the selected profession matches ANY of them
            const matchesJob =
                selectedJob === "" || profileJobs.includes(selectedJob);



      // Get all language versions of ALL selected cities
                const cityNames = profileCities.flatMap(function(cityId) {

    for (const governorate of CITIES) {

        const place = governorate.places.find(item => item.id === cityId);

        if (place) {
            return [
                place.ku,
                place.ar,
                place.en,
                governorate.ku,
                governorate.ar,
                governorate.en
            ].map(name => name.toLowerCase());
        }
    }

    return [];
});

                    // Get all language versions of the profession
                    const allJobs = [...CRAFTSMEN_JOBS, ...WORKERS_JOBS];

                    const job = allJobs.find(item => item.id === profile.job);

                    const jobNames = job
                        ? [job.ku, job.ar, job.en].map(name => name.toLowerCase())
                        : [];

        // Check the search box
       const matchesSearch =
    searchText === "" ||
    profile.name.toLowerCase().includes(searchText) ||
    cityNames.some(name => name.includes(searchText)) ||
    jobNames.some(name => name.includes(searchText)) ||
    profile.city.toLowerCase().includes(searchText) ||
    profile.job.toLowerCase().includes(searchText);

        // All selected filters must match
        return matchesRole && matchesGovernorate && matchesCity && matchesJob && matchesSearch;
    });




    // ==================================
    // 4. DISPLAY PROFILES
    // ==================================

    // Empty the results area
    resultsList.innerHTML = "";


// Check if we found any profiles
if (filteredProfiles.length === 0) {

    const message = document.createElement("p");

    message.textContent = translations[currentLanguage].noResults;

    resultsList.append(message);

    return;
}

    // Display each filtered profile
    for (const profile of filteredProfiles) {

        const card = document.createElement("div");

        const whatsappPhone = profile.phone
        .replace(/\D/g, "")
        .replace(/^0/, "964");





        



// Profile photo
if (profile.photo_url) {
    try {
        const photoUrl = new URL(profile.photo_url);

        if (
            photoUrl.protocol === "https:" &&
            photoUrl.origin === "https://dvfsaroyphvofyfyoodk.supabase.co" &&
            photoUrl.pathname.startsWith("/storage/v1/object/public/profile-photos/")
        ) {
            const photo = document.createElement("img");
            photo.src = photoUrl.href;
            photo.alt = translations[currentLanguage].profilePhoto;
            photo.className = "profile-card-photo";
            card.appendChild(photo);
        }
    } catch (error) {
        console.warn("Invalid profile photo URL.");
    }
}

// Professional name
const name = document.createElement("h3");
name.textContent = profile.name || "";
card.appendChild(name);

// View profile button
const viewButton = document.createElement("button");
viewButton.className = "view-profile-btn";
viewButton.type = "button";
viewButton.textContent = translations[currentLanguage].viewFullProfile;
card.appendChild(viewButton);

// Review summary
const summary = reviewSummaries.get(profile.id);
const reviewSummary = document.createElement("p");

reviewSummary.textContent = summary
    ? `⭐ ${summary.average}/5 (${summary.count} ${translations[currentLanguage].reviews})`
    : "⭐ " + translations[currentLanguage].noReviewsYet;

card.appendChild(reviewSummary);

// Role
const roleText = document.createElement("p");
roleText.textContent =
    `${translations[currentLanguage].role}: ${
        profile.role === "craftsman"
            ? translations[currentLanguage].craftsman
            : translations[currentLanguage].worker
    }`;
card.appendChild(roleText);

// City
const cityText = document.createElement("p");
cityText.textContent =
    `${translations[currentLanguage].city}: ${getCityNames(profile)}`;
card.appendChild(cityText);

// Job
const jobText = document.createElement("p");
jobText.textContent =
    `${translations[currentLanguage].job}: ${getJobNames(profile)}`;
card.appendChild(jobText);

// Availability
const availability = document.createElement("p");
availability.textContent = profile.is_available
    ? translations[currentLanguage].available
    : translations[currentLanguage].unavailable;

card.appendChild(availability);

// Phone
const phoneText = document.createElement("p");
phoneText.textContent =
    `${translations[currentLanguage].phone}: ${profile.phone || ""}`;
card.appendChild(phoneText);

// Call link
const callLink = document.createElement("a");
const safePhone = (profile.phone || "").replace(/[^\d+]/g, "");
callLink.href = `tel:${safePhone}`;
callLink.textContent = `📞 ${translations[currentLanguage].call}`;
card.appendChild(callLink);

// WhatsApp link
const whatsappLink = document.createElement("a");
whatsappLink.href = `https://wa.me/${whatsappPhone}`;
whatsappLink.target = "_blank";
whatsappLink.rel = "noopener noreferrer";
whatsappLink.textContent = `💚 ${translations[currentLanguage].whatsapp}`;
card.appendChild(whatsappLink);

// Share button
const shareButtonElement = document.createElement("button");
shareButtonElement.className = "share-profile-btn";
shareButtonElement.type = "button";
shareButtonElement.textContent =
    `🔗 ${translations[currentLanguage].shareProfile}`;
card.appendChild(shareButtonElement);

// Description
const description = document.createElement("p");
description.textContent = profile.description || "";
card.appendChild(description);




 const viewProfileButton = viewButton;


viewProfileButton.addEventListener("click", function() {
    openPublicProfile(profile);
});


        const shareButton = shareButtonElement;

shareButton.addEventListener("click", async function() {

   const profileText = `
        ${translations[currentLanguage].name}: ${profile.name}
        ${translations[currentLanguage].city}: ${getCityNames(profile)}
        ${translations[currentLanguage].job}: ${getJobNames(profile)}
        ${translations[currentLanguage].phone}: ${profile.phone}
    `;

    if (navigator.share) {
        await navigator.share({
            title: profile.name,
            text: profileText
        });
    } else {
        await navigator.clipboard.writeText(profileText);
        showNotification(translations[currentLanguage].profileCopied, "success");
    }

});

        resultsList.append(card);
    }
}


// ==================================
// 5. EVENT LISTENERS
// ==================================

// When the user changes the role, load profiles again
roleFilter.addEventListener("change", function() {

    fillJobDropdown();

    loadProfiles();

});

// When the user changes the city
cityFilter.addEventListener("change", loadProfiles);

// When the user changes the profession
jobFilter.addEventListener("change", loadProfiles);

// ==================================
// 6. START THE SEARCH SYSTEM
// ==================================

loadProfiles();
// Listen for a new profile registration
window.addEventListener("profileRegistered", function() {
    loadProfiles();
});











// ==================================
// 7. LISTEN TO SEARCH INPUT
// ==================================


searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.trim();

    if (searchText === "") {
        suggestionsList.innerHTML = "";
    } else {
        showSuggestions(searchText);
    }

    // Update the profiles while typing
    loadProfiles();

});




// ==================================
// 8. SHOW SEARCH SUGGESTIONS
// ==================================


function showSuggestions(searchText) {

    // Empty the old suggestions
    suggestionsList.innerHTML = "";

    // Make the search text lowercase
    const search = searchText.toLowerCase();

    // Store all matching suggestions here
    let suggestions = [];

    // ==================================
    // 1. SUGGEST PEOPLE'S NAMES
    // ==================================

    for (const profile of allProfiles) {

        if (profile.name.toLowerCase().includes(search)) {
            suggestions.push(profile.name);
        }
    }


    // ==================================
    // 2. SUGGEST CITIES
    // ==================================

    for (const city of CITIES) {

        if (city[currentLanguage].toLowerCase().includes(search)) {
         suggestions.push(city[currentLanguage]);
        }
    }


    // ==================================
    // 3. SUGGEST PROFESSIONS
    // ==================================

    const allJobs = [...CRAFTSMEN_JOBS, ...WORKERS_JOBS];

    for (const job of allJobs) {

        if (job[currentLanguage].toLowerCase().includes(search)) {
         suggestions.push(job[currentLanguage]);
         }
    }


    // ==================================
    // 4. REMOVE DUPLICATE SUGGESTIONS
    // ==================================

    const uniqueSuggestions = [...new Set(suggestions)];


    // ==================================
    // 5. DISPLAY SUGGESTIONS
    // ==================================

    for (const item of uniqueSuggestions) {

        const suggestion = document.createElement("div");

        suggestion.textContent = item;

        // Make the suggestion clickable
        suggestion.addEventListener("click", function() {

            searchInput.value = item;

            suggestionsList.innerHTML = "";

            loadProfiles();

        });

        suggestionsList.append(suggestion);
    }
}




// Listen for language changes

window.addEventListener("languageChanged", function(event) {

    currentLanguage = event.detail;

    fillCityDropdown();
    fillJobDropdown();
    loadProfiles(true);

    // Refresh the open public profile in the new language
    if (
        window.currentPublicProfile &&
        !publicProfileSection.hidden
    ) {
        openPublicProfile(window.currentPublicProfile);
    }

});


// Listen for new profiles from Supabase
listenForNewProfiles((payload) => {

    console.log("Database change detected:", payload.eventType);

    loadProfiles();

});

// Listen for new reviews and update search cards
supabase
    .channel("reviews-changes")
    .on(
        "postgres_changes",
        {
            event: "*",
            schema: "public",
            table: "reviews"
        },
        () => {
            loadProfiles();
        }
    )
    .subscribe();
