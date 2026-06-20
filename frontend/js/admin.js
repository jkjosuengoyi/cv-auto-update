// Configuration
let API_KEY = localStorage.getItem('cv_api_key') || '';

const apiKeyInput = document.getElementById('apiKey');
const saveApiKeyBtn = document.getElementById('saveApiKey');
const editorDiv = document.getElementById('editor');
const saveBtn = document.getElementById('saveBtn');
const viewBtn = document.getElementById('viewBtn');
const messageDiv = document.getElementById('message');

// Sauvegarder la clé API
saveApiKeyBtn.addEventListener('click', () => {
    API_KEY = apiKeyInput.value;
    localStorage.setItem('cv_api_key', API_KEY);
    showMessage('Clé API sauvegardée', 'success');
    editorDiv.style.display = 'block';
    loadCVData();
});

// Charger les données
async function loadCVData() {
    try {
        const response = await fetch('/api/cv/latest');
        if (response.status === 404) {
            showMessage('Aucun CV trouvé', 'info');
            return;
        }
        const result = await response.json();
        if (result.success && result.data) {
            const data = result.data;
            document.getElementById('fullName').value = data.full_name || '';
            document.getElementById('title').value = data.title || '';
            document.getElementById('contact').value = data.contact ? JSON.stringify(data.contact, null, 2) : '';
            document.getElementById('languages').value = data.languages ? JSON.stringify(data.languages, null, 2) : '';
            document.getElementById('expertise').value = data.expertise ? JSON.stringify(data.expertise, null, 2) : '';
            document.getElementById('experience').value = data.experience ? JSON.stringify(data.experience, null, 2) : '';
            document.getElementById('projects').value = data.projects ? JSON.stringify(data.projects, null, 2) : '';
            document.getElementById('education').value = data.education ? JSON.stringify(data.education, null, 2) : '';
            document.getElementById('skills').value = data.skills ? JSON.stringify(data.skills, null, 2) : '';
        }
    } catch (error) {
        console.error('Erreur:', error);
    }
}

// Sauvegarder
saveBtn.addEventListener('click', async () => {
    if (!API_KEY) {
        showMessage('Veuillez sauvegarder votre clé API', 'error');
        return;
    }
    try {
        const cvData = {
            full_name: document.getElementById('fullName').value,
            title: document.getElementById('title').value,
            contact: document.getElementById('contact').value ? JSON.parse(document.getElementById('contact').value) : null,
            languages: document.getElementById('languages').value ? JSON.parse(document.getElementById('languages').value) : [],
            expertise: document.getElementById('expertise').value ? JSON.parse(document.getElementById('expertise').value) : [],
            experience: document.getElementById('experience').value ? JSON.parse(document.getElementById('experience').value) : [],
            projects: document.getElementById('projects').value ? JSON.parse(document.getElementById('projects').value) : [],
            education: document.getElementById('education').value ? JSON.parse(document.getElementById('education').value) : [],
            skills: document.getElementById('skills').value ? JSON.parse(document.getElementById('skills').value) : []
        };
        const response = await fetch('/api/cv/update', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': API_KEY },
            body: JSON.stringify(cvData)
        });
        const result = await response.json();
        if (result.success) {
            showMessage(result.message, 'success');
        } else {
            showMessage('Erreur: ' + result.message, 'error');
        }
    } catch (error) {
        showMessage('Erreur: ' + error.message, 'error');
    }
});

// Voir le CV
viewBtn.addEventListener('click', () => {
    window.open('/', '_blank');
});

function showMessage(msg, type) {
    messageDiv.textContent = msg;
    messageDiv.className = type;
    messageDiv.style.display = 'block';
    setTimeout(() => { messageDiv.style.display = 'none'; }, 3000);
}

if (API_KEY) {
    apiKeyInput.value = API_KEY;
    editorDiv.style.display = 'block';
    loadCVData();
}
