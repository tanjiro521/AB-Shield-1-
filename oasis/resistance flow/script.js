document.addEventListener('DOMContentLoaded', () => {

    // --- DATA (Same as in the React code) ---
    const hospitalLayout = {
        floor: 'Floor 3 - ICU & Emergency',
        wards: [
            { id: 'icu1', name: 'ICU Ward 1', x: 20, y: 30, patients: 12, infected: 3, status: 'critical' },
            { id: 'icu2', name: 'ICU Ward 2', x: 60, y: 30, patients: 8, infected: 1, status: 'warning' },
            { id: 'emergency', name: 'Emergency Dept', x: 40, y: 70, patients: 25, infected: 0, status: 'safe' }
        ]
    };

    // --- RENDER THE MAP ---
    function renderMap() {
        const mapArea = document.querySelector('.map-area');
        mapArea.innerHTML = ''; // Clear previous map if any

        hospitalLayout.wards.forEach(ward => {
            // Create the main ward container
            const wardDiv = document.createElement('div');
            wardDiv.className = 'ward';
            wardDiv.style.left = `${ward.x}%`;
            wardDiv.style.top = `${ward.y}%`;

            // Create the colored circle
            const circleDiv = document.createElement('div');
            circleDiv.className = `ward-circle status-${ward.status}`;
            circleDiv.textContent = ward.infected;

            // Create the label
            const labelDiv = document.createElement('div');
            labelDiv.className = 'ward-label';
            labelDiv.textContent = ward.name;

            // Put them all together
            wardDiv.appendChild(circleDiv);
            wardDiv.appendChild(labelDiv);
            mapArea.appendChild(wardDiv);
        });
    }

    // --- HANDLE TAB SWITCHING ---
    const tabs = document.querySelectorAll('.tabs-trigger');
    const contents = document.querySelectorAll('.tabs-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.tab;

            // Remove 'active' from all tabs and content
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Add 'active' to the clicked tab and its content
            tab.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- INITIALIZE THE PAGE ---
    renderMap();
});