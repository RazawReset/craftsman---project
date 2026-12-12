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
const showSearchBtn=document.getElementById('show-search-btn');
const showRgisrerBtn=document.getElementById('show-register-btn');
const SearchSection=document.getElementById('search-section');
const RegisterSection=document.getElementById('register-section');


showSearchBtn.addEventListener('click', function(){
  SearchSection.hidden=false;
  RegisterSection.hidden=true;
});

showRgisrerBtn.addEventListener('click',function(){
   SearchSection.hidden=true;
   RegisterSection.hidden=false;
});




//this is for filling out the section options

const roleSelect = document.querySelector("#reg-role");
const citySelect = document.querySelector("#reg-city");
const jobSelect = document.querySelector("#reg-job");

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

function handleRoleChange() {
  const role = roleSelect.value;

  if (role === "craftsman") {
    populateSelect(jobSelect, CRAFTSMEN_JOBS);
  } else if (role === "worker") {
    populateSelect(jobSelect, WORKERS_JOBS);
  } else {
    populateSelect(jobSelect, []);
  }
}

// Initial setup
populateSelect(citySelect, CITIES, "ku");
populateSelect(jobSelect, [], "ku");

// React when the user picks craftsman vs. worker
roleSelect.addEventListener("change", handleRoleChange);

window.addEventListener("languageChanged", function(event) {

    currentLanguage = event.detail;

    populateSelect(citySelect, CITIES);
    handleRoleChange();

});







