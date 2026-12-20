/* ============================================
   JanMitra AI — Main Application Logic v3.0
   Voice-First Government Scheme Intelligence
   
   VIDEO CONFIGURATION:
   To add YouTube tutorial videos for each language:
   1. Upload your tutorial videos to YouTube
   2. Get the video ID from the URL
      Example: https://www.youtube.com/watch?v=ABC123XYZ
      Video ID is: ABC123XYZ
   3. Find the videoMap object in the renderGuideContent() function (around line 1200)
   4. Replace the placeholder VIDEO_ID values:
      const videoMap = {
          en: "YOUR_ENGLISH_VIDEO_ID",
          hi: "YOUR_HINDI_VIDEO_ID",
          ta: "YOUR_TAMIL_VIDEO_ID"
      };
   5. The system will automatically load the correct video based on user's language
   ============================================ */

// ---- State ----
let currentLang = 'en';
let currentPage = 1;
let isListening = false;
let recognition = null;
let synthesis = window.speechSynthesis;

let currentAudio = null;
function prepareSpeechText(text) {

    let speakText = text;

    // Fix common pronunciation problems
    speakText = speakText.replace(/\bAI\b/g, "A I");
    speakText = speakText.replace(/\bPMAY\b/g, "P M A Y");
    speakText = speakText.replace(/\bUPI\b/g, "U P I");
    speakText = speakText.replace(/JanMitra/g, "Jan Mitra");
    speakText = speakText.replace(/\bCSC\b/g, "C S C");

    return speakText;
}
let availableVoices = [];

let collectedRawText = '';
let analysisResults = null;
let activeGuideSchemeIndex = 0;
let chatbotOpen = false;
let currentInputMode = 'voice'; // 'voice' or 'manual'
let activeVoiceCapture = null;
let detectedData = {};

// ============================================
//  AI ASSISTANT STATE MANAGEMENT
// ============================================

/**
 * Set the AI assistant robot state (for floating chatbot icon)
 * @param {string} state - 'idle', 'robotListening', 'robotThinking', 'robotSpeaking'
 */
function setFloatingAssistantState(state) {
    const chatbotFab = document.getElementById('chatbot-fab');
    
    if (!chatbotFab) return;
    
    // Remove all state classes
    const states = ['robotListening', 'robotThinking', 'robotSpeaking'];
    states.forEach(s => chatbotFab.classList.remove(s));
    
    // Add new state class (idle is default, no class needed)
    if (state !== 'idle') {
        chatbotFab.classList.add(state);
    }
    
    console.log(`[Floating Assistant] State changed to: ${state}`);
}

/**
 * Set the AI assistant robot state (for in-page assistant)
 * @param {string} state - 'idle', 'listening', 'thinking', 'speaking'
 * Note: In-page assistant avatars have been removed. This function is kept for compatibility.
 */
function setAssistantState(state) {
    // In-page assistant avatars removed - only floating assistant remains
    console.log(`[Assistant] State changed to: ${state} (in-page avatars removed)`);
}

/**
 * Reset assistant to idle state
 */
function resetAssistantState() {
    setAssistantState('idle');
    setFloatingAssistantState('idle');
}

// ---- Initialize ----
document.addEventListener('DOMContentLoaded', () => {
    initSpeechRecognition();
    document.documentElement.classList.toggle('janmitra-voice-input', Boolean(recognition) && window.isSecureContext !== false);
    initKeyboardHandlers();
    loadVoices();
    if (synthesis) { synthesis.onvoiceschanged = loadVoices; }
    // Initialize voice guidance for input fields
    initVoiceGuidanceForInputFields();
    // Apply default language translations on page load
    applyLanguage(currentLang);
    updateOfficialSchemeLink(currentLang);
    document.getElementById('speech-stop').addEventListener('click', stopSpeech);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) { cancelVoiceCapture(); stopSpeech(); }
    });
});

// ---- Voice Loading ----
function loadVoices() {
    if (!synthesis) return;
    availableVoices = synthesis.getVoices() || [];
}

const VOICE_LOCALES = { en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN' };
const VOICE_TEXT = {
    en: {
        blocked: 'Microphone permission is off. Enter your details manually, or allow access in your browser.',
        unavailable: 'Voice input is unavailable here. You can enter your details manually.',
        retry: 'No speech was captured. Try the microphone again or enter your details manually.',
        noVoice: 'Read-aloud is unavailable in this language on this device. The text is still available.',
        field: 'That field could not be recognized. Please type or select its value.'
    },
    hi: {
        blocked: 'माइक्रोफ़ोन की अनुमति बंद है। जानकारी टाइप करें या ब्राउज़र में अनुमति दें।',
        unavailable: 'यहाँ आवाज़ इनपुट उपलब्ध नहीं है। आप जानकारी टाइप कर सकते हैं।',
        retry: 'आवाज़ नहीं मिली। फिर से बोलें या जानकारी टाइप करें।',
        noVoice: 'इस डिवाइस में इस भाषा की आवाज़ उपलब्ध नहीं है। आप टेक्स्ट पढ़ सकते हैं।',
        field: 'यह जानकारी समझ नहीं आई। इसे टाइप करें या चुनें।'
    },
    ta: {
        blocked: 'மைக் அனுமதி இல்லை. விவரங்களை டைப் செய்யலாம் அல்லது உலாவியில் மைக்கை அனுமதிக்கலாம்.',
        unavailable: 'இங்கே குரல் உள்ளீடு கிடைக்கவில்லை. விவரங்களை டைப் செய்யலாம்.',
        retry: 'குரல் பதிவாகவில்லை. மீண்டும் பேசிப் பாருங்கள் அல்லது விவரங்களை டைப் செய்யுங்கள்.',
        noVoice: 'இந்தச் சாதனத்தில் இந்த மொழியில் வாசிக்கும் குரல் இல்லை. உரையைப் படிக்கலாம்.',
        field: 'இந்த விவரம் புரியவில்லை. அதை டைப் செய்யுங்கள் அல்லது பட்டியலில் தேர்ந்தெடுங்கள்.'
    }
};

function voiceMessage(key, lang = currentLang) {
    return (VOICE_TEXT[lang] || VOICE_TEXT.en)[key];
}

function findVoiceForLang(lang) {
    loadVoices();
    const target = (VOICE_LOCALES[lang] || VOICE_LOCALES.en).toLowerCase();
    const prefix = target.split('-')[0];
    const languageOf = voice => (voice.lang || '').toLowerCase().replaceAll('_', '-');
    const matching = availableVoices.filter(v => languageOf(v).split('-')[0] === prefix);
    const exact = matching.filter(v => languageOf(v) === target);
    const candidates = exact.length ? exact : matching;
    if (lang !== 'ta') return candidates[0] || null;
    return candidates.find(v => /\b(enhanced|premium|natural|neural)\b/i.test(v.name || ''))
        || candidates.find(v => v.default)
        || candidates[0]
        || null;
}

function setVoiceNotice(key, lang = currentLang) {
    const notice = document.getElementById('voice-notice');
    if (!notice || (key === 'noVoice' && notice.dataset.kind && notice.dataset.kind !== 'noVoice')) return;
    notice.dataset.kind = key || '';
    notice.textContent = key ? voiceMessage(key, lang) : '';
    notice.classList.toggle('hidden', !key);
}

let activeSpeech = null;

const PLAYBACK_LABELS = {
    en: { starting: 'Starting audio…', playing: 'Reading aloud…', stopped: 'Read-aloud stopped. You can still read the text.', stop: 'Stop audio', replay: 'Read aloud' },
    ta: { starting: 'குரல் தொடங்குகிறது…', playing: 'வாசிக்கிறது…', stopped: 'குரல் நின்றுவிட்டது. உரையைப் படிக்கலாம்.', stop: 'குரலை நிறுத்து', replay: 'வாசித்துக் காட்டு' },
    hi: { starting: 'ऑडियो शुरू हो रहा है…', playing: 'पढ़ रहा है…', stopped: 'ऑडियो रुक गया। आप टेक्स्ट पढ़ सकते हैं।', stop: 'ऑडियो रोकें', replay: 'सुनें' }
};

function showPlaybackStatus(status, lang) {
    const panel = document.getElementById('speech-playback');
    const stop = document.getElementById('speech-stop');
    const label = document.getElementById('speech-status');
    const copy = PLAYBACK_LABELS[lang] || PLAYBACK_LABELS.en;
    const running = status === 'starting' || status === 'playing';
    label.textContent = status === 'noVoice' ? voiceMessage('noVoice', lang) : copy[status] || '';
    stop.textContent = copy.stop;
    stop.classList.toggle('hidden', !running);
    panel.classList.toggle('hidden', !status);
}

function speechChunks(text, max = 115) {
    const chunks = [];
    const phrases = text.replace(/https?:\/\/[^\s]+/g, ' ').match(/[^.!?।\n]+[.!?।]?/gu) || [];
    for (const phrase of phrases) {
        let chunk = '';
        for (const word of phrase.trim().split(/\s+/)) {
            if (!word) continue;
            if (chunk && chunk.length + word.length + 1 > max) {
                chunks.push(chunk);
                chunk = '';
            }
            chunk += (chunk ? ' ' : '') + word;
        }
        if (chunk) chunks.push(chunk);
    }
    return chunks;
}

function speakText(text, lang) {
    if (activeVoiceCapture || !text) return;
    stopSpeech();
    const voice = synthesis && typeof window.SpeechSynthesisUtterance === 'function' && findVoiceForLang(lang);
    if (!voice) { showPlaybackStatus('noVoice', lang); return; }
    const chunks = speechChunks(prepareSpeechText(text));
    if (!chunks.length) return;
    const session = { timer: null, next: 0, utterance: null };
    activeSpeech = session;
    const fail = () => {
        if (activeSpeech !== session) return;
        stopSpeech();
        showPlaybackStatus('stopped', lang);
    };
    const next = () => {
        if (activeSpeech !== session) return;
        if (session.next === chunks.length) { stopSpeech(); return; }
        try {
            const utterance = new SpeechSynthesisUtterance(chunks[session.next++]);
            session.utterance = utterance;
            const isCurrent = () => activeSpeech === session && session.utterance === utterance;
            utterance.lang = VOICE_LOCALES[lang] || VOICE_LOCALES.en;
            utterance.voice = voice;
            // Keep Tamil clear but less drawn-out; exact timbre depends on the device voice.
            utterance.rate = { en: 0.95, hi: 0.9, ta: 0.92 }[lang] || 0.95;
            if (lang === 'ta') utterance.pitch = 1.04;
            utterance.onstart = () => {
                if (!isCurrent()) return;
                clearTimeout(session.timer);
                session.timer = setTimeout(fail, 25000);
                showPlaybackStatus('playing', lang);
            };
            utterance.onend = () => {
                if (!isCurrent()) return;
                clearTimeout(session.timer);
                session.utterance = null;
                session.timer = setTimeout(next, 0);
            };
            utterance.onerror = () => { if (isCurrent()) fail(); };
            showPlaybackStatus('starting', lang);
            session.timer = setTimeout(fail, 4500);
            synthesis.speak(utterance);
        } catch (_) { fail(); }
    };
    next();
}

function stopSpeech() {
    const session = activeSpeech;
    activeSpeech = null;
    if (session) {
        clearTimeout(session.timer);
        try { synthesis?.cancel(); } catch (_) {}
    }
    if (currentAudio) {
        const audio = currentAudio;
        currentAudio = null;
        audio.pause();
    }
    showPlaybackStatus(null, currentLang);
}

function cancelVoiceCapture() {
    if (!activeVoiceCapture) return;
    const capture = activeVoiceCapture;
    capture.finish();
    try { capture.recognizer.abort(); } catch (_) {}
}

function captureVoice({ onTranscript, onFailure, onFinish = () => {} }) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR || window.isSecureContext === false) {
        onFinish();
        onFailure('unavailable');
        return;
    }
    cancelVoiceCapture();
    stopSpeech();
    let recognizer;
    try { recognizer = new SR(); }
    catch (_) {
        onFinish();
        onFailure('unavailable');
        return;
    }
    recognizer.lang = VOICE_LOCALES[currentLang] || VOICE_LOCALES.en;
    recognizer.continuous = false;
    recognizer.interimResults = false;
    let deadline;
    const capture = {
        recognizer,
        finish() {
            if (activeVoiceCapture !== capture) return false;
            activeVoiceCapture = null;
            clearTimeout(deadline);
            onFinish();
            return true;
        }
    };
    activeVoiceCapture = capture;
    const fail = reason => { if (capture.finish()) onFailure(reason); };
    recognizer.onresult = event => {
        const transcript = event.results?.[event.resultIndex ?? 0]?.[0]?.transcript?.trim();
        if (!transcript) { fail('retry'); return; }
        if (capture.finish()) onTranscript(transcript);
    };
    recognizer.onerror = ({ error }) => {
        if (error === 'aborted') { capture.finish(); return; }
        fail(['not-allowed', 'service-not-allowed'].includes(error) ? 'blocked' :
            ['network', 'language-not-supported', 'audio-capture'].includes(error) ? 'unavailable' : 'retry');
    };
    recognizer.onend = () => fail('retry');
    deadline = setTimeout(() => {
        fail('retry');
        try { recognizer.abort(); } catch (_) {}
    }, 15000);
    try { recognizer.start(); }
    catch (_) { fail('unavailable'); }
}

// ---- Speech Recognition ----
function initSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try { recognition = new SR(); } catch (_) { return; }
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onstart = () => { isListening = true; updateMicUI(true); };
    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript;
        const input = document.getElementById('collect-input');
        if (input) input.value = transcript;
        if (event.results[event.results.length - 1].isFinal) setTimeout(() => submitCollectedData(), 400);
    };
    recognition.onerror = (event) => {
        stopListening();
        if (event.error === 'not-allowed') showToast('🎤', t('voiceNotSupported', currentLang));
    };
    recognition.onend = () => { stopListening(); };
}

function toggleBigMic() {
    if (!recognition) { showToast('⚠️', t('voiceNotSupported', currentLang)); return; }
    if (isListening) recognition.stop(); else startListening();
}

function startListening() {
    if (!recognition) return;
    const langMap = { en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN' };
    recognition.lang = langMap[currentLang] || 'en-IN';
    try { recognition.start(); } catch (e) { console.error('Recognition start failed:', e); }
}

function stopListening() { isListening = false; updateMicUI(false); }

function updateMicUI(listening) {
    const bigMicBtn = document.getElementById('big-mic-btn');
    const micStatus = document.getElementById('mic-status');
    const voiceWave = document.getElementById('voice-wave-big');
    if (bigMicBtn) bigMicBtn.classList.toggle('listening', listening);
    if (voiceWave) voiceWave.classList.toggle('hidden', !listening);
    if (micStatus) {
        micStatus.textContent = listening
            ? (currentLang === 'hi' ? 'सुन रहा हूँ...' : currentLang === 'ta' ? 'கேட்கிறேன்...' : 'Listening...')
            : (currentLang === 'hi' ? 'बोलने के लिए टैप करें' : currentLang === 'ta' ? 'பேச தட்டவும்' : 'Tap to speak');
    }
}

function initKeyboardHandlers() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            if (document.activeElement === document.getElementById('collect-input')) { e.preventDefault(); submitCollectedData(); }
            else if (document.activeElement === document.getElementById('scam-input')) { e.preventDefault(); verifyScheme(); }
            else if (document.activeElement === document.getElementById('chatbot-input')) { e.preventDefault(); sendChatbotMessage(); }
        }
    });
}

// ============================================
//  LANGUAGE SELECTION
// ============================================
function selectLanguage(lang) {
    cancelVoiceCapture();
    setVoiceNotice(null);
    currentLang = lang;
    document.querySelectorAll('.language-card').forEach(card => {
        card.classList.toggle('active', card.dataset.lang === lang);
    });
    applyLanguage(lang);
    updateOfficialSchemeLink(lang);
    
    // Update example text on Page 2 if it's visible
    updateExampleText(lang);
    
    // Step 1: Voice explanation in selected language
    speakText(t('voiceLangSelected', lang), lang);
    
    showToast('🌐', getLanguageName(lang));
}

// Update example text dynamically
function updateExampleText(lang) {
    setText('voice-example-label', t('voiceExampleLabel', lang));
    setText('voice-example-text', t('voiceExampleText', lang));
}

function getLanguageName(lang) {
    return { en: 'English', hi: 'हिन्दी', ta: 'தமிழ்' }[lang] || 'English';
}

// ============================================
//  PAGE NAVIGATION
// ============================================
function navigateToPage(pageNum) {
    cancelVoiceCapture();
    stopSpeech();
    for (let i = 1; i <= 5; i++) {
        const page = document.getElementById(`page-${i}`);
        if (page) { page.classList.add('hidden'); page.classList.remove('active'); }
    }
    const targetPage = document.getElementById(`page-${pageNum}`);
    if (targetPage) { targetPage.classList.remove('hidden'); targetPage.classList.add('active'); }
    currentPage = pageNum;
    updateProgress(pageNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgress(pageNum) {
    // Progress indicator removed as per requirements
    // No visual progress dots needed
}

// ============================================
//  PAGE 1: Welcome & Trust
// ============================================
function playIntroVoice() {
    const introText = document.getElementById('ai-intro-text').textContent;
    speakText(introText, currentLang);

}

function startAnalysis() {
    navigateToPage(2);
    initializeInputMode();
    updateExampleText(currentLang);
}

// ============================================
//  INPUT MODE SELECTION (PAGE 2)
// ============================================
function selectInputMode(mode, announce = true) {
    cancelVoiceCapture();
    stopSpeech();
    currentInputMode = mode;
    
    // Update button states
    document.getElementById('voice-mode-btn').classList.toggle('active', mode === 'voice');
    document.getElementById('manual-mode-btn').classList.toggle('active', mode === 'manual');
    
    // Show/hide containers
    const voiceContainer = document.getElementById('voice-mode-container');
    const manualContainer = document.getElementById('manual-mode-container');
    
    if (mode === 'voice') {
        document.getElementById('ai-detected-card')?.classList.add('hidden');
        voiceContainer.classList.remove('hidden');
        manualContainer.classList.add('hidden');
        if (announce) speakVoiceInstructions();
    } else {
        voiceContainer.classList.add('hidden');
        manualContainer.classList.remove('hidden');
        if (announce) speakText(t('voicePage2Manual', currentLang), currentLang);
    }
}

function initializeInputMode() {
    const supported = !!(window.SpeechRecognition || window.webkitSpeechRecognition) && window.isSecureContext !== false;
    selectInputMode(supported ? 'voice' : 'manual');
    if (!supported) setVoiceNotice('unavailable');
}

function speakVoiceInstructions() {
    const lang = currentLang;
    let instruction = '';
    
    // Get the voice example text from translations
    const voiceExample = t('voiceExampleText', lang);
    
    if (lang === 'en') {
        instruction = `Please tell me about yourself. For example say: ${voiceExample}`;
    } else if (lang === 'hi') {
        instruction = `कृपया अपने बारे में बताइए। उदाहरण: ${voiceExample}`;
    } else if (lang === 'ta') {
        instruction = `தயவு செய்து உங்கள் விவரங்களை சொல்லுங்கள். உதாரணமாக: ${voiceExample}`;
    }
    
    speakText(instruction, lang);
}

// ============================================
//  FULL VOICE INPUT MODE
// ============================================
function startFullVoiceInput() {
    if (activeVoiceCapture) { cancelVoiceCapture(); return; }
    const mic = document.getElementById('voice-mic-big');
    const indicator = document.getElementById('voice-listening-indicator');
    if (!mic || !indicator) return;
    setVoiceNotice(null);
    mic.classList.add('listening');
    indicator.classList.remove('hidden');
    setFloatingAssistantState('robotListening');
    captureVoice({
        onTranscript: processVoiceTranscript,
        onFailure: reason => {
            selectInputMode('manual', false);
            setVoiceNotice(reason);
            showToast('🎤', voiceMessage(reason));
        },
        onFinish: () => {
            mic.classList.remove('listening', 'processing');
            indicator.classList.add('hidden');
            resetAssistantState();
        }
    });
}

function processVoiceTranscript(transcript) {
    const lang = currentLang;
    
    // Use existing parseUserInput function from eligibility.js
    const parsed = parseUserInput(transcript, lang);
    
    // Store detected data
    detectedData = {
        name: extractName(transcript, lang),
        age: parsed.age,
        gender: parsed.gender,
        occupation: parsed.occupation,
        state: parsed.state || extractStateFromSpeech(transcript)
    };
    
    // Display detected details
    selectInputMode('manual', false);
    displayDetectedDetails(detectedData);
    autoFillForm(detectedData);
    
    // Voice confirmation
    const confirmMsg = lang === 'hi' 
        ? 'मैंने आपकी जानकारी समझ ली है। कृपया जांचें और आगे बढ़ें।'
        : lang === 'ta'
        ? 'உங்கள் தகவல்களை புரிந்துகொண்டேன். தயவுசெய்து சரிபார்த்து தொடரவும்.'
        : 'I have understood your details. Please review and proceed.';
    
    speakText(confirmMsg, lang);
}

function extractName(text, lang) {
    // Enhanced name extraction - look for various patterns
    const patterns = {
        en: [
            /(?:my name is|i am|i'm|name is)\s+([a-z]+(?:\s+[a-z]+)?)/i,
            /^([a-z]+(?:\s+[a-z]+)?),/i  // Name at start followed by comma
        ],
        hi: [
            /(?:मेरा नाम|मैं)\s+([^\s,]+(?:\s+[^\s,]+)?)/i,
            /^([^\s,]+(?:\s+[^\s,]+)?),/i
        ],
        ta: [
            /(?:என் பெயர்|நான்)\s+([^\s,]+(?:\s+[^\s,]+)?)/i,
            /^([^\s,]+(?:\s+[^\s,]+)?),/i
        ]
    };
    
    const langPatterns = patterns[lang] || patterns.en;
    
    for (const pattern of langPatterns) {
        const match = text.match(pattern);
        if (match && match[1]) {
            return match[1].trim();
        }
    }
    
    return '';
}

function displayDetectedDetails(data) {
    const card = document.getElementById('ai-detected-card');
    const grid = document.getElementById('detected-grid');
    const lang = currentLang;
    
    // Hide listening indicator
    const listeningIndicator = document.getElementById('voice-listening-indicator');
    if (listeningIndicator) {
        listeningIndicator.classList.add('hidden');
    }
    
    // Reset assistant state
    resetAssistantState();
    
    grid.innerHTML = '';
    
    const fields = [
        { key: 'name', label: lang === 'hi' ? 'नाम' : lang === 'ta' ? 'பெயர்' : 'Name', value: data.name || '—' },
        { key: 'age', label: lang === 'hi' ? 'उम्र' : lang === 'ta' ? 'வயது' : 'Age', value: data.age || '—' },
        { key: 'gender', label: lang === 'hi' ? 'लिंग' : lang === 'ta' ? 'பாலினம்' : 'Gender', value: data.gender ? (lang === 'hi' ? (data.gender === 'female' ? 'महिला' : 'पुरुष') : lang === 'ta' ? (data.gender === 'female' ? 'பெண்' : 'ஆண்') : data.gender) : '—' },
        { key: 'occupation', label: lang === 'hi' ? 'व्यवसाय' : lang === 'ta' ? 'தொழில்' : 'Occupation', value: data.occupation ? getOccupationLabel(data.occupation, lang) : '—' },
        { key: 'state', label: lang === 'hi' ? 'राज्य' : lang === 'ta' ? 'மாநிலம்' : 'State', value: data.state || '—' },
    ];
    
    fields.forEach(field => {
        const div = document.createElement('div');
        div.className = 'detected-field';
        div.innerHTML = `
            <span class="detected-label">${field.label}</span>
            <span class="detected-value">${escapeHtml(String(field.value))}</span>
        `;
        grid.appendChild(div);
    });
    
    // Update the card title
    const detectedTitle = document.getElementById('detected-title');
    if (detectedTitle) {
        detectedTitle.textContent = lang === 'hi' 
            ? 'पहचाने गए विवरण की समीक्षा करें'
            : lang === 'ta' 
            ? 'பதிவான விவரங்களைச் சரிபாருங்கள்'
            : 'Review Transcribed Details';
    }
    
    // Update button text for "Edit Details"
    const editBtn = document.getElementById('edit-detected-btn');
    const editText = document.getElementById('edit-detected-text');
    if (editText) {
        editText.textContent = lang === 'hi' 
            ? 'विवरण संपादित करें' 
            : lang === 'ta' 
            ? 'விவரங்களை திருத்து' 
            : 'Edit Details';
    }
    
    // Add Confirm Details button if it doesn't exist
    let confirmBtn = document.getElementById('confirm-detected-btn');
    if (!confirmBtn) {
        confirmBtn = document.createElement('button');
        confirmBtn.id = 'confirm-detected-btn';
        confirmBtn.className = 'confirm-detected-btn';
        confirmBtn.onclick = confirmDetectedDetails;
        
        const confirmText = document.createElement('span');
        confirmText.id = 'confirm-detected-text';
        confirmText.textContent = lang === 'hi' 
            ? 'विवरण की पुष्टि करें' 
            : lang === 'ta' 
            ? 'விவரங்களை உறுதிப்படுத்து' 
            : 'Confirm Details';
        
        confirmBtn.appendChild(confirmText);
        
        // Insert confirm button before edit button
        if (editBtn) {
            editBtn.parentNode.insertBefore(confirmBtn, editBtn);
        }
    } else {
        // Update existing button text
        const confirmText = document.getElementById('confirm-detected-text');
        if (confirmText) {
            confirmText.textContent = lang === 'hi' 
                ? 'विवरण की पुष्टि करें' 
                : lang === 'ta' 
                ? 'விவரங்களை உறுதிப்படுத்து' 
                : 'Confirm Details';
        }
    }
    
    card.classList.remove('hidden');
    
    // Scroll to card
    setTimeout(() => {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
}

function confirmDetectedDetails() {
    // Submit the form as it looks now, not the old transcript snapshot.
    const before = document.getElementById('applicant-form');
    const missing = ['name', 'age', 'gender', 'occupation', 'state'].filter(key => !document.getElementById('input-' + key)?.value);
    if (missing.length) {
        askFollowUpQuestion(missing);
        document.getElementById('input-' + missing[0])?.focus();
        return;
    }
    if (before.reportValidity()) submitApplicantForm();
}

function autoFillForm(data) {
    // Show manual form container
    const manualContainer = document.getElementById('manual-mode-container');
    manualContainer.classList.remove('hidden');
    
    // Fill form fields
    if (data.name) document.getElementById('input-name').value = data.name;
    if (data.age) document.getElementById('input-age').value = data.age;
    if (data.gender) document.getElementById('input-gender').value = data.gender;
    if (data.occupation) {
        const field = document.getElementById('input-occupation');
        const option = [...field.options].find(choice =>
            choice.value && normalizeOccupation(choice.value) === normalizeOccupation(data.occupation));
        field.value = option?.value || '';
    }
    if (data.state) {
        const field = document.getElementById('input-state');
        const option = [...field.options].find(choice =>
            normalizeEligibilityState(choice.value) === normalizeEligibilityState(data.state));
        field.value = option?.value || '';
    }
    
    // Update collectedProfile
    collectedProfile.age = data.age;
    collectedProfile.gender = data.gender;
    collectedProfile.occupation = data.occupation;
    collectedProfile.state = data.state;
}

function editDetectedDetails() {
    // Switch to manual mode to allow editing
    selectInputMode('manual');
    
    // Scroll to form
    setTimeout(() => {
        document.getElementById('manual-mode-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

// ============================================
//  PAGE 2: Data Collection
// ============================================
function useExample(btn) {
    document.getElementById('collect-input').value = btn.dataset.text;
    submitCollectedData();
}

function submitCollectedData() {
    const input = document.getElementById('collect-input');
    const text = input.value.trim();
    if (!text) return;
    collectedRawText = text;
    const parsed = parseUserInput(text, currentLang);
    if (parsed.age) collectedProfile.age = parsed.age;
    if (parsed.occupation) collectedProfile.occupation = parsed.occupation;
    if (parsed.gender) collectedProfile.gender = parsed.gender;
    if (parsed.state) collectedProfile.state = parsed.state;
    showProfilePreview(collectedProfile);
}

function showProfilePreview(profile) {
    const preview = document.getElementById('profile-preview');
    preview.classList.remove('hidden');
    const lang = currentLang;
    const ageEl = document.getElementById('pv-age-val'); const ageItem = document.getElementById('pv-age');
    if (profile.age) { ageEl.textContent = profile.age; ageItem.classList.add('detected'); } else { ageEl.textContent = '—'; ageItem.classList.remove('detected'); }
    const occEl = document.getElementById('pv-occ-val'); const occItem = document.getElementById('pv-occ');
    if (profile.occupation) { occEl.textContent = getOccupationLabel(profile.occupation, lang); occItem.classList.add('detected'); } else { occEl.textContent = '—'; occItem.classList.remove('detected'); }
    const genEl = document.getElementById('pv-gen-val'); const genItem = document.getElementById('pv-gen');
    if (profile.gender) { genEl.textContent = lang === 'hi' ? (profile.gender === 'female' ? 'महिला' : profile.gender === 'male' ? 'पुरुष' : 'अन्य / नहीं बताया') : lang === 'ta' ? (profile.gender === 'female' ? 'பெண்' : profile.gender === 'male' ? 'ஆண்' : 'மற்றவை / கூறவில்லை') : profile.gender === 'female' ? 'Female' : profile.gender === 'male' ? 'Male' : 'Other / not specified'; genItem.classList.add('detected'); } else { genEl.textContent = '—'; genItem.classList.remove('detected'); }
    const stateEl = document.getElementById('pv-state-val'); const stateItem = document.getElementById('pv-state');
    if (profile.state) { stateEl.textContent = profile.state.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '); stateItem.classList.add('detected'); } else { stateEl.textContent = '—'; stateItem.classList.remove('detected'); }
    document.querySelector('#pv-age .pv-label').textContent = lang === 'hi' ? 'उम्र' : lang === 'ta' ? 'வயது' : 'Age';
    document.querySelector('#pv-occ .pv-label').textContent = lang === 'hi' ? 'व्यवसाय' : lang === 'ta' ? 'தொழில்' : 'Occupation';
    document.querySelector('#pv-gen .pv-label').textContent = lang === 'hi' ? 'लिंग' : lang === 'ta' ? 'பாலினம்' : 'Gender';
    document.querySelector('#pv-state .pv-label').textContent = lang === 'hi' ? 'राज्य' : lang === 'ta' ? 'மாநிலம்' : 'State';
    const confirmMsg = lang === 'hi' ? `समझ गया। उम्र ${profile.age || 'अज्ञात'}, व्यवसाय ${profile.occupation ? getOccupationLabel(profile.occupation, lang) : 'अज्ञात'}। अब योजनाएं खोजते हैं।`
        : lang === 'ta' ? `புரிந்தது. வயது ${profile.age || 'தெரியவில்லை'}, தொழில் ${profile.occupation ? getOccupationLabel(profile.occupation, lang) : 'தெரியவில்லை'}. இப்போது திட்டங்களைத் தேடுவோம்.`
            : `Got it. Age ${profile.age || 'unknown'}, occupation ${profile.occupation ? getOccupationLabel(profile.occupation, lang) : 'unknown'}. Let me find schemes for you.`;
    speakText(confirmMsg, lang);
    setTimeout(() => { preview.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 200);
}

// ============================================
//  PAGE 3: AI Agent Reasoning
// ============================================
function runAgentAnalysis() {
    navigateToPage(3);
    const profile = { ...collectedProfile };
    const lang = currentLang;
    
    // Show loading state with proper titles
    document.getElementById('page3-title').textContent = t('analyzingTitle', lang);
    document.getElementById('page3-desc').textContent = t('analyzingDesc', lang);
    document.getElementById('analyzing-message').textContent = t('analyzingMessage', lang);
    
    // Show analyzing container, hide reasoning steps
    const analyzingContainer = document.getElementById('analyzing-container');
    const reasoningContainer = document.getElementById('reasoning-container');
    if (analyzingContainer) analyzingContainer.classList.remove('hidden');
    if (reasoningContainer) reasoningContainer.classList.add('hidden');
    document.getElementById('results-summary').classList.add('hidden');
    
    // Set assistant to thinking state
    setAssistantState('thinking');
    setFloatingAssistantState('robotThinking');
    
    // Voice announcement
    speakText(t('analyzingDesc', lang), lang);
    
    // Animate progress steps sequentially
    const steps = [
        { id: 'step-1', delay: 0 },
        { id: 'step-2', delay: 800 },
        { id: 'step-3', delay: 1600 },
        { id: 'step-4', delay: 2400 }
    ];
    
    steps.forEach(({ id, delay }) => {
        setTimeout(() => {
            const stepEl = document.getElementById(id);
            if (stepEl) {
                // Mark previous steps as completed
                steps.forEach(s => {
                    if (s.delay < delay) {
                        const prevStep = document.getElementById(s.id);
                        if (prevStep) {
                            prevStep.classList.remove('active');
                            prevStep.classList.add('completed');
                            prevStep.innerHTML = '✓ ' + prevStep.textContent.replace('⏳ ', '').replace('✓ ', '');
                        }
                    }
                });
                // Mark current step as active
                stepEl.classList.add('active');
                stepEl.innerHTML = '⏳ ' + stepEl.textContent.replace('⏳ ', '').replace('✓ ', '');
            }
        }, delay);
    });
    
    // Simulate analysis (3 seconds)
    setTimeout(() => {
        // Mark last step as completed
        const lastStep = document.getElementById('step-4');
        if (lastStep) {
            lastStep.classList.remove('active');
            lastStep.classList.add('completed');
            lastStep.innerHTML = '✓ ' + lastStep.textContent.replace('⏳ ', '').replace('✓ ', '');
        }
        
        analysisResults = evaluateDemoSchemes(profile, lang);

        // Hide analyzing container
        if (analyzingContainer) analyzingContainer.classList.add('hidden');
        
        // Navigate to results page (Page 4)
        setTimeout(() => {
            goToExplanations();
        }, 500);
    }, 3200);
}

function getReasoningSteps(profile, lang) {
    const steps = [];
    steps.push({ icon: '📥', text: lang === 'hi' ? '<strong>प्रोफ़ाइल लोड हो रहा है...</strong> आपकी जानकारी प्राप्त हुई।' : lang === 'ta' ? '<strong>சுயவிவரம் ஏற்றப்படுகிறது...</strong> உங்கள் தகவல் பெறப்பட்டது.' : '<strong>Loading profile...</strong> Your information has been received.', status: 'success' });
    if (profile.age) steps.push({ icon: '🎂', text: lang === 'hi' ? `<strong>उम्र विश्लेषण:</strong> ${profile.age} वर्ष — उम्र-आधारित फ़िल्टर लागू किए जा रहे हैं।` : lang === 'ta' ? `<strong>வயது பகுப்பாய்வு:</strong> ${profile.age} வயது — வயது சார்ந்த வடிகட்டிகள் பயன்படுத்தப்படுகின்றன.` : `<strong>Age analysis:</strong> ${profile.age} years — applying age-based eligibility filters.`, status: 'success' });
    if (profile.occupation) { const occLabel = getOccupationLabel(profile.occupation, lang); steps.push({ icon: '💼', text: lang === 'hi' ? `<strong>व्यवसाय विश्लेषण:</strong> ${occLabel} — व्यवसाय-विशिष्ट योजनाओं की जांच हो रही है।` : lang === 'ta' ? `<strong>தொழில் பகுப்பாய்வு:</strong> ${occLabel} — தொழில் சார்ந்த திட்டங்கள் சரிபார்க்கப்படுகின்றன.` : `<strong>Occupation analysis:</strong> ${occLabel} — checking occupation-specific schemes.`, status: 'success' }); }
    if (profile.gender) steps.push({ icon: '👤', text: lang === 'hi' ? `<strong>लिंग जांच:</strong> ${profile.gender === 'female' ? 'महिला' : profile.gender === 'male' ? 'पुरुष' : 'अन्य / नहीं बताया'} — लिंग-विशिष्ट योजनाएं शामिल की जा रही हैं।` : lang === 'ta' ? `<strong>பாலின சரிபார்ப்பு:</strong> ${profile.gender === 'female' ? 'பெண்' : profile.gender === 'male' ? 'ஆண்' : 'மற்றவை / கூறவில்லை'} — பாலின-குறிப்பிட்ட திட்டங்கள் சேர்க்கப்படுகின்றன.` : `<strong>Gender check:</strong> ${profile.gender === 'female' ? 'Female' : profile.gender === 'male' ? 'Male' : 'Other / not specified'} — including gender-specific schemes.`, status: 'success' });
    steps.push({ icon: '🔍', text: lang === 'hi' ? `<strong>डेटाबेस मिलान:</strong> ${Object.keys(VERIFIED_SCHEMES).length} नमूना योजनाओं से मिलान किया जा रहा है...` : lang === 'ta' ? `<strong>தரவுத்தள ஒப்பீடு:</strong> ${Object.keys(VERIFIED_SCHEMES).length} மாதிரித் திட்டங்களுடன் ஒப்பிடப்படுகிறது...` : `<strong>Database matching:</strong> Matching against ${Object.keys(VERIFIED_SCHEMES).length} sample catalog entries...`, status: 'processing' });
    steps.push({ icon: '⚙️', text: lang === 'hi' ? '<strong>पात्रता गणना:</strong> नियम-आधारित तर्क इंजन चल रहा है।' : lang === 'ta' ? '<strong>தகுதி கணக்கீடு:</strong> விதி அடிப்படையிலான தர்க்க இயந்திரம் இயங்குகிறது.' : '<strong>Eligibility computation:</strong> Rule-based reasoning engine running.', status: 'processing' });
    steps.push({ icon: '✅', text: lang === 'hi' ? '<strong>विश्लेषण पूरा!</strong> परिणाम तैयार हैं।' : lang === 'ta' ? '<strong>பகுப்பாய்வு முடிந்தது!</strong> முடிவுகள் தயார்.' : '<strong>Analysis complete!</strong> Results are ready.', status: 'success' });
    return steps;
}

function addReasoningStep(step) {
    const stepsContainer = document.getElementById('reasoning-steps');
    const div = document.createElement('div');
    div.className = `reasoning-step ${step.status}`;
    div.innerHTML = `<span class="step-icon">${step.status === 'processing' ? '⏳' : step.icon}</span><span class="step-text">${step.text}</span>`;
    stepsContainer.appendChild(div);
    div.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (step.status === 'processing') {
        setTimeout(() => { div.classList.remove('processing'); div.classList.add('success'); div.querySelector('.step-icon').textContent = step.icon; }, 500);
    }
}

function evaluateDemoSchemes(profile, lang) {
    const eligible = [], notEligible = [], needsInfo = [], verifyOfficial = [];
    for (const [id, scheme] of Object.entries(VERIFIED_SCHEMES)) {
        if (scheme.browseOnly) continue;
        const result = checkEligibility(profile, scheme, lang);
        const bucket = result.status === 'need_more_info' ? needsInfo :
            result.status === 'verify_official' ? verifyOfficial : result.eligible ? eligible : notEligible;
        bucket.push({ scheme, result, id });
    }
    return { eligible, notEligible, needsInfo, verifyOfficial, profile };
}

function computeAndShowResults(profile, lang) {
    analysisResults = evaluateDemoSchemes(profile, lang);
    renderResults(analysisResults.eligible, analysisResults.notEligible, lang);
}

function demoDisclaimer(lang) {
    return lang === 'hi' ? 'ये केवल डेमो सुझाव हैं। पात्रता की पुष्टि आधिकारिक योजना वेबसाइट पर करें।' :
        lang === 'ta' ? 'இவை மாதிரிப் பரிந்துரைகள் மட்டுமே. தகுதியைத் திட்டத்தின் அதிகாரப்பூர்வ இணையதளத்தில் உறுதிசெய்யுங்கள்.' :
        'These are demo matches, not confirmed eligibility. Check the official scheme website.';
}

function updateOfficialSchemeLink(lang) {
    const destination = document.getElementById('home-official-scheme');
    if (destination) destination.replaceChildren(makeOfficialSchemeLink(lang, 'official-scheme-search-home'));
}

function makeOfficialSchemeLink(lang, id = 'official-scheme-search') {
    const link = document.createElement('a');
    link.id = id;
    link.className = 'official-scheme-link';
    link.href = 'https://www.myscheme.gov.in/search';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = lang === 'ta' ? 'அதிகாரப்பூர்வ myScheme தளத்தில் திட்டங்களைத் தேடுங்கள்' :
        lang === 'hi' ? 'आधिकारिक myScheme पर योजनाएँ खोजें' : 'Browse government schemes on official myScheme';
    return link;
}

function matchLabel(lang) {
    return lang === 'hi' ? 'डेमो मिलान' : lang === 'ta' ? 'மாதிரிப் பொருத்தம்' : 'Demo match';
}

const SCHEME_THUMBNAILS = {
    'pm-kisan': ['agriculture', '🌾'], 'pm-kisan-maandhan': ['agriculture', '🌾'],
    pmay: ['home', '🏠'], 'pm-surya-ghar': ['home', '☀️'], ujjwala: ['home', '🔥'],
    pmjdy: ['finance', '🏦'], pmjjby: ['finance', '🛡️'], pmsby: ['finance', '🛡️'],
    mudra: ['finance', '💼'], 'atal-pension': ['finance', '💼'],
    'sukanya-samriddhi': ['finance', '💰'], 'stand-up-india': ['finance', '💼'],
    'ayushman-bharat': ['health', '✚'], 'tn-free-laptop': ['education', '💻'],
    'scholarship-nsp': ['education', '🎓'], 'tn-tribal-scholarship': ['education', '🎓'],
    'tamil-pudhalvan': ['education', '🎓'], 'pudhumai-penn': ['education', '🎓'],
    'vetri-laptop': ['education', '💻'], 'magalir-urimai': ['finance', '₹'],
    'tn-first-graduate': ['education', '🎓'], 'tn-postmatric-adw': ['education', '📚'],
    'thozhi-hostel': ['home', '🏠'], 'vidiyal-payanam': ['general', '🚌'],
    'vetri-magalir-goats': ['agriculture', '🐐'], 'tn-free-milch-cow': ['agriculture', '🐄'],
    pmkvy: ['education', '📚'], 'pm-viksit-bharat-rozgar': ['finance', '💼']
};

function getSchemeIcon(id) { return SCHEME_THUMBNAILS[id]?.[1] || '▤'; }

// These decorative illustrations never fetch an image or imply official endorsement.
function schemeThumbnail(id) {
    const tile = document.createElement('span');
    tile.className = 'scheme-thumb thumb-' + (SCHEME_THUMBNAILS[id]?.[0] || 'general');
    tile.setAttribute('aria-hidden', 'true');
    tile.textContent = getSchemeIcon(id);
    return tile;
}

function makeCatalogCard(scheme, lang, note, url = scheme.officialUrl) {
    const card = document.createElement('article');
    card.className = 'explanation-card catalog-card';
    card.appendChild(schemeThumbnail(scheme.id));
    const body = document.createElement('div');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = scheme.name[lang] || scheme.name.en;
    const text = document.createElement('p');
    text.textContent = note;
    body.append(link, text);
    if (scheme.sourceDate) {
        const source = document.createElement('small');
        source.textContent = (lang === 'ta' ? 'அதிகாரப்பூர்வ ஆவணத் தேதி: ' :
            lang === 'hi' ? 'आधिकारिक स्रोत की तारीख: ' : 'Official source date: ') + scheme.sourceDate;
        body.appendChild(source);
    }
    card.appendChild(body);
    return card;
}

function makeSchemeCatalog(lang) {
    const region = document.createElement('section');
    region.id = 'local-scheme-catalog';
    const title = document.createElement('h3');
    title.textContent = lang === 'ta' ? 'புதிதாகச் சேர்த்த மற்றும் புதுப்பித்த திட்டங்கள்' :
        lang === 'hi' ? 'नए जोड़े गए और अपडेट किए गए कार्यक्रम' : 'New and updated in this catalog';
    const hint = document.createElement('p');
    hint.textContent = lang === 'ta' ? 'இவை தகுதி முடிவுகள் அல்ல. திட்டத்தைக் கிளிக் செய்து அதிகாரப்பூர்வ விதிகளைப் பாருங்கள்.' :
        lang === 'hi' ? 'यह पात्रता का निर्णय नहीं है। आधिकारिक नियम देखने के लिए योजना खोलें।' :
        'Browse these additions without an eligibility verdict. Select a scheme to read its official source.';
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'scheme-catalog-search';
    input.placeholder = lang === 'ta' ? 'உள்ளூர் பட்டியலில் திட்டத்தைத் தேடுங்கள்' :
        lang === 'hi' ? 'स्थानीय सूची में योजना खोजें' : 'Search this sample catalog';
    input.setAttribute('aria-label', input.placeholder);
    const results = document.createElement('div');
    results.className = 'scheme-catalog-grid';
    const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
    const update = () => {
        const q = normalize(input.value);
        const all = Object.values(VERIFIED_SCHEMES);
        const options = q ? all.filter(scheme =>
            q.split(' ').every(word => normalize([scheme.id, ...Object.values(scheme.name), ...(scheme.aliases || [])].join(' ')).includes(word))) :
            all.filter(scheme => scheme.catalogAdded).sort((a, b) => (b.sourceDate || '').localeCompare(a.sourceDate || ''));
        results.replaceChildren(...options.map(scheme => makeCatalogCard(scheme, lang, scheme.description[lang] || scheme.description.en)));
        if (!options.length) results.textContent = lang === 'ta' ? 'மாதிரிப் பட்டியலில் இல்லை. அதிகாரப்பூர்வ myScheme-ல் தேடுங்கள்.' :
            lang === 'hi' ? 'स्थानीय सूची में नहीं मिला। आधिकारिक myScheme पर खोजें।' :
            'Not in this sample catalog. Try official myScheme above.';
    };
    input.addEventListener('input', update);
    region.append(title, hint, input, results);
    update();
    return region;
}

function renderResults(eligible, notEligible, lang) {
    const summary = document.getElementById('results-summary');
    document.getElementById('results-title').textContent = matchLabel(lang);
    document.getElementById('results-subtitle').textContent = lang === 'hi' ? `${eligible.length} योजनाएं मिलीं` : lang === 'ta' ? `${eligible.length} திட்டங்கள் கிடைத்தன` : `${eligible.length} schemes found for you`;
    document.getElementById('eligible-title').textContent = `${matchLabel(lang)} (${eligible.length})`;

    // Render improved scheme cards with numbering
    renderImprovedSchemeCards(eligible, lang);

    summary.classList.remove('hidden');
    // Speak results + chatbot hint
    speakText(demoDisclaimer(lang), lang);
    document.getElementById('explain-btn-text').textContent = t('explainBtn', lang);
}

function speakSchemeDetails(schemeId) {
    const found = analysisResults?.eligible.find(entry => entry.id === schemeId);
    if (found) speakText(found.result.explanation, currentLang);
}

function navigateToSchemeDetails(schemeId) {
    if (!analysisResults) return;
    const schemeIndex = analysisResults.eligible.findIndex(e => e.id === schemeId);
    if (schemeIndex === -1) return;
    
    // Set active scheme and navigate to Page 5 (guide page)
    activeGuideSchemeIndex = schemeIndex;
    goToGuide();
}

function getShortIneligibleReason(result, lang) {
    const explanation = result.explanation;
    const lines = explanation.split('\n').filter(l => l.trim().startsWith('•'));
    if (lines.length > 0) {
        const reason = lines.find(l => l.includes('not') || l.includes('नहीं') || l.includes('இல்லை') || l.includes('but') || l.includes('लेकिन') || l.includes('ஆனால்'));
        if (reason) return reason.replace('•', '').trim().substring(0, 80);
    }
    return lang === 'hi' ? 'पात्र नहीं' : lang === 'ta' ? 'தகுதி இல்லை' : 'Not eligible';
}

// ============================================
//  PAGE 4: Human AI Explanation
// ============================================
function goToExplanations() {
    navigateToPage(4);
    if (!analysisResults) return;
    const lang = currentLang;
    
    // Render scheme cards at the top of Page 4
    const container = document.getElementById('explanation-cards');
    container.innerHTML = '';
    const disclaimer = document.createElement('p');
    disclaimer.className = 'page-desc';
    disclaimer.textContent = demoDisclaimer(lang);
    container.appendChild(disclaimer);
    container.appendChild(makeOfficialSchemeLink(lang));
    container.appendChild(makeSchemeCatalog(lang));
    if (analysisResults.needsInfo.length) {
        const missing = document.createElement('p');
        missing.id = 'eligibility-missing-info';
        missing.className = 'page-desc';
        const fields = [...new Set(analysisResults.needsInfo.flatMap(({ result }) => result.missing_fields))];
        missing.textContent = missingEligibilityMessage(fields, lang);
        container.appendChild(missing);
    }

    if (analysisResults.verifyOfficial.length) {
        const section = document.createElement('section');
        section.id = 'eligibility-verify-official';
        section.className = 'schemes-section';
        const heading = document.createElement('h3');
        heading.textContent = lang === 'ta' ? 'அதிகாரப்பூர்வமாகச் சரிபார்க்க வேண்டிய திட்டங்கள்' :
            lang === 'hi' ? 'आधिकारिक तौर पर जाँचने वाली योजनाएँ' : 'Schemes to verify officially';
        section.appendChild(heading);
        for (const { scheme, result } of analysisResults.verifyOfficial) {
            section.appendChild(makeCatalogCard(scheme, lang, result.explanation,
                result.unchecked_fields.includes('seniorPmjay') ? 'https://beneficiary.nha.gov.in/' : scheme.officialUrl));
        }
        container.appendChild(section);
    }

    // Add scheme cards section before explanations
    const schemeCardsSection = document.createElement('div');
    schemeCardsSection.className = 'schemes-section';
    schemeCardsSection.innerHTML = `
        <h3 class="schemes-section-title eligible-title" id="eligible-title-page4">✅ ${matchLabel(lang)} (${analysisResults.eligible.length})</h3>
        <div class="scheme-cards-grid" id="eligible-cards-page4"></div>
    `;
    container.appendChild(schemeCardsSection);
    
    // Render improved scheme cards
    renderImprovedSchemeCardsPage4(analysisResults.eligible, lang);
    
    // Only eligible schemes explanations
    analysisResults.eligible.forEach(({ scheme, result }, index) => {
        const card = createExplanationCard(scheme, result, '✅', index, lang);
        container.appendChild(card);
    });
    
    document.getElementById('scam-title').textContent = lang === 'hi' ? 'धोखाधड़ी जांच' : lang === 'ta' ? 'மோசடி சரிபார்ப்பு' : 'Scam Alert Check';
    document.getElementById('scam-desc').textContent = lang === 'hi' ? 'डेमो सूची में योजना का नाम देखें। संदेश की सत्यता की पुष्टि नहीं होती।' : lang === 'ta' ? 'மாதிரிப் பட்டியலில் திட்டப் பெயரைத் தேடலாம். செய்தியின் உண்மைத்தன்மையை இது உறுதி செய்யாது.' : 'Check a scheme name against the demo catalog, not whether a message is genuine.';
    document.getElementById('scam-input').placeholder = t('scamPlaceholder', lang);
    document.getElementById('scam-verify-btn').textContent = t('scamVerifyBtn', lang);
    document.getElementById('guide-btn-text').textContent = t('guideBtn', lang);
    // Results are readable immediately. Speak only when a user requests a result.
}

// Render scheme cards on Page 4
function renderImprovedSchemeCardsPage4(eligible, lang) {
    const eligibleContainer = document.getElementById('eligible-cards-page4');
    if (!eligibleContainer) return;
    
    eligibleContainer.innerHTML = '';
    
    const schemesToShow = eligible;
    
    schemesToShow.forEach(({ scheme, result, id }, idx) => {
        const card = document.createElement('div');
        card.className = 'scheme-card-realistic';
        card.style.animationDelay = `${idx * 0.1}s`;
        
        const docs = result.missing_documents || [];
        const docsPreview = docs.slice(0, 3).join(', ');

        
        card.innerHTML = `
            <div class="scheme-number-badge">${idx + 1}</div>
            <div class="scheme-image-container">
                <span class="scheme-thumb-slot"></span>
                <div class="scheme-eligibility-overlay">
                    <span class="eligibility-percentage">${matchLabel(lang)}</span>
                </div>
            </div>
            <div class="scheme-card-content">
                <h3 class="scheme-card-name">${scheme.name[lang]}</h3>
                <p class="scheme-card-description">${scheme.description[lang]}</p>
                <div class="scheme-required-docs">
                    <strong>${t('requiredDocs', lang)}:</strong> ${docsPreview}${docs.length > 3 ? '...' : ''}
                </div>
                <div class="scheme-card-actions">
                    <button class="scheme-listen-btn" onclick="speakSchemeDetails('${id}'); event.stopPropagation();">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                            <polygon points="5 3 19 12 5 21 5 3"/>
                        </svg>
                        ${t('listenBtn', lang)}
                    </button>
                </div>
            </div>
        `;
        
        card.onclick = (e) => {
            if (!e.target.closest('.scheme-listen-btn')) {
                navigateToSchemeDetails(id);
            }
        };
        
        card.querySelector('.scheme-thumb-slot')?.replaceWith(schemeThumbnail(id));
        eligibleContainer.appendChild(card);
    });
}

function createExplanationCard(scheme, result, statusIcon, index, lang) {
    const card = document.createElement('div');
    card.className = 'explanation-card';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
        <div class="exp-header"><span class="exp-status">${statusIcon}</span><span class="exp-name">${scheme.name[lang]}</span></div>
        <div class="exp-body">
            <p class="exp-text">${escapeHtml(result.explanation)}</p>
            <button class="exp-voice-btn" type="button">
                <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                ${t('listenBtn', lang)}
            </button>
        </div>
    `;
    card.querySelector('.exp-voice-btn').addEventListener('click', () => speakText(result.explanation, lang));
    return card;
}

// ============================================
//  SCAM ALERT CHECK
// ============================================
function verifyScheme() {
    const input = document.getElementById('scam-input');
    const text = input.value.trim();
    if (!text) return;
    const resultDiv = document.getElementById('scam-result');
    const lang = currentLang;
    const scheme = findSchemeByName(text);
    resultDiv.className = 'scam-result unverified';
    if (scheme) {
        resultDiv.textContent = lang === 'hi' ? 'डेमो सूची में नाम मिला। इससे संदेश असली साबित नहीं होता। आधिकारिक साइट पर जाँचें।' :
            lang === 'ta' ? 'மாதிரிப் பட்டியலில் பெயர் உள்ளது. அதனால் அந்தச் செய்தி உண்மை என நிரூபிக்க முடியாது. அதிகாரப்பூர்வ தளத்தில் பாருங்கள்.' :
            'A name matches the demo catalog. This does not verify the message. Check the official scheme website.';
        const link = document.createElement('a');
        link.href = scheme.officialUrl;
        link.textContent = scheme.name[lang];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        resultDiv.append(' ', link);
    } else {
        resultDiv.textContent = lang === 'hi' ? 'डेमो सूची में नहीं मिला। यह धोखाधड़ी का प्रमाण नहीं है।' :
            lang === 'ta' ? 'மாதிரிப் பட்டியலில் இல்லை. இதனால் மட்டும் இது மோசடி என்று சொல்ல முடியாது.' :
            'Not in the demo catalog. This is not proof of a scam.';
    }
    speakText(resultDiv.textContent, lang);
    resultDiv.classList.remove('hidden');
}

// ============================================
//  PAGE 5: Guided Application + How to Apply
// ============================================
function goToGuide() {
    if (!analysisResults || analysisResults.eligible.length === 0) {
        showToast('ℹ️', currentLang === 'hi' ? 'कोई डेमो मिलान नहीं।' :
            currentLang === 'ta' ? 'மாதிரிப் பொருத்தம் எதுவும் இல்லை.' : 'No demo matches to show.');
        return;
    }
    const index = Math.min(activeGuideSchemeIndex, analysisResults.eligible.length - 1);
    navigateToPage(5);
    const lang = currentLang;
    const tabContainer = document.getElementById('guide-scheme-selector');
    tabContainer.innerHTML = '';
    analysisResults.eligible.forEach(({ scheme }, index) => {
        const tab = document.createElement('button');
        tab.className = 'guide-scheme-tab';
        tab.textContent = scheme.name[lang];
        tab.onclick = () => switchGuideScheme(index);
        tabContainer.appendChild(tab);
    });
    switchGuideScheme(index);
    buildJsonOutput();
    document.getElementById('restart-btn-text').textContent = t('restartBtn', lang);

}

function switchGuideScheme(index) {
    activeGuideSchemeIndex = index;
    document.querySelectorAll('.guide-scheme-tab').forEach((tab, i) => tab.classList.toggle('active', i === index));
    const { scheme, result } = analysisResults.eligible[index];
    renderGuideContent(scheme, result, analysisResults.profile, currentLang);
}

function getHowToApplySteps(scheme, lang) {
    const url = scheme.officialUrl;
    const link = '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="scheme-link">' + url + '</a>';
    const steps = {
        en: { online: [link, 'Check current eligibility, documents and how to apply on the scheme website.'],
            offline: ['If an in-person route exists, use the address or helpline published on the scheme website.'] },
        hi: { online: [link, 'पात्रता, दस्तावेज़ और आवेदन का तरीका योजना की वेबसाइट पर देखें।'],
            offline: ['यदि ऑफ़लाइन विकल्प है, तो योजना की वेबसाइट पर दिए पते या हेल्पलाइन का उपयोग करें।'] },
        ta: { online: [link, 'தகுதி, ஆவணங்கள், விண்ணப்பிக்கும் முறை ஆகியவற்றைத் திட்டத்தின் இணையதளத்தில் பாருங்கள்.'],
            offline: ['நேரில் விண்ணப்பிக்கும் வழி இருந்தால், திட்டத் தளத்தில் கொடுக்கப்பட்ட முகவரி அல்லது உதவி எண்ணைப் பயன்படுத்துங்கள்.'] }
    };
    return steps[lang] || steps.en;
}

function renderGuideContent(scheme, result, profile, lang) {
    const guideContainer = document.getElementById('guide-container');
    const profileSection = document.getElementById('guide-profile');
    
    if (!guideContainer || !profileSection) return;
    
    // Remove ALL existing video and eligibility sections to prevent duplicates
    // Use querySelectorAll to catch all instances
    guideContainer.querySelectorAll('.video-section').forEach(el => el.remove());
    guideContainer.querySelectorAll('.eligibility-display').forEach(el => el.remove());
    
    // Video Section - Add at the top
    const videoSection = document.createElement('div');
    videoSection.className = 'guide-section video-section';
    
    // Fixed video mapping - Replace these VIDEO_ID placeholders with actual YouTube video IDs
    // To get the video ID: If your YouTube URL is https://www.youtube.com/watch?v=ABC123XYZ
    // Then the video ID is: ABC123XYZ
    // Or edit config.js file to set video IDs
    const videoMap = {
        en: typeof VIDEO_CONFIG !== 'undefined' ? VIDEO_CONFIG.ENGLISH_VIDEO_ID : "VIDEO_ID_ENGLISH",
        hi: typeof VIDEO_CONFIG !== 'undefined' ? VIDEO_CONFIG.HINDI_VIDEO_ID : "VIDEO_ID_HINDI",
        ta: typeof VIDEO_CONFIG !== 'undefined' ? VIDEO_CONFIG.TAMIL_VIDEO_ID : "VIDEO_ID_TAMIL"
    };
    
    // Get the video ID for the selected language
    const videoId = videoMap[lang] || videoMap.en;
    const videoEmbedUrl = `https://www.youtube.com/embed/${videoId}`;
    
    // Check if video ID is still a placeholder
    const isPlaceholder = !/^[A-Za-z0-9_-]{11}$/.test(videoId);
    
    videoSection.innerHTML = `
        <div class="guide-section-header">
            <span class="guide-section-icon">🎥</span>
            <h4>${lang === 'hi' ? 'आवेदन वीडियो गाइड' : lang === 'ta' ? 'விண்ணப்ப வீடியோ வழிகாட்டி' : 'Application Video Guide'}</h4>
        </div>
        ${isPlaceholder ? `
            <div class="video-container">
                <div class="video-placeholder">
                    <div class="video-icon">🎥</div>
                    <p class="video-text">${lang === 'hi' ? 'वीडियो गाइड उपलब्ध नहीं है। कृपया आधिकारिक सरकारी पोर्टल देखें।' : lang === 'ta' ? 'வீடியோ வழிகாட்டி கிடைக்கவில்லை. தயவுசெய்து அதிகாரப்பூர்வ அரசு போர்டலைப் பார்க்கவும்.' : 'Video guide unavailable. Please check the official government portal.'}</p>
                </div>
            </div>
        ` : `
            <div class="video-container">
                <iframe 
                    class="video-player" 
                    width="100%"
                    height="400"
                    src="${videoEmbedUrl}" 
                    title="${lang === 'hi' ? 'आवेदन वीडियो गाइड' : lang === 'ta' ? 'விண்ணப்ப வீடியோ வழிகாட்டி' : 'Application Video Guide'}"
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowfullscreen>
                </iframe>
            </div>
        `}
        <div class="video-info">
            <p class="video-description">${lang === 'hi' ? 'सरकारी योजनाओं के लिए आवेदन कैसे करें - चरण-दर-चरण गाइड' : lang === 'ta' ? 'அரசு திட்டங்களுக்கு எவ்வாறு விண்ணப்பிப்பது - படிப்படியான வழிகாட்டி' : 'How to Apply for Government Schemes – Step-by-Step Guide'}</p>
            <p class="video-note">${lang === 'hi' ? 'वीडियो आपकी चयनित भाषा में उपलब्ध है' : lang === 'ta' ? 'வீடியோ உங்கள் தேர்ந்தெடுக்கப்பட்ட மொழியில் கிடைக்கும்' : 'Video available in your selected language'}</p>
            <button class="listen-guide-btn" onclick="speakText('${lang === 'hi' ? 'सरकारी योजनाओं के लिए आवेदन प्रक्रिया सुनें' : lang === 'ta' ? 'அரசு திட்டங்களுக்கான விண்ணப்ப செயல்முறையைக் கேளுங்கள்' : 'Listen to the application process guide'}', '${lang}')">
                🔊 ${lang === 'hi' ? 'गाइड सुनें' : lang === 'ta' ? 'வழிகாட்டியைக் கேளுங்கள்' : 'Listen Guide'}
            </button>
        </div>
    `;
    
    // Insert video section before profile section
    guideContainer.insertBefore(videoSection, profileSection);
    
    const eligibilitySection = document.createElement('div');
    eligibilitySection.className = 'eligibility-display';
    eligibilitySection.textContent = demoDisclaimer(lang);
    guideContainer.insertBefore(eligibilitySection, profileSection);
    speakText(demoDisclaimer(lang), lang);

    // Profile Section
    const profileGrid = document.getElementById('guide-profile-grid');
    profileGrid.innerHTML = '';
    [{ label: lang === 'hi' ? 'उम्र' : lang === 'ta' ? 'வயது' : 'Age', value: profile.age || '—' },
    { label: lang === 'hi' ? 'व्यवसाय' : lang === 'ta' ? 'தொழில்' : 'Occupation', value: profile.occupation ? getOccupationLabel(profile.occupation, lang) : '—' },
    { label: lang === 'hi' ? 'लिंग' : lang === 'ta' ? 'பாலினம்' : 'Gender', value: profile.gender ? (lang === 'hi' ? (profile.gender === 'female' ? 'महिला' : profile.gender === 'male' ? 'पुरुष' : 'अन्य / नहीं बताया') : lang === 'ta' ? (profile.gender === 'female' ? 'பெண்' : profile.gender === 'male' ? 'ஆண்' : 'மற்றவை / கூறவில்லை') : profile.gender) : '—' },
    { label: lang === 'hi' ? 'राज्य' : lang === 'ta' ? 'மாநிலம்' : 'State', value: profile.state || '—' }
    ].forEach(item => {
        const div = document.createElement('div');
        div.className = 'guide-profile-item';
        div.innerHTML = `<span class="gp-label">${item.label}</span><span class="gp-value">${escapeHtml(String(item.value))}</span>`;
        profileGrid.appendChild(div);
    });

    // Documents Section with voice guidance
    const docList = document.getElementById('guide-doc-list');
    docList.innerHTML = '';
    (result.missing_documents || []).forEach(doc => {
        const item = document.createElement('div');
        item.className = 'doc-check-item';
        item.onclick = () => item.classList.toggle('checked');
        item.innerHTML = `<div class="doc-checkbox-btn">✓</div><span class="doc-check-label">${doc}</span>`;
        docList.appendChild(item);
    });
    
    // Voice guidance for documents section
    setTimeout(() => {
        const docsVoice = lang === 'hi'
            ? 'ये दस्तावेज़ इस योजना के लिए आवेदन करने के लिए आवश्यक हैं।'
            : lang === 'ta'
            ? 'இந்த ஆவணங்கள் இந்த திட்டத்திற்கு விண்ணப்பிக்க தேவை.'
            : 'These are the documents required to apply for this scheme.';
        speakText(docsVoice, lang);
    }, 5000);

    // How to Apply Section
    const howToApplyContent = document.getElementById('guide-how-to-apply-content');
    const howToApplySteps = getHowToApplySteps(scheme, lang);
    howToApplyContent.innerHTML = `
        <div class="hta-method">
            <h5 class="hta-method-title">🌐 ${t('howToApplyOnline', lang)}</h5>
            <ol class="hta-steps-list">${howToApplySteps.online.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
        <div class="hta-method">
            <h5 class="hta-method-title">🏢 ${t('howToApplyOffline', lang)}</h5>
            <ol class="hta-steps-list">${howToApplySteps.offline.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
    `;
    document.getElementById('guide-how-to-apply-title').textContent = t('howToApplyTitle', lang);

    // Steps Section
    const stepsList = document.getElementById('guide-steps-list');
    stepsList.innerHTML = '';
    (result.next_steps || []).forEach((step, i) => {
        const div = document.createElement('div');
        div.className = 'timeline-step';
        div.innerHTML = `<div class="timeline-number">${i + 1}</div><div class="timeline-content"><div class="ts-title">${step}</div></div>`;
        stepsList.appendChild(div);
    });

    // Section titles
    document.getElementById('guide-profile-title').textContent = lang === 'hi' ? 'आपकी जानकारी' : lang === 'ta' ? 'உங்கள் தகவல்' : 'Your Profile';
    document.getElementById('guide-docs-title').textContent = t('requiredDocs', lang);
    document.getElementById('guide-steps-title').textContent = lang === 'hi' ? 'आवेदन प्रक्रिया' : lang === 'ta' ? 'விண்ணப்ப செயல்முறை' : 'Application Steps';
    document.getElementById('hloop-title').textContent = lang === 'hi' ? 'मानव-इन-द-लूप' : lang === 'ta' ? 'மனித-இன்-தி-லூப்' : 'Human-in-the-Loop';
    document.getElementById('hloop-text').textContent = lang === 'hi' ? 'अंतिम आवेदन आपको आधिकारिक पोर्टल या जन सेवा केंद्र (CSC) पर स्वयं जमा करना होगा।' : lang === 'ta' ? 'இறுதி விண்ணப்பத்தை நீங்கள் அதிகாரப்பூர்வ போர்டலில் அல்லது பொது சேவை மையத்தில் (CSC) சமர்ப்பிக்க வேண்டும்.' : 'Final submission must be done by you at the official portal or Common Service Centre (CSC).';
}

function buildJsonOutput() {
    if (!analysisResults) return;
    const lang = currentLang;
    const output = {
        agent: "JanMitra AI", language: lang,
        profile: { age: analysisResults.profile.age, occupation: analysisResults.profile.occupation, gender: analysisResults.profile.gender, state: analysisResults.profile.state },
        eligible_schemes: analysisResults.eligible.map(({ scheme, result }) => ({ scheme_name: scheme.name[lang], eligible: true, confidence: result.confidence, explanation: result.explanation.substring(0, 200) + '...', documents_required: result.missing_documents, next_steps: result.next_steps, official_url: scheme.officialUrl })),
        needs_more_information: analysisResults.needsInfo.map(({ scheme, result }) => ({ scheme_name: scheme.name[lang], missing_fields: result.missing_fields })),
        disclaimer: demoDisclaimer(lang), timestamp: new Date().toISOString()
    };
    document.getElementById('json-panel').textContent = JSON.stringify(output, null, 2);
}

function toggleJsonPanel() {
    const panel = document.getElementById('json-panel');
    const icon = document.getElementById('json-toggle-icon');
    if (panel.classList.contains('json-collapsed')) { panel.classList.remove('json-collapsed'); icon.textContent = '▲'; }
    else { panel.classList.add('json-collapsed'); icon.textContent = '▼'; }
}

// ============================================
//  CHATBOT
// ============================================
function toggleChatbot() {
    chatbotOpen = !chatbotOpen;
    const panel = document.getElementById('chatbot-panel');
    const fab = document.getElementById('chatbot-fab');
    if (chatbotOpen) {
        panel.classList.remove('hidden');
        fab.classList.add('active');
        // Add welcome message if empty
        const msgs = document.getElementById('chatbot-messages');
        if (msgs.children.length === 0) {
            addChatbotMessage(t('chatbotWelcome', currentLang), 'bot');
        }
    } else {
        panel.classList.add('hidden');
        fab.classList.remove('active');
        cancelVoiceCapture();
        stopSpeech();
    }
}

function addChatbotMessage(text, sender, readAloud = true) {
    const msgs = document.getElementById('chatbot-messages');
    const div = document.createElement('div');
    div.className = `chatbot-msg chatbot-msg-${sender}`;
    const bubble = document.createElement('div');
    bubble.className = 'chatbot-msg-bubble';
    bubble.textContent = text;
    div.appendChild(bubble);
    if (sender === 'bot') {
        const lang = currentLang;
        const replay = document.createElement('button');
        replay.type = 'button';
        replay.className = 'chatbot-replay';
        replay.textContent = (PLAYBACK_LABELS[lang] || PLAYBACK_LABELS.en).replay;
        replay.addEventListener('click', () => speakText(text, lang));
        div.appendChild(replay);
    }
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    if (sender === 'bot' && readAloud) speakText(text, currentLang);
}

function getJanmitraApiBase() {
    const configured = window.JANMITRA_API_BASE_URL;
    if (configured === '/') return window.location.origin;
    if (configured) {
        try {
            const url = new URL(configured);
            if (url.protocol === 'https:' ||
                (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname))) {
                return url.origin;
            }
        } catch (_) { /* fall back to the local scheme catalog */ }
        return '';
    }
    return ['localhost', '127.0.0.1'].includes(window.location.hostname)
        ? 'http://127.0.0.1:8000' : '';
}

async function sendChatbotMessage() {
    const input = document.getElementById('chatbot-input');
    const button = document.getElementById('chatbot-send');
    const text = input.value.trim();
    if (!text || aiRequestRunning) return;
    input.value = '';
    addChatbotMessage(text, 'user');
    const lang = currentLang;
    const fallback = () => addChatbotMessage(processChatbotQuery(text, lang), 'bot');
    const base = getJanmitraApiBase();
    // Named schemes and demo profile questions use local text and never need the cloud.
    if (!base || findSchemeByName(text) ||
        (analysisResults && /eligib|पात्र|தகுதி/i.test(text))) {
        fallback();
        return;
    }
    aiRequestRunning = true;
    if (button) button.disabled = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
        const response = await fetch(base + '/ask-ai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language: lang, input: { question: text } }),
            signal: controller.signal,
        });
        if (!response.ok) throw new Error('Assistant unavailable');
        const data = await response.json();
        if (typeof data.response !== 'string' || !data.response.trim()) {
            throw new Error('Empty assistant response');
        }
        const hasAudio = typeof data.audio === 'string' && /^speech_[a-f0-9]{32}\.mp3$/.test(data.audio);
        addChatbotMessage(data.response, 'bot', !hasAudio);
        if (hasAudio) {
            stopSpeech();
            const audio = new Audio(base + '/audio/' + encodeURIComponent(data.audio));
            currentAudio = audio;
            const fallbackAudio = () => { if (currentAudio === audio) speakText(data.response, lang); };
            audio.onended = () => { if (currentAudio === audio) stopSpeech(); };
            audio.onerror = fallbackAudio;
            showPlaybackStatus('playing', lang);
            audio.play().catch(fallbackAudio);
        }
    } catch (_) {
        fallback();
    } finally {
        clearTimeout(timer);
        aiRequestRunning = false;
        if (button) button.disabled = false;
    }
}

function processChatbotQuery(query, lang) {
    const scheme = findSchemeByName(query);
    if (scheme) {
        const official = lang === 'hi' ? 'आधिकारिक वेबसाइट' : lang === 'ta' ? 'அதிகாரப்பூர்வ தளம்' : 'Official site';
        return [scheme.name[lang], scheme.description[lang], official + ': ' + scheme.officialUrl,
            demoDisclaimer(lang)].join('\n\n');
    }
    if (analysisResults && /eligib|पात्र|தகுதி/i.test(query)) {
        const names = analysisResults.eligible.map(e => e.scheme.name[lang]).join(', ');
        return [names ? matchLabel(lang) + ': ' + names : '', demoDisclaimer(lang)].filter(Boolean).join('\n');
    }
    return lang === 'hi' ? 'स्थानीय डेमो में योजना का नाम पूछें, जैसे PM-KISAN।' :
        lang === 'ta' ? 'இந்த மாதிரியில் PM-KISAN போன்ற திட்டத்தின் பெயரைக் கேட்டுப் பாருங்கள்.' :
        'In this demo, try asking for a scheme by name, such as PM-KISAN.';
}

function toggleChatbotMic() {
    if (activeVoiceCapture) { cancelVoiceCapture(); return; }
    const input = document.getElementById('chatbot-input');
    captureVoice({
        onTranscript: transcript => {
            input.value = transcript;
            input.focus();
        },
        onFailure: reason => {
            showToast('🎤', voiceMessage(reason));
            input.focus();
        }
    });
}

// ============================================
//  RESTART FLOW
// ============================================
function restartFlow() {
    cancelVoiceCapture();
    stopSpeech();
    document.getElementById('applicant-form')?.reset();
    document.getElementById('ai-detected-card')?.classList.add('hidden');
    setVoiceNotice(null);
    resetConversationState();
    collectedRawText = '';
    analysisResults = null;
    activeGuideSchemeIndex = 0;
    const collectInput = document.getElementById('collect-input');
    if (collectInput) collectInput.value = '';
    const preview = document.getElementById('profile-preview');
    if (preview) preview.classList.add('hidden');
    navigateToPage(1);
    // No progress indicator to hide

}

// ============================================
//  TOAST
// ============================================
function showToast(icon, message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-icon').textContent = icon;
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.classList.add('hidden'), 300); }, 2500);
}

// ============================================
//  UTILITIES
// ============================================
function escapeHtml(text) { const div = document.createElement('div'); div.textContent = text; return div.innerHTML; }
function escapeForAttr(text) { return text.replace(/`/g, '\\`').replace(/\\/g, '\\\\').replace(/\n/g, ' '); }


// ============================================
//  FORM SUBMISSION (Page 2)
// ============================================
function submitApplicantForm() {
    const name = document.getElementById('input-name')?.value.trim();
    const age = Number(document.getElementById('input-age')?.value);
    const gender = document.getElementById('input-gender')?.value;
    const occupation = document.getElementById('input-occupation')?.value;
    const state = document.getElementById('input-state')?.value;
    
    // Validation
    if (!name || !age || !gender || !occupation || !state) {
        showToast('⚠️', currentLang === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : currentLang === 'ta' ? 'தயவுசெய்து அனைத்து தேவையான புலங்களையும் நிரப்பவும்' : 'Please fill all required fields');
        return;
    }
    
    if (!Number.isInteger(age) || age < 1 || age > 120) {
        showToast('⚠️', currentLang === 'hi' ? 'कृपया मान्य उम्र दर्ज करें' : currentLang === 'ta' ? 'சரியான வயதை உள்ளிடவும்' : 'Please enter a valid age');
        return;
    }
    
    // Update collected profile
    collectedProfile.age = age;
    collectedProfile.gender = gender;
    collectedProfile.occupation = normalizeOccupation(occupation);
    collectedProfile.state = state;
    
    // Voice confirmation
    const confirmMsg = currentLang === 'hi' 
        ? `धन्यवाद ${name}। अब मैं आपके लिए योजनाओं का विश्लेषण कर रहा हूं।`
        : currentLang === 'ta'
        ? `நன்றி ${name}. இப்போது உங்களுக்கான திட்டங்களை பகுப்பாய்வு செய்கிறேன்.`
        : `Thank you ${name}. Now analyzing schemes for you.`;
    
    speakText(confirmMsg, currentLang);
    
    // Navigate to analysis page
    setTimeout(() => {
        runAgentAnalysis();
    }, 800);
}

// Update form labels when language changes
function updateFormLabels(lang) {
    const labelName = document.getElementById('label-name');
    const labelAge = document.getElementById('label-age');
    const labelGender = document.getElementById('label-gender');
    const labelOccupation = document.getElementById('label-occupation');
    const labelState = document.getElementById('label-state');
    const optMale = document.getElementById('opt-male');
    const optFemale = document.getElementById('opt-female');
    const optOther = document.getElementById('opt-other');
    const submitText = document.getElementById('form-submit-text');
    
    if (labelName) labelName.textContent = getFormLabel('formName', lang);
    if (labelAge) labelAge.textContent = getFormLabel('formAge', lang);
    if (labelGender) labelGender.textContent = getFormLabel('formGender', lang);
    if (labelOccupation) labelOccupation.textContent = getFormLabel('formOccupation', lang);
    if (labelState) labelState.textContent = getFormLabel('formState', lang);
    
    if (optMale) optMale.textContent = getFormLabel('genderMale', lang);
    if (optFemale) optFemale.textContent = getFormLabel('genderFemale', lang);
    if (optOther) optOther.textContent = getFormLabel('genderOther', lang);
    
    if (submitText) submitText.textContent = getFormLabel('submitForm', lang);
    for (const field of ['name', 'age', 'occupation', 'state']) {
        const label = document.getElementById('label-' + field)?.textContent;
        const button = document.getElementById('input-' + field)?.parentElement.querySelector('.voice-input-btn');
        if (button && label) button.setAttribute('aria-label', label + ' · 🎤');
    }
}

// Get realistic scheme icons
function getRealisticSchemeIcon(schemeId) {
    const icons = {
        'pm-kisan': '🚜',
        'pm-kisan-maandhan': '👴',
        'pmay': '🏠',
        'pmjdy': '🏦',
        'pmjjby': '🛡️',
        'pmsby': '🔒',
        'mudra': '💰',
        'ujjwala': '🔥',
        'scholarship-nsp': '🎓',
        'ayushman-bharat': '🏥',
        'pmkvy': '📚',
        'sukanya-samriddhi': '👧',
        'atal-pension': '💼',
        'stand-up-india': '🚀'
    };
    return icons[schemeId] || '📋';
}

// Render improved scheme cards with realistic images and numbering
function renderImprovedSchemeCards(eligible, lang) {
    const eligibleContainer = document.getElementById('eligible-cards');
    if (!eligibleContainer) return;
    
    console.log('[Render Cards] Starting to render scheme cards...');
    console.log('[Render Cards] Number of eligible schemes to render:', eligible.length);
    console.log('[Render Cards] Scheme IDs to render:', eligible.map(e => e.id));
    
    eligibleContainer.innerHTML = '';
    
    // Limit to maximum 4 schemes as specified
    const schemesToShow = eligible;
    console.log('[Render Cards] Showing first', schemesToShow.length, 'schemes');
    
    schemesToShow.forEach(({ scheme, result, id }, idx) => {
        const card = document.createElement('div');
        card.className = 'scheme-card-realistic';
        card.style.animationDelay = `${idx * 0.1}s`;
        
        const docs = result.missing_documents || [];
        const docsPreview = docs.slice(0, 3).join(', ');

        
        card.innerHTML = `
            <div class="scheme-number-badge">${idx + 1}</div>
            <div class="scheme-image-container">
                <span class="scheme-thumb-slot"></span>
                <div class="scheme-eligibility-overlay">
                    <span class="eligibility-percentage">${matchLabel(lang)}</span>
                </div>
            </div>
            <div class="scheme-card-content">
                <h3 class="scheme-card-name">${scheme.name[lang]}</h3>
                <p class="scheme-card-description">${scheme.description[lang]}</p>
                <div class="scheme-required-docs">
                    <strong>${t('requiredDocs', lang)}:</strong> ${docsPreview}${docs.length > 3 ? '...' : ''}
                </div>
                <div class="scheme-card-actions">
                    <button class="scheme-listen-btn" onclick="speakSchemeDetails('${id}'); event.stopPropagation();">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                            <polygon points="5 3 19 12 5 21 5 3"/>
                        </svg>
                        ${t('listenBtn', lang)}
                    </button>
                </div>
            </div>
        `;
        
        card.onclick = (e) => {
            if (!e.target.closest('.scheme-listen-btn')) {
                navigateToSchemeDetails(id);
            }
        };
        
        card.querySelector('.scheme-thumb-slot')?.replaceWith(schemeThumbnail(id));
        eligibleContainer.appendChild(card);
    });
}

// ============================================
//  ENHANCED VOICE INPUT FOR COMPREHENSIVE PARSING
// ============================================

function startVoiceInput(fieldType) {
    if (activeVoiceCapture) { cancelVoiceCapture(); return; }
    const field = document.getElementById('input-' + fieldType);
    const status = document.getElementById('voice-status');
    if (!field || !status) return;
    status.classList.remove('hidden');
    captureVoice({
        onTranscript: transcript => {
            const parsed = parseUserInput(transcript, currentLang);
            let value;
            if (fieldType === 'name') {
                const bareName = transcript.replace(/[.!?।]+$/, '');
                value = extractName(transcript, currentLang) ||
                    (/^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,59}$/u.test(bareName) ? bareName : null);
            } else if (fieldType === 'age') {
                value = parsed.age;
            } else if (fieldType === 'state') {
                const key = normalizeEligibilityState(parsed.state || extractStateFromSpeech(transcript) || transcript);
                value = [...field.options].find(option => key && normalizeEligibilityState(option.value) === key)?.value;
            } else if (fieldType === 'occupation') {
                const key = normalizeOccupation(parsed.occupation || transcript.toLowerCase());
                value = [...field.options].find(option => key && normalizeOccupation(option.value) === key)?.value;
            }
            if (value) field.value = value;
            else showToast('🎤', voiceMessage('field'));
        },
        onFailure: reason => showToast('🎤', voiceMessage(reason)),
        onFinish: () => status.classList.add('hidden')
    });
}

function askFollowUpQuestion(missingFields) {
    const fieldNames = {
        en: { name: 'name', age: 'age', gender: 'gender', state: 'state', occupation: 'occupation' },
        hi: { name: 'नाम', age: 'उम्र', gender: 'लिंग', state: 'राज्य', occupation: 'व्यवसाय' },
        ta: { name: 'பெயர்', age: 'வயது', gender: 'பாலினம்', state: 'மாநிலம்', occupation: 'தொழில்' }
    };
    
    const lang = currentLang;
    const missingFieldNames = missingFields.map(field => fieldNames[lang][field]).join(', ');
    
    let question;
    if (lang === 'hi') {
        question = `कृपया अपना ${missingFieldNames} बताएं।`;
    } else if (lang === 'ta') {
        question = `தயவுசெய்து உங்கள் ${missingFieldNames} சொல்லுங்கள்.`;
    } else {
        question = `Please provide your ${missingFieldNames}.`;
    }
    
    speakText(question, lang);
    showToast('🎤', question);
}

function extractStateFromSpeech(transcript) {
    const lowerTranscript = transcript.toLowerCase();
    
    // State mapping with common variations
    const stateMap = {
        'Andhra Pradesh': ['andhra pradesh', 'andhra', 'आंध्र प्रदेश', 'ஆந்திர பிரதேசம்'],
        'Bihar': ['bihar', 'बिहार', 'பிஹார்'],
        'Gujarat': ['gujarat', 'गुजरात', 'குஜராத்'],
        'Haryana': ['haryana', 'हरियाणा', 'ஹரியானா'],
        'Karnataka': ['karnataka', 'कर्नाटक', 'கர்நாடகா'],
        'Kerala': ['kerala', 'केरल', 'கேரளா'],
        'Madhya Pradesh': ['madhya pradesh', 'mp', 'मध्य प्रदेश', 'மத்திய பிரதேசம்'],
        'Maharashtra': ['maharashtra', 'महाराष्ट्र', 'மஹாராஷ்டிரா'],
        'Odisha': ['odisha', 'orissa', 'ओडिशा', 'ஒடிசா'],
        'Punjab': ['punjab', 'पंजाब', 'பஞ்சாப்'],
        'Rajasthan': ['rajasthan', 'राजस्थान', 'ராஜஸ்தான்'],
        'Tamil Nadu': ['tamil nadu', 'tamilnadu', 'तमिलनाडु', 'தமிழ்நாடு', 'தமிழ் நாடு'],
        'Telangana': ['telangana', 'तेलंगाना', 'தெலங்கானா'],
        'Uttar Pradesh': ['uttar pradesh', 'up', 'उत्तर प्रदेश', 'உத்தர பிரதேசம்'],
        'West Bengal': ['west bengal', 'bengal', 'पश्चिम बंगाल', 'மேற்கு வங்காளம்'],
        'Delhi': ['delhi', 'दिल्ली', 'டெல்லி'],
        'Assam': ['assam', 'असम', 'அசாம்'],
        'Jharkhand': ['jharkhand', 'झारखंड', 'ஜார்கண்ட்'],
        'Chhattisgarh': ['chhattisgarh', 'छत्तीसगढ़', 'சத்தீஸ்கர்']
    };
    
    for (const [state, variations] of Object.entries(stateMap)) {
        for (const variation of variations) {
            const haystack = ' ' + lowerTranscript.replace(/[.,;:!?]/g, ' ') + ' ';
            if (variation.length <= 2 ? haystack.includes(' ' + variation + ' ') : lowerTranscript.includes(variation)) {
                return state;
            }
        }
    }
    
    return null;
}

// Add CSS for voice status indicator
const voiceStatusCSS = `
.voice-status {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 20px 30px;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    z-index: 1000;
    backdrop-filter: blur(10px);
}

.voice-wave {
    display: flex;
    gap: 3px;
    align-items: center;
    height: 30px;
}

.voice-wave span {
    width: 3px;
    background: #ff6b35;
    border-radius: 2px;
    animation: voiceWave 1s ease-in-out infinite;
}

.voice-wave span:nth-child(1) { height: 10px; animation-delay: 0s; }
.voice-wave span:nth-child(2) { height: 20px; animation-delay: 0.1s; }
.voice-wave span:nth-child(3) { height: 30px; animation-delay: 0.2s; }
.voice-wave span:nth-child(4) { height: 20px; animation-delay: 0.3s; }
.voice-wave span:nth-child(5) { height: 10px; animation-delay: 0.4s; }

@keyframes voiceWave {
    0%, 100% { transform: scaleY(1); }
    50% { transform: scaleY(2); }
}
`;

// Add the CSS to the document
if (!document.getElementById('voice-status-css')) {
    const style = document.createElement('style');
    style.id = 'voice-status-css';
    style.textContent = voiceStatusCSS;
    document.head.appendChild(style);
}

// ============================================
//  VOICE GUIDANCE FOR INPUT FIELDS
// ============================================

// Track which fields have already been focused to avoid repeated voice guidance
let focusedFields = new Set();

function initVoiceGuidanceForInputFields() {
    // Add onFocus event listeners to all form input fields
    const inputFields = [
        { id: 'input-name', key: 'voiceGuidanceName' },
        { id: 'input-age', key: 'voiceGuidanceAge' },
        { id: 'input-gender', key: 'voiceGuidanceGender' },
        { id: 'input-occupation', key: 'voiceGuidanceOccupation' },
        { id: 'input-state', key: 'voiceGuidanceState' }
    ];
    
    inputFields.forEach(field => {
        const element = document.getElementById(field.id);
        if (element) {
            element.addEventListener('focus', () => {
                triggerVoiceInstruction(field.key, currentLang);
            });
            
            // Also add click event for better mobile support
            element.addEventListener('click', () => {
                triggerVoiceInstruction(field.key, currentLang);
            });
        }
    });
}

function triggerVoiceInstruction(fieldKey, selectedLanguage) {
    // Only play voice guidance once per focus interaction
    const fieldId = `${fieldKey}_${selectedLanguage}`;
    
    if (focusedFields.has(fieldId)) {
        return; // Already played for this field in this session
    }
    
    focusedFields.add(fieldId);
    
    // Get the voice guidance text from i18n
    const voiceText = t(fieldKey, selectedLanguage);
    
    if (voiceText && voiceText !== fieldKey) {
        // Small delay to ensure field is focused
        setTimeout(() => {
            speakText(voiceText, selectedLanguage);
        }, 200);
    }
}

// Reset focused fields when navigating to a new page or restarting
function resetVoiceGuidanceState() {
    focusedFields.clear();
}

// Update the restart function to reset voice guidance state
const originalRestartFlow = restartFlow;
restartFlow = function() {
    resetVoiceGuidanceState();
    return originalRestartFlow.apply(this, arguments);
};

// Update the navigateToPage function to reset voice guidance when leaving Page 2
const originalNavigateToPage = navigateToPage;
navigateToPage = function(pageNum) {
    if (currentPage === 2 && pageNum !== 2) {
        resetVoiceGuidanceState();
    }
    return originalNavigateToPage.apply(this, arguments);
};
// ============================================
// BACKEND AI CONNECTION
// ============================================

let aiRequestRunning = false;
