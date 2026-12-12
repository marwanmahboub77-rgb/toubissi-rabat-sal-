const map = L.map('map', { zoomControl: false }).setView([34.0050, -6.8350], 12);
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// قاعدة بيانات جميع خطوط ألزا (الرباط - سلا - تمارة)
const allAlsaLines = {
    // --- خطوط الرباط الحضرية (5,5 دراهم) ---
    'L1': { title: 'باب الأحد ⇄ حي الرياض', price: '5,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'أكدال', c: [33.9980, -6.8510] }, { n: 'حي الرياض', c: [33.9610, -6.8680] }] },
    'L2': { title: 'باب الأحد ⇄ يعقوب المنصور (المسيرة)', price: '5,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'العكاري', c: [34.0180, -6.8520] }, { n: 'حي المسيرة', c: [33.9890, -6.8850] }] },
    'L3': { title: 'باب شالة ⇄ اليوسفية / التقدم', price: '5,5', stops: [{ n: 'باب شالة', c: [34.0175, -6.8315] }, { n: 'اليوسفية', c: [33.9950, -6.8280] }, { n: 'حي التقدم', c: [33.9820, -6.8210] }] },
    'L4': { title: 'باب الأحد ⇄ حي الفرح / النهضة', price: '5,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'ديور الجامع', c: [34.0140, -6.8430] }, { n: 'حي النهضة', c: [33.9750, -6.8290] }] },
    'L5': { title: 'باب شالة ⇄ السويسي / أولاد مطاع', price: '5,5', stops: [{ n: 'باب شالة', c: [34.0175, -6.8315] }, { n: 'السويسي', c: [33.9720, -6.8380] }, { n: 'أولاد مطاع', c: [33.9450, -6.8750] }] },
    'L6': { title: 'القامرة ⇄ مستشفى ابن سينا / السويسي', price: '5,5', stops: [{ n: 'القامرة', c: [33.9930, -6.8680] }, { n: 'ابن سينا', c: [33.9810, -6.8520] }, { n: 'السويسي', c: [33.9720, -6.8380] }] },
    'L7': { title: 'باب الأحد ⇄ سلا تابريكت', price: '5,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'قنطرة الحسن الثاني', c: [34.0310, -6.8220] }, { n: 'تابريكت', c: [34.0580, -6.7920] }] },
    'L8': { title: 'القامرة ⇄ حي الفتح / يعقوب المنصور', price: '5,5', stops: [{ n: 'القامرة', c: [33.9930, -6.8680] }, { n: 'المنال', c: [33.9980, -6.8750] }, { n: 'حي الفتح', c: [33.9840, -6.8920] }] },
    'L9': { title: 'القامرة ⇄ حي النهضة / اليوسفية', price: '5,5', stops: [{ n: 'القامرة', c: [33.9930, -6.8680] }, { n: 'أكدال', c: [33.9980, -6.8510] }, { n: 'حي النهضة', c: [33.9750, -6.8290] }] },
    'L10': { title: 'أكدال ⇄ العكاري / المحيط', price: '5,5', stops: [{ n: 'أكدال', c: [33.9980, -6.8520] }, { n: 'الليمون', c: [34.0090, -6.8560] }, { n: 'العكاري', c: [34.0190, -6.8510] }] },
    'L11': { title: 'باب شالة ⇄ العكاري / الكورة', price: '5,5', stops: [{ n: 'باب شالة', c: [34.0175, -6.8315] }, { n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'الكورة', c: [34.0060, -6.8680] }] },
    'L17': { title: 'القامرة ⇄ سلا حي السلام', price: '5,5', stops: [{ n: 'القامرة', c: [33.9930, -6.8680] }, { n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'حي السلام سلا', c: [34.0510, -6.7850] }] },

    // --- خطوط سلا الحضرية (5,5 دراهم) ---
    'L12': { title: 'باب لمريسة ⇄ حي الرحمة سلا', price: '5,5', stops: [{ n: 'باب لمريسة', c: [34.0365, -6.8190] }, { n: 'تابريكت', c: [34.0580, -6.7920] }, { n: 'حي الرحمة', c: [34.0720, -6.7750] }] },
    'L13': { title: 'باب لمريسة ⇄ العيايدة سلا', price: '5,5', stops: [{ n: 'باب لمريسة', c: [34.0365, -6.8190] }, { n: 'بطانة', c: [34.0460, -6.8050] }, { n: 'العيايدة', c: [34.0690, -6.8010] }] },
    'L14': { title: 'سلا المدينة ⇄ سلا الجديدة', price: '5,5', stops: [{ n: 'سلا المدينة', c: [34.0410, -6.8120] }, { n: 'حي السلام', c: [34.0510, -6.7850] }, { n: 'سلا الجديدة', c: [34.0450, -6.7420] }] },
    'L15': { title: 'باب لمريسة ⇄ القرية سلا', price: '5,5', stops: [{ n: 'باب لمريسة', c: [34.0365, -6.8190] }, { n: 'حي الانبعاث', c: [34.0480, -6.7950] }, { n: 'القرية', c: [34.0550, -6.7680] }] },
    'L16': { title: 'باب لمريسة ⇄ سيدي عبد الله', price: '5,5', stops: [{ n: 'باب لمريسة', c: [34.0365, -6.8190] }, { n: 'سلا الجديدة', c: [34.0450, -6.7420] }, { n: 'سيدي عبد الله', c: [34.0620, -6.7250] }] },
    'L18': { title: 'القرية سلا ⇄ حي الرياض الرباط', price: '5,5', stops: [{ n: 'القرية سلا', c: [34.0550, -6.7680] }, { n: 'قنطرة محمد السادس', c: [33.9950, -6.8150] }, { n: 'حي الرياض', c: [33.9610, -6.8680] }] },
    'L19': { title: 'سلا الجديدة ⇄ السويسي / العرفان', price: '5,5', stops: [{ n: 'سلا الجديدة', c: [34.0450, -6.7420] }, { n: 'السويسي', c: [33.9720, -6.8380] }, { n: 'العرفان', c: [33.9840, -6.8620] }] },
    'L21': { title: 'باب الأحد ⇄ مطار الرباط سلا / العيايدة', price: '5,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'تابريكت', c: [34.0580, -6.7920] }, { n: 'مطار الرباط سلا', c: [34.0515, -6.7515] }] },
    'L22': { title: 'باب الأحد ⇄ سيدي الطيبي', price: '6,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'العيايدة', c: [34.0690, -6.8010] }, { n: 'سيدي الطيبي', c: [34.1150, -6.7350] }] },
    'L23': { title: 'باب لمريسة ⇄ بوقنادل', price: '5,5', stops: [{ n: 'باب لمريسة', c: [34.0365, -6.8190] }, { n: 'العيايدة', c: [34.0690, -6.8010] }, { n: 'بوقنادل', c: [34.1250, -6.7380] }] },
    'L24': { title: 'سلا المدينة ⇄ السهول', price: '6,5', stops: [{ n: 'سلا المدينة', c: [34.0410, -6.8120] }, { n: 'سلا الجديدة', c: [34.0450, -6.7420] }, { n: 'السهول', c: [34.0350, -6.6650] }] },
    'L25': { title: 'سلا الجديدة ⇄ العرجات', price: '6,5', stops: [{ n: 'سلا الجديدة', c: [34.0450, -6.7420] }, { n: 'تكنوبوليس', c: [34.0490, -6.7280] }, { n: 'العرجات', c: [34.0150, -6.6850] }] },

    // --- خطوط الرباط - تمارة - الصخيرات (6,5 دراهم) ---
    'L30': { title: 'باب الأحد ⇄ وسط تمارة', price: '6,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'أكدال', c: [33.9980, -6.8510] }, { n: 'الهرهورة', c: [33.9550, -6.8950] }, { n: 'وسط تمارة', c: [33.9267, -6.9122] }] },
    'L31': { title: 'باب الأحد ⇄ تمارة المسيرة 1 و 2', price: '6,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'حي الرياض', c: [33.9610, -6.8680] }, { n: 'المسيرة تمارة', c: [33.9180, -6.9180] }] },
    'L32': { title: 'العرفان / القامرة ⇄ تمارة النصر', price: '6,5', stops: [{ n: 'القامرة', c: [33.9930, -6.8680] }, { n: 'العرفان', c: [33.9840, -6.8620] }, { n: 'تمارة النصر', c: [33.9220, -6.9050] }] },
    'L33': { title: 'باب الأحد ⇄ الهرهورة / الشاطئ', price: '6,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'المحيط', c: [34.0120, -6.8580] }, { n: 'الهرهورة', c: [33.9550, -6.8950] }] },
    'L34': { title: 'القامرة ⇄ عين عودة', price: '6,5', stops: [{ n: 'القامرة', c: [33.9930, -6.8680] }, { n: 'تمارة', c: [33.9267, -6.9122] }, { n: 'عين عودة', c: [33.8120, -6.7920] }] },
    'L35': { title: 'باب الأحد ⇄ الصخيرات', price: '6,5', stops: [{ n: 'باب الأحد', c: [34.0209, -6.8365] }, { n: 'تمارة', c: [33.9267, -6.9122] }, { n: 'عين عتيق', c: [33.8850, -6.9550] }, { n: 'الصخيرات', c: [33.8520, -7.0310] }] },
    'L36': { title: 'وسط تمارة ⇄ عين عودة', price: '5,5', stops: [{ n: 'وسط تمارة', c: [33.9267, -6.9122] }, { n: 'سيدي يحيى زعير', c: [33.8650, -6.8650] }, { n: 'عين عودة', c: [33.8120, -6.7920] }] },
    'L37': { title: 'وسط تمارة ⇄ الصخيرات الشاطئ', price: '5,5', stops: [{ n: 'وسط تمارة', c: [33.9267, -6.9122] }, { n: 'عين عتيق', c: [33.8850, -6.9550] }, { n: 'الصخيرات', c: [33.8520, -7.0310] }] },
    'L38': { title: 'تمارة ⇄ مرس الخير / الصباح', price: '5,5', stops: [{ n: 'وسط تمارة', c: [33.9267, -6.9122] }, { n: 'مرس الخير', c: [33.8950, -6.8980] }, { n: 'جماعة الصباح', c: [33.8350, -6.9650] }] },

    // --- خطوط الترام-بوس (Tram-Bus) ---
    'L201': { title: 'ترام-بوس: محطة سلا ⇄ تكنوبوليس', price: '6,5', stops: [{ n: 'محطة طرام سلا', c: [34.0410, -6.8120] }, { n: 'سلا الجديدة', c: [34.0450, -6.7420] }, { n: 'تكنوبوليس', c: [34.0490, -6.7280] }] },
    'L202': { title: 'ترام-بوس: مدينة العرفان ⇄ تمارة', price: '6,5', stops: [{ n: 'طرام العرفان', c: [33.9840, -6.8620] }, { n: 'حي الرياض', c: [33.9610, -6.8680] }, { n: 'وسط تمارة', c: [33.9267, -6.9122] }] }
};

let activeLine = 'L1';
let routeLine = null;
let busMarker = null;
let stopMarkers = [];
let sharing = false;

const busIcon = L.divIcon({
    html: '<div style="background:#0284c7;color:white;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;border:3px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.4);">🚌</div>',
    className: '', iconSize: [36, 36], iconAnchor: [18, 18]
});

const stopIcon = L.divIcon({
    html: '<div style="background:#ffffff;width:12px;height:12px;border-radius:50%;border:3px solid #0284c7;"></div>',
    className: '', iconSize: [12, 12], iconAnchor: [6, 6]
});

// بناء أزرار جميع الخطوط تلقائياً
const linesBar = document.getElementById('linesBar');
function renderLineButtons(filterText = '') {
    linesBar.innerHTML = '';
    const q = filterText.trim().toLowerCase();
    Object.keys(allAlsaLines).forEach(code => {
        const line = allAlsaLines[code];
        if (!q || code.toLowerCase().includes(q) || line.title.toLowerCase().includes(q)) {
            const btn = document.createElement('button');
            btn.className = 'line-btn' + (code === activeLine ? ' active' : '');
            btn.dataset.line = code;
            btn.innerText = `${code} (${line.title.split('⇄')[1].trim()})`;
            btn.addEventListener('click', () => selectLine(code));
            linesBar.appendChild(btn);
        }
    });
}

document.getElementById('lineSearch').addEventListener('input', (e) => {
    renderLineButtons(e.target.value);
});

function selectLine(code) {
    activeLine = code;
    document.querySelectorAll('.line-btn').forEach(b => b.classList.toggle('active', b.dataset.line === code));

    const info = allAlsaLines[code];
    document.getElementById('lineName').innerText = `الخط ${code}: ${info.title}`;
    document.getElementById('lineMeta').innerText = `الثمن: ${info.price} دراهم • التوقيت: 06:00 - 22:30`;
    document.getElementById('etaVal').innerText = `${Math.floor(Math.random() * 6) + 2} دق`;
    document.getElementById('alertText').innerText = `📢 الخط ${code} خدام دابا، كيدوز من ${info.stops.map(s => s.n).join(' - ')}.`;
    document.getElementById('stopsList').innerHTML = info.stops.map((s, i) => `<span class="stop-tag">${i + 1}. ${s.n}</span>`).join('');

    if (routeLine) map.removeLayer(routeLine);
    if (busMarker) map.removeLayer(busMarker);
    stopMarkers.forEach(m => map.removeLayer(m));
    stopMarkers = [];

    const coords = info.stops.map(s => s.c);
    routeLine = L.polyline(coords, { color: '#0284c7', weight: 5, opacity: 0.85 }).addTo(map);
    map.fitBounds(routeLine.getBounds(), { padding: [45, 45] });

    info.stops.forEach(s => {
        const m = L.marker(s.c, { icon: stopIcon }).addTo(map).bindPopup(`<b>محطة: ${s.n}</b><br>الخط ${code}`);
        stopMarkers.push(m);
    });

    busMarker = L.marker(coords[0], { icon: busIcon }).addTo(map);
}

let step = 0;
setInterval(() => {
    if (sharing) return;
    const coords = allAlsaLines[activeLine].stops.map(s => s.c);
    step = (step + 0.02) % (coords.length - 1);
    const i = Math.floor(step), f = step - i;
    if (busMarker && coords[i + 1]) {
        busMarker.setLatLng([
            coords[i][0] + (coords[i + 1][0] - coords[i][0]) * f,
            coords[i][1] + (coords[i + 1][1] - coords[i][1]) * f
        ]);
    }
}, 1000);

// النوافذ والأزرار
document.getElementById('btnGuide').addEventListener('click', () => document.getElementById('guideModal').style.display = 'flex');
document.getElementById('btnOpenAlert').addEventListener('click', () => document.getElementById('alertModal').style.display = 'flex');
document.getElementById('btnOpenHelp').addEventListener('click', () => document.getElementById('helpModal').style.display = 'flex');

document.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
}));

document.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
    selectLine(b.dataset.goto);
}));

document.querySelectorAll('.alert-choice').forEach(b => b.addEventListener('click', () => {
    document.getElementById('alertText').innerText = b.dataset.msg;
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
}));

document.getElementById('btnPublishHelp').addEventListener('click', () => {
    const line = document.getElementById('helpLineInput').value.trim() || activeLine;
    const msg = document.getElementById('helpMsgInput').value.trim();
    if (msg) {
        document.getElementById('alertText').innerText = `🆘 نداء (${line}): ${msg}`;
        document.getElementById('helpMsgInput').value = '';
    }
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
});

document.getElementById('shareBtn').addEventListener('click', function() {
    if (!sharing) {
        navigator.geolocation.getCurrentPosition(pos => {
            sharing = true;
            this.classList.add('active-share');
            this.innerText = '⏹ إيقاف البث المباشر (راكب دابا)';
            map.setView([pos.coords.latitude, pos.coords.longitude], 15);
            if (busMarker) busMarker.setLatLng([pos.coords.latitude, pos.coords.longitude]);
            document.getElementById('alertText').innerText = `🔴 بث حي ومباشر من راكب داخل طوبيس ${activeLine} الآن!`;
        }, () => alert('عافاك فعل GPS فالتليفون باش تشارك موقع الطوبيس'));
    } else {
        sharing = false;
        this.classList.remove('active-share');
        this.innerText = '📍 أنا راكب دابا (شارك موقع الطوبيس)';
        selectLine(activeLine);
    }
});

renderLineButtons();
selectLine('L1');
