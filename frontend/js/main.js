console.log('🚀 CV Auto-Update - Nouveau design');

async function loadCV() {
    try {
        const response = await fetch('/api/cv/latest');
        const result = await response.json();
        
        if (!result.success || !result.data) {
            document.getElementById('fullName').textContent = 'Chargement...';
            document.getElementById('title').textContent = '';
            return;
        }
        
        const data = result.data;
        console.log('✅ CV chargé:', data.full_name);
        
        // Header
        document.getElementById('fullName').textContent = data.full_name || 'CV';
        document.getElementById('title').textContent = data.title || '';
        
        // Contact
        if (data.contact) {
            let html = '';
            const icons = {
                email: '✉️',
                phone: '📱',
                location: '📍',
                github: '🐙'
            };
            for (const [key, value] of Object.entries(data.contact)) {
                const icon = icons[key] || '•';
                let displayValue = value;
                if (key === 'email') {
                    displayValue = `<a href="mailto:${value}">${value}</a>`;
                } else if (key === 'github') {
                    displayValue = `<a href="https://${value}" target="_blank">${value}</a>`;
                }
                html += `<div class="contact-item"><span class="icon">${icon}</span> ${displayValue}</div>`;
            }
            document.getElementById('contact').innerHTML = html;
        }
        
        // Langues
        if (data.languages && data.languages.length) {
            let html = '';
            data.languages.forEach(lang => {
                html += `<div class="lang-item"><span>${lang.name}</span><span class="level">${lang.level}</span></div>`;
            });
            document.getElementById('languages').innerHTML = html;
        }
        
        // Expertise
        if (data.expertise && data.expertise.length) {
            let html = '<div class="tags">';
            data.expertise.forEach(item => {
                html += `<span class="tag">${item}</span>`;
            });
            html += '</div>';
            document.getElementById('expertise').innerHTML = html;
        }
        
        // Compétences
        if (data.skills && data.skills.length) {
            let html = '<div class="tags">';
            data.skills.forEach(skill => {
                html += `<span class="tag skill">${skill}</span>`;
            });
            html += '</div>';
            document.getElementById('skills').innerHTML = html;
        }
        
        // Expériences
        if (data.experience && data.experience.length) {
            let html = '';
            data.experience.forEach(exp => {
                html += `<div class="exp-item">
                    <h3>${exp.title}</h3>
                    <div class="company">${exp.company}</div>
                    <div class="period">${exp.period}</div>
                    <ul class="missions">`;
                if (exp.missions && Array.isArray(exp.missions)) {
                    exp.missions.forEach(m => {
                        html += `<li>${m}</li>`;
                    });
                }
                html += `</ul></div>`;
            });
            document.getElementById('experience').innerHTML = html;
        }
        
        // Projets
        if (data.projects && data.projects.length) {
            let html = '';
            data.projects.forEach(proj => {
                html += `<div class="project-item">
                    <h3>${proj.name}</h3>
                    <div class="tech">${proj.tech || ''}</div>
                    <p>${proj.description || ''}</p>`;
                if (proj.link) {
                    html += `<a href="https://${proj.link}" target="_blank">🔗 Voir le projet</a>`;
                }
                html += `</div>`;
            });
            document.getElementById('projects').innerHTML = html;
        }
        
        // Formations
        if (data.education && data.education.length) {
            let html = '';
            data.education.forEach(edu => {
                html += `<div class="edu-item">
                    <h3>${edu.degree}</h3>
                    <div class="institution">${edu.institution}</div>
                    <div class="year">${edu.year}</div>
                </div>`;
            });
            document.getElementById('education').innerHTML = html;
        }
        
        // Gestion de la photo
        const img = document.getElementById('profilePhoto');
        const placeholder = document.getElementById('photoPlaceholder');
        if (img) {
            img.onerror = function() {
                this.style.display = 'none';
                if (placeholder) placeholder.style.display = 'flex';
            };
            img.onload = function() {
                this.style.display = 'block';
                if (placeholder) placeholder.style.display = 'none';
            };
        }
        
    } catch (error) {
        console.error('❌ Erreur:', error);
    }
}

loadCV();
