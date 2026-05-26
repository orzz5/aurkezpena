// Presentation Data for Interactive Motherboard
const componentData = {
    cpu: {
        title: "CPU (Prozesadorea)",
        analogy: "Ordenagailuaren Garuna",
        icon: "fa-microchip",
        description: "CPUa (Central Processing Unit) ordenagailuko argibide guztiak exekutatzen eta kalkuluak egiten dituen txip nagusia da. Bideo bat irekitzen baduzu, hark agintzen du.",
        tab: "cpu"
    },
    ram: {
        title: "RAM Memoria",
        analogy: "Epe Motzeko Memoria",
        icon: "fa-memory",
        description: "RAM memoriak momentuan irekita dituzun programak eta datuak gordetzen ditu modu oso azkarrean. Ordenagailua itzaltzean, RAMa erabat hustu egiten da.",
        tab: "ram"
    },
    gpu: {
        title: "GPU (Txartel Grafikoa)",
        analogy: "Margolari Artistikoa",
        icon: "fa-gamepad",
        description: "GPUa (Graphics Processing Unit) pantailan ikusten dituzun irudiak, bideojokoak eta 3D efektuak oso azkar marrazteaz arduratzen den txip berezia da.",
        tab: "gpu"
    },
    storage: {
        title: "SSD / Biltegiratzea",
        analogy: "Epe Luzeko Hozkailua/Despentsa",
        icon: "fa-database",
        description: "SSD edo HDD unitatean fitxategi guztiak (argazkiak, abestiak, jokoak eta Windows bera) gordetzen dira. Datuak ez dira ezabatzen ordenagailua itzaltzean.",
        tab: "storage"
    },
    psu: {
        title: "PSU (Energia Iturria)",
        analogy: "Bihotz Elektrikoa",
        icon: "fa-plug",
        description: "Elikadura iturriak (Power Supply Unit) hormako entxufeko indar elektrikoa hartu eta ordenagailuko zati bakoitzak behar duen energia egoki bihurtzen du.",
        tab: "psu"
    },
    cooling: {
        title: "Hozte Sistema (Haizagailuak)",
        analogy: "Aireztapen Ke-Kanpaia",
        icon: "fa-snowflake",
        description: "Prozesadoreak eta txartel grafikoak lan egitean asko berotzen dira. Hozgailu eta haizagailuek beroa kanpora bota eta sistema fresko mantentzen dute seguru funtzionatzeko.",
        tab: "cooling"
    }
};

// DOM Elements
const slides = document.querySelectorAll(".slide");
const navButtons = document.querySelectorAll(".nav-btn");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentSlideIndex = 0;
const slideSequence = ["slide-welcome", "slide-motherboard", "slide-details", "slide-game"];

// Navigation Controller
function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    
    // Deactivate current slide
    slides[currentSlideIndex].classList.remove("active-slide");
    navButtons[currentSlideIndex].classList.remove("active");
    dots[currentSlideIndex].classList.remove("active");
    
    // Update index
    currentSlideIndex = index;
    
    // Activate new slide
    slides[currentSlideIndex].classList.add("active-slide");
    navButtons[currentSlideIndex].classList.add("active");
    dots[currentSlideIndex].classList.add("active");

    // Manage prev/next buttons disabled state
    prevBtn.style.opacity = currentSlideIndex === 0 ? "0.3" : "1";
    nextBtn.style.opacity = currentSlideIndex === slides.length - 1 ? "0.3" : "1";
}

// Event Listeners for slide buttons/dots
navButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => goToSlide(idx));
});

dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => goToSlide(idx));
});

prevBtn.addEventListener("click", () => {
    if (currentSlideIndex > 0) goToSlide(currentSlideIndex - 1);
});

nextBtn.addEventListener("click", () => {
    if (currentSlideIndex < slides.length - 1) goToSlide(currentSlideIndex + 1);
});

// "Next Slide" trigger inside hero section
document.querySelector(".next-slide-trigger").addEventListener("click", () => {
    goToSlide(1); // Go to motherboard
});

// Keyboard Navigation Support
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") {
        if (currentSlideIndex < slides.length - 1) goToSlide(currentSlideIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (currentSlideIndex > 0) goToSlide(currentSlideIndex - 1);
    }
});

// --- MOTHERBOARD INTERACTIVE HOVER/CLICK LOGIC ---
const mbComponents = document.querySelectorAll(".mb-component");
const mbBoard = document.getElementById("motherboard");
const cardPlaceholder = document.querySelector(".card-placeholder");
const cardData = document.querySelector(".card-data");
const cardTitle = document.querySelector(".component-title");
const cardAnalogy = document.querySelector(".component-analogy");
const cardDesc = document.querySelector(".component-description");
const cardIcon = document.querySelector(".component-icon");
const learnMoreBtn = document.querySelector(".learn-more-btn");

let currentActiveComp = null;

mbComponents.forEach(comp => {
    const compType = comp.getAttribute("data-comp");

    // Hover effect: Update the sidebar card info and slightly scale up the component
    comp.addEventListener("mouseenter", () => {
        const info = componentData[compType];
        if (info) {
            // Update sidebar content
            cardPlaceholder.classList.add("hidden");
            cardData.classList.remove("hidden");
            cardTitle.textContent = info.title;
            cardAnalogy.textContent = info.analogy;
            cardDesc.textContent = info.description;
            
            // Update icon classes
            cardIcon.className = `component-icon fa-solid ${info.icon}`;
            
            // Dynamic scale/zoom effect on the motherboard to highlight component
            mbBoard.style.transform = `scale(1.05) translate(${-10 + Math.random() * 5}px, ${-10 + Math.random() * 5}px)`;
        }
    });

    comp.addEventListener("mouseleave", () => {
        // Only return motherboard to normal scale
        mbBoard.style.transform = "none";
    });

    // Click logic: Switch to details slide and open corresponding tab
    comp.addEventListener("click", () => {
        const info = componentData[compType];
        if (info) {
            // Go to details slide
            goToSlide(2);
            // Switch to the correct tab panel
            switchTab(info.tab);
        }
    });
});

// Tab Switcher for Details Explorer Slide
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function switchTab(tabId) {
    tabButtons.forEach(btn => {
        if (btn.getAttribute("data-tab") === tabId) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    tabPanels.forEach(panel => {
        if (panel.id === `panel-${tabId}`) {
            panel.classList.add("active");
        } else {
            panel.classList.remove("active");
        }
    });
}

tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-tab");
        switchTab(tabId);
    });
});

// Learn more button in the sidebar card
learnMoreBtn.addEventListener("click", () => {
    // Check currently visible component in the sidebar to match tab
    const visibleTitle = cardTitle.textContent;
    let targetTab = "cpu";
    for (const key in componentData) {
        if (componentData[key].title === visibleTitle) {
            targetTab = componentData[key].tab;
            break;
        }
    }
    goToSlide(2);
    switchTab(targetTab);
});


// --- MATCH-UP MINI GAME LOGIC ---
const dragItems = document.querySelectorAll(".drag-item");
const dropZones = document.querySelectorAll(".drop-zone");
const scoreVal = document.getElementById("score-val");
const winMessage = document.getElementById("win-message");
const resetBtn = document.getElementById("reset-game-btn");

let gameScore = 0;

dragItems.forEach(item => {
    item.addEventListener("dragstart", (e) => {
        item.classList.add("dragging");
        e.dataTransfer.setData("text/plain", item.getAttribute("data-component"));
        e.dataTransfer.setData("element-id", item.id);
    });

    item.addEventListener("dragend", () => {
        item.classList.remove("dragging");
    });
});

dropZones.forEach(zone => {
    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (!zone.classList.contains("correct")) {
            zone.classList.add("hovered");
        }
    });

    zone.addEventListener("dragleave", () => {
        zone.classList.remove("hovered");
    });

    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("hovered");
        
        const componentType = e.dataTransfer.getData("text/plain");
        const elementId = e.dataTransfer.getData("element-id");
        const acceptType = zone.getAttribute("data-accept");
        
        if (componentType === acceptType && !zone.classList.contains("correct")) {
            // Correct Match!
            const draggedEl = document.getElementById(elementId);
            
            // Clean up original element and append a copy inside dropzone
            zone.innerHTML = "";
            const matchedEl = draggedEl.cloneNode(true);
            matchedEl.removeAttribute("draggable");
            matchedEl.classList.remove("dragging");
            zone.appendChild(matchedEl);
            
            // Hide the original item from components column
            draggedEl.style.visibility = "hidden";
            draggedEl.style.height = "0";
            draggedEl.style.padding = "0";
            draggedEl.style.margin = "0";
            draggedEl.style.border = "none";
            
            zone.classList.add("correct");
            
            gameScore++;
            scoreVal.textContent = gameScore;
            
            // Check win
            if (gameScore === 6) {
                setTimeout(() => {
                    winMessage.classList.remove("hidden");
                }, 500);
            }
        } else {
            // Shake/flash zone on incorrect match
            zone.style.borderColor = "var(--neon-pink)";
            zone.style.background = "rgba(255, 0, 127, 0.05)";
            setTimeout(() => {
                if (!zone.classList.contains("correct")) {
                    zone.style.borderColor = "rgba(255,255,255,0.1)";
                    zone.style.background = "transparent";
                }
            }, 600);
        }
    });
});

// Reset game function
function resetGame() {
    gameScore = 0;
    scoreVal.textContent = "0";
    winMessage.classList.add("hidden");
    
    // Restore drag items to original list
    const originalDefinitions = {
        cpu: `<i class="fa-solid fa-microchip"></i> CPU (Prozesadorea)`,
        ram: `<i class="fa-solid fa-memory"></i> RAM Memoria`,
        gpu: `<i class="fa-solid fa-gamepad"></i> GPU (Grafikoa)`,
        storage: `<i class="fa-solid fa-database"></i> SSD / Biltegiratzea`,
        psu: `<i class="fa-solid fa-plug"></i> PSU (Energia)`,
        cooling: `<i class="fa-solid fa-snowflake"></i> Hozgailua`
    };

    const originalHints = {
        ram: "Sukaldeko lan-mahaia (Epe motzeko memoria azkarra)",
        gpu: "Plateren apaintzailea (Pixelak eta bideojokoak marrazten ditu)",
        cpu: "Sukaldari nagusiak (Garuna, kalkuluak egiten dituena)",
        cooling: "Ke-kanpaia eta aireztapena (Osagaiak hotz mantentzen ditu)",
        storage: "Hozkailua edo despentsa (Fitxategiak epe luzerako gordetzen ditu)",
        psu: "Gas eta argindar hornidura (Elektrizitatea banatzen du)"
    };

    // Reset components list visibility
    dragItems.forEach(item => {
        item.style.visibility = "visible";
        item.style.height = "auto";
        item.style.padding = "14px";
        item.style.margin = "";
        item.style.border = "1px solid var(--border-color)";
    });

    // Reset dropzones to original hints
    dropZones.forEach(zone => {
        const acceptType = zone.getAttribute("data-accept");
        zone.classList.remove("correct");
        zone.innerHTML = `<span class="drop-hint">${originalHints[acceptType]}</span>`;
        zone.style.borderColor = "rgba(255,255,255,0.1)";
        zone.style.background = "transparent";
    });
}

resetBtn.addEventListener("click", resetGame);

// Initial state setups
goToSlide(0);
