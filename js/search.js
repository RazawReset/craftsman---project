
import { fetchProfiles } from "./supabase.js";
import { CRAFTSMEN_JOBS, WORKERS_JOBS, CITIES } from "./data.js";


// ==================================
// 1. FIND HTML ELEMENTS
// ==================================

const resultsList = document.getElementById("results-list");
const roleFilter = document.getElementById("filter-role");

const searchInput = document.getElementById("search-input");
const suggestionsList = document.getElementById("suggestions-list");

const cityFilter = document.getElementById("filter-city");
const jobFilter = document.getElementById("filter-job");

// Profiles available for search suggestions
let allProfiles = [];



// ==================================
// SEARCH HELPERS
// ==================================

// Find a city by its ID
function getCityName(cityId) {

    const city = CITIES.find(function(item) {
        return item.id === cityId;
    });

    return city ? city.ku : "";
}


// Find a profession by its ID
function getJobName(jobId) {

    const allJobs = [...CRAFTSMEN_JOBS, ...WORKERS_JOBS];

    const job = allJobs.find(function(item) {
        return item.id === jobId;
    });

    return job ? job.ku : "";
}

// ==================================
// CITY DROPDOWN
// ==================================

function fillCityDropdown() {

    // Remove old options, but keep the first option
    cityFilter.innerHTML = '<option value="">هەموو شارەکان</option>';

    // Add every city
    for (const city of CITIES) {

        const option = document.createElement("option");

        option.value = city.id;
        option.textContent = city.ku;

        cityFilter.append(option);
    }
}

// Fill the city dropdown when the page opens
fillCityDropdown();




// ==================================
// PROFESSION DROPDOWN
// ==================================

function fillJobDropdown() {

    // Keep the first option
    jobFilter.innerHTML = '<option value="">هەموو پیشەکان</option>';

    // Read the selected role
    const selectedRole = roleFilter.value;

    // Choose the correct profession list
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

    // Add the professions
    for (const job of jobs) {

        const option = document.createElement("option");

        option.value = job.id;
        option.textContent = job.ku;

        jobFilter.append(option);
    }
}

// Fill the profession dropdown when the page opens
fillJobDropdown();


// ==================================
// 2. LOAD AND DISPLAY PROFILES
// ==================================

async function loadProfiles() {
    

    
    // Show loading message
    resultsList.textContent = "تکایە چاوەڕێ بکە...";

    // Get profiles from Supabase
    const profiles = await fetchProfiles();

    console.log(profiles);

    allProfiles = profiles;


    
    // ==================================
    // FILTER PROFILES
    // ==================================

    const selectedRole = roleFilter.value;
    const selectedCity = cityFilter.value;
    const selectedJob = jobFilter.value;
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredProfiles = profiles.filter(function(profile) {

        // Check the selected role
        const matchesRole =
            selectedRole === "" || profile.role === selectedRole;

        // Check the selected city
        const matchesCity =
            selectedCity === "" || profile.city === selectedCity;

        // Check the selected profession
        const matchesJob =
            selectedJob === "" || profile.job === selectedJob;

        // Get Kurdish city and profession names
        const cityName = getCityName(profile.city).toLowerCase();
        const jobName = getJobName(profile.job).toLowerCase();

        // Check the search box
        const matchesSearch =
            searchText === "" ||
            profile.name.toLowerCase().includes(searchText) ||
            cityName.includes(searchText) ||
            jobName.includes(searchText) ||
            profile.city.toLowerCase().includes(searchText) ||
            profile.job.toLowerCase().includes(searchText);

        // All selected filters must match
        return matchesRole && matchesCity && matchesJob && matchesSearch;
    });




    // ==================================
    // 4. DISPLAY PROFILES
    // ==================================

    // Empty the results area
    resultsList.innerHTML = "";


// Check if we found any profiles
if (filteredProfiles.length === 0) {

    const message = document.createElement("p");

    message.textContent = "هیچ ئەنجامێک نەدۆزرایەوە";

    resultsList.append(message);

    return;
}

    // Display each filtered profile
    for (const profile of filteredProfiles) {

        const card = document.createElement("div");

        const whatsappPhone = profile.phone
        .replace(/\D/g, "")
        .replace(/^0/, "964");

        card.innerHTML = `
            <h3>${profile.name}</h3>
           <p>جۆر: ${profile.role === "craftsman" ? "وەستا" : "کرێکار"}</p>
            <p>شار: ${getCityName(profile.city)}</p>
            <p>پیشە: ${getJobName(profile.job)}</p>
            <p>ژمارەی تەلەفۆن: ${profile.phone}</p>
            <a href="tel:${profile.phone}">📞 پەیوەندی</a>
           <a href="https://wa.me/${whatsappPhone}" target="_blank">
            💚 واتساپ
           </a>

            <button class="share-profile-btn" type="button">
            🔗  هاوبەشکردنی پرۆفایل
            </button>
            <p>${profile.description}</p>
        `;
        const shareButton = card.querySelector(".share-profile-btn");

shareButton.addEventListener("click", async function() {

    const profileText = `
        Name: ${profile.name}
        City: ${profile.city}
        Job: ${profile.job}
        Phone: ${profile.phone}
    `;

    if (navigator.share) {
        await navigator.share({
            title: profile.name,
            text: profileText
        });
    } else {
        await navigator.clipboard.writeText(profileText);
        alert("Profile copied!");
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

        if (city.ku.toLowerCase().includes(search)) {
            suggestions.push(city.ku);
        }
    }


    // ==================================
    // 3. SUGGEST PROFESSIONS
    // ==================================

    const allJobs = [...CRAFTSMEN_JOBS, ...WORKERS_JOBS];

    for (const job of allJobs) {

        if (job.ku.toLowerCase().includes(search)) {
            suggestions.push(job.ku);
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
