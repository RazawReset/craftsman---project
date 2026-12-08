import { CITIES, CRAFTSMEN_JOBS, WORKERS_JOBS } from "./data.js";

import { fetchProfiles } from "./supabase.js";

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

function populateSelect(selectEl, items, lang = "ku") {
  selectEl.replaceChildren();

  const placeholder = document.createElement("option");
  placeholder.value = DEFAULT_OPTION.value;
  placeholder.textContent = DEFAULT_OPTION.label;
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
    populateSelect(jobSelect, CRAFTSMEN_JOBS, "ku");
  } else if (role === "worker") {
    populateSelect(jobSelect, WORKERS_JOBS, "ku");
  } else {
    populateSelect(jobSelect, [], "ku");
  }
}

// Initial setup
populateSelect(citySelect, CITIES, "ku");
populateSelect(jobSelect, [], "ku");

// React when the user picks craftsman vs. worker
roleSelect.addEventListener("change", handleRoleChange);








