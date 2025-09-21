document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    const playerStats = { level: 7, xp: 3250, xpToNext: 500, accuracy: 87, streak: 12, badges: [{ name: 'Resistance Hunter', icon: '🎯', description: 'Correctly identified 25 resistant pathogens' }, { name: 'Stewardship Master', icon: '🛡', description: 'Made 50 optimal prescribing decisions' }, { name: 'Outbreak Stopper', icon: '🚫', description: 'Successfully contained 5 outbreak scenarios' }], correctDecisions: 39, totalChallenges: 45 };
    const challenges = [{ id: 'ward_outbreak', title: 'Multi-Ward MRSA Outbreak', description: 'MRSA has spread across 3 wards.', difficulty: 'Expert', duration: '20 min', participants: 12, reward: '150 XP', status: 'active' }, { id: 'antibiogram', title: 'Weekly Antibiogram Challenge', description: 'Test local resistance patterns.', difficulty: 'Intermediate', duration: '10 min', participants: 28, reward: '100 XP', status: 'available' }, { id: 'stewardship', title: 'Stewardship Decisions', description: 'Make optimal prescribing decisions.', difficulty: 'Beginner', duration: '15 min', participants: 45, reward: '75 XP', status: 'available' }];
    const leaderboard = [{ rank: 1, name: 'Dr. Sarah Chen', level: 12, xp: 8750, streak: 25, avatar: '👩‍⚕' }, { rank: 2, name: 'Dr. Michael Rodriguez', level: 11, xp: 8120, streak: 18, avatar: '👨‍⚕' }, { rank: 3, name: 'Dr. Emily Johnson', level: 10, xp: 7890, streak: 22, avatar: '👩‍⚕' }, { rank: 4, name: 'You', level: 7, xp: 3250, streak: 12, avatar: '🩺' }, { rank: 5, name: 'Dr. James Wilson', level: 6, xp: 2980, streak: 8, avatar: '👨‍⚕' }];

    // --- DOM SELECTORS ---
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabContents = document.querySelectorAll('.tab-content');
    const playerStatsContainer = document.getElementById('player-stats-container');
    const achievementsCard = document.getElementById('achievements-card');
    const challengesListContainer = document.getElementById('challenges-list-container');
    const leaderboardCard = document.getElementById('leaderboard-card');
    const activeContentContainer = document.getElementById('active-content');

    // --- RENDER FUNCTIONS ---
    function renderPlayerStats() {
        const xpPercentage = (playerStats.xp / (playerStats.xp + playerStats.xpToNext)) * 100;
        playerStatsContainer.innerHTML = `
            <div class="card"><div class="card-content stat-card"><div class="value" style="color:#3b82f6;">${playerStats.level}</div><p class="label">Level</p><div class="progress"><div class="progress-bar" style="width:${xpPercentage}%"></div></div><p class="subtext">${playerStats.xpToNext} XP to Level ${playerStats.level + 1}</p></div></div>
            <div class="card"><div class="card-content stat-card"><div class="value" style="color:#22c55e;">${playerStats.accuracy}%</div><p class="label">Accuracy</p><p class="subtext">${playerStats.correctDecisions}/${playerStats.totalChallenges} correct</p></div></div>
            <div class="card"><div class="card-content stat-card"><div class="value" style="color:#f97316;">${playerStats.streak}</div><p class="label">Current Streak</p><p class="subtext">Correct decisions in a row</p></div></div>
            <div class="card"><div class="card-content stat-card"><div class="value" style="color:#a855f7;">${playerStats.badges.length}</div><p class="label">Badges Earned</p><p class="subtext">Achievements unlocked</p></div></div>
        `;
    }

    function renderAchievements() {
        const badgesHtml = playerStats.badges.map(badge => `
            <div class="achievement">
                <div class="icon">${badge.icon}</div>
                <div><h4 class="title">${badge.name}</h4><p class="desc">${badge.description}</p></div>
            </div>`).join('');
        achievementsCard.innerHTML = <div class="card-header"><h2 class="card-title">Your Achievements</h2></div><div class="card-content"><div class="achievement-grid">${badgesHtml}</div></div>;
    }
    
    function renderChallenges() {
        challengesListContainer.innerHTML = challenges.map(c => {
            const difficultyClass = c.difficulty === 'Expert' ? 'destructive' : c.difficulty === 'Intermediate' ? 'default' : 'secondary';
            return `
            <div class="card">
                <div class="card-header">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="badge ${difficultyClass}">${c.difficulty}</span>
                        <span class="badge outline">${c.reward}</span>
                    </div>
                    <h3 class="card-title" style="margin-top:0.5rem;">${c.title}</h3>
                    <p class="card-description">${c.description}</p>
                </div>
                <div class="card-content" style="padding-top:0;">
                    <button class="button w-full" ${c.status !== 'available' ? 'disabled' : ''}>
                        ${c.status === 'active' ? 'Continue' : 'Start Challenge'}
                    </button>
                </div>
            </div>`;
        }).join('');
    }

    function renderLeaderboard() {
        const getRankClass = rank => (rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : 'rank-other');
        const leaderboardHtml = leaderboard.map(p => `
            <div class="leaderboard-entry ${p.name === 'You' ? 'is-you' : ''}">
                <div style="display:flex; align-items:center; gap:1rem;">
                    <div class="leaderboard-rank ${getRankClass(p.rank)}">${p.rank}</div>
                    <div style="font-size:1.5rem;">${p.avatar}</div>
                    <div>
                        <h4 style="font-weight:600; margin:0;">${p.name}</h4>
                        <p style="font-size:0.875rem; margin:0; color:#6b7280;">Level ${p.level} • ${p.xp} XP</p>
                    </div>
                </div>
                <span class="badge outline">${p.streak} streak</span>
            </div>`).join('');
        leaderboardCard.innerHTML = <div class="card-header"><h2 class="card-title">Hospital Leaderboard - Chinsurah</h2></div><div class="card-content" style="display:flex; flex-direction:column; gap:0.75rem;">${leaderboardHtml}</div>;
    }
    
    function renderActiveGame() {
        // This is a simplified view. A real app would have more complex state.
        activeContentContainer.innerHTML = `
            <div class="card" style="text-align:center; padding: 2rem;">
                <p>No active challenge</p>
                <button class="button" data-tab="challenges" id="browse-btn">Browse Challenges</button>
            </div>`;
    }

    // --- EVENT LISTENERS & INITIALIZATION ---
    function switchTab(targetTabId) {
        tabContents.forEach(content => content.classList.remove('active'));
        tabTriggers.forEach(trigger => trigger.classList.remove('active'));

        document.getElementById(${targetTabId}-content).classList.add('active');
        document.querySelector([data-tab="${targetTabId}"]).classList.add('active');
    }

    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => switchTab(trigger.dataset.tab));
    });
    
    // Use event delegation for dynamically created buttons
    document.body.addEventListener('click', (event) => {
        if (event.target && event.target.id === 'browse-btn') {
            switchTab(event.target.dataset.tab);
        }
    });

    // --- INITIAL RENDER ---
    renderPlayerStats();
    renderAchievements();
    renderChallenges();
    renderLeaderboard();
    renderActiveGame();
});