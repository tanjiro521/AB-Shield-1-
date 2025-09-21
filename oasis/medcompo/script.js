document.addEventListener('DOMContentLoaded', () => {

    const pathogens = [
        {
            id: 'ecoli', name: 'Escherichia coli (E. coli)', category: 'Gram-negative bacteria',
            commonInfections: ['Urinary tract infections', 'Bloodstream infections', 'Pneumonia', 'Wound infections'],
            resistanceProfile: { common: ['Ampicillin (60-80%)', 'Trimethoprim-sulfamethoxazole (30-40%)', 'Ciprofloxacin (25-35%)'], emerging: ['Extended-spectrum beta-lactamases (ESBL)', 'Carbapenem resistance', 'Colistin resistance'] },
            riskFactors: ['Healthcare exposure', 'Urinary catheter', 'Immunocompromisation', 'Previous antibiotic use'],
            firstLineTherapy: ['Nitrofurantoin (UTI)', 'Ceftriaxone', 'Piperacillin-tazobactam'],
            complications: ['Sepsis', 'Hemolytic uremic syndrome', 'Recurrent infections'],
            prevention: ['Hand hygiene', 'Catheter care', 'Antibiotic stewardship', 'Infection control measures'],
            prevalence: '45%', mortalityRate: '15-25%',
            description: 'Most common cause of urinary tract infections and a leading cause of bloodstream infections worldwide.'
        },
        {
            id: 'mrsa', name: 'Methicillin-resistant Staphylococcus aureus (MRSA)', category: 'Gram-positive bacteria',
            commonInfections: ['Skin and soft tissue infections', 'Pneumonia', 'Bloodstream infections', 'Endocarditis'],
            resistanceProfile: { common: ['Methicillin/Oxacillin (100%)', 'Penicillin (95%)', 'Erythromycin (60-80%)'], emerging: ['Vancomycin resistance (rare)', 'Linezolid resistance', 'Daptomycin resistance'] },
            riskFactors: ['Healthcare exposure', 'Surgical procedures', 'Chronic wounds', 'IV drug use', 'Immunocompromisation'],
            firstLineTherapy: ['Vancomycin', 'Linezolid', 'Daptomycin', 'Ceftaroline'],
            complications: ['Necrotizing pneumonia', 'Endocarditis', 'Osteomyelitis', 'Septic shock'],
            prevention: ['Contact isolation', 'Hand hygiene', 'Decolonization protocols', 'Environmental cleaning'],
            prevalence: '28%', mortalityRate: '20-30%',
            description: 'A major healthcare-associated pathogen with resistance to most beta-lactam antibiotics.'
        },
        {
            id: 'kpneumoniae', name: 'Klebsiella pneumoniae', category: 'Gram-negative bacteria',
            commonInfections: ['Pneumonia', 'Urinary tract infections', 'Bloodstream infections', 'Surgical site infections'],
            resistanceProfile: { common: ['Ampicillin (intrinsic)', 'First-generation cephalosporins (70-80%)'], emerging: ['ESBL production (40-60%)', 'Carbapenem resistance (15-30%)', 'Colistin resistance'] },
            riskFactors: ['ICU admission', 'Mechanical ventilation', 'Central venous catheter', 'Immunocompromisation'],
            firstLineTherapy: ['Ceftriaxone', 'Piperacillin-tazobactam', 'Carbapenems', 'Aminoglycosides'],
            complications: ['Necrotizing pneumonia', 'Liver abscess', 'Septic shock', 'Multiorgan failure'],
            prevention: ['Hand hygiene', 'Contact precautions', 'Device management', 'Antibiotic stewardship'],
            prevalence: '62%', mortalityRate: '30-50%',
            description: 'Leading cause of healthcare-associated pneumonia with increasing carbapenem resistance.'
        },
        {
            id: 'pseudomonas', name: 'Pseudomonas aeruginosa', category: 'Gram-negative bacteria',
            commonInfections: ['Hospital-acquired pneumonia', 'Urinary tract infections', 'Wound infections', 'Bloodstream infections'],
            resistanceProfile: { common: ['Many antibiotics (intrinsic)', 'Ciprofloxacin (30-40%)', 'Piperacillin-tazobactam (25-35%)'], emerging: ['Multidrug resistance (MDR)', 'Carbapenem resistance', 'Colistin resistance'] },
            riskFactors: ['Mechanical ventilation', 'Burns', 'Cystic fibrosis', 'Neutropenia', 'ICU stay'],
            firstLineTherapy: ['Piperacillin-tazobactam', 'Ceftazidime', 'Carbapenems', 'Ciprofloxacin'],
            complications: ['Necrotizing pneumonia', 'Ecthyma gangrenosum', 'Endocarditis', 'Meningitis'],
            prevention: ['Contact precautions', 'Equipment sterilization', 'Water system management', 'Hand hygiene'],
            prevalence: '38%', mortalityRate: '25-35%',
            description: 'Opportunistic pathogen with intrinsic resistance to many antibiotics and ability to develop resistance rapidly.'
        },
        {
            id: 'enterococcus', name: 'Enterococcus species', category: 'Gram-positive bacteria',
            commonInfections: ['Urinary tract infections', 'Bloodstream infections', 'Endocarditis', 'Wound infections'],
            resistanceProfile: { common: ['Cephalosporins (intrinsic)', 'Trimethoprim-sulfamethoxazole (intrinsic)'], emerging: ['Vancomycin resistance (VRE)', 'High-level aminoglycoside resistance', 'Linezolid resistance'] },
            riskFactors: ['Prolonged hospitalization', 'Immunocompromisation', 'Previous antibiotic use', 'GI colonization'],
            firstLineTherapy: ['Ampicillin', 'Vancomycin', 'Linezolid', 'Daptomycin'],
            complications: ['Endocarditis', 'Meningitis', 'Intra-abdominal infections', 'Device-associated infections'],
            prevention: ['Hand hygiene', 'Contact precautions', 'Environmental cleaning', 'Antibiotic stewardship'],
            prevalence: '23%', mortalityRate: '10-20%',
            description: 'Intrinsically resistant to many antibiotics with increasing vancomycin resistance (VRE).'
        }
    ];

    const resistanceMechanisms = [
        { name: 'Extended-Spectrum Beta-Lactamases (ESBL)', description: 'Enzymes that break down penicillins, cephalosporins, and aztreonam', pathogens: ['E. coli', 'K. pneumoniae', 'Proteus species'], clinicalImpact: 'Resistance to most beta-lactam antibiotics except carbapenems', detection: 'Phenotypic testing, molecular methods (PCR, sequencing)' },
        { name: 'Carbapenemases', description: 'Enzymes that hydrolyze carbapenems and other beta-lactam antibiotics', pathogens: ['K. pneumoniae', 'E. coli', 'P. aeruginosa', 'Acinetobacter'], clinicalImpact: 'Resistance to nearly all beta-lactam antibiotics including carbapenems', detection: 'Modified carbapenem inactivation method (mCIM), molecular testing' },
        { name: 'Methicillin Resistance (mecA)', description: 'Production of altered penicillin-binding protein (PBP2a)', pathogens: ['S. aureus', 'Coagulase-negative Staphylococci'], clinicalImpact: 'Resistance to all beta-lactam antibiotics', detection: 'Cefoxitin disk test, PBP2a latex agglutination, PCR for mecA gene' },
        { name: 'Vancomycin Resistance', description: 'Altered cell wall synthesis reducing vancomycin binding', pathogens: ['Enterococcus species', 'S. aureus (rare)'], clinicalImpact: 'Resistance to vancomycin and often teicoplanin', detection: 'Vancomycin MIC testing, PCR for van genes' }
    ];

    const pathogenListContainer = document.getElementById('pathogenList');
    const detailsContainer = document.getElementById('pathogenDetailsContainer');
    const searchInput = document.getElementById('searchInput');

    let selectedPathogenId = pathogens[0].id;

    const renderPathogenList = (filter = '') => {
        const lowerCaseFilter = filter.toLowerCase();
        pathogenListContainer.innerHTML = '';
        const filteredPathogens = pathogens.filter(p =>
            p.name.toLowerCase().includes(lowerCaseFilter) ||
            p.commonInfections.some(inf => inf.toLowerCase().includes(lowerCaseFilter))
        );

        filteredPathogens.forEach(pathogen => {
            const button = document.createElement('button');
            button.className = `pathogen-btn ${pathogen.id === selectedPathogenId ? 'active' : ''}`;
            button.dataset.id = pathogen.id;
            button.innerHTML = `
                <div class="name">${pathogen.name}</div>
                <div class="category">${pathogen.category}</div>
                <div class="badge">${pathogen.prevalence} resistance</div>
            `;
            button.addEventListener('click', () => {
                selectedPathogenId = pathogen.id;
                renderPathogenList(searchInput.value);
                renderPathogenDetails();
            });
            pathogenListContainer.appendChild(button);
        });
    };

    const renderPathogenDetails = () => {
        const pathogen = pathogens.find(p => p.id === selectedPathogenId);
        if (!pathogen) {
            detailsContainer.innerHTML = '<p>Select a pathogen to see details.</p>';
            return;
        }

        const overviewHTML = `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">${pathogen.name}</h3>
                    <p class="card-description">${pathogen.description}</p>
                </div>
                <div class="card-content">
                    <div class="stat-grid">
                        <div class="stat-box stat-blue"><div class="value">${pathogen.prevalence}</div><div class="label">Resistance Rate</div></div>
                        <div class="stat-box stat-red"><div class="value">${pathogen.mortalityRate}</div><div class="label">Mortality Rate</div></div>
                        <div class="stat-box stat-green"><div class="value">${pathogen.category}</div><div class="label">Category</div></div>
                    </div>
                    <h4>Common Infections</h4>
                    <div class="info-grid">${pathogen.commonInfections.map(item => `<div class="info-item info-blue">${item}</div>`).join('')}</div>
                    <h4 style="margin-top: 1.5rem;">Risk Factors</h4>
                    <div class="info-grid">${pathogen.riskFactors.map(item => `<div class="info-item info-orange">${item}</div>`).join('')}</div>
                    <h4 style="margin-top: 1.5rem;">Complications</h4>
                    <div class="info-grid">${pathogen.complications.map(item => `<div class="info-item info-red">${item}</div>`).join('')}</div>
                </div>
            </div>
        `;

        const resistanceHTML = `
            <div class="card">
                <div class="card-header"><h3 class="card-title">Resistance Profile</h3></div>
                <div class="card-content">
                    <h4>Common Resistance</h4>
                    <div class="info-grid">${pathogen.resistanceProfile.common.map(item => `<div class="info-item info-orange">${item}</div>`).join('')}</div>
                    <h4 style="margin-top: 1.5rem;">Emerging Resistance</h4>
                    <div class="info-grid">${pathogen.resistanceProfile.emerging.map(item => `<div class="info-item info-red">${item}</div>`).join('')}</div>
                </div>
            </div>
             <div class="card" style="margin-top: 1.5rem;">
                <div class="card-header"><h3 class="card-title">Resistance Mechanisms</h3></div>
                <div class="card-content accordion">
                    ${resistanceMechanisms.map((mech, index) => `
                        <div class="accordion-item" data-index="${index}">
                            <button class="accordion-trigger">${mech.name}</button>
                            <div class="accordion-content">
                                <p>${mech.description}</p>
                                <h5 style="font-weight:600; color: var(--text-primary); margin-top:1rem; margin-bottom:0.5rem;">Affected Pathogens:</h5>
                                <div>${mech.pathogens.map(p => `<span class="badge">${p}</span>`).join(' ')}</div>
                                <h5 style="font-weight:600; color: var(--text-primary); margin-top:1rem; margin-bottom:0.5rem;">Clinical Impact:</h5>
                                <p>${mech.clinicalImpact}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        const treatmentHTML = `
            <div class="card">
                <div class="card-header"><h3 class="card-title">Treatment Guidelines</h3></div>
                <div class="card-content">
                     <h4>First-Line Therapy</h4>
                    <div class="info-grid">${pathogen.firstLineTherapy.map(item => `<div class="info-item info-green">${item}</div>`).join('')}</div>
                    <div class="alert" style="margin-top: 1.5rem;"><strong>Important:</strong> Always base treatment decisions on local antibiogram data and individual patient factors.</div>
                </div>
            </div>
        `;

        const preventionHTML = `
             <div class="card">
                <div class="card-header"><h3 class="card-title">Prevention Strategies</h3></div>
                <div class="card-content">
                     <h4>Core Prevention Measures</h4>
                    <div class="info-grid">${pathogen.prevention.map(item => `<div class="info-item info-purple">${item}</div>`).join('')}</div>
                </div>
            </div>
        `;

        detailsContainer.innerHTML = `
            <div class="tabs-list">
                <button class="tab-trigger active" data-tab="overview">Overview</button>
                <button class="tab-trigger" data-tab="resistance">Resistance</button>
                <button class="tab-trigger" data-tab="treatment">Treatment</button>
                <button class="tab-trigger" data-tab="prevention">Prevention</button>
            </div>
            <div id="overview" class="tab-content active">${overviewHTML}</div>
            <div id="resistance" class="tab-content">${resistanceHTML}</div>
            <div id="treatment" class="tab-content">${treatmentHTML}</div>
            <div id="prevention" class="tab-content">${preventionHTML}</div>
        `;
        
        setupTabListeners();
        setupAccordionListeners();
    };

    const setupTabListeners = () => {
        const tabs = detailsContainer.querySelectorAll('.tab-trigger');
        const contents = detailsContainer.querySelectorAll('.tab-content');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.dataset.tab;
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                tab.classList.add('active');
                detailsContainer.querySelector(`#${targetId}`).classList.add('active');
            });
        });
    };

    const setupAccordionListeners = () => {
        const accordionItems = detailsContainer.querySelectorAll('.accordion-item');
        accordionItems.forEach(item => {
            const trigger = item.querySelector('.accordion-trigger');
            trigger.addEventListener('click', () => {
                 // Simple toggle: close others when one is opened
                accordionItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
            });
        });
    };

    searchInput.addEventListener('input', (e) => {
        renderPathogenList(e.target.value);
    });

    // Initial Render
    renderPathogenList();
    renderPathogenDetails();
});
