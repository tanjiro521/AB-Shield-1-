document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    const featureImportance = [
        { feature: 'Previous Antibiotic Exposure', importance: 0.28, impact: 'High' },
        { feature: 'Pathogen Species', importance: 0.24, impact: 'High' },
        { feature: 'Ward Location', importance: 0.18, impact: 'Medium' },
        { feature: 'Patient Age', importance: 0.12, impact: 'Medium' },
        { feature: 'Comorbidities', importance: 0.10, impact: 'Medium' },
        { feature: 'Length of Stay', importance: 0.08, impact: 'Low' }
    ];

    const decisionPath = [
        { step: 1, condition: 'K. pneumoniae identified', probability: 0.15, reasoning: 'Base resistance rate for K. pneumoniae in this hospital', confidence: 95 },
        { step: 2, condition: 'Previous carbapenem exposure', probability: 0.45, reasoning: 'Patient history shows 5-day meropenem treatment last month', confidence: 92 },
        { step: 3, condition: 'ICU admission', probability: 0.62, reasoning: 'ICU environment has 35% higher resistance rates', confidence: 88 },
        { step: 4, condition: 'Immunocompromised status', probability: 0.78, reasoning: 'Immunocompromisation increases resistance likelihood by 16%', confidence: 85 }
    ];

    const modelMetrics = [
        { metric: 'Accuracy', value: 89.2, benchmark: 85, status: 'good' },
        { metric: 'Sensitivity', value: 91.5, benchmark: 90, status: 'excellent' },
        { metric: 'Specificity', value: 86.8, benchmark: 80, status: 'good' },
        { metric: 'PPV', value: 88.3, benchmark: 85, status: 'good' },
        { metric: 'NPV', value: 90.1, benchmark: 85, status: 'excellent' },
        { metric: 'AUC-ROC', value: 92.4, benchmark: 85, status: 'excellent' }
    ];

    const radarData = [
        { factor: 'Clinical History', patientScore: 85, averageScore: 60 },
        { factor: 'Microbiology', patientScore: 90, averageScore: 70 },
        { factor: 'Environmental', patientScore: 75, averageScore: 50 },
        { factor: 'Demographics', patientScore: 60, averageScore: 55 },
        { factor: 'Treatment History', patientScore: 95, averageScore: 45 },
        { factor: 'Comorbidities', patientScore: 70, averageScore: 65 }
    ];

    // --- STATE ---
    let selectedStep = 0;

    // --- DOM ELEMENTS ---
    const decisionPathContainer = document.getElementById('decision-path-container');
    const stepDetailsCard = document.getElementById('step-details-card');

    // --- RENDER FUNCTIONS ---
    function renderDecisionPath() {
        decisionPathContainer.innerHTML = '';
        decisionPath.forEach((step, index) => {
            const isActive = index === selectedStep;
            const item = document.createElement('div');
            item.className = p-4 border rounded-lg cursor-pointer transition-all ${isActive ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'};
            item.dataset.index = index;
            item.innerHTML = `
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center space-x-3">
                        <div class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">${step.step}</div>
                        <h4 class="font-semibold">${step.condition}</h4>
                    </div>
                    <span class="text-xs font-medium bg-slate-100 text-slate-800 px-2 py-1 rounded-full">${Math.round(step.probability * 100)}% Risk</span>
                </div>
                <p class="text-sm text-gray-700 ml-11 mb-2">${step.reasoning}</p>
                <div class="ml-11">
                    <div class="flex justify-between text-xs mb-1">
                        <span>Resistance Probability</span>
                        <span>${Math.round(step.probability * 100)}%</span>
                    </div>
                    <div class="w-full bg-slate-200 rounded-full h-2 mb-2">
                      <div class="bg-blue-600 h-2 rounded-full" style="width: ${step.probability * 100}%"></div>
                    </div>
                    <div class="flex justify-between text-xs">
                        <span>Confidence Level</span>
                        <span class="text-blue-600">${step.confidence}%</span>
                    </div>
                </div>`;
            item.addEventListener('click', () => {
                selectedStep = index;
                renderDecisionPath();
                renderStepDetails();
            });
            decisionPathContainer.appendChild(item);
        });
    }

    function renderStepDetails() {
        const step = decisionPath[selectedStep];
        const prevProb = selectedStep > 0 ? Math.round(decisionPath[selectedStep - 1].probability * 100) : 15;

        stepDetailsCard.innerHTML = `
            <h3 class="font-semibold text-lg flex items-center">
                <i data-lucide="eye" class="h-5 w-5 mr-2"></i>
                Step Details
            </h3>
            <p class="text-sm text-slate-600 mt-1 mb-4">Detailed explanation for Step ${selectedStep + 1}</p>
            <div class="space-y-4">
                <div>
                    <h4 class="font-semibold mb-1 text-sm">Clinical Context</h4>
                    <p class="text-sm text-gray-700">${step.condition} contributes significantly to resistance risk. This factor increased the probability from ${prevProb}% to ${Math.round(step.probability * 100)}%.</p>
                </div>
                <div>
                    <h4 class="font-semibold mb-1 text-sm">Evidence Base</h4>
                    <p class="text-sm text-gray-700">This conclusion is based on analysis of 4,200+ similar cases in our database. The model identified this pattern with ${step.confidence}% confidence.</p>
                </div>
                <div>
                    <h4 class="font-semibold mb-1 text-sm">Clinical Impact</h4>
                    <p class="text-sm text-gray-700">Understanding this factor helps explain why standard empiric therapy may fail and supports the recommendation for alternative treatment options.</p>
                </div>
                <button class="w-full text-center border py-2 px-4 rounded-md text-sm hover:bg-slate-100 flex items-center justify-center">
                    <i data-lucide="lightbulb" class="h-4 w-4 mr-2"></i>
                    View Supporting Literature
                </button>
            </div>`;
        lucide.createIcons(); // Re-render icons
    }

    function renderFeatureExplanations() {
        const container = document.getElementById('feature-explanations');
        container.innerHTML = <h4 class="font-semibold">Feature Explanations</h4>;
        featureImportance.forEach(feature => {
            const impactColor = feature.impact === 'High' ? 'bg-red-100 text-red-800' : feature.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-slate-100 text-slate-800';
            const item = document.createElement('div');
            item.className = 'p-3 bg-gray-50 rounded-lg';
            item.innerHTML = `
                <div class="flex items-center justify-between mb-1">
                    <h5 class="font-medium text-sm">${feature.feature}</h5>
                    <span class="text-xs font-medium px-2 py-1 rounded-full ${impactColor}">${feature.impact}</span>
                </div>
                <div class="text-xs text-gray-600">Contributes ${Math.round(feature.importance * 100)}% to the overall prediction</div>`;
            container.appendChild(item);
        });
        const insight = document.createElement('div');
        insight.className = 'p-3 bg-blue-50 rounded-lg border border-blue-200';
        insight.innerHTML = `
            <h5 class="font-medium text-sm text-blue-900 mb-1">Why These Features Matter</h5>
            <p class="text-xs text-blue-700">The AI model learned these patterns from thousands of cases, identifying which factors most reliably predict resistance outcomes in clinical practice.</p>`;
        container.appendChild(insight);
    }
    
    function renderModelMetrics() {
        const container = document.getElementById('model-metrics-container');
        modelMetrics.forEach(metric => {
            const icon = metric.status === 'excellent' 
                ? <i data-lucide="check-circle" class="h-4 w-4 text-green-600"></i>
                : <i data-lucide="check-circle" class="h-4 w-4 text-blue-600"></i>;
            const item = document.createElement('div');
            item.className = 'space-y-2';
            item.innerHTML = `
                <div class="flex justify-between items-center">
                    <span class="font-medium text-sm">${metric.metric}</span>
                    <div class="flex items-center space-x-2">
                        <span class="text-xs text-gray-600">Benchmark: ${metric.benchmark}%</span>
                        ${icon}
                    </div>
                </div>
                <div class="flex items-center space-x-2">
                    <div class="w-full bg-slate-200 rounded-full h-2">
                      <div class="bg-blue-600 h-2 rounded-full" style="width: ${metric.value}%"></div>
                    </div>
                    <span class="font-semibold text-sm min-w-[50px]">${metric.value}%</span>
                </div>`;
            container.appendChild(item);
        });
    }

    // --- TAB HANDLING ---
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const targetTab = trigger.dataset.tab;

            tabTriggers.forEach(t => t.classList.remove('active'));
            trigger.classList.add('active');

            tabPanes.forEach(pane => {
                if (pane.id === targetTab) {
                    pane.classList.remove('hidden');
                    pane.classList.add('active');
                } else {
                    pane.classList.add('hidden');
                    pane.classList.remove('active');
                }
            });
        });
    });

    // --- CHART CREATION ---
    // Bar Chart
    const featureCtx = document.getElementById('featureImportanceChart').getContext('2d');
    new Chart(featureCtx, {
        type: 'bar',
        data: {
            labels: featureImportance.map(f => f.feature),
            datasets: [{
                label: 'Importance',
                data: featureImportance.map(f => f.importance),
                backgroundColor: '#3b82f6',
                borderColor: '#3b82f6',
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { beginAtZero: true, max: 0.3 }
            }
        }
    });

    // Radar Chart
    const radarCtx = document.getElementById('radarChart').getContext('2d');
    new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: radarData.map(d => d.factor),
            datasets: [
                {
                    label: 'This Patient',
                    data: radarData.map(d => d.patientScore),
                    fill: true,
                    backgroundColor: 'rgba(239, 68, 68, 0.2)',
                    borderColor: 'rgba(239, 68, 68, 1)',
                    pointBackgroundColor: 'rgba(239, 68, 68, 1)',
                },
                {
                    label: 'Average Patient',
                    data: radarData.map(d => d.averageScore),
                    fill: true,
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { display: false },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });


    // --- INITIAL RENDER ---
    renderDecisionPath();
    renderStepDetails();
    renderFeatureExplanations();
    renderModelMetrics();
    lucide.createIcons(); // Initial call to render all icons
});