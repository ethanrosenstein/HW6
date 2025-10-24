// Character list. Each house has a name and a code
const houses = [
  {
  code: "ST",
  name: "Stark"
  },
  {
  code: "LA",
  name: "Lannister"
  },
  {
  code: "BA",
  name: "Baratheon"
  },
  {
  code: "TA",
  name: "Targaryen"
  }

];
// Return an array of characters belonging to a house
const getCharacters = houseCode => {
  switch (houseCode) {
  case "ST":
    return ["Eddard", "Catelyn", "Robb", "Sansa", "Arya", "Jon Snow"];
  case "LA":
    return ["Tywin", "Cersei", "Jaime", "Tyrion"];
  case "BA":
    return ["Robert", "Stannis", "Renly"];
  case "TA":
    return ["Aerys", "Daenerys", "Viserys"];
  default:
    return []; // Empty array
  }
};

function characterLister () {
  const houseNode = document.getElementById("house");
  const charactersNode = document.getElementById("characters");

  houses.forEach(house => {
    const optionNode = document.createElement("option");
    optionNode.textContent = house.name;
    optionNode.value = house.code;
    houseNode.appendChild(optionNode);
  });

  houseNode.addEventListener("change", function() {
    const chosenHouse = houseNode.value;
    const characs = getCharacters(chosenHouse);

    charactersNode.innerHTML = "";

    characs.forEach(character => {
      const liNode = document.createElement("li");
      liNode.textContent = character;
      charactersNode.appendChild(liNode);
    });
  });
};
characterLister();