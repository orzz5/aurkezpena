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
const slideSequence = ["slide-welcome", "slide-motherboard", "slide-details", "slide-quiz"];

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

// --- QUIZ LOGIC ---
const quizData = [
    {
        question: "Zein osagai da ordenagailuaren 'garuna'?",
        options: ["RAM Memoria", "CPU (Prozesadorea)", "GPU (Txartel Grafikoa)", "Energia Iturria"],
        correct: 1
    },
    {
        question: "Zein memoriak ahazten ditu gauzak ordenagailua itzaltzean?",
        options: ["SSD Diskoak", "HDD Diskoak", "RAM Memoriak", "Plaka Nagusiak"],
        correct: 2
    },
    {
        question: "Zerk marrazten ditu bideojokoetako irudiak pantailan?",
        options: ["GPU (Txartel Grafikoak)", "CPU (Prozesadoreak)", "Hozte Sistemak", "Energia Iturriak"],
        correct: 0
    },
    {
        question: "Non gordetzen dira zure argazkiak eta jokoak betirako?",
        options: ["RAM Memorian", "Biltegiratzean (SSD/HDD)", "Prozesadorearen barruan", "Haizagailuan"],
        correct: 1
    },
    {
        question: "Zein osagaik ematen die argindarra gainerakoei?",
        options: ["Hozte Sistemak", "Plaka Nagusiak", "PSU (Energia Iturriak)", "Txartel Grafikoak"],
        correct: 2
    },
    {
        question: "Zergatik behar ditu ordenagailuak haizagailuak?",
        options: ["Zarata egiteko", "Politiagoa izateko", "Beroa kanpora atera eta ez puskatzeko", "Elektrizitatea sortzeko"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const quizUi = document.getElementById("quiz-ui");
const quizResult = document.getElementById("quiz-result");
const questionText = document.getElementById("quiz-question");
const optionsGrid = document.getElementById("quiz-options");
const nextQBtn = document.getElementById("next-q-btn");
const currentQNum = document.getElementById("current-q-num");
const finalScore = document.getElementById("final-score");
const restartQuizBtn = document.getElementById("restart-quiz-btn");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionText.textContent = q.question;
    currentQNum.textContent = currentQuestion + 1;
    optionsGrid.innerHTML = "";
    nextQBtn.classList.add("hidden");

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.classList.add("quiz-option-btn");
        btn.textContent = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsGrid.appendChild(btn);
    });
}

function selectOption(selectedIndex, btn) {
    const q = quizData[currentQuestion];
    const allBtns = optionsGrid.querySelectorAll(".quiz-option-btn");
    
    // Disable all options
    allBtns.forEach(b => b.disabled = true);

    if (selectedIndex === q.correct) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
        allBtns[q.correct].classList.add("correct"); // show correct one
    }

    if (currentQuestion === quizData.length - 1) {
        nextQBtn.innerHTML = 'Amaitu <i class="fa-solid fa-check"></i>';
        nextQBtn.classList.remove("hidden");
    } else {
        nextQBtn.innerHTML = 'Hurrengoa <i class="fa-solid fa-arrow-right"></i>';
        nextQBtn.classList.remove("hidden");
    }
}

nextQBtn.addEventListener("click", () => {
    if (currentQuestion === quizData.length - 1) {
        showResults();
    } else {
        currentQuestion++;
        loadQuestion();
    }
});

function showResults() {
    quizUi.classList.add("hidden");
    quizResult.classList.remove("hidden");
    finalScore.textContent = score;
}

restartQuizBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    quizResult.classList.add("hidden");
    quizUi.classList.remove("hidden");
    loadQuestion();
});

// Init Quiz
loadQuestion();

// --- INTRO OVERLAY LOGIC ---
const introOverlay = document.getElementById("intro-overlay");
if (introOverlay) {
    introOverlay.addEventListener("click", () => {
        // Fade out the content immediately so it feels responsive
        const content = introOverlay.querySelector(".intro-content");
        if (content) content.style.opacity = "0";

        // Start animation instantly
        introOverlay.classList.add("hide");
        
        // Remove from DOM after the 2.5s CSS transition completes
        setTimeout(() => {
            introOverlay.style.display = "none";
        }, 2500); 
    });
}

// Initial state setups
goToSlide(0);
