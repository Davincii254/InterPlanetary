
const gravityData = {
    mercury: 0.38,
    venus: 0.91,
    earth: 1.0,
    moon: 0.166,
    mars: 0.38,
    jupiter: 2.34,
    saturn: 1.06,
    uranus: 0.92,
    neptune: 1.19,
    pluto: 0.06
};

// 2. DOM ELEMENTS
const massInput = document.getElementById("mass");
const planetSelect = document.getElementById("planet");
const resultBox = document.getElementById("result-box");
const finalWeightEl = document.getElementById("final-weight");
const descriptionEl = document.getElementById("description");
const planetVisual = document.getElementById("planet-visual");

// 3. MAIN FUNCTION
function calculateWeight() {
    // A. Get Input Values
    const mass = parseFloat(massInput.value);
    const planet = planetSelect.value;

    // B. Validation Logic (Control Flow)
    if (isNaN(mass) || mass <= 0) {
        alert("Please enter a valid positive mass in kg.");
        return;
    }

    // C. Calculation
    const gravityRatio = gravityData[planet];
    const weight = mass * gravityRatio;

    // D. Update UI
    finalWeightEl.innerText = `${weight.toFixed(2)} kg`;
    
    // Capitalize first letter for description
    const planetName = planet.charAt(0).toUpperCase() + planet.slice(1);
    descriptionEl.innerText = `On ${planetName}, you would feel like ${weight.toFixed(2)}kg.`;

    // Update Visuals
    planetVisual.className = 'planet-display';
    planetVisual.classList.add(planet);

    // Show Result Box
    resultBox.classList.add('show');
}

// Trigger calculation when "Enter" key is pressed
massInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        calculateWeight();
    }
});

