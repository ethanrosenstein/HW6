// Country list
const countryList = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua-and-Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Autria",
  "Azerbaïjan"
];

function autocomplete () {
  const inputNode = document.getElementById("country");
  const suggestionsDiv = document.getElementById("suggestions");

  inputNode.addEventListener("input", function () {
    const typedIn = inputNode.value;
    suggestionsDiv.innerHTML = "";

    if (typedIn.length > 0) {
      const matches = countryList.filter(country => country.startsWith(typedIn));

      matches.forEach(country => {
        const newDiv = document.createElement("div");
        newDiv.textContent = country;
        suggestionsDiv.appendChild(newDiv);

        newDiv.addEventListener("click", function () {
          inputNode.value = country;
        });
      });
    }
  });
};
autocomplete();