const inputbox = document.getElementById("input-box");
const listcontainer = document.getElementById("list-container");

function Addtask() {
    if (inputbox.value === '') {
        alert("Vous devez écrire quelque chose !");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;
        listcontainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // La croix de fermeture
        li.appendChild(span);
    }
    inputbox.value = "";
    saveData();
}

// Gérer le clic sur la liste (cocher ou supprimer)
listcontainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// Optionnel : Sauvegarder les données dans le navigateur
function saveData() {
    localStorage.setItem("data", listcontainer.innerHTML);
}

function showTask() {
    listcontainer.innerHTML = localStorage.getItem("data");
}
showTask();