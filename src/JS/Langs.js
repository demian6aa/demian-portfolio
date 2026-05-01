const langSelectors = document.getElementById("flags-container");
const textsToChange = document.querySelectorAll("[data-section]");

const changeLanguage = async language =>{
  
  const requestJson = await fetch(`src/lang/${language}.json`)
  const texts = await requestJson.json()
  for(const textToChange of textsToChange){
    const section = textToChange.dataset.section;
    const value = textToChange.dataset.value;
    textToChange.innerHTML = texts[section][value];
  }
  console.log(texts);
}


langSelectors.addEventListener("click", (e) => {
  if(e.target.parentElement.dataset.language){
    // console.log(e.target.parentElement.dataset.language);
    changeLanguage(e.target.parentElement.dataset.language);
  };
});