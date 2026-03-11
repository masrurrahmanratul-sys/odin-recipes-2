const container = document.getElementById("container");
const gridSize = 16;


function createGrid(gridSize) {
    container.innerHTML = "";

    const totalCells = gridSize * gridSize;

     

    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement("div");

        cell.classList.add("grid-item");

        cell.style.width = `${960 / gridSize}px`;
        cell.style.height = `${960 / gridSize}px`;

        cell.addEventListener("mouseover",() => {
            cell.style.backgroundColor = "black";
            });

        container.appendChild(cell);
    }
}

const button = document.querySelector("#newGridBtns");

button.addEventListener("click", () => {

  let size = prompt("Enter number of squares per side (max 100)");

  if (size > 100) {
    alert("Maximum allowed is 100");
    return;
  }
  createGrid(size);

});

const resetButton = document.querySelector("#resetBtn");

function clearGridColors() {
    const gridItems = document.querySelectorAll(".grid-item"); 
    gridItems.forEach(item => {
        item.style.backgroundColor = "white";
    });
}

resetButton.addEventListener("click", clearGridColors);

createGrid(16);
