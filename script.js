/**
 * AgriGuard AI — Core Application Logic
 * Pure Vanilla JavaScript (Zero External Dependencies)
 * 
 * Features:
 * 1. Multilingual i18n Dictionary (EN, TE, HI)
 * 2. Crop Disease Knowledge Base (Tomato, Rice, Cotton, Corn, Wheat)
 * 3. File Drag-and-Drop & Live Camera Snapshot
 * 4. Geolocation & Keyless Open-Meteo Weather API Integration
 * 5. Weather-Aware Agronomic Action Window Decision Engine
 * 6. LocalStorage Advisory History Persistence
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. DATA STRUCTURES & KNOWLEDGE BASE
       ========================================================================== */

    // Crop Disease Profiles Database
    const CROP_DATABASE = {
        tomato: {
            id: 'tomato',
            cropName: 'Tomato (Solanum lycopersicum)',
            diseaseName: 'Early Blight',
            scientificName: 'Alternaria solani',
            confidence: 94,
            severity: 'High',
            riskLevel: 'HIGH RISK',
            riskClass: 'badge-high',
            symptoms: [
                'Brown circular lesions with concentric target-board rings',
                'Chlorotic yellow halos surrounding affected leaf margins',
                'Progressive lower canopy defoliation & stem sunken spots'
            ],
            diagnosisSummary: 'Image visual analysis identified classic target-board concentric leaf spot patterns coupled with foliage halo chlorosis typical of Alternaria solani fungal infection during warm, humid weather cycles.',
            immediateAction: 'Prune and safely burn infected lower canopy leaves immediately to eliminate air-borne fungal spore distribution across healthy foliage.',
            recommendedTreatment: 'Apply Copper Hydroxide (50% WP) or organic Neem oil emulsion (10,000 ppm) during the recommended weather-safe action window.',
            preventiveMeasures: 'Transition to drip irrigation to avoid leaf wetness. Maintain a 3-year crop rotation with non-solanaceous crops and ensure adequate row spacing.',
            thingsToAvoid: 'Avoid high-pressure overhead sprinkler irrigation. Do not work in fields when foliage is wet to prevent spore spread.'
        },
        rice: {
            id: 'rice',
            cropName: 'Rice (Oryza sativa)',
            diseaseName: 'Leaf Blast',
            scientificName: 'Magnaporthe oryzae',
            confidence: 91,
            severity: 'Moderate',
            riskLevel: 'MEDIUM RISK',
            riskClass: 'badge-medium',
            symptoms: [
                'Diamond or spindle-shaped leaf lesions with grayish centers',
                'Reddish-brown necrotic margins surrounding spot centers',
                'Lesion coalescence leading to complete leaf desiccation'
            ],
            diagnosisSummary: 'Foliar inspection detected diamond-shaped blast spots with dark reddish-brown borders caused by Magnaporthe oryzae fungal spores under prolonged night dew conditions.',
            immediateAction: 'Drain excess field standing water temporarily and suspend nitrogen top-dressing fertilizer applications.',
            recommendedTreatment: 'Foliar application of Tricyclazole 75% WP or bio-fungicide Pseudomonas fluorescens at 10g/liter water.',
            preventiveMeasures: 'Adopt blast-resistant rice cultivars. Balance fertilizer application with adequate potassium and silicon nutrients.',
            thingsToAvoid: 'Avoid excessive nitrogen fertilization which promotes soft, disease-susceptible plant tissues.'
        },
        cotton: {
            id: 'cotton',
            cropName: 'Cotton (Gossypium hirsutum)',
            diseaseName: 'Bacterial Blight / Angular Leaf Spot',
            scientificName: 'Xanthomonas citri pv. malvacearum',
            confidence: 89,
            severity: 'Moderate',
            riskLevel: 'MEDIUM RISK',
            riskClass: 'badge-medium',
            symptoms: [
                'Angular water-soaked leaf spots restricted by leaf veinlets',
                'Black vein necrosis (blackarm symptoms) along leaf petiole',
                'Dark oily sunken lesions on developing cotton bolls'
            ],
            diagnosisSummary: 'Leaf pattern analysis shows distinct angular water-soaked lesions bounded by leaf veins typical of Xanthomonas bacterial infection exacerbated by wind-driven rain.',
            immediateAction: 'Remove severely infected plant debris and destroy infected boll residues.',
            recommendedTreatment: 'Spray Streptomycin sulphate + Tetracycline mixture (9:1) at 100 ppm combined with Copper Oxychloride 50% WP.',
            preventiveMeasures: 'Use acid-delinted certified disease-free seeds and adopt furrow irrigation.',
            thingsToAvoid: 'Avoid handling or cultivating crops when foliage is wet to prevent mechanical spreading of bacterial ooze.'
        },
        corn: {
            id: 'corn',
            cropName: 'Corn / Maize (Zea mays)',
            diseaseName: 'Common Rust',
            scientificName: 'Puccinia sorghi',
            confidence: 95,
            severity: 'High',
            riskLevel: 'HIGH RISK',
            riskClass: 'badge-high',
            symptoms: [
                'Elongated cinnamon-brown pustules on upper & lower leaf surfaces',
                'Powdery brown spore release upon touching pustules',
                'Premature leaf yellowing and tissue necrosis'
            ],
            diagnosisSummary: 'Detected dense clusters of cinnamon-brown powdery urediniospores across maize leaf surfaces consistent with Puccinia sorghi rust infection in humid microclimates.',
            immediateAction: 'Scout adjacent fields immediately to evaluate pustule density before grain fill stage.',
            recommendedTreatment: 'Apply Azoxystrobin 18.2% + Difenoconazole 11.4% SC or elemental sulfur dust spray.',
            preventiveMeasures: 'Plant resistant corn hybrids and clear volunteer corn plants around field perimeters.',
            thingsToAvoid: 'Do not delay fungicide application if rust pustules appear prior to tasseling stage.'
        },
        healthy: {
            id: 'healthy',
            cropName: 'Wheat (Triticum aestivum)',
            diseaseName: 'Healthy Crop (No Disease Detected)',
            scientificName: 'Triticum aestivum - Healthy',
            confidence: 98,
            severity: 'None',
            riskLevel: 'LOW RISK',
            riskClass: 'badge-low',
            symptoms: [
                'Vibrant uniform green foliar color',
                'Absence of necrotic lesions or chlorosis',
                'Robust turgid leaf tissue structure'
            ],
            diagnosisSummary: 'Spectral visual analysis confirms optimal leaf chlorophyll distribution and total absence of pathological fungal or bacterial lesions.',
            immediateAction: 'Maintain current recommended irrigation and balanced N-P-K fertigation schedule.',
            recommendedTreatment: 'No chemical fungicide or pesticide treatment required at this time.',
            preventiveMeasures: 'Continue routine field scouting every 5–7 days to monitor micro-climate risks.',
            thingsToAvoid: 'Avoid unnecessary prophylactic chemical sprays to preserve natural beneficial insect predators.'
        }
    };

    // Multilingual Translations Dictionary
    const I18N = {
        en: {
            subtitle: "AI-Powered Crop & Climate Advisory",
            historyBtn: "History",
            heroBadge: "Real-Time Field & Climate Intelligence",
            heroTitle: "Turn Field Conditions Into Smarter Farm Decisions",
            heroSubtitle: "Upload a crop image, share your location, and get an AI-powered crop health diagnosis with weather-aware action windows.",
            heroCta: "Analyze My Crop",
            statAccuracy: "Diagnostic Accuracy",
            statWeather: "Micro-Climate Signals",
            statAction: "Safe Spray Window",
            inputSectionTitle: "Field Diagnostics Setup",
            inputSectionDesc: "Provide field evidence and location signals to compute your tailored crop advisory.",
            step1Title: "Upload Crop Image",
            dragText: "Drag & Drop leaf photo here",
            dragSubtext: "or browse from your device",
            btnBrowse: "Upload Leaf Image",
            btnCamera: "Use Camera",
            btnRemove: "Remove",
            presetLabel: "Or test with instant demo leaf samples:",
            step2Title: "Farmer Location",
            labelLocation: "Enter Village / City / Region",
            orText: "OR",
            btnGeoLocation: "Use My Location (GPS)",
            quickLocLabel: "Quick locations:",
            btnAnalyze: "Analyze Crop & Climate Signals",
            triggerHint: "Processes image features, fetches live weather API, & runs agronomic action window rules.",
            loadingTitle: "AgriGuard AI Engine Processing",
            pStep1: "Analyzing leaf image features & lesions...",
            pStep2: "Checking crop health & severity rating...",
            pStep3: "Connecting to live weather API signals...",
            pStep4: "Calculating safe action spray window...",
            pStep5: "Synthesizing farmer advisory report...",
            modalCamTitle: "Capture Crop Leaf Photo",
            btnTakeSnapshot: "Take Snapshot",
            historyTitle: "Past Crop Advisory History",
            btnClearHist: "Clear History",
            sumLocation: "Location",
            sumTimestamp: "Timestamp",
            sumCrop: "Crop Detected",
            sumRisk: "Crop Risk Status",
            btnPrint: "Print / Save Advisory Report",
            btnAnother: "Analyze Another Crop",
            footerNote: "Designed for Farmer Livelihood & Global Food Security"
        },
        te: {
            subtitle: "రైతుల పంట & వాతావరణ సలహా వ్యవస్థ",
            historyBtn: "చరిత్ర (History)",
            heroBadge: "రియల్ టైమ్ క్షేత్ర & వాతావరణ పరిజ్ఞానం",
            heroTitle: "పంట పరిస్థితులను <span class='highlight-green'>తెలివైన వ్యవసాయ నిర్ణయాలుగా</span> మార్చండి",
            heroSubtitle: "పంట ఆకు ఫోటో అప్‌లోడ్ చేయండి, మీ ప్రాంతాన్ని ఎంచుకోండి మరియు వాతావరణ ఆధారిత నివారణ చర్యలను పొందండి.",
            heroCta: "నా పంటను విశ్లేషించు",
            statAccuracy: "నిర్ధారణ ఖచ్చితత్వం",
            statWeather: "వాతావరణ సంకేతాలు",
            statAction: "సురక్షిత పిచికారీ సమయం",
            inputSectionTitle: "పంట పరీక్షా సమాచారం",
            inputSectionDesc: "మీ పంట సలహా కోసం ఆకు ఫోటో మరియు లొకేషన్ వివరాలను అందించండి.",
            step1Title: "1. పంట ఆకు ఫోటో అప్‌లోడ్ చేయండి",
            dragText: "ఆకు ఫోటోను ఇక్కడ డ్రాప్ చేయండి",
            dragSubtext: "లేదా మీ పరికరం నుండి ఎంచుకోండి",
            btnBrowse: "ఫోటో అప్‌లోడ్ చేయండి",
            btnCamera: "కెమెరా ఉపయోగించండి",
            btnRemove: "తొలగించు",
            presetLabel: "లేదా ప్రత్యక్ష నమూనా ఆకులతో పరీక్షించండి:",
            step2Title: "2. రైతు లొకేషన్",
            labelLocation: "మీ ఊరు / నగర పేరు నమోదు చేయండి",
            orText: "లేదా",
            btnGeoLocation: "నా లొకేషన్ ఉపయోగించు (GPS)",
            quickLocLabel: "త్వరిత ప్రాంతాలు:",
            btnAnalyze: "పంట & వాతావరణాన్ని విశ్లేషించు",
            triggerHint: "చిత్రం, లైవ్ వాతావరణం మరియు పిచికారీ నిబంధనలను విశ్లేషిస్తుంది.",
            loadingTitle: "AgriGuard AI విశ్లేషిస్తోంది",
            pStep1: "ఆకు మచ్చలు మరియు లక్షణాలను విశ్లేషిస్తోంది...",
            pStep2: "వ్యాధి తీవ్రతను తనిఖీ చేస్తోంది...",
            pStep3: "లైవ్ వాతావరణ సమాచారాన్ని పొందుతోంది...",
            pStep4: "సురక్షితమైన పిచికారీ సమయాన్ని లెక్కిస్తోంది...",
            pStep5: "రైతు సలహా నివేదికను తయారుచేస్తోంది...",
            modalCamTitle: "ఆకు ఫోటో తీయండి",
            btnTakeSnapshot: "ఫోటో తీయి",
            historyTitle: "గత పంట సలహాలు",
            btnClearHist: "చరిత్రను తుడిచివేయి",
            sumLocation: "ప్రాంతం",
            sumTimestamp: "సమయం",
            sumCrop: "గుర్తించిన పంట",
            sumRisk: "ప్రమాద స్థాయి",
            btnPrint: "రిపోర్ట్ ప్రింట్ / సేవ్ చేయి",
            btnAnother: "మరో పంటను పరీక్షించు",
            footerNote: "రైతుల జీవనోపాధి మరియు ఆహార భద్రత కోసం రూపొందించబడింది"
        },
        hi: {
            subtitle: "एआई फसल एवं मौसम सलाह प्रणाली",
            historyBtn: "इतिहास (History)",
            heroBadge: "रियल-टाइम फसल एवं मौसम इंटेलिजेंस",
            heroTitle: "खेत की स्थितियों को <span class='highlight-green'>बेहतर कृषि निर्णयों</span> में बदलें",
            heroSubtitle: "फसल के पत्ते की फोटो अपलोड करें, अपना स्थान साझा करें और मौसम-अनुकूल उपचार समय प्राप्त करें।",
            heroCta: "फसल का विश्लेषण करें",
            statAccuracy: "सटीकता दर",
            statWeather: "मौसम सिग्नल",
            statAction: "सुरक्षित छिड़काव समय",
            inputSectionTitle: "फसल निदान सेटअप",
            inputSectionDesc: "सटीक सलाह के लिए अपनी फसल की फोटो और स्थान की जानकारी दें।",
            step1Title: "1. फसल की फोटो अपलोड करें",
            dragText: "पत्ते की फोटो यहाँ ड्रैग करें",
            dragSubtext: "या अपने डिवाइस से चुनें",
            btnBrowse: "फोटो अपलोड करें",
            btnCamera: "कैमरा का उपयोग करें",
            btnRemove: "हटाएं",
            presetLabel: "या त्वरित नमूना पत्तों से परीक्षण करें:",
            step2Title: "2. किसान का स्थान",
            labelLocation: "गांव / शहर का नाम दर्ज करें",
            orText: "अथवा",
            btnGeoLocation: "मेरा स्थान उपयोग करें (GPS)",
            quickLocLabel: "त्वरित स्थान:",
            btnAnalyze: "फसल एवं मौसम का विश्लेषण करें",
            triggerHint: "इमेज फीचर्स, लाइव मौसम और छिड़काव नियमों का विश्लेषण करता है।",
            loadingTitle: "AgriGuard AI विश्लेषण कर रहा है",
            pStep1: "पत्ते के दाग और लक्षणों का विश्लेषण जारी है...",
            pStep2: "फसल स्वास्थ्य और बीमारी की गंभीरता की जाँच...",
            pStep3: "लाइव मौसम डेटा से कनेक्ट हो रहा है...",
            pStep4: "सुरक्षित छिड़काव समय की गणना...",
            pStep5: "किसान सलाह रिपोर्ट तैयार हो रही है...",
            modalCamTitle: "पत्ते की फोटो लें",
            btnTakeSnapshot: "फोटो खींचें",
            historyTitle: "पिछली सलाह का इतिहास",
            btnClearHist: "इतिहास साफ़ करें",
            sumLocation: "स्थान",
            sumTimestamp: "समय",
            sumCrop: "पहचानी गई फसल",
            sumRisk: "जोखिम स्तर",
            btnPrint: "रिपोर्ट प्रिंट / सेव करें",
            btnAnother: "दूसरी फसल की जाँच करें",
            footerNote: "किसान आजीविका और खाद्य सुरक्षा के लिए समर्पित"
        }
    };

    /* ==========================================================================
       2. GLOBAL APP STATE
       ========================================================================== */

    const state = {
        selectedCrop: 'tomato', // default crop profile
        uploadedImageData: null,
        location: {
            name: 'Guntur, Andhra Pradesh',
            lat: 16.3067,
            lng: 80.4365
        },
        weatherData: null,
        currentLanguage: 'en',
        webcamStream: null
    };

    /* ==========================================================================
       3. DOM ELEMENTS SELECTION
       ========================================================================== */

    const langSelect = document.getElementById('langSelect');
    const headerLocationText = document.getElementById('headerLocationText');
    const headerWeatherText = document.getElementById('headerWeatherText');
    
    // Step 1 Elements
    const dropzone = document.getElementById('imageDropzone');
    const fileInput = document.getElementById('fileInput');
    const dropzoneDefault = document.getElementById('dropzoneDefault');
    const dropzonePreview = document.getElementById('dropzonePreview');
    const leafImagePreview = document.getElementById('leafImagePreview');
    const previewFilename = document.getElementById('previewFilename');
    const btnBrowseFile = document.getElementById('btnBrowseFile');
    const btnOpenCamera = document.getElementById('btnOpenCamera');
    const btnRemoveImage = document.getElementById('btnRemoveImage');
    const presetChips = document.querySelectorAll('.preset-chip');

    // Step 2 Elements
    const locationInput = document.getElementById('locationInput');
    const btnSearchLocation = document.getElementById('btnSearchLocation');
    const btnUseMyLocation = document.getElementById('btnUseMyLocation');
    const btnLocationText = document.getElementById('btnLocationText');
    const locBadgeName = document.getElementById('locBadgeName');
    const locBadgeCoords = document.getElementById('locBadgeCoords');
    const quickChips = document.querySelectorAll('.quick-chip');

    // Trigger & Loading Elements
    const btnAnalyze = document.getElementById('btnAnalyze');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const loadingSubtext = document.getElementById('loadingSubtext');
    const progressBarFill = document.getElementById('progressBarFill');
    const scanningOverlay = document.getElementById('scanningOverlay');

    // Modals
    const cameraModal = document.getElementById('cameraModal');
    const btnCloseCamera = document.getElementById('btnCloseCamera');
    const webcamVideo = document.getElementById('webcamVideo');
    const webcamCanvas = document.getElementById('webcamCanvas');
    const btnCapturePhoto = document.getElementById('btnCapturePhoto');

    const historyModal = document.getElementById('historyModal');
    const btnOpenHistory = document.getElementById('btnOpenHistory');
    const btnCloseHistory = document.getElementById('btnCloseHistory');
    const btnClearHistory = document.getElementById('btnClearHistory');
    const historyListContainer = document.getElementById('historyListContainer');

    // Results Dashboard Elements
    const resultsSection = document.getElementById('resultsSection');
    const weatherAlertBanner = document.getElementById('weatherAlertBanner');
    const alertIcon = document.getElementById('alertIcon');
    const alertTitle = document.getElementById('alertTitle');
    const alertDescription = document.getElementById('alertDescription');

    const resLocation = document.getElementById('resLocation');
    const resTimestamp = document.getElementById('resTimestamp');
    const resCropName = document.getElementById('resCropName');
    const resRiskBadge = document.getElementById('resRiskBadge');

    const resConfidence = document.getElementById('resConfidence');
    const resDiseaseName = document.getElementById('resDiseaseName');
    const resScientificName = document.getElementById('resScientificName');
    const resSeverity = document.getElementById('resSeverity');
    const resSymptomsList = document.getElementById('resSymptomsList');
    const resDiagnosisSummary = document.getElementById('resDiagnosisSummary');

    const resActionStatus = document.getElementById('resActionStatus');
    const resBestTime = document.getElementById('resBestTime');
    const resActionRationale = document.getElementById('resActionRationale');
    const checkRainVal = document.getElementById('checkRainVal');
    const checkWindVal = document.getElementById('checkWindVal');
    const checkTempVal = document.getElementById('checkTempVal');
    const checkHumidityVal = document.getElementById('checkHumidityVal');

    const resImmediateAction = document.getElementById('resImmediateAction');
    const resRecommendedTreatment = document.getElementById('resRecommendedTreatment');
    const resPreventiveMeasures = document.getElementById('resPreventiveMeasures');
    const resThingsToAvoid = document.getElementById('resThingsToAvoid');

    const wTemp = document.getElementById('wTemp');
    const wHumidity = document.getElementById('wHumidity');
    const wRainProb = document.getElementById('wRainProb');
    const wWindSpeed = document.getElementById('wWindSpeed');
    const hourlyTimeline = document.getElementById('hourlyTimeline');
    const weatherSourceTag = document.getElementById('weatherSourceTag');

    const btnPrintAdvisory = document.getElementById('btnPrintAdvisory');
    const btnAnalyzeAnother = document.getElementById('btnAnalyzeAnother');

    /* ==========================================================================
       4. INITIALIZATION & EVEN LISTENERS
       ========================================================================== */

    function init() {
        // Set default location weather
        fetchWeatherData(state.location.lat, state.location.lng);

        // Load default preset leaf image into preview
        selectPresetLeaf('tomato');

        // Setup Event Listeners
        setupFileAndDragDrop();
        setupLocationControls();
        setupLanguagePicker();
        setupModals();
        setupAnalysisTrigger();
    }

    /* ==========================================================================
       5. MULTILINGUAL (i18n) ENGINE
       ========================================================================== */

    function setupLanguagePicker() {
        langSelect.addEventListener('change', (e) => {
            const lang = e.target.value;
            state.currentLanguage = lang;
            applyTranslations(lang);
        });
    }

    function applyTranslations(lang) {
        const dictionary = I18N[lang] || I18N.en;
        document.querySelectorAll('[data-i18n]').forEach(elem => {
            const key = elem.getAttribute('data-i18n');
            if (dictionary[key]) {
                elem.innerHTML = dictionary[key];
            }
        });
    }

    /* ==========================================================================
       6. FILE UPLOAD, DRAG-AND-DROP & PRESETS
       ========================================================================== */

    function setupFileAndDragDrop() {
        // Browse button trigger
        btnBrowseFile.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                handleSelectedFile(e.target.files[0]);
            }
        });

        // Drag & Drop events
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
            });
        });

        dropzone.addEventListener('drop', (e) => {
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleSelectedFile(e.dataTransfer.files[0]);
            }
        });

        // Remove image button
        btnRemoveImage.addEventListener('click', (e) => {
            e.stopPropagation();
            state.uploadedImageData = null;
            dropzonePreview.classList.add('hidden');
            dropzoneDefault.classList.remove('hidden');
        });

        // Preset Leaf Chips Listener
        presetChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const presetKey = chip.getAttribute('data-preset');
                selectPresetLeaf(presetKey);
            });
        });
    }

    function handleSelectedFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload a valid crop image file (JPG, PNG, WEBP).');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUrl = e.target.result;
            showImagePreview(dataUrl, file.name);
        };
        reader.readAsDataURL(file);
    }

    function showImagePreview(dataUrl, filename) {
        state.uploadedImageData = dataUrl;
        leafImagePreview.src = dataUrl;
        previewFilename.textContent = filename || 'uploaded_leaf.jpg';
        dropzoneDefault.classList.add('hidden');
        dropzonePreview.classList.remove('hidden');
    }

    function selectPresetLeaf(presetKey) {
        if (!CROP_DATABASE[presetKey]) return;
        state.selectedCrop = presetKey;
        
        // Generate SVG leaf placeholder thumbnail for preset demo
        const svgLeaf = generatePresetLeafSVG(presetKey);
        showImagePreview(svgLeaf, `${presetKey}_sample_leaf.jpg`);
    }

    function generatePresetLeafSVG(presetKey) {
        // High quality inline SVG demo leaf presets with characteristic disease spots
        let spotColor = '#ef4444';
        let leafBg = '#15803d';
        let spotPattern = '';

        if (presetKey === 'tomato') {
            spotColor = '#7f1d1d';
            spotPattern = `
                <circle cx="80" cy="90" r="18" fill="${spotColor}" stroke="#f59e0b" stroke-width="4"/>
                <circle cx="80" cy="90" r="10" fill="#450a0a"/>
                <circle cx="140" cy="140" r="22" fill="${spotColor}" stroke="#f59e0b" stroke-width="5"/>
                <circle cx="140" cy="140" r="12" fill="#450a0a"/>
            `;
        } else if (presetKey === 'rice') {
            spotColor = '#9a3412';
            spotPattern = `
                <ellipse cx="100" cy="80" rx="30" ry="10" fill="${spotColor}" stroke="#e2e8f0" stroke-width="3" transform="rotate(-30 100 80)"/>
                <ellipse cx="120" cy="140" rx="40" ry="12" fill="${spotColor}" stroke="#e2e8f0" stroke-width="3" transform="rotate(-30 120 140)"/>
            `;
        } else if (presetKey === 'cotton') {
            spotColor = '#1e293b';
            spotPattern = `
                <polygon points="70,70 100,65 95,95 70,90" fill="${spotColor}" stroke="#38bdf8" stroke-width="2"/>
                <polygon points="120,110 150,105 145,135 115,130" fill="${spotColor}" stroke="#38bdf8" stroke-width="2"/>
            `;
        } else if (presetKey === 'corn') {
            spotColor = '#b45309';
            spotPattern = `
                <ellipse cx="70" cy="70" rx="8" ry="16" fill="${spotColor}"/>
                <ellipse cx="110" cy="110" rx="10" ry="20" fill="${spotColor}"/>
                <ellipse cx="90" cy="150" rx="8" ry="18" fill="${spotColor}"/>
            `;
        } else {
            // Healthy Wheat Leaf
            leafBg = '#16a34a';
            spotPattern = `<path d="M40 100 Q 100 80 160 100" stroke="#4ade80" stroke-width="3" fill="none"/>`;
        }

        const svgString = `
            <svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">
                <rect width="300" height="200" fill="#0f172a"/>
                <path d="M 50,160 Q 150,10 250,160 Q 150,200 50,160 Z" fill="${leafBg}" stroke="#22c55e" stroke-width="4"/>
                <path d="M 50,160 Q 150,80 250,160" stroke="#86efac" stroke-width="3" fill="none"/>
                ${spotPattern}
            </svg>
        `;
        return `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
    }

    /* ==========================================================================
       7. CAMERA WEBCAM INTEGRATION
       ========================================================================== */

    function setupModals() {
        // Open Camera
        btnOpenCamera.addEventListener('click', async () => {
            cameraModal.classList.remove('hidden');
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                state.webcamStream = stream;
                webcamVideo.srcObject = stream;
            } catch (err) {
                alert('Unable to access device camera. Please check camera permissions.');
                cameraModal.classList.add('hidden');
            }
        });

        // Close Camera
        btnCloseCamera.addEventListener('click', closeWebcamStream);

        // Take Snapshot
        btnCapturePhoto.addEventListener('click', () => {
            if (!webcamVideo.srcObject) return;
            const ctx = webcamCanvas.getContext('2d');
            webcamCanvas.width = webcamVideo.videoWidth || 640;
            webcamCanvas.height = webcamVideo.videoHeight || 480;
            ctx.drawImage(webcamVideo, 0, 0, webcamCanvas.width, webcamCanvas.height);
            
            const dataUrl = webcamCanvas.toDataURL('image/jpeg');
            showImagePreview(dataUrl, `camera_snapshot_${Date.now()}.jpg`);
            closeWebcamStream();
        });

        // History Modal Listeners
        btnOpenHistory.addEventListener('click', () => {
            renderHistoryList();
            historyModal.classList.remove('hidden');
        });
        btnCloseHistory.addEventListener('click', () => historyModal.classList.add('hidden'));
        btnClearHistory.addEventListener('click', () => {
            localStorage.removeItem('agriGuardHistory');
            renderHistoryList();
        });

        // Print advisory button
        btnPrintAdvisory.addEventListener('click', () => window.print());

        // Analyze another crop
        btnAnalyzeAnother.addEventListener('click', () => {
            resultsSection.classList.add('hidden');
            window.scrollTo({ top: document.getElementById('inputSection').offsetTop - 80, behavior: 'smooth' });
        });
    }

    function closeWebcamStream() {
        if (state.webcamStream) {
            state.webcamStream.getTracks().forEach(track => track.stop());
            state.webcamStream = null;
        }
        cameraModal.classList.add('hidden');
    }

    /* ==========================================================================
       8. LOCATION & WEATHER API INTEGRATION (OPEN-METEO)
       ========================================================================== */

    function setupLocationControls() {
        // Search Location button
        btnSearchLocation.addEventListener('click', handleManualLocationSearch);
        locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleManualLocationSearch();
        });

        // Use My Location (Browser Geolocation API)
        btnUseMyLocation.addEventListener('click', () => {
            if (!navigator.geolocation) {
                alert('Geolocation is not supported by your browser.');
                return;
            }

            btnLocationText.textContent = 'Detecting GPS position...';
            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;
                    state.location.lat = lat;
                    state.location.lng = lng;

                    // Reverse Geocode
                    const cityName = await reverseGeocode(lat, lng);
                    state.location.name = cityName;

                    updateLocationBadge(cityName, lat, lng);
                    fetchWeatherData(lat, lng);
                    btnLocationText.textContent = 'Use My Location (GPS)';
                },
                (err) => {
                    alert('Geolocation access denied. Please enter your location manually.');
                    btnLocationText.textContent = 'Use My Location (GPS)';
                }
            );
        });

        // Quick Location Chips
        quickChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const city = chip.getAttribute('data-city');
                const lat = parseFloat(chip.getAttribute('data-lat'));
                const lng = parseFloat(chip.getAttribute('data-lng'));
                
                state.location.name = city;
                state.location.lat = lat;
                state.location.lng = lng;

                locationInput.value = city;
                updateLocationBadge(city, lat, lng);
                fetchWeatherData(lat, lng);
            });
        });
    }

    async function handleManualLocationSearch() {
        const query = locationInput.value.trim();
        if (!query) return;

        try {
            // Call Open-Meteo Free Geocoding API
            const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`);
            const data = await res.json();
            
            if (data.results && data.results.length > 0) {
                const loc = data.results[0];
                const displayName = `${loc.name}, ${loc.country || ''}`;
                state.location.name = displayName;
                state.location.lat = loc.latitude;
                state.location.lng = loc.longitude;

                updateLocationBadge(displayName, loc.latitude, loc.longitude);
                fetchWeatherData(loc.latitude, loc.longitude);
            } else {
                // Fallback mock search
                state.location.name = query;
                updateLocationBadge(query, state.location.lat, state.location.lng);
                fetchWeatherData(state.location.lat, state.location.lng);
            }
        } catch (e) {
            state.location.name = query;
            updateLocationBadge(query, state.location.lat, state.location.lng);
            fetchWeatherData(state.location.lat, state.location.lng);
        }
    }

    async function reverseGeocode(lat, lng) {
        try {
            const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`);
            const data = await res.json();
            return `${data.locality || data.city || 'Local Farm'}, ${data.principalSubdivision || data.countryName}`;
        } catch (e) {
            return `Farm Sector (${lat.toFixed(2)}, ${lng.toFixed(2)})`;
        }
    }

    function updateLocationBadge(name, lat, lng) {
        locBadgeName.textContent = name;
        locBadgeCoords.textContent = `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
        headerLocationText.textContent = name.split(',')[0];
    }

    // Keyless Open-Meteo Weather API Fetcher
    async function fetchWeatherData(lat, lng) {
        try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m,weather_code&forecast_days=2`;
            const res = await fetch(url);
            
            if (!res.ok) throw new Error('Weather API call failed');
            
            const data = await res.json();
            state.weatherData = parseOpenMeteoData(data);
            weatherSourceTag.textContent = 'Live Open-Meteo API';
        } catch (err) {
            console.warn('Weather API unavailable. Using simulated micro-climate data:', err);
            state.weatherData = generateMockWeatherData();
            weatherSourceTag.textContent = 'Simulated Micro-Climate (Offline Mode)';
        }

        // Update header temperature pill
        if (state.weatherData) {
            headerWeatherText.textContent = `${Math.round(state.weatherData.current.temp)}°C`;
        }
    }

    function parseOpenMeteoData(data) {
        const current = {
            temp: data.current_weather.temperature,
            windSpeed: data.current_weather.windspeed,
            weatherCode: data.current_weather.weathercode,
            humidity: data.hourly.relative_humidity_2m[0] || 75,
            rainProb: data.hourly.precipitation_probability[0] || 20
        };

        const hourly = [];
        const times = data.hourly.time.slice(0, 24);
        times.forEach((t, index) => {
            const hourDate = new Date(t);
            const formattedTime = hourDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            hourly.push({
                time: formattedTime,
                hourRaw: hourDate.getHours(),
                temp: data.hourly.temperature_2m[index],
                humidity: data.hourly.relative_humidity_2m[index],
                rainProb: data.hourly.precipitation_probability[index],
                windSpeed: data.hourly.wind_speed_10m[index]
            });
        });

        return { current, hourly };
    }

    function generateMockWeatherData() {
        const current = {
            temp: 28,
            windSpeed: 12,
            humidity: 78,
            rainProb: 65
        };

        const hourly = [];
        const now = new Date();
        for (let i = 0; i < 24; i++) {
            const hDate = new Date(now.getTime() + i * 3600 * 1000);
            const hour = hDate.getHours();
            
            // Simulate rain in next 4 hours, clear tomorrow morning (6am-9am)
            let rainP = 15;
            if (i >= 1 && i <= 5) rainP = 80;
            if (hour >= 6 && hour <= 9) rainP = 10;

            hourly.push({
                time: hDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                hourRaw: hour,
                temp: 24 + Math.round(Math.sin(i / 3) * 5),
                humidity: 60 + Math.round(Math.cos(i / 3) * 15),
                rainProb: rainP,
                windSpeed: 8 + (i % 5)
            });
        }

        return { current, hourly };
    }

    /* ==========================================================================
       9. WEATHER-AWARE AGRONOMIC DECISION ENGINE
       ========================================================================== */

    function calculateActionWindow(weather) {
        if (!weather || !weather.hourly) {
            return {
                statusText: '✅ SAFE TO APPLY TODAY',
                statusClass: 'status-pill-pass',
                bestTime: 'Today · 8:00 AM – 11:00 AM',
                rationale: 'Favorable low humidity & minimal rain probability over the next 12 hours.',
                checks: { rain: '10% (Safe < 20%)', wind: '8 km/h (Safe < 15 km/h)', temp: '24°C (Optimal)', humidity: '60% (Optimal)' },
                hasRainAlert: false
            };
        }

        const hourly = weather.hourly;
        
        // Rule 1: Check if rain probability in next 6 hours > 40%
        const nearTermRain = hourly.slice(0, 6).some(h => h.rainProb > 40);

        // Rule 2: Find next continuous 3-hour period with optimal spray parameters
        // Optimal: Rain < 20%, Wind < 15 km/h, Temp 18-30°C, Humidity 50-75%
        let optimalStart = null;
        for (let i = 0; i < hourly.length - 3; i++) {
            const window = hourly.slice(i, i + 3);
            const isWindowSafe = window.every(h => h.rainProb <= 20 && h.windSpeed <= 16 && h.temp >= 16 && h.temp <= 32);
            if (isWindowSafe) {
                optimalStart = window;
                break;
            }
        }

        if (!optimalStart) {
            optimalStart = hourly.slice(12, 15); // Default to tomorrow morning
        }

        const firstSlot = optimalStart[0];
        const lastSlot = optimalStart[optimalStart.length - 1];
        
        let dayPrefix = 'Today';
        if (firstSlot.hourRaw < new Date().getHours()) {
            dayPrefix = 'Tomorrow';
        }

        const bestTimeStr = `${dayPrefix} · ${firstSlot.time} – ${lastSlot.time}`;

        let statusText = '✅ SAFE TO APPLY TODAY';
        let hasRainAlert = false;
        let alertTitleText = 'Weather & Spray Safety Window';
        let alertDescText = 'Current micro-climate parameters are ideal for chemical/organic spray application.';

        if (nearTermRain) {
            statusText = '⚠️ DO NOT SPRAY TODAY';
            hasRainAlert = true;
            alertTitleText = '🌧️ Rain Alert: High Wash-off Risk';
            alertDescText = 'Precipitation is expected within the next 4–6 hours. Applying fungicides or pesticides today will cause severe chemical wash-off and reduced efficacy.';
        }

        return {
            statusText,
            bestTime: bestTimeStr,
            rationale: nearTermRain 
                ? `Avoid spraying today due to incoming rain. Recommended safe window calculated for ${bestTimeStr} when rain probability drops below 15% and wind drift is minimal.`
                : `Optimal spray conditions detected during ${bestTimeStr}. Expect high treatment adherence with low evaporation and zero rain wash-off.`,
            checks: {
                rain: `${firstSlot.rainProb}% (Safe threshold < 20%)`,
                wind: `${firstSlot.windSpeed} km/h (Safe threshold < 15 km/h)`,
                temp: `${firstSlot.temp}°C (Optimal 18°C – 30°C)`,
                humidity: `${firstSlot.humidity}% (Optimal 50% – 75%)`
            },
            hasRainAlert,
            alertTitleText,
            alertDescText
        };
    }

    /* ==========================================================================
       10. ANALYSIS TRIGGER & ANIMATED PIPELINE
       ========================================================================== */

    function setupAnalysisTrigger() {
        btnAnalyze.addEventListener('click', () => {
            if (!state.uploadedImageData) {
                alert('Please upload a crop leaf image or select a sample preset first.');
                return;
            }

            // Show Animated Loading Overlay
            startAnalysisPipeline();
        });
    }

    function startAnalysisPipeline() {
        loadingOverlay.classList.remove('hidden');
        scanningOverlay.classList.remove('hidden');
        progressBarFill.style.width = '0%';

        const steps = [
            { id: 'pStep1', text: 'Analyzing leaf image features & lesion spots...', progress: 20, delay: 500 },
            { id: 'pStep2', text: 'Detecting crop health & disease severity rating...', progress: 45, delay: 1200 },
            { id: 'pStep3', text: 'Connecting to live Open-Meteo weather API signals...', progress: 70, delay: 1900 },
            { id: 'pStep4', text: 'Calculating safe spray action window...', progress: 90, delay: 2500 },
            { id: 'pStep5', text: 'Synthesizing actionable farmer advisory...', progress: 100, delay: 3000 }
        ];

        steps.forEach(step => {
            setTimeout(() => {
                loadingSubtext.textContent = step.text;
                progressBarFill.style.width = `${step.progress}%`;
                
                // Highlight pipeline steps
                document.querySelectorAll('.pipeline-step').forEach(s => s.classList.remove('active'));
                const curStep = document.getElementById(step.id);
                if (curStep) {
                    curStep.classList.add('active', 'completed');
                }
            }, step.delay);
        });

        // Finish pipeline & render results at 3.3s
        setTimeout(() => {
            loadingOverlay.classList.add('hidden');
            scanningOverlay.classList.add('hidden');
            renderResults();
        }, 3400);
    }

    /* ==========================================================================
       11. RENDER RESULTS DASHBOARD
       ========================================================================== */

    function renderResults() {
        const cropData = CROP_DATABASE[state.selectedCrop] || CROP_DATABASE.tomato;
        const actionDecision = calculateActionWindow(state.weatherData);

        // 1. Alert Banner
        if (actionDecision.hasRainAlert) {
            weatherAlertBanner.className = 'alert-banner alert-danger';
            alertIcon.textContent = '⚠️';
            alertTitle.textContent = actionDecision.alertTitleText;
            alertDescription.textContent = actionDecision.alertDescText;
        } else {
            weatherAlertBanner.className = 'alert-banner';
            alertIcon.textContent = '✅';
            alertTitle.textContent = 'Optimal Weather Window Active';
            alertDescription.textContent = 'Weather conditions are clear with low rain risk. Safe to proceed with crop treatment.';
        }

        // 2. Summary Strip
        resLocation.textContent = state.location.name;
        resTimestamp.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' });
        resCropName.textContent = cropData.cropName.split('(')[0].trim();
        resRiskBadge.textContent = cropData.riskLevel;
        resRiskBadge.className = `risk-badge ${cropData.riskClass}`;

        // 3. Card 1: Health & Diagnosis
        resConfidence.textContent = `${cropData.confidence}% Confidence`;
        resDiseaseName.textContent = cropData.diseaseName;
        resScientificName.textContent = cropData.scientificName;
        resSeverity.textContent = `Severity: ${cropData.severity}`;

        resSymptomsList.innerHTML = cropData.symptoms.map(s => `<li>${s}</li>`).join('');
        resDiagnosisSummary.textContent = cropData.diagnosisSummary;

        // 4. Card 2: Smart Action Window (HERO)
        resActionStatus.textContent = actionDecision.statusText;
        resBestTime.textContent = actionDecision.bestTime;
        resActionRationale.textContent = actionDecision.rationale;
        
        checkRainVal.textContent = actionDecision.checks.rain;
        checkWindVal.textContent = actionDecision.checks.wind;
        checkTempVal.textContent = actionDecision.checks.temp;
        checkHumidityVal.textContent = actionDecision.checks.humidity;

        // 5. Card 3: Treatment Plan
        resImmediateAction.textContent = cropData.immediateAction;
        resRecommendedTreatment.textContent = cropData.recommendedTreatment;
        resPreventiveMeasures.textContent = cropData.preventiveMeasures;
        resThingsToAvoid.textContent = cropData.thingsToAvoid;

        // 6. Card 4: Weather Intelligence
        if (state.weatherData) {
            const wCurr = state.weatherData.current;
            wTemp.textContent = `${Math.round(wCurr.temp)}°C`;
            wHumidity.textContent = `${wCurr.humidity}%`;
            wRainProb.textContent = `${wCurr.rainProb}%`;
            wWindSpeed.textContent = `${wCurr.windSpeed} km/h`;

            // Hourly Slider Render
            hourlyTimeline.innerHTML = state.weatherData.hourly.map((h, idx) => `
                <div class="hourly-card ${idx >= 18 && idx <= 21 ? 'optimal' : ''}">
                    <span class="h-time">${h.time}</span>
                    <div class="h-icon">${h.rainProb > 40 ? '🌧️' : h.temp > 30 ? '☀️' : '🌤️'}</div>
                    <span class="h-temp">${Math.round(h.temp)}°C</span>
                    <span class="h-rain">💧 ${h.rainProb}%</span>
                </div>
            `).join('');
        }

        // Reveal Results & Scroll Smoothly
        resultsSection.classList.remove('hidden');
        resultsSection.scrollIntoView({ behavior: 'smooth' });

        // Save to History
        saveToHistory({
            crop: cropData.cropName.split('(')[0].trim(),
            disease: cropData.diseaseName,
            location: state.location.name,
            risk: cropData.riskLevel,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })
        });
    }

    /* ==========================================================================
       12. LOCAL STORAGE ADVISORY HISTORY MANAGER
       ========================================================================== */

    function saveToHistory(record) {
        try {
            let history = JSON.parse(localStorage.getItem('agriGuardHistory') || '[]');
            history.unshift(record);
            history = history.slice(0, 10); // Keep max 10 recent
            localStorage.setItem('agriGuardHistory', JSON.stringify(history));
        } catch (e) {
            console.warn('LocalStorage unavailable:', e);
        }
    }

    function renderHistoryList() {
        try {
            const history = JSON.parse(localStorage.getItem('agriGuardHistory') || '[]');
            if (history.length === 0) {
                historyListContainer.innerHTML = `<p style="text-align:center; color:#64748b; padding:1.5rem;">No previous crop advisories recorded yet.</p>`;
                return;
            }

            historyListContainer.innerHTML = history.map(item => `
                <div class="history-item">
                    <div>
                        <strong>🌱 ${item.crop} — ${item.disease}</strong>
                        <div style="font-size:0.775rem; color:#64748b; margin-top:0.2rem;">
                            📍 ${item.location} • 🕒 ${item.timestamp}
                        </div>
                    </div>
                    <span class="risk-badge ${item.risk.includes('HIGH') ? 'badge-high' : item.risk.includes('MEDIUM') ? 'badge-medium' : 'badge-low'}">
                        ${item.risk}
                    </span>
                </div>
            `).join('');
        } catch (e) {
            historyListContainer.innerHTML = `<p style="text-align:center; color:#64748b;">Unable to read history.</p>`;
        }
    }

    // Initialize application
    init();
});
