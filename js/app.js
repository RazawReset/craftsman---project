import { CITIES, CRAFTSMEN_JOBS, WORKERS_JOBS, JOB_GROUPS } from "./data.js";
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
  const selectedJobs = new Set(
    Array.from(
      jobsContainer.querySelectorAll('input[name="reg-jobs"]:checked')
    ).map(checkbox => checkbox.value)
  );

  jobsContainer.replaceChildren();

  const role = roleSelect.value;
  const groups = JOB_GROUPS[role] || [];

  groups.forEach(group => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");

    summary.textContent = group[lang] ?? group.ku;
    details.appendChild(summary);

    const groupJobs = items.filter(item =>
      group.jobs.includes(item.id)
    );

    groupJobs.forEach(item => {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");

      checkbox.type = "checkbox";
      checkbox.name = "reg-jobs";
      checkbox.value = item.id;
      checkbox.checked = selectedJobs.has(item.id);

      label.append(
        checkbox,
        document.createTextNode(item[lang] ?? item.ku)
      );

      details.appendChild(label);
    });

    jobsContainer.appendChild(details);
  });
}


// Create city checkboxes

function populateCityCheckboxes(items, lang = currentLanguage) {
    const selectedCities = new Set(
        Array.from(
            citiesContainer.querySelectorAll(
                'input[name="reg-cities"]:checked'
            )
        ).map(checkbox => checkbox.value)
    );

    citiesContainer.replaceChildren();

    items.forEach(governorate => {
        const details = document.createElement("details");
        const summary = document.createElement("summary");

        summary.textContent =
            governorate[lang] ?? governorate.ku;

        details.appendChild(summary);

        governorate.places.forEach(place => {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.name = "reg-cities";
            checkbox.value = place.id;
            checkbox.checked = selectedCities.has(place.id);

            label.append(
                checkbox,
                document.createTextNode(
                    place[lang] ?? place.ku
                )
            );

            details.appendChild(label);
        });

        citiesContainer.appendChild(details);
    });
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




// ========================================
// HAMBURGER MENU
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const headerMenu = document.getElementById("header-menu");

menuToggle.addEventListener("click", function () {

    const isOpen = headerMenu.classList.toggle("menu-open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});

// Close the phone menu after choosing something
headerMenu.addEventListener("click", function (event) {
    if (!event.target.closest("button")) return;

    headerMenu.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
});

