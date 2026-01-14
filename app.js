// Fotky Prahy pro různé denní doby
const praguePhotos = {
    night: {
        images: [
            'https://images.unsplash.com/photo-1541849546-216549ae216d?w=1200',
            'https://images.unsplash.com/photo-1559564484-e48eef1a7a8e?w=1200',
            'https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=1200'
        ],
        caption: 'Praha v noci - Osvětlený Pražský hrad a Karlův most',
        name: 'Noc (22:00 - 5:00)',
        timeRange: [22, 5]
    },
    dawn: {
        images: [
            'https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=1200',
            'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=1200',
            'https://images.unsplash.com/photo-1600694935239-d2c8e2de0c6d?w=1200'
        ],
        caption: 'Praha za úsvitu - První sluneční paprsky nad městem',
        name: 'Úsvit (5:00 - 7:00)',
        timeRange: [5, 7]
    },
    morning: {
        images: [
            'https://images.unsplash.com/photo-1541849546-216549ae216d?w=1200',
            'https://images.unsplash.com/photo-1513805959324-96eb66ca8713?w=1200',
            'https://images.unsplash.com/photo-1600693881605-e430728d2c53?w=1200'
        ],
        caption: 'Praha ráno - Město se probouzí',
        name: 'Ráno (7:00 - 10:00)',
        timeRange: [7, 10]
    },
    noon: {
        images: [
            'https://images.unsplash.com/photo-1592928302636-c83cf1e1c887?w=1200',
            'https://images.unsplash.com/photo-1541849546-216549ae216d?w=1200',
            'https://images.unsplash.com/photo-1600693879858-d1dd4d4d0f16?w=1200'
        ],
        caption: 'Praha o poledni - Jasné slunce nad historickým centrem',
        name: 'Poledne (10:00 - 14:00)',
        timeRange: [10, 14]
    },
    afternoon: {
        images: [
            'https://images.unsplash.com/photo-1598251073358-c5e6c77b0cd8?w=1200',
            'https://images.unsplash.com/photo-1600694935239-d2c8e2de0c6d?w=1200',
            'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=1200'
        ],
        caption: 'Praha odpoledne - Zlaté světlo osvětluje střechy',
        name: 'Odpoledne (14:00 - 18:00)',
        timeRange: [14, 18]
    },
    evening: {
        images: [
            'https://images.unsplash.com/photo-1600693879858-d1dd4d4d0f16?w=1200',
            'https://images.unsplash.com/photo-1541849546-216549ae216d?w=1200',
            'https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=1200'
        ],
        caption: 'Praha večer - Zapadající slunce za Pražským hradem',
        name: 'Večer (18:00 - 20:00)',
        timeRange: [18, 20]
    },
    dusk: {
        images: [
            'https://images.unsplash.com/photo-1559564484-e48eef1a7a8e?w=1200',
            'https://images.unsplash.com/photo-1592928302636-c83cf1e1c887?w=1200',
            'https://images.unsplash.com/photo-1513805959324-96eb66ca8713?w=1200'
        ],
        caption: 'Praha za soumraku - Modra hodinka nad Vltavou',
        name: 'Soumrak (20:00 - 22:00)',
        timeRange: [20, 22]
    }
};

const periods = ['night', 'dawn', 'morning', 'noon', 'afternoon', 'evening', 'dusk'];
let currentPeriodIndex = 0;
let currentImageIndex = 0;

// Zjištění aktuální denní doby podle času
function getCurrentPeriod() {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= 5 && hour < 7) return 'dawn';
    if (hour >= 7 && hour < 10) return 'morning';
    if (hour >= 10 && hour < 14) return 'noon';
    if (hour >= 14 && hour < 18) return 'afternoon';
    if (hour >= 18 && hour < 20) return 'evening';
    if (hour >= 20 && hour < 22) return 'dusk';
    return 'night';
}

// Formátování času
function formatTime(date) {
    return date.toLocaleTimeString('cs-CZ', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Aktualizace živého času
function updateLiveTime() {
    const now = new Date();
    document.getElementById('liveTime').textContent = formatTime(now);
}

// Zobrazení fotky pro danou denní dobu
function displayPeriod(period) {
    const periodData = praguePhotos[period];
    const photo = document.getElementById('currentPhoto');
    const caption = document.getElementById('photoCaption');
    const periodDisplay = document.getElementById('periodDisplay');

    // Náhodný výběr fotky z dostupných pro danou denní dobu
    currentImageIndex = Math.floor(Math.random() * periodData.images.length);

    // Animace přechodu
    photo.style.opacity = '0';

    setTimeout(() => {
        photo.src = periodData.images[currentImageIndex];
        caption.textContent = periodData.caption;
        periodDisplay.textContent = periodData.name;

        // Změna pozadí podle denní doby
        document.body.className = period;

        // Zvýraznění aktivního tlačítka
        document.querySelectorAll('.period-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[onclick="setPeriod('${period}')"]`);
        if (activeBtn) activeBtn.classList.add('active');

        photo.style.opacity = '1';
    }, 300);
}

// Nastavení konkrétní denní doby
function setPeriod(period) {
    currentPeriodIndex = periods.indexOf(period);
    displayPeriod(period);

    // Aktualizace času
    const now = new Date();
    document.getElementById('timeDisplay').textContent =
        `Zobrazená denní doba: ${praguePhotos[period].name}`;
}

// Předchozí denní doba
function previousPeriod() {
    currentPeriodIndex = (currentPeriodIndex - 1 + periods.length) % periods.length;
    displayPeriod(periods[currentPeriodIndex]);
}

// Další denní doba
function nextPeriod() {
    currentPeriodIndex = (currentPeriodIndex + 1) % periods.length;
    displayPeriod(periods[currentPeriodIndex]);
}

// Inicializace aplikace
function init() {
    const currentPeriod = getCurrentPeriod();
    currentPeriodIndex = periods.indexOf(currentPeriod);

    const now = new Date();
    document.getElementById('timeDisplay').textContent =
        `Aktuální čas: ${formatTime(now)}`;

    displayPeriod(currentPeriod);

    // Aktualizace živého času každou sekundu
    setInterval(updateLiveTime, 1000);
    updateLiveTime();

    // Automatická aktualizace denní doby každou minutu
    setInterval(() => {
        const newPeriod = getCurrentPeriod();
        if (newPeriod !== periods[currentPeriodIndex]) {
            currentPeriodIndex = periods.indexOf(newPeriod);
            displayPeriod(newPeriod);
        }
    }, 60000);
}

// Spuštění po načtení stránky
window.addEventListener('DOMContentLoaded', init);
