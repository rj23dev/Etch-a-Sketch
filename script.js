let container = document.querySelector("#container");
let para = document.querySelector("p");




function createGrid(size) {
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            let newDiv = document.createElement("div");
            newDiv.classList.add("square");
            newDiv.style.backgroundColor = "white";
            //newDiv.style.border = "2px solid white";
            newDiv.style.height = `${800 / size}px`;
            newDiv.style.width = `${800 / size}px`;
            newDiv.style.boxSizing = "border-box";
            newDiv.addEventListener('mouseenter', (e) => {
                e.target.style.backgroundColor = getRandomColor();
            });
            container.appendChild(newDiv);

        }
    }
    
    para.textContent = `Current size: ${size} x ${size}`;

}


function popup() {
    let newSize = +prompt("Enter the new grid size", "");
    if (newSize <= 0 || isNaN(newSize) || newSize > 100) {
        alert("Size should be less than 100, try again!");

    }
    else {
        container.textContent = "";
        createGrid(newSize);
    }
}

function reset() {
    container.textContent = "";
    createGrid(16);
}

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

let newGrid = document.querySelector("#newGrid");
newGrid.addEventListener('click', popup);

let resetBtn = document.querySelector("#reset");
resetBtn.addEventListener('click', reset);


createGrid(16);
