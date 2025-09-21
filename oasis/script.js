/**
 * Main application script for the Patient Dashboard.
 * This script handles patient searches, UI rendering, and user interactions.
 */

const app = {
    // --- Centralized State ---
    state: {
        mockPatientData: {
            "P001": {
                id: "P001", age: 68, ward: "ICU", pathogen: "Pseudomonas aeruginosa",
                recommendations: [
                    { drug: "Meropenem", prediction: "Susceptible", confidence: 0.92, xai: ["Low hospital-wide resistance", "No recent carbapenem exposure"] },
                    { drug: "Piperacillin/Tazobactam", prediction: "Intermediate", confidence: 0.65, xai: ["Patient has kidney disease (+20% risk)", "Moderate resistance in ICU"] },
                    { drug: "Ciprofloxacin", prediction: "Resistant", confidence: 0.98, xai: ["Patient received Ciprofloxacin 2 months ago (+60% risk)", "High community resistance rate for P. aeruginosa"] }
                ]
            },
            "P002": {
                id: "P002", age: 45, ward: "General Medicine", pathogen: "E. coli",
                recommendations: [
                    { drug: "Ceftriaxone", prediction: "Susceptible", confidence: 0.88, xai: ["No recent antibiotic use", "Community-acquired infection"] },
                    { drug: "Amoxicillin/Clavulanate", prediction: "Susceptible", confidence: 0.82, xai: ["Low risk profile", "Effective for common urinary pathogens"] },
                    { drug: "Trimethoprim/Sulfa", prediction: "Resistant", confidence: 0.95, xai: ["Very high local resistance rates for E. coli (>40%)", "Not recommended empirically"] }
                ]
            }
        },
        elements: {} // DOM elements will be cached here
    },

    /**
     * Caches all necessary DOM elements for quick access.
     */
    cacheDOMElements: function() {
        this.state.elements = {
            searchBtn: document.getElementById('searchBtn'),
            voiceBtn: document.getElementById('voiceBtn'),
            patientIdInput: document.getElementById('patientIdInput'),
            resultsPanel: document.getElementById('results-panel'),
            runScenarioBtn: document.getElementById('runScenarioBtn'),
            whatIfSelect: document.getElementById('whatIfSelect'),
            whatIfResult: document.getElementById('whatIfResult'),
            resistanceChart: document.getElementById('resistanceChart'),
            viewSwitch: document.getElementById('view-switcher'),
            patientLabel: document.querySelector('.patient-label'),
            doctorLabel: document.querySelector('.doctor-label'),
        };
    },

    /**
     * Binds all event listeners for the application.
     */
    bindEvents: function() {
        const { searchBtn, patientIdInput, voiceBtn, runScenarioBtn, viewSwitch } = this.state.elements;

        if (searchBtn) searchBtn.addEventListener('click', () => this.handleSearch());
        if (patientIdInput) patientIdInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') this.handleSearch(); });
        if (voiceBtn) voiceBtn.addEventListener('click', () => this.toggleVoiceAssistant());
        if (runScenarioBtn) runScenarioBtn.addEventListener('click', () => this.runWhatIfScenario());
        if (viewSwitch) viewSwitch.addEventListener('change', () => this.handleViewSwitch());
    },

    // --- Event Handlers ---
    handleSearch: function() {
        const { patientIdInput, resultsPanel } = this.state.elements;
        const patientId = patientIdInput.value.trim().toUpperCase();
        const patient = this.state.mockPatientData[patientId];
        
        if (patient) {
            this.ui.displayPatientData(patient);
            this.ui.populateWhatIfDropdown(patient);
            if (resultsPanel) resultsPanel.classList.remove('hidden');
        } else {
            if (resultsPanel) resultsPanel.classList.add('hidden');
        }
    },

    handleViewSwitch: function() {
        const { viewSwitch } = this.state.elements;
        const currentPage = window.location.pathname;
        const isCurrentlyOnDoctorPage = currentPage.includes('/doctor/');

        if (viewSwitch.checked && !isCurrentlyOnDoctorPage) {
            // If switch is toggled ON and we are on the patient page, go to the doctor page.
            window.location.href = 'doctor/doctor.html';
        } else if (!viewSwitch.checked && isCurrentlyOnDoctorPage) {
            // If switch is toggled OFF and we are on the doctor page, go back to the patient page.
            window.location.href = '../index.html';
        }
    },
    
    toggleVoiceAssistant: function() {
        const { voiceBtn, patientIdInput } = this.state.elements;
        voiceBtn.classList.toggle('listening');
        if (voiceBtn.classList.contains('listening')) {
            patientIdInput.placeholder = "Listening...";
            setTimeout(() => {
                patientIdInput.value = "P001";
                this.handleSearch();
                voiceBtn.classList.remove('listening');
                patientIdInput.placeholder = "Enter Patient ID...";
            }, 2000);
        } else {
            patientIdInput.placeholder = "Enter Patient ID...";
        }
    },

    runWhatIfScenario: function() {
        const { whatIfSelect, whatIfResult } = this.state.elements;
        if (!whatIfSelect || !whatIfResult) return;

        const selectedPrediction = whatIfSelect.value;
        whatIfResult.classList.remove('hidden', 'outcome-good', 'outcome-bad');

        let message = 'Predicted Outcome: High risk of treatment failure due to predicted resistance.';
        let outcomeClass = 'outcome-bad';

        if (selectedPrediction === 'Susceptible') {
            message = 'Predicted Outcome: High likelihood of treatment success.';
            outcomeClass = 'outcome-good';
        } else if (selectedPrediction === 'Intermediate') {
            message = 'Predicted Outcome: Uncertain efficacy. Consider alternative or combination therapy.';
        }
        whatIfResult.textContent = message;
        whatIfResult.classList.add(outcomeClass);
    },

    // --- UI Rendering Module ---
    ui: {
        displayPatientData: function(patient) {
            document.getElementById('patient-id').textContent = patient.id;
            document.getElementById('patient-age').textContent = patient.age;
            document.getElementById('patient-ward').textContent = patient.ward;
            document.getElementById('patient-pathogen').textContent = patient.pathogen;
        },

        populateWhatIfDropdown: function(patient) {
            const select = app.state.elements.whatIfSelect;
            if (!select) return;
            select.innerHTML = '';
            patient.recommendations.forEach(rec => {
                const option = document.createElement('option');
                option.value = rec.prediction;
                option.textContent = rec.drug;
                select.appendChild(option);
            });
        },

        renderCharts: function() {
            const chartCanvas = app.state.elements.resistanceChart;
            if (chartCanvas) {
                const ctx = chartCanvas.getContext('2d');
                // new Chart(ctx, { /* ... your chart configuration ... */ });
            }
        },

        setupViewSwitcher: function() {
            const { viewSwitch, patientLabel, doctorLabel } = app.state.elements;
            if (!viewSwitch || !patientLabel || !doctorLabel) return;
            
            const isDoctorPage = window.location.pathname.includes('/doctor/');
            viewSwitch.checked = isDoctorPage;
            doctorLabel.classList.toggle('active-view', isDoctorPage);
            patientLabel.classList.toggle('active-view', !isDoctorPage);
        }
    },

    /**
     * Initializes the entire application.
     */
    init: function() {
        document.addEventListener('DOMContentLoaded', () => {
            this.cacheDOMElements();
            this.bindEvents();
            this.ui.setupViewSwitcher();
            this.ui.renderCharts();
            console.log("Patient Dashboard Initialized.");
        });
    }
};

// =====================================================================
// == APPLICATION START                                              ==
// =====================================================================
app.init();