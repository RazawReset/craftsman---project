import { CITIES, CRAFTSMEN_JOBS, WORKERS_JOBS } from "./data.js";
import { fetchProfiles } from "./supabase.js";

import { translations } from "./translations.js";


// The default language is Kurdish
let currentLanguage = "ku";

function changeLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";

    updatePageLanguage();

    window.dispatchEvent(
        new CustomEvent("languageChanged", {
            detail: lang
        })
    );

    console.log("Selected language:", currentLanguage);
}

function updatePageLanguage() {

    // Get translations for the selected language
    const words = translations[currentLanguage];

    // Find all HTML elements that have data-i18n
    const elements = document.querySelectorAll("[data-i18n]");

    // Go through each element
    elements.forEach(function(element) {

        // Get the translation name
        const key = element.dataset.i18n;

        // Change the text
        element.textContent = words[key];

    });


    const inputs = document.querySelectorAll("[data-i18n-placeholder]");

inputs.forEach(function(input) {
    const key = input.dataset.i18nPlaceholder;
    input.placeholder = words[key];
});
}


const languageButtons = document.querySelectorAll(".language-btn");

languageButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedLanguage = button.dataset.lang;

        changeLanguage(selectedLanguage);
    });
});



//this code is for the button switchig
// Navigation buttons
const showSearchBtn = document.getElementById("show-search-btn");

const showAccountBtn = document.getElementById("show-account-btn");

// Page sections
const searchSection = document.getElementById("search-section");
const publicProfileSection = document.getElementById("public-profile-section");

const registerSection = document.getElementById("register-section");
const accountSection = document.getElementById("account-section");

const myProfileSection = document.getElementById("my-profile-section");

// Show Search
showSearchBtn.addEventListener("click", function() {
    searchSection.hidden = false;
    publicProfileSection.hidden = true;
    registerSection.hidden = true;
    accountSection.hidden = true;
    myProfileSection.hidden = true;
});



// Show My Account
showAccountBtn.addEventListener("click", function() {
    searchSection.hidden = true;
    registerSection.hidden = true;
    accountSection.hidden = false;
    myProfileSection.hidden = true;
});




//this is for filling out the section options

const roleSelect = document.querySelector("#reg-role");
const citiesContainer = document.querySelector("#reg-cities-container");
const jobsContainer = document.querySelector("#reg-jobs-container");

const DEFAULT_OPTION = { value: "", label: "هەڵبژێرە" };


function populateSelect(selectEl, items, lang = currentLanguage) {
    selectEl.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = DEFAULT_OPTION.value;
    placeholder.textContent = translations[currentLanguage].choose;
    selectEl.append(placeholder);

    for (const item of items) {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = item[lang] ?? item.ku;
        selectEl.append(option);
    }
}


// Create profession checkboxes
function populateJobCheckboxes(items, lang = currentLanguage) {
    jobsContainer.replaceChildren();

    for (const item of items) {
        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "reg-jobs";
        checkbox.value = item.id;

        const text = document.createTextNode(
            item[lang] ?? item.ku
        );

        label.append(checkbox, text);
        jobsContainer.append(label);
    }
}

// Create city checkboxes
function populateCityCheckboxes(items, lang = currentLanguage) {
    citiesContainer.replaceChildren();

    for (const item of items) {
        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "reg-cities";
        checkbox.value = item.id;

        const text = document.createTextNode(
            item[lang] ?? item.ku
        );

        label.append(checkbox, text);
        citiesContainer.append(label);
    }
}





function handleRoleChange() {
    const role = roleSelect.value;

    if (role === "craftsman") {
        populateJobCheckboxes(CRAFTSMEN_JOBS);
    } else if (role === "worker") {
        populateJobCheckboxes(WORKERS_JOBS);
    } else {
        populateJobCheckboxes([]);
    }
}
// Initial setup
populateCityCheckboxes(CITIES, "ku");
populateJobCheckboxes([], "ku");

// React when the user picks craftsman vs. worker
roleSelect.addEventListener("change", handleRoleChange);

// React when the user changes the language
window.addEventListener("languageChanged", function(event) {

    currentLanguage = event.detail;

    populateCityCheckboxes(CITIES);
    handleRoleChange();

});






