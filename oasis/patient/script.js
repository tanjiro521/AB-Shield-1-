document.addEventListener('DOMContentLoaded', () => {
    // --- DATA ---
    const playerStats = {
        level: 7, xp: 3250, xpToNext: 500, totalChallenges: 45, correctDecisions: 39, accuracy: 87, streak: 12,
        badges: [
            { name: 'Resistance Hunter', icon: '🎯', description: 'Correctly identified 25 resistant pathogens' },
            { name: 'Stewardship Master', icon: '🛡', description: 'Made 50 optimal prescribing decisions' },
            { name: 'Outbreak Stopper', icon: '🚫', description: 'Successfully contained 5 outbreak scenarios' },
            { name: 'Speed Demon', icon: '⚡', description: 'Completed 10 challenges in under 2 minutes' },
            { name: 'Perfect Score', icon: '⭐', description: 'Achieved 100% accuracy in a weekly challenge' }
        ]
    };

    const challenges = [
        { id: 'ward_outbreak', title: 'Multi-Ward MRSA Outbreak', description: 'MRSA has spread across 3 wards. Implement control measures.', difficulty: 'Expert', duration: '20 min', participants: 12, reward: '150 XP', status: 'active' },
        { id: 'antibiogram', title: 'Weekly Antibiogram Challenge', description: 'Test your knowledge of local resistance patterns.', difficulty: 'Intermediate', duration: '10 min', participants: 28, reward: '100 XP', status: 'available' },
        { id: 'stewardship', title: 'Stewardship Decisions', description: 'Make optimal prescribing decisions for complex cases.', difficulty: 'Beginner', duration: '15 min', participants: 45, reward: '75 XP', status: 'available' }
    ];

    const leaderboard = [
        { rank: 1, name: 'Dr. Sarah Chen', level: 12, xp: 8750, streak: 25, avatar: '👩‍⚕' },
        { rank: 2, name: 'Dr. Michael Rodriguez', level: 11, xp: 8120, streak: 18, avatar: '👨‍⚕' },
        { rank: 3, name: 'Dr. Emily Johnson', level: 10, xp: 7890, streak: 22, avatar: '👩‍⚕' },
        { rank: 4, name: 'You', level: 7, xp: 3250, streak: 12, avatar: '🩺' },
        { rank: 5, name: 'Dr. James Wilson', level: 6, xp: 2980, streak: 8, avatar: '👨‍⚕' }
    ];
    
    // --- STATE MANAGEMENT ---
    let activeTab = 'dashboard';
    let challengeActive = false;
    let currentStep = 1;
    let selectedAnswer = '';

    // --- DOM ELEMENT SELECTORS ---
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabContents = document.querySelectorAll('.tab-content');
    const playerStatsContainer = document.getElementById('player-stats-container');
    const achievementsContainer = document.getElementById('achievements-container');
    const challengesListContainer = document.getElementById('challenges-list-container');
    const leaderboardContainer = document.getElementById('leaderboard-container');
    const activeChallengeContainer = document.getElementById('active-challenge-container');


    // --- RENDER FUNCTIONS ---
    const renderPlayerStats = () => {
        const xpPercentage = (playerStats.xp / (playerStats.xp + playerStats.xpToNext)) * 100;
        playerStatsContainer.innerHTML = `
            <div class="card"><div class="card-content stat-card"><div class="stat-value" style="color:var(--color-blue-600);">${playerStats.level}</div><p class="stat-label">Level</p><div class="progress-bar mt-2"><div class="progress-fill" style="width: ${xpPercentage}%"></div></div><p class="stat-subtext">${playerStats.xpToNext} XP to Level ${playerStats.level + 1}</p></div></div>
            <div class="card"><div class="card-content stat-card"><div class="stat-value" style="color:var(--color-green-600);">${playerStats.accuracy}%</div><p class="stat-label">Accuracy</p><p class="stat-subtext">${playerStats.correctDecisions}/${playerStats.totalChallenges} correct</p></div></div>
            <div class="card"><div class="card-content stat-card"><div class="stat-value" style="color:var(--color-orange-600);">${playerStats.streak}</div><p class="stat-label">Current Streak</p><p class="stat-subtext">Correct decisions in a row</p></div></div>
            <div class="card"><div class="card-content stat-card"><div class="stat-value" style="color:var(--color-purple-600);">${playerStats.badges.length}</div><p class="stat-label">Badges Earned</p><p class="stat-subtext">Achievements unlocked</p></div></div>
        `;
    };

    const renderAchievements = () => {
        const badgesHTML = playerStats.badges.map(badge => `
            <div class="achievement-card">
                <div class="achievement-icon">${badge.icon}</div>
                <div>
                    <h4 class="achievement-title">${badge.name}</h4>
                    <p class="achievement-desc">${badge.description}</p>
                </div>
            </div>
        `).join('');
        achievementsContainer.innerHTML = `
            <div class="card-header"><h2 class="card-title">Your Achievements</h2></div>
            <div class="card-content"><div class="achievement-list">${badgesHTML}</div></div>
        `;
    };
    
    const renderChallenges = () => {
        challengesListContainer.innerHTML = challenges.map(c => `
            <div class="card challenge-card">
                <div class="card-header">
                    <div style="display:flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span class="badge ${c.difficulty === 'Expert' ? 'badge-destructive' : ''}">${c.difficulty}</span>
                        <span class="badge badge-outline">${c.reward}</span>
                    </div>
                    <h3 class="card-title" style="font-size: 1.125rem;">${c.title}</h3>
                    <p class="card-description">${c.description}</p>
                </div>
                <div class="card-content">
                    <div class="challenge-info">
                         <div class="challenge-info-item"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M10 2h4"/><path d="M12 14v-4"/><path d="M4 14a8 8 0 0 1 16 0"/><path d="M2 14h2"/><path d="M20 14h2"/></svg> ${c.duration}</div>
                         <div class="challenge-info-item"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> ${c.participants} playing</div>
                    </div>
                    <button class="button" style="width: 100%; margin-top: 1rem;" ${c.status !== 'available' ? 'disabled' : ''}>
                        ${c.status === 'active' ? 'Continue' : 'Start Challenge'}
                    </button>
                </div>
            </div>
        `).join('');
    };

    const renderLeaderboard = () => {
        const leaderboardHTML = leaderboard.map(p => `
            <div class="leaderboard-player ${p.name === 'You' ? 'highlight' : ''}">
                <div class="leaderboard-player-info">
                    <div class="leaderboard-rank ${p.rank === 1 ? 'rank-1' : p.rank === 2 ? 'rank-2' : p.rank === 3 ? 'rank-3' : 'rank-other'}">${p.rank}</div>
                    <div class="leaderboard-avatar">${p.avatar}</div>
                    <div>
                        <h4 class="leaderboard-name">${p.name}</h4>
                        <p class="leaderboard-stats">Level ${p.level} • ${p.xp} XP</p>
                    </div>
                </div>
                <span class="badge badge-outline">${p.streak} streak</span>
            </div>
        `).join('');
        leaderboardContainer.innerHTML = `
            <div class="card-header"><h2 class="card-title">Hospital Leaderboard</h2><p class="card-description">Top performers this month</p></div>
            <div class="card-content" style="display: flex; flex-direction: column; gap: 0.75rem;">${leaderboardHTML}</div>
        `;
    };

    const renderActiveChallenge = () => {
        if (!challengeActive) {
            activeChallengeContainer.innerHTML = `
                <div class="card" style="text-align: center;">
                    <div class="card-content">
                        <p>No active challenge</p>
                        <button class="button" id="browse-challenges-btn">Browse Challenges</button>
                    </div>
                </div>
            `;
            document.getElementById('browse-challenges-btn').addEventListener('click', () => updateTab('challenges'));
        } else {
            // In a real app, this would be more dynamic based on the current step
            activeChallengeContainer.innerHTML = `
                <div class="card">
                     <div class="card-header">
                        <h2 class="card-title" style="color: #dc2626;">ICU Carbapenem-Resistant Outbreak</h2>
                        <p class="card-description">Step ${currentStep} of 6</p>
                        <div class="progress-bar mt-2"><div class="progress-fill" style="width: ${(currentStep/6)*100}%"></div></div>
                    </div>
                    <div class="card-content" style="display:flex; flex-direction:column; gap: 1.5rem;">
                        <div class="alert"><strong>Outbreak Alert:</strong> You have identified a cluster of carbapenem-resistant K. pneumoniae infections.</div>
                        <div>
                            <h4 class="font-semibold mb-2">Affected Patients</h4>
                            <div class="grid grid-cols-3 gap-2">
                                <div class="patient-card">Patient A (Age 67)</div>
                                <div class="patient-card">Patient B (Age 72)</div>
                                <div class="patient-card">Patient C (Age 58)</div>
                            </div>
                        </div>
                        <div>
                            <h4 class="font-semibold mb-2">Your Decision - Step ${currentStep}</h4>
                            <p>What is your immediate priority?</p>
                            <div style="display:flex; flex-direction:column; gap: 0.5rem; margin-top: 1rem;">
                                <button class="button button-outline decision-button">Implement contact isolation</button>
                                <button class="button button-outline decision-button">Order cultures for all ICU patients</button>
                                <button class="button button-outline decision-button">Switch all patients to colistin</button>
                            </div>
                        </div>
                        <div style="display:flex; gap: 0.75rem;">
                             <button class="button button-outline" id="exit-challenge-btn">Exit</button>
                             <button class="button" id="next-step-btn">Next Step</button>
                        </div>
                    </div>
                </div>
            `;
            // Add event listeners for the new buttons
            document.getElementById('exit-challenge-btn').addEventListener('click', () => {
                challengeActive = false;
                renderActiveChallenge();
            });
            document.getElementById('next-step-btn').addEventListener('click', () => {
                if (currentStep < 6) {
                    currentStep++;
                    renderActiveChallenge();
                }
            });
        }
    };
    
    // --- EVENT HANDLING & INITIALIZATION ---
    const updateTab = (targetTab) => {
        activeTab = targetTab;
        
        tabTriggers.forEach(trigger => {
            trigger.classList.toggle('active', trigger.dataset.tab === activeTab);
        });
        
        tabContents.forEach(content => {
            content.classList.toggle('active', content.id === activeTab);
        });
    };
    
    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => updateTab(trigger.dataset.tab));
    });

    // Initial render
    renderPlayerStats();
    renderAchievements();
    renderChallenges();
    renderLeaderboard();
    renderActiveChallenge();
});