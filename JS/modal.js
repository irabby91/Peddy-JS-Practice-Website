const loadModalByClick = (peId) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pet/${peId}`)
        .then((res) => res.json())
        .then((data) => displayModal(data.petData))
        .catch((error) => console.log(error));
}

const displayModal = (pet) => {
    const modalContainer = document.getElementById('modalContainer');
    modalContainer.innerHTML = "";

    const name = pet.pet_name || 'No Name';
    const image = pet.image || '';
    const breed = pet.breed || 'Unknown';
    const birthYear = pet.date_of_birth || 'Unknown';
    const gender = pet.gender || 'Not available';
    const price = pet.price !== null && pet.price !== undefined ? `$${pet.price}` : 'Not available';
    const details = pet.pet_details || 'Details not available';
    const vaccinated = pet.vaccinated_status ? "Fully" : "Details Not Available";

    const div = document.createElement("div");
    div.classList = "modal-content flex justify-center items-center";

div.innerHTML = `
    <div class="h-[600px] w-[700px] max-sm:w-[90%] max-sm:h-[500px] max-md:w-[80%] max-md:h-[550px] border-2 p-6 bg-white rounded-[16px] flex flex-col gap-2 justify-center mt-5 overflow-y-auto">
        <img class="h-[320px] w-[636px] max-sm:h-[200px] max-sm:w-[100%] rounded-[8px] border-2" src="${image}" alt="${name}" class="modal-image">
        <h3 class="font-lato text-[20px] font-bold text-[#131313] mb-2 max-sm:text-[18px] max-md:text-[19px]">${name}</h3>
        <div class="grid grid-cols-2 justify-between">
            <p class="text-[16px] text-[#757575] font-normal mb-1 max-sm:text-[14px]"><i class="fa-solid fa-paw mr-1"></i>Breed: ${breed}</p>
            <p class="text-[16px] text-[#757575] mb-1 max-sm:text-[14px]"><i class="fa-solid fa-calendar-days mr-1"></i>Birth Year: ${birthYear}</p>
            <p class="text-[16px] text-[#757575] mb-1 max-sm:text-[14px]"><i class="fa-solid fa-mars-and-venus mr-1"></i>Gender: ${gender}</p>
            <p class="text-[16px] text-[#757575] font-normal mb-1 max-sm:text-[14px]"><i class="fa-solid fa-dollar-sign mr-1"></i>Price: ${price}</p>
            <p class="text-[16px] text-[#757575] font-normal mb-1 max-sm:text-[14px]"><i class="fa-solid fa-syringe"></i> Vaccinated: ${vaccinated}</p>
        </div>
        <div class="flex flex-col gap-3">
            <h3 class="font-lato text-[20px] font-bold text-[#131313] mb-2 max-sm:text-[18px] max-md:text-[19px]">Details Information</h3>
            <p class="text-[16px] text-[#757575] font-normal mb-1 max-sm:text-[14px]">${details}</p>
        </div>
        <button onclick="closeModal()" class="h-[48px] w-[636px] max-sm:w-[100%] bg-[#0E7A811A] rounded-[8px] btn">Close</button>
    </div>
`;


    modalContainer.appendChild(div);
    modalContainer.style.display = 'block';
};

const closeModal = () => {
    const modalContainer = document.getElementById('modalContainer');
    modalContainer.style.display = 'none';
};

// Timer 
let countdownInterval;

function openModal() {
    document.getElementById("adopted-btn").classList.remove("hidden");

    let countdownTime = 3;
    const countdownElement = document.getElementById("countdown");


    clearInterval(countdownInterval);


    countdownElement.textContent = countdownTime;


    countdownInterval = setInterval(() => {
        countdownTime -= 1;
        countdownElement.textContent = countdownTime;


        if (countdownTime <= 0) {
            clearInterval(countdownInterval);
            hideModal();
        }
    }, 1000);
}

function hideModal() {
    document.getElementById("adopted-btn").classList.add("hidden");
}
