let bakeryProducts = [];

const MAX_PRODUCTS = 1;

function showProducts() {
    const productContainer = document.getElementById("product-container");

    let allProducts = "";

    for (let i = 0; i < bakeryProducts.length; i++) {

        allProducts += `
        <div id="bakery-product">
            <div class="form-container">
                <h2 class="form-name">${bakeryProducts[i].name}</h2>
                <p class="form-description">${bakeryProducts[i].description}</p>
            </div>
            <div class="button-container">
                <button class="increase-button" onclick="increaseCount()">+</button>
                <p id="count">0</p>
                <button class="decrease-button" onclick="decreaseCount()">-</button>
            </div>
            <button id="cancel-button" onclick="deleteProduct(${i})">Cancelar encargo</button>
        </div>
        `
    }

    productContainer.innerHTML = allProducts;
}

function addProduct(name, description) {

    bakeryProducts.push(
        {
            name: name,
            description: description,
        }
    )
    showProducts();
}


function deleteProduct(idProduct) {
    bakeryProducts.splice(idProduct, 1);
    resetCount();
    showProducts();
}

function validateForm(event) {
    event.preventDefault();

    const errorMessage = document.getElementById("error-message");
    const nameInput = event.target["product-name"];
    const descInput = event.target["product-description"];


    const enteredName = nameInput.value.trim();
    const enteredDesc = descInput.value.trim();

    if (enteredName === "") {
        errorMessage.textContent = "Nombre requerido.";
        return;
    } 
    
    if (enteredDesc === "") {
        errorMessage.textContent = "Añade una descripción.";
        return;
    }

    if (bakeryProducts.length >= MAX_PRODUCTS) {
        errorMessage.textContent = "Solo se permite un encargo por persona. Si quieres modificarlo, cancela el encargo actual y crea uno nuevo."
        return;
    }

    errorMessage.textContent = "";
    addProduct(enteredName, enteredDesc);
    event.target.reset();
}

function listenOnForm() {
    const formElement = document.getElementById("product-form");
    formElement.addEventListener("submit", validateForm);
}

let count = 0;

function updateCount() {
    document.getElementById("count").innerHTML = count;
}

function increaseCount() {
    if (count < 5) {
        count++;
        updateCount();
    }
}

function decreaseCount() {
    if (count > 0) {
        count--;
        updateCount();
    }
}

function resetCount() {
    count = 0;
    updateCount();
}

showProducts();

listenOnForm();

// Discarded functions -----------------------------------------

// let storeProducts = [
//     {
//         product: "Pan normal",
//         price: 0.70,
//     },
//     {
//         product: "Barra gallega",
//         price: 1.20,
//     },
//     {
//         product: "Pan de huevo",
//         price: 0.90,
//     },
//     {
//         product: "Pan campestre",
//         price: 1.00,
//     },
//     {
//         product: "Croissant",
//         price: 0.75,
//     },
//     {
//         product: "Bizcocho",
//         price: 0.45,
//     },
//     {
//         product: "Pan de plátano",
//         price: 1.30,
//     },
//     {
//         product: "Pan de trenza",
//         price: 0.85,
//     },
//     {
//         product: "Pan de mantequilla",
//         price: 0.55,
//     },
//     {
//         product: "Pan integral",
//         price: 0.70,
//     },
//     {
//         product: "Tarta de chocolate",
//         price: 2.20,
//     },
//     {
//         product: "Tarta 3 sabores",
//         price: 2.20,
//     },
//     {
//         product: "Tarta de queso",
//         price: 2.20,
//     },
//     {
//         product: "Muffin",
//         price: 1.75,
//     },
//     {
//         product: "Cupcake",
//         price: 1.75,
//     }
// ]

// function productCards() {
//     const productCard = document.getElementById("card-test");

//     let allCards = "";

//     for (k = 0; k < storeProduct.length; k++) {

//         allCards += `
//             <div class="card">
//                 <div class="container">
//                     <h4 class=bakery-product-name><strong>${storeProduct[k].product}</h4>
//                     <p>${storeProduct[k].price}</p>
//                 </div>
//             </div>
//         `
//     }

//     productCard.innerHTML = allCards;
// }

// function showCards() {
//     document.getElementById("bakery-shop").innerHTML = storeProducts.map(p =>
//         `
//             <div class="card">
//                 <div class="container">
//                     <h4 class=bakery-product-name><strong>${p.product}</h4>
//                     <p>${p.price}</p>
//                 </div>
//                 <div class= "button-container-style">
//                     <button onclick="increaseCount()" class="button-style" id="one">${buttonNames[j].increase}</button>
//                     <h3 id="count-cupcake">0</h3>
//                     <button onclick="decreaseCount()" class="button-style" id="two">${buttonNames[j].decrease}</button>
//                 </div>
//             </div>
//         `).join("");
// }

// let buttonNames = [
//     {
//         increase: "+",
//         decrease: "-",
//     }
// ];

// function buttonElements() {
//     const buttonContainer = document.getElementById("button-container");

//     let allButtons = "";

//     for (let j = 0; j < buttonNames.length; j++) {

//         allButtons += `

//         <div class= "button-container-style">
//             <button onclick="increaseCount()" class="button-style" id="one">${buttonNames[j].increase}</button>
//             <h3 id="count-cupcake">0</h3>
//             <button onclick="decreaseCount()" class="button-style" id="two">${buttonNames[j].decrease}</button>
//         </div>
//         `
//     }

//     buttonContainer.innerHTML = allButtons;
// }

// <button onclick="addProduct(${i})">Encargar</button>

// function displayProducts() {
//     var x = document.getElementById("bakery-product");
//     if (bakeryProducts <= 1) {
//         x.style.display = "block";
//     } else {
//         x.style.display = "none";
//     }
// }

// function listenOnCart() {
//     const cartButton = document.getElementById("cart-button");
//     cartButton.addEventListener("submit", validateItems);
// }

// function listenOnButton() {
//     const showButtons = document.getElementById("cart-button");
//     showButtons.addEventListener("click");
// }

// function listenOnCart() {
//     const cartButton = document.getElementById("cart-button");
//     cartButton.addEventListener("submit", validateItems);
// }

// function listenOnButton() {
//     const showButtons = document.getElementById("cart-button");
//     showButtons.addEventListener("click");
// }

// function validateItems(event) {
//     event.preventDefault();

//     const noItems = event.target["no-items-error"];

//     if (numCounter = 0) {
//         noItems.textContent = "Introduce una cantidad.";
//     }
// }

// function showButtons() {
//     var x = document.getElementById("button-container");
//     if (x.style.display === "none") {
//         x.style.display = "block";
//     } else {
//         x.style.display = "none";
//     }
// }

// showButtons();

// listenOnButton();

// buttonElements();

// listenOnCart();

// productCards();

// showCards();