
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

    // Get profiles from Supabase
    const profiles = await fetchProfiles();

    console.log(profiles);


    // ==================================
    // 3. FILTER PROFILES
    // ==================================

    // ==================================
    // 3. FILTER PROFILES
    // ==================================

    const selectedRole = roleFilter.value;
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredProfiles = profiles.filter(function(profile) {

        // Check the selected role
        const matchesRole =
            selectedRole === "" || profile.role === selectedRole;

        // Get the Kurdish names of the city and profession
        const cityName = getCityName(profile.city).toLowerCase();
        const jobName = getJobName(profile.job).toLowerCase();

        // Check the name, city, and profession
        const matchesSearch =
            searchText === "" ||
            profile.name.toLowerCase().includes(searchText) ||
            cityName.includes(searchText) ||
            jobName.includes(searchText) ||
            profile.city.toLowerCase().includes(searchText) ||
            profile.job.toLowerCase().includes(searchText);

        return matchesRole && matchesSearch;
    });



    // ==================================
    // 4. DISPLAY PROFILES
    // ==================================

    // Empty the results area
    resultsList.innerHTML = "";

    // Display each filtered profile
    for (const profile of filteredProfiles) {

        const card = document.createElement("div");

        card.innerHTML = `
            <h3>${profile.name}</h3>
            <p>Type: ${profile.role}</p>
            <p>City: ${profile.city}</p>
            <p>Job: ${profile.job}</p>
            <p>Phone: ${profile.phone}</p>
            <p>${profile.description}</p>
        `;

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


// ==================================
// 6. START THE SEARCH SYSTEM
// ==================================

loadProfiles();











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

    // Get all professions
    const allJobs = [...CRAFTSMEN_JOBS, ...WORKERS_JOBS];

    // Find matching professions
    const matchingJobs = allJobs.filter(function(job) {

        return job.en.toLowerCase().includes(searchText.toLowerCase());

    });

    // Display matching professions
    for (const job of matchingJobs) {

        const suggestion = document.createElement("div");

        suggestion.textContent = job.en;

// When the user clicks a suggestion
suggestion.addEventListener("click", function() {

    // Put the selected profession in the search box
    searchInput.value = job.en;

    // Close the suggestions
    suggestionsList.innerHTML = "";

    loadProfiles();

});

suggestionsList.append(suggestion);
    }
}





