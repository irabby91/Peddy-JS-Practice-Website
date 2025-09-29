
const loadButtons = () => {
    console.log("Load Buttons Category Created")
    fetch("https://openapi.programming-hero.com/api/peddy/categories")
        .then((res) => res.json())
        .then((data) => displayButtons(data.categories))
        .catch((error) => console.log(error));

};

const loadPetByCategory = (id) => {
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${id}`)
        .then((res) => res.json())
        .then((data) => {
            currentPets = Array.isArray(data.data) ? data.data : [];
            renderPets();
        })
        .catch((error) => console.log(error));
};

const displayButtons = (category) => {

    const buttonContainer = document.getElementById("button-container");
    category.forEach((item) => {
        const buttonContain = document.createElement("div");
        buttonContain.classList = "max-sm:grid max-sm:grid-cols-2 max-md:grid-cols-4 gap-2 max-sm:justify-center  max-sm:items-center";

        buttonContain.innerHTML = `
        <button id="btn-${item.category}" 
            onclick="loadPetByCategory('${item.category}')" 
            class="btn w-[312px] h-[104px] rounded-[12px] bg-[#0E7A8126] font-lato text-[24px] font-bold text-[#131313] flex justify-center items-center 
                   max-sm:w-[100%] max-sm:h-[56px] max-sm:text-[16px] max-sm:py-2 
                   max-md:w-[220px] max-md:h-[80px] max-md:text-[20px] max-md:py-3">
        <img src="${item.category_icon}" alt="${item.category}" class="inline-block mr-2 max-sm:w-6 max-sm:h-6 max-md:w-8 max-md:h-8"/> 
        ${item.category}
        </button>
`;






        buttonContainer.appendChild(buttonContain);
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('viewMoreBtn');
    const target = document.getElementById('petsContainer'); 
    if (btn && target) {
        btn.addEventListener('click', () => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
});

loadButtons();