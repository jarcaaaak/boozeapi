const menu = document.getElementById("menu");
const detail = document.getElementById("detail");
const drinkName = document.getElementById("drinkName");
const drinkImg = document.getElementById("drinkImg");
const ingredientsList = document.getElementById("ingredientsList");
const backBtn = document.getElementById("backBtn");

// viac drinkov (podľa písmena M)
fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=m")
.then(res => res.json())
.then(data => {

    menu.innerHTML = "";

    data.drinks.forEach(drink => {

        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = drink.strDrinkThumb;

        const title = document.createElement("h3");
        title.textContent = drink.strDrink;

        card.appendChild(img);
        card.appendChild(title);

        card.addEventListener("click", () => showDetail(drink));

        menu.appendChild(card);
    });
});

function showDetail(drink) {

    menu.classList.add("hidden");
    detail.classList.remove("hidden");

    drinkName.textContent = drink.strDrink;
    drinkImg.src = drink.strDrinkThumb;

    ingredientsList.innerHTML = "";

    // ingrediencie ako zoznam
    for (let i = 1; i <= 15; i++) {

        const ingredient = drink["strIngredient" + i];

        if (ingredient) {
            const li = document.createElement("li");
            li.textContent = "• " + ingredient;
            ingredientsList.appendChild(li);
        }
    }
}

backBtn.addEventListener("click", () => {
    detail.classList.add("hidden");
    menu.classList.remove("hidden");
});