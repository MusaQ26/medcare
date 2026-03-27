/* ============================================
   MediCore — App JavaScript (Part 1: Data & Init)
   ============================================ */

// Symptom Database
const symptomDB = {
    head: ['Headache', 'Dizziness', 'Blurred vision', 'Migraine', 'Fatigue', 'Confusion', 'Memory issues'],
    chest: ['Chest pain', 'Shortness of breath', 'Palpitations', 'Coughing', 'Wheezing', 'Chest tightness'],
    stomach: ['Nausea', 'Vomiting', 'Abdominal pain', 'Bloating', 'Diarrhea', 'Loss of appetite', 'Heartburn'],
    throat: ['Sore throat', 'Difficulty swallowing', 'Hoarseness', 'Swollen glands', 'Dry cough', 'Runny nose'],
    skin: ['Rash', 'Itching', 'Redness', 'Swelling', 'Bruising', 'Dry skin', 'Hives'],
    joints: ['Joint pain', 'Stiffness', 'Swelling', 'Reduced range', 'Cracking sounds', 'Muscle ache'],
    back: ['Lower back pain', 'Upper back pain', 'Sciatica', 'Muscle spasm', 'Numbness', 'Tingling'],
    general: ['Fever', 'Chills', 'Fatigue', 'Weight loss', 'Night sweats', 'Weakness', 'Insomnia']
};

const conditionDB = [
    { name: 'Common Cold', symptoms: ['Sore throat','Runny nose','Coughing','Fever','Fatigue','Headache','Dry cough'], severity: 'low', match: 'Low Risk',
      desc: 'A viral infection of the upper respiratory tract. Usually resolves within 7-10 days.',
      actions: ['Rest & fluids','OTC medications','Monitor temperature'] },
    { name: 'Influenza (Flu)', symptoms: ['Fever','Chills','Fatigue','Headache','Muscle ache','Coughing','Sore throat','Weakness'], severity: 'medium', match: 'Moderate',
      desc: 'A contagious respiratory illness caused by influenza viruses. Can cause mild to severe illness.',
      actions: ['See doctor','Antiviral medication','Bed rest','Stay hydrated'] },
    { name: 'Migraine', symptoms: ['Migraine','Headache','Nausea','Blurred vision','Dizziness','Sensitivity'], severity: 'medium', match: 'Moderate',
      desc: 'A neurological condition causing intense, debilitating headaches, often with nausea and light sensitivity.',
      actions: ['Dark quiet room','Prescribed medication','Avoid triggers'] },
    { name: 'Gastroenteritis', symptoms: ['Nausea','Vomiting','Diarrhea','Abdominal pain','Fever','Bloating','Loss of appetite'], severity: 'medium', match: 'Moderate',
      desc: 'Inflammation of the stomach and intestines, typically from viral or bacterial infection.',
      actions: ['Oral rehydration','BRAT diet','Seek care if severe'] },
    { name: 'Hypertension Warning', symptoms: ['Headache','Dizziness','Chest pain','Blurred vision','Shortness of breath','Palpitations'], severity: 'high', match: 'High Risk',
      desc: 'Consistently high blood pressure that can lead to serious health complications if not managed.',
      actions: ['Seek immediate care','Monitor BP','Reduce sodium','Exercise'] },
    { name: 'Allergic Reaction', symptoms: ['Rash','Itching','Hives','Swelling','Runny nose','Wheezing','Redness'], severity: 'medium', match: 'Moderate',
      desc: 'An immune system response to substances that are typically harmless to most people.',
      actions: ['Antihistamines','Avoid allergen','Seek emergency care if severe'] },
    { name: 'Musculoskeletal Strain', symptoms: ['Lower back pain','Upper back pain','Muscle spasm','Joint pain','Stiffness','Muscle ache'], severity: 'low', match: 'Low Risk',
      desc: 'Overstretching or tearing of muscles or tendons, usually from overuse or improper movement.',
      actions: ['Rest','Ice/heat therapy','OTC pain relief','Gentle stretching'] },
    { name: 'Anxiety/Stress', symptoms: ['Palpitations','Chest tightness','Insomnia','Fatigue','Shortness of breath','Dizziness','Weakness','Headache'], severity: 'low', match: 'Low Risk',
      desc: 'Physical manifestations of anxiety and chronic stress that can mimic other conditions.',
      actions: ['Deep breathing','Exercise','Therapy','Stress management'] },
    { name: 'Pneumonia', symptoms: ['Fever','Coughing','Chest pain','Shortness of breath','Fatigue','Chills','Wheezing'], severity: 'high', match: 'High Risk',
      desc: 'An infection that inflames air sacs in one or both lungs. Can be life-threatening.',
      actions: ['See doctor immediately','Chest X-ray','Antibiotics','Rest'] },
    { name: 'Arthritis', symptoms: ['Joint pain','Stiffness','Swelling','Reduced range','Cracking sounds','Fatigue'], severity: 'medium', match: 'Moderate',
      desc: 'Inflammation of one or more joints, causing pain and stiffness that can worsen with age.',
      actions: ['Anti-inflammatory meds','Physical therapy','Joint protection','Exercise'] }
];

const doctors = [
    { id:1, name:'Dr. Sarah Mitchell', specialty:'General Medicine', specialtyKey:'general', status:'online', rating:4.9, exp:'12 years', avatar:'doctor_female.png',
      greeting:'Hello! I\'m Dr. Mitchell. How can I help you today? Please describe your symptoms or concerns.' },
    { id:2, name:'Dr. James Rodriguez', specialty:'Cardiology', specialtyKey:'cardiology', status:'online', rating:4.8, exp:'18 years', avatar:'doctor_male.png',
      greeting:'Welcome! I\'m Dr. Rodriguez, a cardiologist. Please share what brings you to the consultation today.' },
    { id:3, name:'Dr. Emily Chen', specialty:'Dermatology', specialtyKey:'dermatology', status:'busy', rating:4.9, exp:'10 years', avatar:'doctor_female.png',
      greeting:'Hi there! I\'m Dr. Chen, a dermatologist. Share your skin concerns and I\'ll do my best to help.' },
    { id:4, name:'Dr. Michael Park', specialty:'Neurology', specialtyKey:'neurology', status:'online', rating:4.7, exp:'15 years', avatar:'doctor_male.png',
      greeting:'Hello! I\'m Dr. Park, a neurologist. Let me know what neurological symptoms you\'re experiencing.' },
    { id:5, name:'Dr. Aisha Patel', specialty:'General Medicine', specialtyKey:'general', status:'online', rating:4.8, exp:'8 years', avatar:'doctor_female.png',
      greeting:'Welcome! I\'m Dr. Patel. Tell me about your health concerns and I\'ll guide you through.' },
    { id:6, name:'Dr. Robert Kim', specialty:'Cardiology', specialtyKey:'cardiology', status:'offline', rating:4.6, exp:'20 years', avatar:'doctor_male.png',
      greeting:'Hello! I\'m Dr. Kim. I specialize in heart and cardiovascular health. How may I assist you?' }
];

const hospitals = [
    { name:'City General Hospital', type:'hospital', typeLabel:'Hospital', address:'123 Medical Center Blvd', distance:'0.8 km', rating:4.5, emergency:true, lat:0, lng:0 },
    { name:'St. Mary\'s Medical Center', type:'hospital', typeLabel:'Hospital', address:'456 Healthcare Ave', distance:'1.2 km', rating:4.7, emergency:true, lat:0, lng:0 },
    { name:'QuickCare Clinic', type:'clinic', typeLabel:'Clinic', address:'789 Wellness Street', distance:'0.5 km', rating:4.3, emergency:false, lat:0, lng:0 },
    { name:'Emergency Care Center', type:'emergency', typeLabel:'Emergency', address:'321 Urgent Care Rd', distance:'1.5 km', rating:4.8, emergency:true, lat:0, lng:0 },
    { name:'Family Health Clinic', type:'clinic', typeLabel:'Clinic', address:'654 Community Dr', distance:'2.1 km', rating:4.4, emergency:false, lat:0, lng:0 },
    { name:'Metro Heart Hospital', type:'hospital', typeLabel:'Hospital', address:'987 Cardiac Lane', distance:'3.0 km', rating:4.9, emergency:true, lat:0, lng:0 }
];

const doctorResponses = [
    "I understand your concern. Based on what you're describing, I'd recommend we explore this further. Can you tell me how long you've been experiencing these symptoms?",
    "Thank you for sharing that. It's important to monitor these symptoms closely. Have you noticed any changes in your daily routine or diet recently?",
    "I see. This is something we should take seriously but not panic about. I'd suggest scheduling an in-person visit for a thorough examination.",
    "That's helpful information. In the meantime, make sure you're staying well-hydrated and getting adequate rest. Would you like me to explain what might be causing this?",
    "Based on your description, there are a few possibilities we should consider. Let me ask you a few more questions to narrow things down.",
    "I appreciate you being thorough with your description. This helps me provide better guidance. Have you taken any medication for these symptoms?",
    "I'd recommend keeping a symptom diary for the next few days. Note the time, severity, and any triggers you notice. This will be very valuable for diagnosis.",
    "Your symptoms could be related to several conditions. To be safe, I recommend getting some basic blood work done. I can order those tests for you."
];

// State
let selectedSymptoms = [];
let activeBodyPart = null;
let currentDoctor = null;
let chatHistory = {};
let map = null;
let responseIndex = 0;
/* ============================================
   MediCore — App JavaScript (Part 2: UI Logic)
   ============================================ */

// Particles Background
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles = [];
    for (let i = 0; i < 60; i++) {
        particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3, r: Math.random()*2+0.5, o: Math.random()*0.3+0.1 });
    }
    function animate() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if(p.x<0) p.x=canvas.width; if(p.x>canvas.width) p.x=0;
            if(p.y<0) p.y=canvas.height; if(p.y>canvas.height) p.y=0;
            ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
            ctx.fillStyle=`rgba(16,185,129,${p.o})`; ctx.fill();
        });
        // Draw connections
        for(let i=0;i<particles.length;i++){
            for(let j=i+1;j<particles.length;j++){
                const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
                const dist=Math.sqrt(dx*dx+dy*dy);
                if(dist<150){
                    ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y);
                    ctx.lineTo(particles[j].x,particles[j].y);
                    ctx.strokeStyle=`rgba(16,185,129,${0.08*(1-dist/150)})`;
                    ctx.lineWidth=0.5; ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
    window.addEventListener('resize',()=>{ canvas.width=window.innerWidth; canvas.height=window.innerHeight; });
}

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const links = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(s => { if(window.scrollY >= s.offsetTop - 200) current = s.id; });
        links.forEach(l => { l.classList.toggle('active', l.dataset.section === current); });
    });
    // Mobile toggle
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    links.forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Counter animation
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                let current = 0;
                const step = target / 60;
                const timer = setInterval(() => {
                    current += step;
                    if(current >= target) { current = target; clearInterval(timer); }
                    el.textContent = Math.floor(current).toLocaleString();
                }, 25);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}

// Symptom Checker
function initSymptomChecker() {
    const bodyBtns = document.querySelectorAll('.body-part-btn');
    const tagsContainer = document.getElementById('symptomTags');
    const selectedContainer = document.getElementById('selectedSymptomsContainer');
    const selectedTagsEl = document.getElementById('selectedTags');
    const analyzeBtn = document.getElementById('analyzeBtn');

    function showSymptoms(part) {
        const symptoms = symptomDB[part] || [];
        tagsContainer.innerHTML = symptoms.map(s =>
            `<span class="symptom-tag${selectedSymptoms.includes(s)?' selected':''}" data-symptom="${s}">${s}</span>`
        ).join('');
        tagsContainer.querySelectorAll('.symptom-tag').forEach(tag => {
            tag.addEventListener('click', () => toggleSymptom(tag.dataset.symptom));
        });
    }

    function toggleSymptom(symptom) {
        const idx = selectedSymptoms.indexOf(symptom);
        if(idx > -1) selectedSymptoms.splice(idx, 1);
        else selectedSymptoms.push(symptom);
        updateUI();
    }

    function updateUI() {
        // Update tag highlights
        document.querySelectorAll('.symptom-tag').forEach(tag => {
            tag.classList.toggle('selected', selectedSymptoms.includes(tag.dataset.symptom));
        });
        // Update selected display
        if(selectedSymptoms.length > 0) {
            selectedContainer.style.display = 'block';
            selectedTagsEl.innerHTML = selectedSymptoms.map(s =>
                `<span class="selected-tag">${s}<span class="remove-tag" data-symptom="${s}"><i class="fas fa-times"></i></span></span>`
            ).join('');
            selectedTagsEl.querySelectorAll('.remove-tag').forEach(btn => {
                btn.addEventListener('click', (e) => { e.stopPropagation(); toggleSymptom(btn.dataset.symptom); });
            });
        } else {
            selectedContainer.style.display = 'none';
        }
    }

    bodyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            bodyBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeBodyPart = btn.dataset.part;
            showSymptoms(activeBodyPart);
        });
    });

    // Default show general symptoms
    showSymptoms('general');
    document.querySelector('[data-part="general"]').classList.add('active');

    analyzeBtn.addEventListener('click', analyzeSymptoms);
}

function analyzeSymptoms() {
    if(selectedSymptoms.length === 0) {
        alert('Please select at least one symptom before analyzing.');
        return;
    }
    const resultsContent = document.getElementById('resultsContent');
    const placeholder = document.querySelector('.results-placeholder');

    // Show loading
    placeholder.style.display = 'none';
    resultsContent.style.display = 'block';
    resultsContent.innerHTML = '<div class="loading-analysis"><div class="loading-spinner"></div><p>AI is analyzing your symptoms...</p></div>';

    setTimeout(() => {
        // Match conditions
        const matches = conditionDB.map(condition => {
            const matched = condition.symptoms.filter(s => selectedSymptoms.includes(s));
            return { ...condition, matchCount: matched.length, matchPercent: Math.round((matched.length / selectedSymptoms.length) * 100) };
        }).filter(c => c.matchCount > 0).sort((a,b) => b.matchCount - a.matchCount).slice(0, 3);

        if(matches.length === 0) {
            matches.push({ name: 'No specific match found', severity: 'low', match: 'Uncertain',
                desc: 'Our AI could not find a strong match for your symptoms. We recommend consulting a doctor for a proper diagnosis.',
                actions: ['Consult a doctor', 'Monitor symptoms'], matchPercent: 0 });
        }

        const overallSeverity = matches[0].severity;
        const severityPercent = overallSeverity === 'high' ? 85 : overallSeverity === 'medium' ? 55 : 25;

        let html = `<div class="result-header"><i class="fas fa-robot"></i><h3>AI Analysis Results</h3></div>`;

        matches.forEach(m => {
            const matchClass = m.severity === 'high' ? 'match-high' : m.severity === 'medium' ? 'match-medium' : 'match-low';
            html += `<div class="condition-card">
                <div class="condition-header">
                    <span class="condition-name">${m.name}</span>
                    <span class="condition-match ${matchClass}">${m.match}</span>
                </div>
                <p class="condition-desc">${m.desc}</p>
                <div class="condition-actions">${m.actions.map(a=>`<span class="action-tag">${a}</span>`).join('')}</div>
            </div>`;
        });

        html += `<div class="severity-bar">
            <div class="severity-label"><span>Overall Severity</span><span>${overallSeverity.charAt(0).toUpperCase()+overallSeverity.slice(1)}</span></div>
            <div class="severity-track"><div class="severity-fill severity-${overallSeverity}" style="width:0%"></div></div>
        </div>`;
        html += `<div class="result-disclaimer"><i class="fas fa-exclamation-triangle"></i><span>This is an AI-generated preliminary analysis and should not replace professional medical advice. Please consult a healthcare provider for diagnosis.</span></div>`;

        resultsContent.innerHTML = html;
        // Animate severity bar
        setTimeout(() => { document.querySelector('.severity-fill').style.width = severityPercent + '%'; }, 100);
    }, 2000);
}

// Hospital Finder
function initHospitalFinder() {
    const defaultLat = 40.7128, defaultLng = -74.0060;
    map = L.map('map', { zoomControl: false }).setView([defaultLat, defaultLng], 14);
    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO', maxZoom: 19
    }).addTo(map);

    function placeHospitals(centerLat, centerLng) {
        map.eachLayer(l => { if(l instanceof L.Marker) map.removeLayer(l); });
        hospitals.forEach((h, i) => {
            const angle = (i / hospitals.length) * Math.PI * 2;
            const dist = 0.005 + Math.random() * 0.01;
            h.lat = centerLat + Math.cos(angle) * dist;
            h.lng = centerLng + Math.sin(angle) * dist;
            const icon = L.divIcon({ className:'custom-marker', html:`<div style="width:30px;height:30px;background:${h.type==='emergency'?'#ef4444':h.type==='hospital'?'#059669':'#8b5cf6'};border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid rgba(255,255,255,0.5);box-shadow:0 2px 10px rgba(0,0,0,0.2)"><i class="fas fa-${h.type==='emergency'?'ambulance':'hospital'}" style="color:white;font-size:12px"></i></div>`, iconSize:[30,30], iconAnchor:[15,15] });
            L.marker([h.lat, h.lng], {icon}).addTo(map)
                .bindPopup(`<div class="popup-content"><h4>${h.name}</h4><p>${h.address}</p><span class="popup-btn">Get Directions</span></div>`, {className:'custom-popup'});
        });
        // User marker
        const userIcon = L.divIcon({ className:'user-marker', html:'<div style="width:16px;height:16px;background:#10b981;border-radius:50%;border:3px solid rgba(16,185,129,0.3);box-shadow:0 0 15px rgba(16,185,129,0.5)"></div>', iconSize:[16,16], iconAnchor:[8,8] });
        L.marker([centerLat, centerLng], {icon: userIcon}).addTo(map);
    }

    placeHospitals(defaultLat, defaultLng);
    renderHospitalCards();

    document.getElementById('locateMeBtn').addEventListener('click', () => {
        if(navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(pos => {
                const {latitude, longitude} = pos.coords;
                map.setView([latitude, longitude], 14);
                placeHospitals(latitude, longitude);
            }, () => alert('Unable to get location. Using default.'));
        }
    });

    document.getElementById('hospitalSearch').addEventListener('input', (e) => {
        renderHospitalCards(e.target.value);
    });
}

function renderHospitalCards(filter = '') {
    const container = document.getElementById('hospitalCards');
    const filtered = hospitals.filter(h => h.name.toLowerCase().includes(filter.toLowerCase()));
    container.innerHTML = filtered.map((h, i) => `
        <div class="hospital-card" onclick="if(map){map.setView([${h.lat||40.7128},${h.lng||-74.006}],16)}">
            <div class="hospital-card-header">
                <span class="hospital-name">${h.name}</span>
                <span class="hospital-type type-${h.type}">${h.typeLabel}</span>
            </div>
            <div class="hospital-address"><i class="fas fa-map-marker-alt"></i> ${h.address}</div>
            <div class="hospital-meta">
                <span class="stars"><i class="fas fa-star"></i> ${h.rating}</span>
                <span><i class="fas fa-route"></i> ${h.distance}</span>
                ${h.emergency?'<span style="color:#10b981"><i class="fas fa-check-circle"></i> ER</span>':''}
            </div>
        </div>
    `).join('');
}
/* ============================================
   MediCore — App JavaScript (Part 3: Chat & Init)
   ============================================ */

// Doctor Chat
function initDoctorChat() {
    const doctorCardsEl = document.getElementById('doctorCards');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderDoctors(specialty = 'all') {
        const filtered = specialty === 'all' ? doctors : doctors.filter(d => d.specialtyKey === specialty);
        doctorCardsEl.innerHTML = filtered.map(d => `
            <div class="doctor-card${currentDoctor && currentDoctor.id===d.id?' active':''}" data-id="${d.id}">
                <img src="${d.avatar}" alt="${d.name}" class="doctor-avatar">
                <div class="doctor-info">
                    <h4>${d.name}</h4>
                    <div class="doctor-specialty">${d.specialty} · ${d.exp}</div>
                    <div class="doctor-status">
                        <span class="status-dot ${d.status}"></span>
                        ${d.status.charAt(0).toUpperCase()+d.status.slice(1)}
                        <span class="doctor-rating" style="margin-left:auto"><i class="fas fa-star"></i> ${d.rating}</span>
                    </div>
                </div>
            </div>
        `).join('');

        doctorCardsEl.querySelectorAll('.doctor-card').forEach(card => {
            card.addEventListener('click', () => {
                const doc = doctors.find(d => d.id === parseInt(card.dataset.id));
                if(doc) openChat(doc);
                doctorCardsEl.querySelectorAll('.doctor-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderDoctors(btn.dataset.specialty);
        });
    });

    renderDoctors();

    // Chat input
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');

    function sendMessage() {
        const text = chatInput.value.trim();
        if(!text || !currentDoctor) return;
        addMessage(text, 'sent');
        chatInput.value = '';

        // Show typing indicator
        const messagesEl = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message message-received';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `<img src="${currentDoctor.avatar}" class="message-avatar" alt="Doctor"><div><div class="typing-indicator"><span></span><span></span><span></span></div></div>`;
        messagesEl.appendChild(typingDiv);
        messagesEl.scrollTop = messagesEl.scrollHeight;

        // Simulate doctor response
        setTimeout(() => {
            const typing = document.getElementById('typing-indicator');
            if(typing) typing.remove();
            const response = doctorResponses[responseIndex % doctorResponses.length];
            responseIndex++;
            addMessage(response, 'received');
        }, 1500 + Math.random() * 1500);
    }

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') sendMessage(); });
}

function openChat(doctor) {
    currentDoctor = doctor;
    document.getElementById('chatPlaceholder').style.display = 'none';
    document.getElementById('chatActive').style.display = 'flex';

    // Set header
    document.getElementById('chatHeader').innerHTML = `
        <img src="${doctor.avatar}" alt="${doctor.name}">
        <div class="chat-header-info">
            <h4>${doctor.name}</h4>
            <span>${doctor.specialty} · Online</span>
        </div>
        <div class="chat-header-actions">
            <button aria-label="Video call"><i class="fas fa-video"></i></button>
            <button aria-label="Phone call"><i class="fas fa-phone"></i></button>
        </div>`;

    // Load or init chat history
    const messagesEl = document.getElementById('chatMessages');
    if(!chatHistory[doctor.id]) {
        chatHistory[doctor.id] = [];
        messagesEl.innerHTML = '';
        // Doctor greeting
        setTimeout(() => addMessage(doctor.greeting, 'received'), 500);
    } else {
        messagesEl.innerHTML = '';
        chatHistory[doctor.id].forEach(msg => {
            addMessageDirect(msg.text, msg.type, msg.time);
        });
    }
}

function addMessage(text, type) {
    if(!currentDoctor) return;
    const time = new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
    chatHistory[currentDoctor.id] = chatHistory[currentDoctor.id] || [];
    chatHistory[currentDoctor.id].push({text, type, time});
    addMessageDirect(text, type, time);
}

function addMessageDirect(text, type, time) {
    const messagesEl = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = `message message-${type}`;
    if(type === 'received') {
        div.innerHTML = `<img src="${currentDoctor.avatar}" class="message-avatar" alt="Doctor"><div><div class="message-bubble">${text}</div><div class="message-time">${time}</div></div>`;
    } else {
        div.innerHTML = `<div><div class="message-bubble">${text}</div><div class="message-time">${time}</div></div>`;
    }
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initCounters();
    initSymptomChecker();
    initHospitalFinder();
    initDoctorChat();
    initSmoothScroll();
});
