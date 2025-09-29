let currentPets = [];      
let sortOrder = 'asc';  

const sortPetsByPrice = (arr, order = 'asc') => {
    return arr.sort((a, b) => {
        const pa = (a.price ?? Number.POSITIVE_INFINITY);
        const pb = (b.price ?? Number.POSITIVE_INFINITY);
        return order === 'asc' ? pa - pb : pb - pa;
    });
};

const renderPets = () => {
    const sorted = sortPetsByPrice([...currentPets], sortOrder);
    displayAllPets(sorted);
};

const loadAllPets = () => {
    fetch("https://openapi.programming-hero.com/api/peddy/pets")
        .then((res) => res.json())
        .then((data) => {
            currentPets = Array.isArray(data.pets) ? data.pets : [];
            renderPets();
        })
        .catch((error) => console.log("Error:", error));
};

const displayAllPets = (pets) => {
    const container = document.getElementById('petsContainer');
    container.innerHTML = "";

    if (pets.length == 0) {
        container.innerHTML = "No Content";
        return;
    }
    pets.forEach((pet) => {
        const petName = pet.pet_name;
        const image = pet.image;
        const breed = pet.breed;
        const birthYear = pet.date_of_birth;
        const gender = pet.gender || 'Not available';
        const price = pet.price !== null && pet.price !== undefined ? `$${pet.price}` : 'Not available';
        const pId = pet.petId;

        const div = document.createElement("div");
        div.classList = "w-[312px] max-sm:w-[90%] max-md:w-[260px] h-[432px] rounded-[12px] border-2 p-4 bg-white";
        div.innerHTML = `
         <img class="h-[160px] w-[272px] max-sm:w-[90%] max-md:w-[240px] rounded-md mb-4" src="${image}" alt="${petName}">
            <h3 class="font-lato text-[20px] font-bold text-[#131313] mb-2 max-md:text-[18px]">${petName}</h3>
            <p class="text-[16px] text-[#757575] font-normal mb-1 max-md:text-[14px]"><i class="fa-solid fa-paw mr-1"></i>Breed: ${breed}</p>
            <p class="text-[16px] text-[#757575] mb-1 max-md:text-[14px]"><i class="fa-solid fa-calendar-days mr-1"></i>Birth Year: ${birthYear}</p>
            <p class="text-[16px] text-[#757575] mb-1 max-md:text-[14px]"><i class="fa-solid fa-mars-and-venus mr-1"></i>Gender: ${gender}</p>
            <p class="text-[16px] text-[#757575] font-normal mb-1 max-md:text-[14px]"><i class="fa-solid fa-dollar-sign mr-1"></i>Price: ${price}</p>
            <div class="flex justify-between items-center mt-4">
                <button onclick="sendImage('${pet.image}')" id="like-btn" class="btn px-4 py-2 bg-[#ffffff] border-2 text-[#0E7A81] rounded-[8px] max-md:px-3 max-md:py-2"><i class="fa-regular fa-thumbs-up"></i></button>
                <button onclick="openModal()" class="btn px-4 py-2 bg-[#ffffff] border-2 text-[#0E7A81] rounded-[8px] max-md:px-3 max-md:py-2">Adopt</button>
                <button onclick="loadModalByClick('${pet.petId}')" id="btn-${pet.petId}" class="btn px-4 py-2 bg-[#ffffff] border-2 text-[#0E7A81] rounded-[8px] max-md:px-3 max-md:py-2">Details</button>
            </div>
`;

        container.appendChild(div);
    });
};

document.getElementById('sortBtn').addEventListener('click', () => {
    sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    const btn = document.getElementById('sortBtn');
    btn.textContent = `Sort By Price ${sortOrder === 'asc' ? '↑' : '↓'}`;
    renderPets();
});


loadAllPets();
const sendImage = (image) => {
    console.log(image);

    const likecontain = document.getElementById('like-container');
    const img = document.createElement("img");
    img.src = image;
    img.alt = "Liked pet";
    img.className = "w-[124px] h-[124px] rounded-[8px] object-cover";

    likecontain.appendChild(img);
};