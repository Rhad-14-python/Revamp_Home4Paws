let allBreeds = [];
let currentPage = 1;
const dogsPerPage = 9;

document.addEventListener("DOMContentLoaded", () => {

    const headers = document.querySelectorAll(".care-header");
    
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const content = header.nextElementSibling;
            content.classList.toggle("open");
        });
    });

    const dogNames = [
        "Abby","Cash","Evie","Josie","Obie","Sophie","Ace","Catcher","Finn","Joy",
        "Ollie","Spark","Addie","Chaos","Flash","Juno","Peach","Spencer","Adele",
        "Chase","Frankie","Karma","Penny","Spirit","Annie","Chili","Frisco","Kenzi",
        "Pepper","Spring","Apollo","CiCi","Gator","Kiva","Piper","Star","Aspen",
        "Cody","Georgia","Kona","Prada","Storm","Bailey","Cole","Ginger","Kyra",
        "Ranger","Strider","Beamer","Comet","Grace","Lacie","Raven","Summer",
        "Bear","Cooper","Haley","Lark","Reggie","Tally","Belle","Cruise","Happy",
        "Laser","Remington","Tango","Bella","Crush","Harley","Latte","Riley",
        "Tank","Birdie","Daisy","Hattie","Levi","Ripley","Taylor","Bling","Dare",
        "Hope","Lilly","Riot","Tease","Blue","Dash","Hunter","Linx","River",
        "Tessa","Bogey","Dawson","Indy","Logan","Roxie","Token","Boomer",
        "Demi","Jamie","Luke","Rumor","Tripp","Bowen","Denali","Jax","Max",
        "Salsa","Trooper","Breeze","Diva","Jazz","Mia","Scarlett","Tucker",
        "Brie","Dixie","Jenna","Mojo","Scout","Tux","Brody","Echo","Jersey",
        "Molly","Shadow","Whip","Buzz","Eli","Jet","Murphy","Shiloh","Wyatt",
        "Callaway","Ellie","Jinx","Nike","Skye","Zeke","Casey","Emmy","JoJo",
        "Nova","Slater","Zip"
    ];

    function getRandomName() {
        return dogNames[Math.floor(Math.random() * dogNames.length)];
    }

    const dogContainer = document.getElementById("Dog-Container");
    const adoptionForm = document.getElementById("adoption-form");
    const selectedDogInput = document.getElementById("selected-dog");

    fetch("https://dog.ceo/api/breeds/list/all")
    .then(response => response.json())
    .then(data => {

        allBreeds = Object.keys(data.message);

        renderPage(1);
    })
    .catch(error => console.error("Error fetching dog breeds:", error));

function showSkeletons() {
    dogContainer.innerHTML = "";
    for (let i = 0; i < 9; i++) {
        dogContainer.innerHTML += `<div class="dog-skeleton"></div>`;
    }
}
    
    function renderPage(page) {
    currentPage = page;

    showSkeletons();

    dogContainer.classList.add("loading");

    const start = (page - 1) * dogsPerPage;
    const end = start + dogsPerPage;
    const breedsToShow = allBreeds.slice(start, end);

    setTimeout(() => {
        dogContainer.innerHTML = "";

        breedsToShow.forEach(breed => createDogCard(breed));

        dogContainer.classList.remove("loading");
        updatePaginationUI();
    }, 300);
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

nextBtn.addEventListener("click", () => {
    if (currentPage < Math.ceil(allBreeds.length / dogsPerPage)) {
        renderPage(currentPage + 1);
    }
});

prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        renderPage(currentPage - 1);
    }
});

    function createDogCard(breed) {

        fetch(`https://dog.ceo/api/breed/${breed}/images/random`)
            .then(response => response.json())
            .then(imageData => {

                const card = document.createElement("div");
                card.classList.add("dog-card");

                const dogName = getRandomName();
                const dogFullName = `${dogName} (${capitalizeFirstLetter(breed)})`;

                card.innerHTML = `
                <div class="dog-image-wrapper">
                <img src="${imageData.message}" alt="${breed}">
                </div>
                <h3>${dogFullName}</h3>
                <button class="adopt-btn">Adopt</button>
                `;

                dogContainer.appendChild(card);

                const adoptButton = card.querySelector(".adopt-btn");

                adoptButton.addEventListener("click", () => {

                    selectedDogInput.value = dogFullName;

                    document
                        .getElementById("Adoption-Form")
                        .scrollIntoView({ behavior: "smooth" });

                    setTimeout(() => {
                        alert(`Nice! You chose to adopt ${dogFullName}!`);
                    }, 700);

                });

            })
            .catch(error =>
                console.error(`Error fetching image for ${breed}:`, error)
            );
    }

function updatePaginationUI() {
    document.querySelectorAll(".page-btn").forEach(btn => {
        btn.classList.remove("active");
        if (Number(btn.dataset.page) === currentPage) {
            btn.classList.add("active");
        }
    });
}

document.querySelectorAll(".page-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const page = Number(btn.dataset.page);
        renderPage(page);
    });
});

    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    adoptionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("number").value;
        const dogChoice = selectedDogInput.value;
        const reason = document.getElementById("intention").value;

        if (name && email && phone && dogChoice && reason) {

            const adoptionData = {
                name,
                email,
                phone,
                dogChoice,
                reason
            };

            fetch("/adopt", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(adoptionData)
            })

            .then(response => response.json())

            .then(data => {
                alert(data.message);
                this.reset();
            })

            .catch(error => {
                console.error("Error:", error);
                alert("Something went wrong while submitting.");
            });

        } else {
            alert("Please complete the form before submitting.");
        }

    });

});