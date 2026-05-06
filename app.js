// Initial Mock Data
const initialFamilies = [
    { id: 1, name: "The Davis Family", assignedYouth: "Tyler M.", completed: false },
    { id: 2, name: "Sister Jenkins", assignedYouth: "Liam R.", completed: false },
    { id: 3, name: "The Miller Family", assignedYouth: "Tyler M.", completed: false },
    { id: 4, name: "Brother Thompson", assignedYouth: "Sam K.", completed: false }
];

const initialYouth = [
    { name: "Tyler M.", deliveries: 12 },
    { name: "Liam R.", deliveries: 8 },
    { name: "Sam K.", deliveries: 5 },
    { name: "Noah J.", deliveries: 3 }
];

// Load data from Local Storage or use defaults
let families = JSON.parse(localStorage.getItem('appleBlossomFamilies')) || initialFamilies;
let youthStats = JSON.parse(localStorage.getItem('appleBlossomYouth')) || initialYouth;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderDeliveries();
    renderLeaderboard();
});

function saveData() {
    localStorage.setItem('appleBlossomFamilies', JSON.stringify(families));
    localStorage.setItem('appleBlossomYouth', JSON.stringify(youthStats));
}

// Render Deliveries View
function renderDeliveries() {
    const list = document.getElementById('delivery-list');
    list.innerHTML = '';

    families.forEach(family => {
        const li = document.createElement('li');
        li.className = 'card-item';
        li.innerHTML = `
            <div class="info">
                <h3>${family.name}</h3>
                <p>Assigned: ${family.assignedYouth}</p>
            </div>
            <button class="toggle-btn ${family.completed ? 'completed' : ''}" 
                    onclick="toggleDelivery(${family.id}, '${family.assignedYouth}')">
            </button>
        `;
        list.appendChild(li);
    });
}

// Render Participation Leaderboard
function renderLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    list.innerHTML = '';

    // Sort by deliveries descending
    const sortedYouth = [...youthStats].sort((a, b) => b.deliveries - a.deliveries);

    sortedYouth.forEach(youth => {
        const li = document.createElement('li');
        li.className = 'card-item';
        li.innerHTML = `
            <div class="info">
                <h3>${youth.name}</h3>
            </div>
            <span class="badge">${youth.deliveries} deliveries</span>
        `;
        list.appendChild(li);
    });
}

// Mark Delivery as Complete / Incomplete
function toggleDelivery(familyId, assignedYouthName) {
    const family = families.find(f => f.id === familyId);
    const youth = youthStats.find(y => y.name === assignedYouthName);

    if (!family.completed) {
        // Marking as completed
        family.completed = true;
        if (youth) youth.deliveries += 1;
    } else {
        // Unmarking
        family.completed = false;
        if (youth) youth.deliveries = Math.max(0, youth.deliveries - 1);
    }

    saveData();
    renderDeliveries();
    renderLeaderboard();
}

// Reset for a new week
function resetWeek() {
    if(confirm("Are you sure you want to reset all deliveries for the new week? (Participation points will be kept).")) {
        families.forEach(f => f.completed = false);
        saveData();
        renderDeliveries();
    }
}

// Tab Switching Logic
function switchTab(tabId) {
    // Update active button
    document.querySelectorAll('.segment').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === tabId.toLowerCase()) {
            btn.classList.add('active');
        }
    });

    // Update active view
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(`${tabId}-view`).classList.add('active');
}