
// all categories section
const allCategories = "https://openapi.programming-hero.com/api/categories";

showSpinner();
fetch(allCategories)
    .then(response => response.json())
    .then((data) => {

        const categories = data.categories;

        // create categories button in left div 
        for (let category of categories) {

            const button = document.createElement("button");

            button.innerText = category.category_name;
            button.className = "btn btn-wide border-none shadow-sm"

            document.getElementById("categories-container").appendChild(button);


            // evenListener for the categories button click functionality
            button.addEventListener("click", () => {

                document.getElementById("card-div").innerHTML = "";

                const btnTxt = button.innerText;

                showSpinner();

                fetch(allPlant)
                    .then(res => res.json())
                    .then(data => {

                        const categoriesFilter = data.plants.filter(plant => plant.category === btnTxt);

                        displayPlants(categoriesFilter);

                        // active button 
                        const allBtn = document.querySelectorAll("#categories-container button");

                        for (const btn of allBtn) {
                            btn.classList.remove("btn-success");
                        }

                        button.classList.add("btn-success");

                        hideSpinner();
                    });



            });

        }

        hideSpinner();
    })






// function for create and display all plant card 

function displayPlants(plants) {
    const container = document.getElementById("card-div");
    container.innerHTML = "";

    for (let plant of plants) {
        const card = document.createElement("div");

        card.innerHTML = `

        <div class=" bg-base-100 shadow-md h-full p-4 rounded-md">
            <img src="${plant.image}" alt="" class="h-40 w-full object-cover rounded-md mb-3">

            <h3 class="plant-name text-lg text-left text-[#1F2937] font-semibold mb-2 cursor-pointer">${plant.name}</h3>

            <p class="text-sm text-gray-600 text-left">${plant.description.slice(0, 60)}...</p>

            <div class="flex justify-between items-center my-4">
                <span class="text-[14px] bg-green-100 px-2 py-1 rounded-2xl font-semibold text-green-700 text-center">${plant.category}</span>
                <span class="font-bold text-[#1F2937] mt-2">$${plant.price}</span>
            </div>

            <button class="addToCartBtn btn  rounded-4xl border-none w-full bg-green-600 text-white">
                Add To Cart
            </button>

            </div>
        `;

        container.appendChild(card);


        // evenListener for modal
        const plantName = card.querySelector(".plant-name");

        plantName.addEventListener("click", () => {

            showModal(plant);


        });



        // evenListener for add to cart button

        const addToCartBtn = card.querySelector(".addToCartBtn");

        addToCartBtn.addEventListener("click", () => {

            alert(`${plant.name} has been added to your cart!`);

            const historyItem = document.createElement("div");

            historyItem.innerHTML = `

        <div class="flex justify-between items-center bg-green-100 px-5 m-2 rounded">
           
        <div class="my-4">

                <h3 class="text-md font-semibold">${plant.name}</h3>

                <p class="text-sm mt-2">$<span class="itemPrice">${plant.price}</span></p>
            </div>

            <div>
                <span class="cursor-pointer crossIcon">❌</span>
            </div>

        </div>
    `;



            // condition for cart is 0 or not

            let totalDiv = document.getElementById("totalPrice");

            if (!totalDiv) {

                totalDiv = document.createElement("div");

                totalDiv.id = "totalPrice";

                totalDiv.className = " text-[#1F2937] text-left px-5 py-2 font-semibold";

            }
            cartHistory.appendChild(historyItem);

            cartHistory.appendChild(totalDiv);



            // total price update

            let totalPrice = 0;

            const allPrices = cartHistory.querySelectorAll(".itemPrice");

            for (const price of allPrices) {

                totalPrice += Number(price.innerText);

            }

            totalDiv.innerText = `Total: $${totalPrice}`;



            // cross button for remove item

            const crossIcon = historyItem.querySelector(".crossIcon");

            crossIcon.addEventListener("click", () => {

                historyItem.remove();

                let totalPrice = 0;

                const allPrices = cartHistory.querySelectorAll(".itemPrice");

                for (const price of allPrices) {

                    totalPrice += Number(price.innerText);
                }

                totalDiv.innerText = totalPrice > 0 ? `Total: $${totalPrice}` : "";

            });

        });




    }


}




// function for modal show
function showModal(plant) {

    const modal = document.getElementById("plant-modal");

    const modalContent = document.getElementById("modal-content");

    modalContent.innerHTML = `
    
    <h3 class="plant-name text-lg text-left text-[#1F2937] font-semibold mb-2">${plant.name}</h3>

            <img src="${plant.image}" alt="" class="h-60 w-full object-cover rounded-md mb-3">

                <p class=" my-2 text-[#1F2937]"> <span class="font-bold">Category:</span> ${plant.category}</p>

                <p class=" text-[#1F2937] mb-2 "><span class="font-bold">Price:</span> ${plant.price}</p>

                <p class="text-sm text-gray-600"><span class="font-bold text-[1rem]">Description:</span> ${plant.description}</p>
             
        `;


    modal.showModal();
}




// spinner show function
function showSpinner() {
    document.getElementById("spinner").classList.remove("hidden");
}

// spinner hide function
function hideSpinner() {
    document.getElementById("spinner").classList.add("hidden");
}



// all plant section and card
const allPlant = "https://openapi.programming-hero.com/api/plants";

fetch(allPlant)
    .then((response) => response.json())
    .then((data) => {

        const plants = data.plants;

        displayPlants(plants);


    })