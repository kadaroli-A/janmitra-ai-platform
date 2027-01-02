/* ============================================
   JanMitra AI — Main Application Logic v3.0
   Voice-First Government Scheme Intelligence
   
   External application videos are individually mapped to official sources.
   ============================================ */

// ---- State ----
let currentLang = 'en';
let tamilVoiceTone = 'original';
const TAMIL_VOICE_TONES = new Set(['original', 'a', 'b']);
function readTamilVoiceTone() {
    try {
        const saved = localStorage.getItem('janmitraTamilVoiceTone');
        if (TAMIL_VOICE_TONES.has(saved)) tamilVoiceTone = saved;
    } catch (_) {}
}
function updateTamilVoiceChoice(lang) {
    const control = document.getElementById('tamil-voice-choice');
    const select = document.getElementById('tamil-voice-tone');
    if (control) control.classList.toggle('hidden', lang !== 'ta');
    if (select) select.value = tamilVoiceTone;
}
function setTamilVoiceTone(value) {
    if (!TAMIL_VOICE_TONES.has(value)) return;
    stopSpeech();
    tamilVoiceTone = value;
    try { localStorage.setItem('janmitraTamilVoiceTone', value); } catch (_) {}
    updateTamilVoiceChoice(currentLang);
}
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
const guideReview = new Map();
let activeGuideSchemeIndex = 0;
let chatbotOpen = false;
let chatbotReturnFocus = null;
const CHAT_ACCESS = {
    en:{open:'Open JanMitra assistant',close:'Close assistant',input:'Ask about a scheme',send:'Send question',mic:'Speak your question',profile:'Speak profile details',scam:'Scheme name to look up',user:'You',bot:'JanMitra assistant'},
    ta:{open:'ஜனமித்ரா உதவியாளரைத் திற',close:'உதவியாளரை மூடு',input:'ஒரு திட்டத்தைப் பற்றிக் கேளுங்கள்',send:'கேள்வியை அனுப்பு',mic:'உங்கள் கேள்வியைப் பேசுங்கள்',profile:'உங்கள் விவரங்களைப் பேசுங்கள்',scam:'தேட வேண்டிய திட்டத்தின் பெயர்',user:'நீங்கள்',bot:'ஜனமித்ரா உதவியாளர்'},
    hi:{open:'जनमित्र सहायक खोलें',close:'सहायक बंद करें',input:'योजना के बारे में पूछें',send:'प्रश्न भेजें',mic:'अपना प्रश्न बोलें',profile:'अपनी जानकारी बोलें',scam:'खोजने के लिए योजना का नाम',user:'आप',bot:'जनमित्र सहायक'}
};
function updateAccessibleControls(lang = currentLang) {
    const copy = CHAT_ACCESS[lang] || CHAT_ACCESS.en;
    const map = {'chatbot-fab':chatbotOpen?copy.close:copy.open,'chatbot-close':copy.close,
        'chatbot-input':copy.input,'chatbot-send':copy.send,'chatbot-mic':copy.mic,
        'voice-mic-big':copy.profile,'scam-input':copy.scam};
    for (const [id,label] of Object.entries(map))
        document.getElementById(id)?.setAttribute('aria-label',label);
}
function fitChatbotViewport() {
    const panel=document.getElementById('chatbot-panel');
    if(!chatbotOpen || !panel) return;
    const viewport=window.visualViewport;
    const height=viewport?.height || window.innerHeight || 600;
    const offset=viewport?.offsetTop || 0;
    // On short viewports (e.g. the mobile keyboard) keep the composer and
    // close control inside the visible area rather than adding page scroll.
    const inset=height<400?8:90;
    panel.style.setProperty('--chat-top', Math.round(offset+inset)+'px');
    panel.style.setProperty('--chat-height', Math.max(0, Math.floor(height-inset-12))+'px');
}
let currentInputMode = 'voice'; // 'voice' or 'manual'
let activeVoiceCapture = null;
let detectedData = {};
let analysisGeneration = 0;
const analysisTimers = new Set();

function cancelPendingAnalysis() {
    analysisGeneration++;
    for (const timer of analysisTimers) clearTimeout(timer);
    analysisTimers.clear();
}
function scheduleAnalysisStep(callback, delay, generation = analysisGeneration) {
    const timer = setTimeout(() => {
        analysisTimers.delete(timer);
        if (generation === analysisGeneration) callback();
    }, delay);
    analysisTimers.add(timer);
    return timer;
}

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
    readTamilVoiceTone();
    updateTamilVoiceChoice(currentLang);
    document.getElementById('tamil-voice-tone')?.addEventListener('change', (event) => setTamilVoiceTone(event.target.value));
    document.getElementById('tamil-voice-preview')?.addEventListener('click', () => {
        if (currentLang === 'ta') speakText(t('voiceLangSelected', 'ta'), 'ta');
    });
    initSpeechRecognition();
    document.documentElement.classList.toggle('janmitra-voice-input', Boolean(recognition) && window.isSecureContext !== false);
    initKeyboardHandlers();
    document.getElementById('chatbot-input')?.addEventListener('input', cancelVoiceCapture);
    loadVoices();
    if (synthesis) { synthesis.onvoiceschanged = loadVoices; }
    // Initialize voice guidance for input fields
    initVoiceGuidanceForInputFields();
    document.getElementById('input-occupation')?.addEventListener('change', updateConditionalFields);
    document.getElementById('input-state')?.addEventListener('change', updateConditionalFields);
    updateConditionalFields();
    // Apply default language translations on page load
    applyLanguage(currentLang);
    updateAccessibleControls(currentLang);
    window.visualViewport?.addEventListener('resize', fitChatbotViewport);
    window.visualViewport?.addEventListener('scroll', fitChatbotViewport);
    window.addEventListener('resize', fitChatbotViewport);
    updateOfficialSchemeLink(currentLang);
    if(typeof updateCitizenUI==='function')updateCitizenUI(currentLang);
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
    // Prefer known or explicitly labelled female voices in the selected locale.
    // Names refer to installed voices only; this does not call a paid TTS service.
    const femaleNames = {ta: /pallavi|saranya|venba|\bfemale\b/i, hi: /swara|kavya|\bfemale\b/i, en: /neerja|diya|aashi|priya|\bfemale\b/i};
    const highQuality = v => /enhanced|premium|natural|neural/i.test(v.name || '');
    const female = v => femaleNames[lang]?.test(v.name || '');
    return candidates.find(v => female(v) && highQuality(v))
        || candidates.find(female)
        || candidates.find(highQuality)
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

// Play known Tamil prompts directly from the user's tap, without relying on
// the handset's installed voices or a network TTS API.
function speakText(text, lang, onComplete = null) {
    if (activeVoiceCapture || !text) return;
    stopSpeech();
    const clip = lang === 'ta' && typeof TAMIL_PROMPT_AUDIO !== 'undefined' && TAMIL_PROMPT_AUDIO[text.trim()];
    if (clip) {
        const selected = tamilVoiceTone === 'original' ? clip : clip.replace('assets/audio/ta/', 'assets/audio/ta-' + tamilVoiceTone + '/').split('?')[0] + '?v=20261229ta-voices';
        playRecordedPrompt(selected, text, lang, onComplete, selected === clip ? null : clip);
        return;
    }
    speakNativeText(text, lang, onComplete);
}

// Read individual guide items in order, so bundled Tamil clips work even
// when the browser does not have a matching synthetic voice. Stop cancels
// the current item without advancing to the rest of the queue.
function speakGuideSequence(items, lang, onComplete = null) {
    const queue = items.filter(text => typeof text === 'string' && text.trim());
    let index = 0;
    const next = () => {
        if (index < queue.length) speakText(queue[index++], lang, next);
        else onComplete?.();
    };
    next();
}

function playRecordedPrompt(clip, text, lang, onComplete, fallbackClip = null) {
    const session = { timer: null };
    const audio = new Audio(clip);
    activeSpeech = session;
    currentAudio = audio;
    const isCurrent = () => activeSpeech === session && currentAudio === audio;
    const fail = () => {
        if (!isCurrent()) return;
        stopSpeech();
        if (fallbackClip) playRecordedPrompt(fallbackClip, text, lang, onComplete);
        else speakNativeText(text, lang, onComplete);
    };
    audio.onplaying = () => {
        if (!isCurrent()) return;
        clearTimeout(session.timer);
        session.timer = setTimeout(fail, 45000);
        showPlaybackStatus('playing', lang);
    };
    audio.onended = () => {
        if (!isCurrent()) return;
        stopSpeech();
        onComplete?.();
    };
    audio.onerror = fail;
    showPlaybackStatus('starting', lang);
    session.timer = setTimeout(fail, 8000);
    try { audio.play().catch(fail); } catch (_) { fail(); }
}

function speakNativeText(text, lang, onComplete) {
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
        if (session.next === chunks.length) { stopSpeech(); onComplete?.(); return; }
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
    stopApplicationVideo();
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

function captureVoice({ onTranscript, onFailure, onFinish = () => {}, accumulate = false }) {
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
    // The full introduction may arrive as multiple final segments on mobile.
    // Single-field questions still finish immediately on the first final answer.
    recognizer.continuous = accumulate;
    recognizer.interimResults = false;
    let deadline, quietTimer, stopTimer, stopping=false;
    const finalSegments=new Map();
    const transcript=()=>[...finalSegments].sort((a,b)=>a[0]-b[0]).map(([,text])=>text).join(' ');
    const capture = {
        recognizer, accumulate,
        finish() {
            if (activeVoiceCapture !== capture) return false;
            activeVoiceCapture = null;
            clearTimeout(deadline);clearTimeout(quietTimer);clearTimeout(stopTimer);
            onFinish();
            return true;
        },
        stop() {
            if(!accumulate||activeVoiceCapture!==capture||stopping)return;
            stopping=true;clearTimeout(quietTimer);
            // stop() asks the browser to finalize audio already spoken; abort()
            // would discard it. A bounded fallback handles browsers without it.
            try { recognizer.stop(); }
            catch (_) { complete();try{recognizer.abort();}catch(_){}return; }
            if(activeVoiceCapture===capture)stopTimer=setTimeout(()=>{complete();try{recognizer.abort();}catch(_){}},1800);
        }
    };
    activeVoiceCapture = capture;
    const fail = reason => { if (capture.finish()) onFailure(reason); };
    const complete=()=>{
        const text=transcript();
        if(!text){fail('retry');return;}
        if(capture.finish())onTranscript(text);
    };
    recognizer.onresult = event => {
        if(activeVoiceCapture!==capture)return;
        const results=Array.from(event.results||[]);
        if(!accumulate){
            const text=results.filter(result=>result.isFinal!==false).map(result=>result[0]?.transcript?.trim()).filter(Boolean).join(' ');
            if(!text){fail('retry');return;}
            if(capture.finish())onTranscript(text);
            return;
        }
        // Standard Web Speech events expose cumulative results with an index
        // of the first changed entry. Some implementations expose only the
        // changed fragment; an explicit offset retains those earlier finals.
        const changed=Number.isInteger(event.resultIndex)&&event.resultIndex>=0?event.resultIndex:0;
        const offset=changed>=results.length?changed:0;
        let gotFinal=false;
        results.forEach((result,index)=>{
            if(result.isFinal===false)return;
            const text=result[0]?.transcript?.trim();
            if(text){finalSegments.set(offset+index,text);gotFinal=true;}
        });
        if(gotFinal&&!stopping){
            clearTimeout(quietTimer);
            quietTimer=setTimeout(()=>capture.stop(),2400);
        }
    };
    recognizer.onspeechstart=()=>{if(activeVoiceCapture===capture&&!stopping)clearTimeout(quietTimer);};
    recognizer.onerror = ({ error }) => {
        if (error === 'aborted') { capture.finish(); return; }
        if(accumulate&&error==='no-speech'&&transcript()){complete();return;}
        fail(['not-allowed', 'service-not-allowed'].includes(error) ? 'blocked' :
            ['network', 'language-not-supported', 'audio-capture'].includes(error) ? 'unavailable' : 'retry');
    };
    recognizer.onend = () => accumulate?complete():fail('retry');
    deadline = setTimeout(() => {
        if(accumulate)complete();else fail('retry');
        try { recognizer.abort(); } catch (_) {}
    }, accumulate?30000:15000);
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
        // IME Enter may confirm a Tamil/Hindi composition rather than send.
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Escape' && chatbotOpen) {
            const panel=document.getElementById('chatbot-panel');
            if (panel?.contains(document.activeElement) || document.activeElement===document.getElementById('chatbot-fab')) {
                e.preventDefault(); toggleChatbot(); return;
            }
        }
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
    if (currentLang !== lang) { cancelPendingAnalysis(); clearCitizenSession(); clearHeardTranscript(); }
    currentLang = lang;
    updateTamilVoiceChoice(lang);
    document.querySelectorAll('.language-card').forEach(card => {
        card.classList.toggle('active', card.dataset.lang === lang);
    });
    applyLanguage(lang);
    updateAccessibleControls(lang);
    document.documentElement.lang = lang;
    setText('civic-welcome-subtitle', ({
        en: 'Discover schemes that fit your needs, understand the documents, and learn how to apply in your language.',
        ta: 'உங்களுக்குப் பொருத்தமான திட்டங்களைக் கண்டறிந்து, தேவையான ஆவணங்களையும் விண்ணப்ப வழிமுறைகளையும் உங்கள் மொழியில் தெரிந்துகொள்ளுங்கள்.',
        hi: 'अपनी ज़रूरत के अनुसार योजनाएँ खोजें, दस्तावेज़ समझें और अपनी भाषा में आवेदन की प्रक्रिया जानें।'
    })[lang]);
    document.querySelectorAll('.language-card').forEach(card => card.setAttribute('aria-pressed', String(card.dataset.lang === lang)));
    updateOfficialSchemeLink(lang);
    if(typeof updateCitizenUI==='function')updateCitizenUI(lang);
    if (typeof CitizenDashboard !== "undefined") CitizenDashboard.setLanguage(lang);
    
    // Update example text on Page 2 if it's visible
    updateExampleText(lang);
    
    // Step 1: Voice explanation in selected language
    speakText(t('voiceLangSelected', lang), lang);
    
    showToast('🌐', getLanguageName(lang));
}

// Update example text dynamically
function updateExampleText(lang) {
    setText('voice-example-label', t('voiceExampleLabel', lang));
    setText('voice-input-language',({en:'Microphone language: English (India). For Tamil speech, choose Tamil first.',ta:'மைக்கின் மொழி: தமிழ் (இந்தியா). தமிழில் பேசுங்கள்.',hi:'माइक्रोफ़ोन की भाषा: हिन्दी (भारत)। हिन्दी में बोलें।'})[lang]);
    setText('voice-example-text', t('voiceExampleText', lang));
}

function getLanguageName(lang) {
    return { en: 'English', hi: 'हिन्दी', ta: 'தமிழ்' }[lang] || 'English';
}

// ============================================
//  PAGE NAVIGATION
// ============================================
function clearPersonalizedView() {
    stopApplicationVideo();
    // Results and guide nodes from an invalidated profile must not remain in hidden DOM.
    for (const id of ['explanation-cards','eligible-cards','reasoning-steps',
        'guide-profile-grid','guide-eligibility','guide-doc-list','guide-how-to-apply-content',
        'guide-scheme-selector','guide-stage-nav','guide-stage-actions','guide-steps-list','json-panel']) {
        document.getElementById(id)?.replaceChildren();
    }
    document.getElementById('citizen-guide-tools')?.remove();
    document.getElementById('citizen-print-sheet')?.remove();
    guideReturnFocus = null;
    guideReturnPage = 4;
    activeGuideSchemeIndex = 0;
}

function navigateToPage(pageNum, preserveSpeech = null) {
    if (typeof closeSchemeEligibilityCheck === 'function') closeSchemeEligibilityCheck();
    cancelPendingAnalysis();
    document.getElementById('citizen-print-sheet')?.remove();
    if (pageNum === 2 && currentPage >= 3) {
        // Editing a profile invalidates the preceding personalized answer.
        analysisResults = null;
        guideReview.clear();
        clearCitizenSession();
        clearPersonalizedView();
        if (chatbotOpen) toggleChatbot(false);
    }
    cancelVoiceCapture();
    // A submitted profile's thank-you narration is allowed to finish across
    // the automatic progress/results transitions, never on manual navigation.
    if (!preserveSpeech || activeSpeech !== preserveSpeech) stopSpeech();
    for (let i = 1; i <= 5; i++) {
        const page = document.getElementById(`page-${i}`);
        if (page) { page.classList.add('hidden'); page.classList.remove('active'); }
    }
    const targetPage = document.getElementById(`page-${pageNum}`);
    if (targetPage) { targetPage.classList.remove('hidden'); targetPage.classList.add('active'); }
    currentPage = pageNum;
    updateProgress(pageNum);
    // Results and scheme guides focus their own generated headings.
    if(pageNum <= 3){
        const heading=targetPage?.querySelector?.('h2');
        if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
    }
    // Page transitions must settle immediately: a moving viewport can swallow
    // the next touch on the input-mode controls, especially from the catalog.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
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
    cancelProfileSubmissionForEdit();
    cancelVoiceCapture();
    stopSpeech();
    currentInputMode = mode;
    
    // Update button states
    document.getElementById('voice-mode-btn').classList.toggle('active', mode === 'voice');
    document.getElementById('manual-mode-btn').classList.toggle('active', mode === 'manual');
    document.getElementById('voice-mode-btn').setAttribute('aria-pressed',String(mode === 'voice'));
    document.getElementById('manual-mode-btn').setAttribute('aria-pressed',String(mode === 'manual'));
    
    // Show/hide containers
    const voiceContainer = document.getElementById('voice-mode-container');
    const manualContainer = document.getElementById('manual-mode-container');
    
    if (mode === 'voice') {
        clearHeardTranscript();
        document.getElementById('ai-detected-card')?.classList.add('hidden');
        voiceContainer.classList.remove('hidden');
        manualContainer.classList.add('hidden');
        if (announce) speakVoiceInstructions();
    } else {
        voiceContainer.classList.add('hidden');
        manualContainer.classList.remove('hidden');
        if(typeof setWizardStep==='function')setWizardStep(1,false);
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
    if (activeVoiceCapture) { if(activeVoiceCapture.accumulate)activeVoiceCapture.stop();else cancelVoiceCapture();return; }
    clearHeardTranscript();
    const mic = document.getElementById('voice-mic-big');
    const indicator = document.getElementById('voice-listening-indicator');
    if (!mic || !indicator) return;
    setVoiceNotice(null);
    mic.classList.add('listening');
    mic.setAttribute('aria-pressed','true');
    indicator.classList.remove('hidden');
    setFloatingAssistantState('robotListening');
    setText('listening-text',({en:'Listening… tap the microphone to finish.',ta:'கேட்கிறேன்… முடிக்க மைக்கைத் தட்டுங்கள்.',hi:'सुन रहा हूँ… समाप्त करने के लिए माइक्रोफ़ोन दबाएँ।'})[currentLang]);
    captureVoice({
        accumulate:true,
        onTranscript: processVoiceTranscript,
        onFailure: reason => {
            selectInputMode('manual', false);
            setVoiceNotice(reason);
            showToast('🎤', voiceMessage(reason));
            if (reason === 'retry') speakText(voiceMessage(reason), currentLang);
        },
        onFinish: () => {
            mic.classList.remove('listening', 'processing');
            mic.setAttribute('aria-pressed','false');
            indicator.classList.add('hidden');
            resetAssistantState();
        }
    });
}

function clearHeardTranscript() {
    const panel=document.getElementById('voice-heard-review');
    const text=document.getElementById('voice-heard-text');
    if(text)text.textContent='';
    if(panel)panel.hidden=true;
}
function showHeardTranscript(transcript) {
    const panel=document.getElementById('voice-heard-review'),text=document.getElementById('voice-heard-text'),label=document.getElementById('voice-heard-label');
    if(!panel||!text||!label)return;
    label.textContent=({en:'What the microphone heard (review only)',ta:'மைக்கில் பதிவான சொற்கள் (சரிபார்க்க மட்டும்)',hi:'माइक्रोफ़ोन ने क्या सुना (केवल समीक्षा)'})[currentLang];
    const raw=String(transcript||'').trim();
    text.textContent=raw.length>1200?raw.slice(0,1200)+'…':raw;
    panel.hidden=!raw;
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
        state: parsed.state,
        annualFamilyIncome: parsed.annualFamilyIncome,
        residence: parsed.residence
    };
    
    // New full transcript is a fresh profile, never silently retain previous values.
    document.getElementById('applicant-form')?.reset();
    // Display detected details
    selectInputMode('manual', false);
    autoFillForm(detectedData);
    refreshVoiceReview();
    showHeardTranscript(transcript);
    
    // Voice confirmation
    const confirmMsg = lang === 'hi' 
        ? 'मैंने आपकी जानकारी समझ ली है। कृपया जांचें और आगे बढ़ें।'
        : lang === 'ta'
        ? 'உங்கள் தகவல்களை புரிந்துகொண்டேன். தயவுசெய்து சரிபார்த்து தொடரவும்.'
        : 'I have understood your details. Please review and proceed.';
    
    if (missingVoiceFields().length) promptMissingVoiceField();
    else speakText(confirmMsg, lang);
}

function extractName(text, lang) {
    return extractProfileName(text);
}

function displayDetectedDetails(data, scroll = true) {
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
        { key: 'name', label: getFormLabel('formName', lang), value: data.name || '—' },
        { key: 'age', label: lang === 'hi' ? 'उम्र' : lang === 'ta' ? 'வயது' : 'Age', value: data.age || '—' },
        { key: 'gender', label: lang === 'hi' ? 'लिंग' : lang === 'ta' ? 'பாலினம்' : 'Gender', value: data.gender ? (lang === 'hi' ? (data.gender === 'female' ? 'महिला' : data.gender === 'male' ? 'पुरुष' : 'अन्य') : lang === 'ta' ? (data.gender === 'female' ? 'பெண்' : data.gender === 'male' ? 'ஆண்' : 'மற்றவை') : data.gender) : '—' },
        { key: 'occupation', label: lang === 'hi' ? 'व्यवसाय' : lang === 'ta' ? 'தொழில்' : 'Occupation', value: data.occupation ? getOccupationLabel(data.occupation, lang) : '—' },
        { key: 'state', label: lang === 'hi' ? 'राज्य' : lang === 'ta' ? 'மாநிலம்' : 'State', value: getProfileStateLabel(data.state, lang) || '—' },
    ];
    if (data.annualFamilyIncome != null && data.annualFamilyIncome !== '') fields.push({
        key:'income',label:({en:'Annual family income',ta:'குடும்ப ஆண்டு வருமானம்',hi:'वार्षिक पारिवारिक आय'})[lang],
        value:'₹' + data.annualFamilyIncome
    });
    if (data.residence) fields.push({key:'residence',label:({en:'Residence type',ta:'வசிப்பிடம்',hi:'निवास प्रकार'})[lang],
        value:({en:{rural:'Rural',urban:'Urban'},ta:{rural:'கிராமம்',urban:'நகரம்'},hi:{rural:'ग्रामीण',urban:'शहरी'}})[lang]?.[data.residence] || data.residence});
    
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
    
    // Scroll only on first recognition, not every manual correction.
    if (scroll) setTimeout(() => {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
}

const VOICE_PROFILE_FIELDS = ['name', 'age', 'gender', 'occupation', 'state'];
function missingVoiceFields() {
    // Name is only a greeting; welfare rules do not use it.
    return VOICE_PROFILE_FIELDS.filter(key => key !== 'name').filter(key => !document.getElementById('input-' + key)?.value);
}
function refreshVoiceReview(scroll = true) {
    detectedData = Object.fromEntries(VOICE_PROFILE_FIELDS.map(key => [key, document.getElementById('input-' + key)?.value || null]));
    detectedData.annualFamilyIncome = document.getElementById('input-income')?.value ?? null;
    detectedData.residence = document.getElementById('input-residence')?.value || null;
    displayDetectedDetails(detectedData, scroll);
    const retry = document.getElementById('voice-followup-btn');
    if (retry) {
        const key = missingVoiceFields()[0];
        retry.classList.toggle('hidden', !key);
        if (key) {
            const label = document.getElementById('label-' + key)?.textContent || key;
            retry.textContent = ({en:'Answer by voice',ta:'குரலில் பதிலளிக்கவும்',hi:'आवाज़ से जवाब दें'})[currentLang] + ': ' + label;
        }
    }
}
function promptMissingVoiceField(autoCapture = true) {
    const key = missingVoiceFields()[0];
    if (!key) return;
    const lang = currentLang;
    const keyMap = {name:'voiceGuidanceName',age:'voiceGuidanceAge',gender:'voiceGuidanceGender',occupation:'voiceGuidanceOccupation',state:'voiceGuidanceState'};
    const question = t(keyMap[key], lang);
    const retry = document.getElementById('voice-followup-btn');
    retry.textContent = ({en:'Answer by voice',ta:'குரலில் பதிலளிக்கவும்',hi:'आवाज़ से जवाब दें'})[lang] + ': ' + question;
    retry.classList.remove('hidden');
    // Keep a manual fallback; autostart only after the voice prompt actually completes.
    speakText(question, lang, () => {
        if (autoCapture && currentPage === 2 && !document.getElementById('ai-detected-card').classList.contains('hidden')
            && missingVoiceFields()[0] === key && !activeVoiceCapture) startVoiceInput(key, true);
    });
}
function confirmDetectedDetails() {
    const before = document.getElementById('applicant-form');
    if (missingVoiceFields().length) { promptMissingVoiceField(); return; }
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
    if (data.annualFamilyIncome !== null && data.annualFamilyIncome !== undefined) document.getElementById('input-income').value = String(data.annualFamilyIncome);
    if (data.residence) document.getElementById('input-residence').value = data.residence;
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
    
    updateConditionalFields();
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
    if (profile.state) { stateEl.textContent = getProfileStateLabel(profile.state, lang); stateItem.classList.add('detected'); } else { stateEl.textContent = '—'; stateItem.classList.remove('detected'); }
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
function cancelAnalysisAndEdit() {
    navigateToPage(2);
    selectInputMode('manual', false);
    document.getElementById('input-age')?.focus();
}

function runAgentAnalysis(announcement = null) {
    if (currentPage !== 2) return;
    navigateToPage(3, announcement?.session);
    const generation = analysisGeneration;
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
    
    // Form submission already announces eligibility analysis. Do not replace
    // its first spoken chunk with a second announcement mid-sentence.
    if (!announcement) speakText(t('analyzingDesc', lang), lang);
    
    // Animate progress steps sequentially
    const steps = [
        { id: 'step-1', delay: 0 },
        { id: 'step-2', delay: 800 },
        { id: 'step-3', delay: 1600 },
        { id: 'step-4', delay: 2400 }
    ];
    
    steps.forEach(({ id }) => {
        const step = document.getElementById(id);
        if (step) {
            step.classList.remove('active', 'completed');
            step.textContent = step.textContent.replace(/^(?:⏳|✓)\s*/, '');
        }
    });
    steps.forEach(({ id, delay }) => {
        scheduleAnalysisStep(() => {
            const stepEl = document.getElementById(id);
            if (stepEl) {
                // Mark previous steps as completed
                steps.forEach(s => {
                    if (s.delay < delay) {
                        const prevStep = document.getElementById(s.id);
                        if (prevStep) {
                            prevStep.classList.remove('active');
                            prevStep.classList.add('completed');
                            prevStep.textContent = '✓ ' + prevStep.textContent.replace(/^(?:⏳|✓)\s*/, '');
                        }
                    }
                });
                // Mark current step as active
                stepEl.classList.add('active');
                stepEl.textContent = '⏳ ' + stepEl.textContent.replace(/^(?:⏳|✓)\s*/, '');
            }
        }, delay, generation);
    });
    
    // Give the user a brief, cancellable progress view.
    scheduleAnalysisStep(() => {
        // Mark last step as completed
        const lastStep = document.getElementById('step-4');
        if (lastStep) {
            lastStep.classList.remove('active');
            lastStep.classList.add('completed');
            lastStep.textContent = '✓ ' + lastStep.textContent.replace(/^(?:⏳|✓)\s*/, '');
        }
        
        guideReview.clear();
        clearCitizenSession();
        analysisResults = evaluateDemoSchemes(profile, lang);

        // Hide analyzing container
        if (analyzingContainer) analyzingContainer.classList.add('hidden');
        
        // Navigate to results page (Page 4)
        scheduleAnalysisStep(() => {
            goToExplanations(true, announcement);
        }, 500, generation);
    }, 3200, generation);
}

function getReasoningSteps(profile, lang) {
    const steps = [];
    steps.push({ icon: '📥', text: lang === 'hi' ? '<strong>प्रोफ़ाइल लोड हो रहा है...</strong> आपकी जानकारी प्राप्त हुई।' : lang === 'ta' ? '<strong>சுயவிவரம் ஏற்றப்படுகிறது...</strong> உங்கள் தகவல் பெறப்பட்டது.' : '<strong>Loading profile...</strong> Your information has been received.', status: 'success' });
    if (profile.age) steps.push({ icon: '🎂', text: lang === 'hi' ? `<strong>उम्र विश्लेषण:</strong> ${profile.age} वर्ष — उम्र-आधारित फ़िल्टर लागू किए जा रहे हैं।` : lang === 'ta' ? `<strong>வயது பகுப்பாய்வு:</strong> ${profile.age} வயது — வயது சார்ந்த வடிகட்டிகள் பயன்படுத்தப்படுகின்றன.` : `<strong>Age analysis:</strong> ${profile.age} years — applying age-based eligibility filters.`, status: 'success' });
    if (profile.occupation) { const occLabel = getOccupationLabel(profile.occupation, lang); steps.push({ icon: '💼', text: lang === 'hi' ? `<strong>व्यवसाय विश्लेषण:</strong> ${occLabel} — व्यवसाय-विशिष्ट योजनाओं की जांच हो रही है।` : lang === 'ta' ? `<strong>தொழில் பகுப்பாய்வு:</strong> ${occLabel} — தொழில் சார்ந்த திட்டங்கள் சரிபார்க்கப்படுகின்றன.` : `<strong>Occupation analysis:</strong> ${occLabel} — checking occupation-specific schemes.`, status: 'success' }); }
    if (profile.gender) steps.push({ icon: '👤', text: lang === 'hi' ? `<strong>लिंग जांच:</strong> ${profile.gender === 'female' ? 'महिला' : profile.gender === 'male' ? 'पुरुष' : 'अन्य / नहीं बताया'} — लिंग-विशिष्ट योजनाएं शामिल की जा रही हैं।` : lang === 'ta' ? `<strong>பாலின சரிபார்ப்பு:</strong> ${profile.gender === 'female' ? 'பெண்' : profile.gender === 'male' ? 'ஆண்' : 'மற்றவை / கூறவில்லை'} — பாலின-குறிப்பிட்ட திட்டங்கள் சேர்க்கப்படுகின்றன.` : `<strong>Gender check:</strong> ${profile.gender === 'female' ? 'Female' : profile.gender === 'male' ? 'Male' : 'Other / not specified'} — including gender-specific schemes.`, status: 'success' });
    steps.push({ icon: '🔍', text: lang === 'hi' ? `<strong>डेटाबेस मिलान:</strong> ${Object.keys(VERIFIED_SCHEMES).length} सूचीबद्ध योजनाओं से प्रासंगिक रिकॉर्ड खोजे जा रहे हैं...` : lang === 'ta' ? `<strong>தரவுத்தள ஒப்பீடு:</strong> ${Object.keys(VERIFIED_SCHEMES).length} பட்டியல் திட்டங்களிலிருந்து பொருத்தமான பதிவுகள் தேடப்படுகின்றன...` : `<strong>Database matching:</strong> Retrieving relevant records from ${Object.keys(VERIFIED_SCHEMES).length} catalog entries...`, status: 'processing' });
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
    const candidates = typeof RecommendationRetrieval === 'undefined'
        ? Object.entries(VERIFIED_SCHEMES).map(([id,scheme])=>({id,scheme,retrieval:null}))
        : RecommendationRetrieval.retrieve(profile, VERIFIED_SCHEMES,
            typeof JANMITRA_OFFICIAL_EVIDENCE === 'undefined' ? [] : JANMITRA_OFFICIAL_EVIDENCE);
    for (const {id,scheme,retrieval} of candidates) {
        if (scheme.browseOnly || scheme.discoveryOnly) continue;
        const result = checkEligibility(profile, scheme, lang);
        const bucket = result.status === 'need_more_info' ? needsInfo :
            result.status === 'verify_official' ? verifyOfficial : result.eligible ? eligible : notEligible;
        bucket.push({ scheme, result, id, retrieval });
    }
    return { eligible, notEligible, needsInfo, verifyOfficial, profile, catalogCount:candidates.length, evaluatedCount:eligible.length+notEligible.length+needsInfo.length+verifyOfficial.length };
}

const RESULT_COPY = {
    en: { matches: 'Schemes for your profile', disclaimer: 'Based on the details you provided. Confirm final eligibility with the official scheme authority.', empty: 'No schemes in our catalog match these details. Check your profile for missing or incorrect details, or search myScheme.', details: 'View application guide', verify: 'Check official criteria', match: 'Matches your details', back: 'Back to your results', source: 'Open official scheme information', documents: 'Documents to prepare', apply: 'How to apply', docsUnknown: 'The document list is not verified here. Confirm it with the official scheme authority.', applyUnknown: 'The application steps are not verified here. Use the official source to check how to apply.', edit: 'Edit your details', results: 'See your matched schemes' },
    ta: { matches: 'உங்கள் விவரங்களுக்குப் பொருந்தும் திட்டங்கள்', disclaimer: 'நீங்கள் கொடுத்த விவரங்களின் அடிப்படையில் காட்டப்படுகிறது. இறுதித் தகுதியை அதிகாரப்பூர்வமாக உறுதிசெய்யுங்கள்.', empty: 'இந்த விவரங்களுக்குப் பொருந்தும் திட்டம் எங்கள் பட்டியலில் இல்லை. விவரங்களைச் சரிபாருங்கள் அல்லது myScheme தளத்தில் தேடுங்கள்.', details: 'விண்ணப்ப வழிகாட்டியைப் பாருங்கள்', verify: 'அதிகாரப்பூர்வ விதிகளைச் சரிபாருங்கள்', match: 'உங்கள் விவரங்களுக்குப் பொருந்துகிறது', back: 'முடிவுகளுக்குத் திரும்பு', source: 'அதிகாரப்பூர்வ திட்டத் தகவலைத் திற', documents: 'தயார் செய்ய வேண்டிய ஆவணங்கள்', apply: 'விண்ணப்பிப்பது எப்படி', docsUnknown: 'ஆவணப் பட்டியல் இங்கு உறுதிசெய்யப்படவில்லை. திட்டத்தின் அதிகாரப்பூர்வ தளத்தில் சரிபாருங்கள்.', applyUnknown: 'விண்ணப்ப வழிமுறை இங்கு உறுதிசெய்யப்படவில்லை. அதிகாரப்பூர்வ தளத்தில் சரிபாருங்கள்.', edit: 'உங்கள் விவரங்களைத் திருத்துங்கள்', results: 'பொருந்தும் திட்டங்களைப் பாருங்கள்' },
    hi: { matches: 'आपकी जानकारी से मेल खाने वाली योजनाएँ', disclaimer: 'ये सुझाव आपकी दी गई जानकारी पर आधारित हैं। अंतिम पात्रता की पुष्टि आधिकारिक योजना प्राधिकरण से करें।', empty: 'हमारी सूची में इन विवरणों से मेल खाने वाली योजना नहीं मिली। अपने विवरण जाँचें या myScheme पर खोजें।', details: 'आवेदन गाइड देखें', verify: 'आधिकारिक नियम जाँचें', match: 'आपकी जानकारी से मेल', back: 'नतीजों पर वापस जाएँ', source: 'योजना की आधिकारिक जानकारी खोलें', documents: 'तैयार रखने वाले दस्तावेज़', apply: 'आवेदन कैसे करें', docsUnknown: 'दस्तावेज़ों की सूची यहाँ सत्यापित नहीं है। योजना प्राधिकरण से पुष्टि करें।', applyUnknown: 'आवेदन के चरण यहाँ सत्यापित नहीं हैं। आधिकारिक स्रोत देखें।', edit: 'अपने विवरण बदलें', results: 'मेल खाने वाली योजनाएँ देखें' }
};
const resultCopy = lang => RESULT_COPY[lang] || RESULT_COPY.en;
const GUIDE_COPY = {
    en: {why:'Why this scheme was suggested', matched:'Matches your stated detail', not_matched:'Does not match', missing:'Not provided', official_check:'Official verification needed', note:'These checks use your answers, not government records. This is not an approval.', reviewed:'items reviewed', review:'Tick once you have reviewed or prepared everything in this item. No documents are uploaded or verified here.', step:'Step', listen:'Listen to step', unknown:'No verified document checklist is available yet.', labels:{age:'Age',occupation:'Occupation',gender:'Gender',state:'State',income:'Annual family income',govtSchoolHistory:'Government-school history',institution:'Institution type',courseType:'Course type',firstGraduate:'First graduate in family',familyLand:'Family land',counsellingAdmission:'Single-window counselling admission',siblingConcession:'Sibling already received concession',parentIncomeBelow8L:'Parental annual income below ₹8 lakh'}},
    ta: {why:'இந்தத் திட்டம் ஏன் பரிந்துரைக்கப்பட்டது?', matched:'நீங்கள் கூறிய விவரத்துடன் பொருந்துகிறது', not_matched:'பொருந்தவில்லை', missing:'விவரம் வழங்கப்படவில்லை', official_check:'அதிகாரப்பூர்வ சரிபார்ப்பு தேவை', note:'இவை நீங்கள் வழங்கிய தகவல்களின் அடிப்படையில் மட்டுமே. அரசு அங்கீகாரம் அல்ல.', reviewed:'உருப்படிகள் பார்க்கப்பட்டன', review:'இந்த உருப்படியைப் படித்து அல்லது தேவையான ஆவணங்களைத் தயார் செய்த பின் குறியிடுங்கள். ஆவணங்களை இங்கு பதிவேற்றவோ சரிபார்க்கவோ வேண்டாம்.', step:'படி', listen:'இந்தப் படியைக் கேளுங்கள்', unknown:'உறுதிசெய்யப்பட்ட ஆவணப் பட்டியல் இன்னும் இல்லை.',labels:{age:'வயது',occupation:'தொழில்',gender:'பாலினம்',state:'மாநிலம்',income:'குடும்ப ஆண்டு வருமானம்',govtSchoolHistory:'அரசுப் பள்ளிப் படிப்பு',institution:'கல்வி நிறுவன வகை',courseType:'பாடநெறி வகை',firstGraduate:'குடும்பத்தில் முதல் பட்டதாரி',familyLand:'குடும்ப நிலம்',counsellingAdmission:'ஒற்றைச் சாளரக் கலந்தாய்வு சேர்க்கை',siblingConcession:'சகோதரர்/சகோதரி பெற்ற சலுகை',parentIncomeBelow8L:'பெற்றோர் ஆண்டு வருமானம் ₹8 லட்சத்திற்குக் கீழ்'}},
    hi: {why:'यह योजना क्यों सुझाई गई', matched:'आपके बताए विवरण से मेल', not_matched:'मेल नहीं खाता', missing:'जानकारी नहीं दी', official_check:'आधिकारिक पुष्टि ज़रूरी', note:'ये जाँचें आपकी जानकारी पर आधारित हैं, सरकारी रिकॉर्ड पर नहीं। यह स्वीकृति नहीं है।', reviewed:'मदों की समीक्षा हुई', review:'इस मद की जानकारी पढ़ने या दस्तावेज़ तैयार करने के बाद निशान लगाएँ। यहाँ दस्तावेज़ अपलोड या सत्यापित नहीं होते।', step:'चरण', listen:'यह चरण सुनें', unknown:'सत्यापित दस्तावेज़ सूची अभी उपलब्ध नहीं है।', labels:{age:'आयु',occupation:'व्यवसाय',gender:'लिंग',state:'राज्य',income:'वार्षिक पारिवारिक आय',govtSchoolHistory:'सरकारी स्कूल का इतिहास',institution:'संस्थान का प्रकार',courseType:'पाठ्यक्रम का प्रकार',firstGraduate:'परिवार में प्रथम स्नातक',familyLand:'पारिवारिक भूमि',counsellingAdmission:'एकल-खिड़की काउंसलिंग प्रवेश',siblingConcession:'भाई/बहन ने रियायत ली',parentIncomeBelow8L:'माता-पिता की वार्षिक आय ₹8 लाख से कम'}}
};
const JOB_RULE_LABELS={"informalWorker": {"en": "Do you work in the unorganised sector and have no EPFO, ESIC or government-funded NPS membership?", "ta": "அமைப்புசாரா துறையில் பணிபுரிகிறீர்களா, மேலும் EPFO, ESIC அல்லது அரசு நிதியுதவி NPS உறுப்பினராக இல்லையா?", "hi": "क्या आप असंगठित क्षेत्र में काम करते हैं और EPFO, ESIC या सरकारी NPS सदस्य नहीं हैं?"}, "monthlyIncome15k": {"en": "Is your own monthly income ₹15,000 or less (not family income)?", "ta": "உங்கள் தனிப்பட்ட மாத வருமானம் ₹15,000 அல்லது அதற்குக் குறைவா (குடும்ப வருமானம் அல்ல)?", "hi": "क्या आपकी व्यक्तिगत मासिक आय ₹15,000 या कम है (पारिवारिक आय नहीं)?"}, "incomeTaxpayer": {"en": "Are you an income tax payer?", "ta": "நீங்கள் வருமானவரி செலுத்துபவரா?", "hi": "क्या आप आयकरदाता हैं?"}, "tnStateEmployee": {"en": "Are you a Tamil Nadu State government employee or employee of an organisation covered by TN NHIS?", "ta": "நீங்கள் தமிழக அரசு ஊழியரா அல்லது தமிழக NHIS-ல் உள்ள நிறுவன ஊழியரா?", "hi": "क्या आप तमिलनाडु राज्य सरकार या TN NHIS में शामिल संस्था के कर्मचारी हैं?"}, "tnStatePensioner": {"en": "Do you draw Tamil Nadu treasury pension/family pension or qualify under the specified CPS/TAPS retirement route?", "ta": "தமிழக கருவூல ஓய்வூதியம்/குடும்ப ஓய்வூதியம் பெறுகிறீர்களா அல்லது குறிப்பிட்ட CPS/TAPS ஓய்வு பிரிவில் தகுதி உள்ளதா?", "hi": "क्या आपको तमिलनाडु कोषागार पेंशन/परिवार पेंशन मिलती है या निर्दिष्ट CPS/TAPS सेवानिवृत्ति मार्ग पात्र है?"}, "esiInsured": {"en": "Are you already registered as an ESI-insured employee through your employer?", "ta": "உங்கள் முதலாளி மூலம் ESI காப்பீட்டில் ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளீர்களா?", "hi": "क्या आप नियोक्ता द्वारा ESI बीमित कर्मचारी के रूप में पहले से पंजीकृत हैं?"}, "firstEpfJob": {"en": "Was your first-ever EPF-contributing job started between 1 Aug 2025 and 31 Jul 2027?", "ta": "உங்கள் முதல் EPF பங்களிப்பு வேலை 1 ஆகஸ்ட் 2025 முதல் 31 ஜூலை 2027 வரை தொடங்கியதா?", "hi": "क्या आपकी पहली EPF अंशदान वाली नौकरी 1 अगस्त 2025 से 31 जुलाई 2027 के बीच शुरू हुई?"}, "epfJoiningWage": {"en": "Were your gross monthly wages at joining ₹1 lakh or less?", "ta": "பணியில் சேர்ந்தபோது உங்கள் மொத்த மாத ஊதியம் ₹1 லட்சம் அல்லது அதற்குக் குறைவா?", "hi": "क्या नौकरी शुरू करते समय आपका सकल मासिक वेतन ₹1 लाख या कम था?"}, "epfSixMonths": {"en": "Have you completed the required six months of EPF contributions with the same employer (seasonal exception as applicable)?", "ta": "அதே முதலாளியிடம் தேவையான ஆறு மாத EPF பங்களிப்பை முடித்துள்ளீர்களா (பொருந்தும் பருவகால விதியுடன்)?", "hi": "क्या उसी नियोक्ता के साथ आवश्यक छह माह EPF अंशदान पूरा हुआ (लागू मौसमी नियम सहित)?"}, "newEnterprise": {"en": "Are you planning to start a qualifying new enterprise (not simply expand an existing one)?", "ta": "ஏற்கெனவே உள்ள தொழிலை விரிவாக்குவது அல்லாமல் தகுதியான புதிய தொழில் தொடங்கத் திட்டமிடுகிறீர்களா?", "hi": "क्या आप मौजूदा व्यवसाय के विस्तार के बजाय पात्र नया उद्यम शुरू करना चाहते हैं?"}, "traderEligible": {"en": "Are you a trader, shopkeeper or self-employed person with annual turnover ₹1.5 crore or less, not paying income tax, and not enrolled in EPFO, ESIC, NPS or PM-SYM?", "ta": "நீங்கள் வணிகர், கடைக்காரர் அல்லது சுயதொழிலாளரா? ஆண்டு விற்றுமுதல் ₹1.5 கோடி வரை, வருமானவரி செலுத்தாதவர், EPFO, ESIC, NPS, PM-SYM உறுப்பினர் அல்லாதவரா?", "hi": "क्या आप ₹1.5 करोड़ तक वार्षिक कारोबार वाले व्यापारी, दुकानदार या स्वरोजगार वाले हैं, आयकरदाता नहीं और EPFO, ESIC, NPS या PM-SYM सदस्य नहीं?"}, "hasBankAccount": {"en": "Do you already have a bank account? (Optional; no account details)", "ta": "உங்களுக்கு ஏற்கெனவே வங்கிக் கணக்கு உள்ளதா? (விருப்பம்; கணக்கு விவரங்கள் வேண்டாம்)", "hi": "क्या आपका पहले से बैंक खाता है? (वैकल्पिक; खाता विवरण नहीं)"}, "insuranceAccount": {"en": "Do you have an individual account at a participating bank or post office and want to check low-cost insurance? (No enrolment or payment here.)", "ta": "பங்கேற்கும் வங்கி அல்லது அஞ்சலகத்தில் தனிப்பட்ட கணக்கு உள்ளதா, குறைந்த கட்டணக் காப்பீட்டை அறிய விரும்புகிறீர்களா? (இங்கு பதிவு அல்லது பணம் செலுத்த வேண்டாம்.)", "hi": "क्या भागीदार बैंक या डाकघर में व्यक्तिगत खाता है और कम लागत बीमा देखना चाहते हैं? (यहाँ नामांकन या भुगतान नहीं।)"}};
Object.assign(JOB_RULE_LABELS,{"boardMembership": {"en": "Do you have active membership in a Tamil Nadu construction, drivers or manual workers welfare board at the qualifying event?", "ta": "தகுதி நிகழ்வின்போது தமிழக கட்டுமான, ஓட்டுநர் அல்லது உடலுழைப்புத் தொழிலாளர் நலவாரியத்தில் உங்கள் பதிவு நடப்பில் இருந்ததா?", "hi": "पात्र घटना के समय क्या तमिलनाडु निर्माण, चालक या श्रमिक कल्याण बोर्ड में आपका पंजीकरण सक्रिय था?"}, "boardSpectacles": {"en": "Do you have an eye specialist prescription, a dated numbered spectacles receipt and no earlier board spectacles benefit?", "ta": "கண் மருத்துவர் பரிந்துரை, தேதி மற்றும் எண் உள்ள கண்கண்ணாடி ரசீது உள்ளதா, மேலும் இதற்கு முன் வாரிய கண்கண்ணாடி உதவி பெறவில்லையா?", "hi": "क्या आपके पास नेत्र विशेषज्ञ की पर्ची, दिनांक व क्रमांक वाली चश्मे की रसीद है और पहले बोर्ड से चश्मा सहायता नहीं ली?"}, "parentBoardEducation": {"en": "Is a parent actively registered with a Tamil Nadu workers welfare board, within the two-child education assistance limit, with only one parent claiming?", "ta": "தமிழக தொழிலாளர் நலவாரியத்தில் பெற்றோர் பதிவு நடப்பில் உள்ளதா, இரண்டு குழந்தைகள் கல்வி உதவி வரம்புக்குள் ஒரு பெற்றோர் மட்டும் கோருகிறாரா?", "hi": "क्या माता या पिता का तमिलनाडु श्रमिक कल्याण बोर्ड पंजीकरण सक्रिय है, दो बच्चों की शिक्षा सहायता सीमा के भीतर, और केवल एक अभिभावक दावा कर रहा है?"}});
Object.assign(JOB_RULE_LABELS,{"bcCommunity": {"en": "BC/MBC/DNC category", "ta": "BC/MBC/DNC சமூகப் பிரிவு", "hi": "BC/MBC/DNC वर्ग"}, "bcCourseTrack": {"en": "Scholarship course track", "ta": "உதவித்தொகைப் படிப்பு வகை", "hi": "छात्रवृत्ति पाठ्यक्रम वर्ग"}, "parentIncomeAtMost250k": {"en": "Parent/guardian annual income up to ₹2.5 lakh", "ta": "பெற்றோர்/பாதுகாவலர் ஆண்டு வருமானம் ₹2.5 லட்சம் வரை", "hi": "अभिभावक वार्षिक आय ₹2.5 लाख तक"}, "firstDiplomaGraduate": {"en": "First diploma holder or graduate in family", "ta": "குடும்பத்தின் முதல் பட்டயதாரி அல்லது பட்டதாரி", "hi": "परिवार में प्रथम डिप्लोमा धारक या स्नातक"}, "governmentQuota": {"en": "Government quota seat", "ta": "அரசு ஒதுக்கீட்டு இடம்", "hi": "सरकारी कोटा सीट"}});
Object.assign(JOB_RULE_LABELS,{"handloomCoopMember": {"en": "Are you an enrolled member of a Tamil Nadu handloom weavers cooperative society? (optional)", "ta": "தமிழ்நாடு கைத்தறி நெசவாளர் கூட்டுறவு சங்கத்தின் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु हथकरघा बुनकर सहकारी समिति के पंजीकृत सदस्य हैं? (वैकल्पिक)"}, "handloomSavingsMember": {"en": "Are you enrolled in the Tamil Nadu Co-operative Handloom Weavers Savings and Security Scheme? (optional)", "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் சேமிப்பு பாதுகாப்புத் திட்டத்தில் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु सहकारी हथकरघा बुनकर बचत एवं सुरक्षा योजना में पंजीकृत हैं? (वैकल्पिक)"}});
Object.assign(JOB_RULE_LABELS,{"streetVendor": {"en": "Do you currently sell goods or services as a street vendor or hawker in a covered town? (optional)", "ta": "பொருந்தும் நகரத்தில் தெருவோர வியாபாரியாக பொருட்கள் அல்லது சேவைகளை விற்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप किसी पात्र नगर में पथ विक्रेता या फेरीवाले के रूप में सामान या सेवाएँ बेचते हैं? (वैकल्पिक)"}, "pmvTrade": {"en": "Do you currently work independently with hands/tools in one of the 18 PM Vishwakarma traditional trades listed in the scheme guide? (optional)", "ta": "திட்ட வழிகாட்டியில் உள்ள PM விஸ்வகர்மாவின் 18 பாரம்பரிய தொழில்களில் ஒன்றில் கைகள்/கருவிகளுடன் சுயதொழில் செய்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप योजना मार्गदर्शिका के 18 पीएम विश्वकर्मा पारंपरिक ट्रेडों में हाथ/औजार से स्वतंत्र काम करते हैं? (वैकल्पिक)"}, "pmvFamilyClear": {"en": "Is no member of your family (self, spouse, unmarried children) already registered under PM Vishwakarma or in government service? (optional)", "ta": "குடும்பத்தில் (நீங்கள், துணை, திருமணமாகாத குழந்தைகள்) யாரும் PM விஸ்வகர்மா பதிவு செய்யாதவராகவும் அரசுப் பணியில் இல்லாதவராகவும் இருக்கிறார்களா? (விருப்பம்)", "hi": "क्या परिवार (स्वयं, जीवनसाथी, अविवाहित बच्चे) में कोई पीएम विश्वकर्मा में पहले से पंजीकृत या सरकारी सेवा में नहीं है? (वैकल्पिक)"}, "pmvLoanClear": {"en": "Have you avoided similar government self-employment loans in the last 5 years, or fully repaid an earlier MUDRA/PM SVANidhi loan as permitted? (optional)", "ta": "கடந்த 5 ஆண்டில் இதே போன்ற அரசு சுயதொழில் கடன் பெறவில்லையா அல்லது விதிப்படி MUDRA/PM SVANidhi கடனை முழுமையாகத் திருப்பிச் செலுத்திவிட்டீர்களா? (விருப்பம்)", "hi": "क्या पिछले 5 वर्षों में समान सरकारी स्वरोजगार ऋण नहीं लिया, या अनुमत पिछले MUDRA/PM SVANidhi ऋण को पूरा चुका दिया? (वैकल्पिक)"}, "pmegpBasic": {"en": "Is your planned new PMEGP project non-farm, with capital expenditure, no previous subsidy for the unit and no other family member claiming this new-unit benefit? (optional)", "ta": "புதிய PMEGP திட்டம் விவசாயமல்லாதது, மூலதனச் செலவுடன், அலகுக்கு முந்தைய மானியமின்றி, குடும்பத்தில் வேறு யாரும் இதே உதவியைக் கோராததா? (விருப்பம்)", "hi": "क्या नया PMEGP गैर-कृषि उद्यम पूंजीगत खर्च वाला है, इकाई को पूर्व सब्सिडी नहीं और परिवार का कोई दूसरा सदस्य यह लाभ नहीं ले रहा? (वैकल्पिक)"}});
for(const [field,labels] of Object.entries(JOB_RULE_LABELS))for(const l of ['en','ta','hi'])GUIDE_COPY[l].labels[field]=labels[l];
GUIDE_COPY.en.labels.residence='Rural/urban residence'; GUIDE_COPY.ta.labels.residence='கிராமம்/நகர வசிப்பிடம்'; GUIDE_COPY.hi.labels.residence='ग्रामीण/शहरी निवास';
const guideCopy = lang => GUIDE_COPY[lang] || GUIDE_COPY.en;
const GUIDE_AUDIO_COPY = {
    en: {documents:'Listen to documents', document:'Listen to document item', steps:'Listen to all steps'},
    ta: {documents:'ஆவணப் பட்டியலைக் கேளுங்கள்', document:'இந்த ஆவண விவரத்தைக் கேளுங்கள்', steps:'அனைத்து படிகளையும் கேளுங்கள்'},
    hi: {documents:'दस्तावेज़ों की सूची सुनें', document:'यह दस्तावेज़ सुनें', steps:'सभी चरण सुनें'}
};
function guideAudioButton(text, label, className, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'scheme-listen-btn ' + className;
    button.textContent = text;
    button.setAttribute('aria-label', label);
    button.onclick = onClick;
    return button;
}

function makeEligibilityBreakdown(result, lang, scheme) {
    const copy = guideCopy(lang);
    const details = document.createElement('details');
    details.className = 'eligibility-breakdown';
    const summary = document.createElement('summary');
    summary.textContent = copy.why;
    details.appendChild(summary);
    const notice = document.createElement('p');
    notice.className = 'guide-helper';
    notice.textContent = copy.note;
    details.appendChild(notice);
    const list = document.createElement('ul');
    list.className = 'criterion-list';
    for (const item of result.criterion_results || []) {
        const li = document.createElement('li');
        li.className = 'criterion-row';
        li.dataset.status = item.status;
        const heading = document.createElement('strong');
        const field = copy.labels[item.field] || (typeof SCOPED_RULE_FIELDS!=="undefined"?SCOPED_RULE_FIELDS[item.field]?.label?.[lang]:null);
        heading.textContent = [item.status === 'official_check' ? '' : field, copy[item.status]].filter(Boolean).join(' · ');
        li.appendChild(heading);
        let reason = item.reason;
        const rule = scheme.criteria;
        if (item.status !== 'official_check' && item.field === 'income' && Number.isFinite(rule.maxAnnualIncome)) {
            const limit = new Intl.NumberFormat('en-IN').format(rule.maxAnnualIncome);
            reason = (rule.incomeStrict ? '< ' : '≤ ') + '₹' + limit + '. ' + reason;
        }
        if (item.status !== 'official_check' && item.field === 'age') {
            const limits = [rule.minAge !== undefined ? '≥ ' + rule.minAge : '', rule.maxAge !== undefined ? '≤ ' + rule.maxAge : ''].filter(Boolean).join(' / ');
            reason = [limits, reason].filter(Boolean).join(' · ');
        }
        if (reason) { const p = document.createElement('p'); p.textContent = reason; li.appendChild(p); }
        list.appendChild(li);
    }
    details.appendChild(list);
    return details;
}

function makeDocumentChecklist(docs, scheme, lang, verified, variant) {
    const copy = guideCopy(lang);
    const wrapper = document.createElement('div');
    const audioCopy = GUIDE_AUDIO_COPY[lang] || GUIDE_AUDIO_COPY.en;
    const list = document.createElement('ul');
    list.className = 'document-review-list';
    const notice = document.createElement('p');
    notice.className = 'guide-helper';
    notice.textContent = verified ? copy.review : '';
    const evidence=document.createElement('p');
    evidence.className='guide-helper document-evidence';
    const guide=SCHEME_GUIDES[scheme.id];
    evidence.textContent=documentEvidenceText(variant==='senior'?guide?.variants?.seniorPmjay:guide,lang);
    wrapper.append(evidence); if(verified)wrapper.append(notice);
    const activeGuide=variant==='senior'?guide?.variants?.seniorPmjay:guide;
    const helpLink=makeDocumentHelpLink(activeGuide,lang); if(helpLink)wrapper.append(helpLink);
    const key = scheme.id + ':' + lang + ':' + variant;
    if (!guideReview.has(key)) guideReview.set(key, new Set());
    const reviewed = guideReview.get(key);
    const progress = document.createElement('p');
    progress.className = 'guide-helper checklist-progress';
    progress.setAttribute('role', 'status');
    const progressBar = document.createElement('progress');
    progressBar.className = 'document-progress';
    progressBar.max = docs.length;
    const refresh = () => {
        progress.textContent = reviewed.size + ' / ' + docs.length + ' ' + copy.reviewed;
        progressBar.value = reviewed.size;
        progressBar.setAttribute('aria-label', progress.textContent);
    };
    for (const [i, text] of docs.entries()) {
        const li = document.createElement('li');
        if (verified) {
            const label = document.createElement('label');
            const box = document.createElement('input');
            box.type = 'checkbox';
            box.checked = reviewed.has(i);
            box.addEventListener('change', () => { if (box.checked) reviewed.add(i); else reviewed.delete(i); refresh(); });
            const span = document.createElement('span');
            span.textContent = text;
            label.append(box, span);
            li.appendChild(label);
        } else li.textContent = text;
        li.appendChild(guideAudioButton(audioCopy.document, audioCopy.document + ' ' + (i + 1),
            'document-item-listen', () => speakText(text, lang)));
        list.appendChild(li);
    }
    if (verified) { refresh(); wrapper.append(progress, progressBar); }
    wrapper.appendChild(guideAudioButton(audioCopy.documents, audioCopy.documents,
        'document-listen-all', () => speakDocumentGuidance([...documentNoticeParts(activeGuide,lang),...docs], lang)));
    wrapper.appendChild(list);
    return wrapper;
}

function makeSpokenSteps(steps, lang) {
    const copy = guideCopy(lang);
    const list = document.createElement('ol');
    list.className = 'application-step-list';
    for (const [i, text] of steps.entries()) {
        const li = document.createElement('li');
        const title = document.createElement('strong');
        title.textContent = copy.step + ' ' + (i + 1);
        const p = document.createElement('p');
        p.textContent = text;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'scheme-listen-btn application-step-listen';
        button.textContent = copy.listen;
        button.setAttribute('aria-label', copy.listen + ' ' + (i + 1));
        button.onclick = () => speakText(text, lang);
        li.append(title,p,button);
        list.appendChild(li);
    }
    return list;
}

function personalizedSchemes() {
    if (!analysisResults) return [];
    return [...analysisResults.eligible, ...analysisResults.verifyOfficial]
        .filter(({ result }) => result.profile_match === true);
}

function computeAndShowResults(profile, lang) {
    guideReview.clear();
    analysisResults = evaluateDemoSchemes(profile, lang);
    activeGuideSchemeIndex = 0;
    renderResults(personalizedSchemes(), analysisResults.notEligible, lang);
}

function demoDisclaimer(lang) { return resultCopy(lang).disclaimer; }

const SCHEME_DIRECTORY_COPY = {
    en: { title: 'Official government scheme directory', intro: 'Looking for a scheme not listed in JanMitra? Search the Government of India’s official myScheme directory. No profile details are shared.', allStates: 'All states and union territories', allTopics: 'All categories on myScheme', local: 'Browse JanMitra’s curated catalog', state: 'Filter catalog by state', anyState: 'All states and central schemes', central: 'Central / no specific state', category: 'Filter catalog by category', anyCategory: 'All categories' },
    ta: { title: 'அதிகாரப்பூர்வ அரசு திட்டத் தேடல்', intro: 'JanMitra-வில் இல்லாத திட்டத்தைத் தேடுகிறீர்களா? இந்திய அரசின் அதிகாரப்பூர்வ myScheme தளத்தில் தேடுங்கள். உங்கள் விவரங்கள் பகிரப்படாது.', allStates: 'எல்லா மாநிலங்கள் மற்றும் ஒன்றியப் பிரதேசங்கள்', allTopics: 'myScheme-ல் அனைத்துப் பிரிவுகளும்', local: 'JanMitra தொகுத்த திட்டப் பட்டியலைப் பாருங்கள்', state: 'திட்டங்களை மாநிலத்தால் வடிகட்டு', anyState: 'அனைத்து மாநிலங்களும் மத்திய திட்டங்களும்', central: 'மத்திய / குறிப்பிட்ட மாநிலம் இல்லை', category: 'திட்டங்களைப் பிரிவால் வடிகட்டு', anyCategory: 'அனைத்துப் பிரிவுகள்' },
    hi: { title: 'सरकारी योजनाओं की आधिकारिक निर्देशिका', intro: 'JanMitra में कोई योजना नहीं मिली? भारत सरकार की आधिकारिक myScheme निर्देशिका में खोजें। आपकी जानकारी साझा नहीं की जाती।', allStates: 'सभी राज्य और केंद्रशासित प्रदेश', allTopics: 'myScheme पर सभी श्रेणियाँ', local: 'JanMitra की क्यूरेटेड योजना सूची देखें', state: 'राज्य के अनुसार योजनाएँ', anyState: 'सभी राज्य और केंद्रीय योजनाएँ', central: 'केंद्रीय / राज्य निर्दिष्ट नहीं', category: 'श्रेणी के अनुसार योजनाएँ', anyCategory: 'सभी श्रेणियाँ' }
};

const SCHEME_DIRECTORY_CATEGORIES = {
    agriculture: ['Agriculture', 'விவசாயம்', 'कृषि'],
    business: ['Business', 'தொழில் முனைவு', 'व्यवसाय'],
    education: ['Education', 'கல்வி', 'शिक्षा'],
    employment: ['Skills and employment', 'திறன் மற்றும் வேலைவாய்ப்பு', 'कौशल और रोज़गार'],
    finance: ['Finance and insurance', 'நிதி மற்றும் காப்பீடு', 'वित्त और बीमा'],
    health: ['Health', 'சுகாதாரம்', 'स्वास्थ्य'],
    housing: ['Housing and utilities', 'வீடு மற்றும் அடிப்படை வசதிகள்', 'आवास और सुविधाएँ'],
    social: ['Social welfare', 'சமூக நலன்', 'सामाजिक कल्याण'],
    transport: ['Transport', 'போக்குவரத்து', 'परिवहन'],
    women: ['Women and children', 'பெண்கள் மற்றும் குழந்தைகள்', 'महिला और बाल विकास'],
    other: ['Other', 'மற்றவை', 'अन्य']
};
const DIRECTORY_STATE_NAMES = {
    ...SCHEME_STATE_LABELS,
    tamil_nadu: ['Tamil Nadu', 'தமிழ்நாடு', 'तमिलनाडु'],
    delhi: ['Delhi', 'டெல்லி', 'दिल्ली'],
    karnataka: ['Karnataka', 'கர்நாடகா', 'कर्नाटक'],
    kerala: ['Kerala', 'கேரளா', 'केरल'],
    odisha: ['Odisha', 'ஒடிசா', 'ओडिशा'],
    telangana: ['Telangana', 'தெலங்கானா', 'तेलंगाना'],
    west_bengal: ['West Bengal', 'மேற்கு வங்காளம்', 'पश्चिम बंगाल']
};

function directoryLabel(labels, lang) {
    return labels[lang === 'ta' ? 1 : lang === 'hi' ? 2 : 0];
}

function makeOfficialDirectory(lang) {
    const copy = SCHEME_DIRECTORY_COPY[lang] || SCHEME_DIRECTORY_COPY.en;
    const section = document.createElement('section');
    section.id = 'official-scheme-directory';
    section.setAttribute('aria-labelledby', 'official-scheme-directory-title');
    const title = document.createElement('h3');
    title.id = 'official-scheme-directory-title';
    title.textContent = copy.title;
    const info = document.createElement('p');
    info.textContent = copy.intro;
    const nav = document.createElement('ul');
    const links = [
        [copy.allStates, '/search/state/all-states'],
        [directoryLabel(DIRECTORY_STATE_NAMES.tamil_nadu, lang), '/search/state/Tamil%20Nadu'],
        [directoryLabel(DIRECTORY_STATE_NAMES.delhi, lang), '/search/state/Delhi'],
        [copy.allTopics, '/search'],
        [directoryLabel(SCHEME_DIRECTORY_CATEGORIES.education, lang), '/search/category/Education%20%26%20Learning'],
        [directoryLabel(SCHEME_DIRECTORY_CATEGORIES.women, lang), '/search/category/Women%20and%20Child'],
        [directoryLabel(SCHEME_DIRECTORY_CATEGORIES.employment, lang), '/search/category/Skills%20%26%20Employment']
    ];
    for (const [name, path] of links) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        if (path === '/search') link.id = 'official-scheme-search-home';
        link.textContent = name;
        link.href = 'https://www.myscheme.gov.in' + path;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        item.appendChild(link);
        nav.appendChild(item);
    }
    section.append(title, info, nav);
    return section;
}

function updateOfficialSchemeLink(lang) {
    const destination = document.getElementById('home-official-scheme');
    if (!destination) return;
    const details = document.createElement('details');
    const label = document.createElement('summary');
    label.textContent = (SCHEME_DIRECTORY_COPY[lang] || SCHEME_DIRECTORY_COPY.en).local;
    details.append(label, makeSchemeCatalog(lang));
    details.id="home-catalog-disclosure";
    destination.replaceChildren(details,makeOfficialDirectory(lang));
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

function matchLabel(lang) { return resultCopy(lang).matches; }

// Legacy catalog records predate the explicit category field in the expansion.
const LEGACY_SCHEME_CATEGORIES = {
    'pm-kisan': 'agriculture', 'pm-kisan-maandhan': 'agriculture',
    pmay: 'housing', 'pm-surya-ghar': 'housing', ujjwala: 'women',
    pmjdy: 'finance', pmjjby: 'finance', pmsby: 'finance',
    mudra: 'business', 'atal-pension': 'finance', 'sukanya-samriddhi': 'women',
    'stand-up-india': 'business', 'ayushman-bharat': 'health', 'tn-free-laptop': 'education',
    'scholarship-nsp': 'education', 'tn-tribal-scholarship': 'education',
    'tamil-pudhalvan': 'education', 'pudhumai-penn': 'education',
    'vetri-laptop': 'education', 'magalir-urimai': 'women',
    'tn-first-graduate': 'education', 'tn-postmatric-adw': 'education',
    'thozhi-hostel': 'women', 'vidiyal-payanam': 'transport',
    'vetri-magalir-goats': 'agriculture', 'tn-free-milch-cow': 'agriculture',
    pmkvy: 'employment', 'pm-viksit-bharat-rozgar': 'employment'
};

// Public application/guidance portals can differ from the policy document used
// as evidence and from a photograph's publisher. Never derive the action URL
// from the image registry or imply that a registration window is open.
const SCHEME_WEBSITE_OVERRIDES = Object.freeze({
    'vetri-laptop': 'https://elcotlaptop.tn.gov.in/home',
    'magalir-urimai': 'https://kmut.tn.gov.in/',
    'tn-first-graduate': 'https://www.tneaonline.org/',
    'thozhi-hostel': 'https://www.tnwwhcl.in/',
    'tn-free-milch-cow': 'https://tnahschemes.tn.gov.in/',
    'vetri-magalir-goats': 'https://tnahschemes.tn.gov.in/',
    'pm-surya-ghar': 'https://pmsuryaghar.gov.in/',
    'pmay': 'https://pmaymis.gov.in/PMAYMIS2_2024/PmayDefault.aspx',
    'pmkvy': 'https://www.msde.gov.in/offerings/schemes-and-services/details/pradhan-mantri-kaushal-vikas-yojana-4-0-pmkvy-4-0-2021-ITO3ATMtQWa',
    'atal-pension': 'https://www.pfrda.org.in/schemes/atal-pension-yojana-apy',
    'scholarship-nsp': 'https://scholarships.gov.in/',
    'ujjwala': 'https://pmuy.gov.in/Ujjwala2.html',
    'tn-govt-school-75-fee-waiver': 'https://govtsc.tneaonline.org/'
});
function safePublicUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
    } catch (_) { return null; }
}
function schemeWebsiteUrl(scheme, fallback = scheme.officialUrl, result = null) {
    if (result?.unchecked_fields?.includes('seniorPmjay')) return 'https://beneficiary.nha.gov.in/';
    return safePublicUrl(SCHEME_WEBSITE_OVERRIDES[scheme.id]) || safePublicUrl(fallback);
}
function makeSchemeWebsiteLink(scheme, lang, fallback = scheme.officialUrl, result = null) {
    const url = schemeWebsiteUrl(scheme, fallback, result);
    if (!url) return null;
    const link = document.createElement('a');
    link.className = 'scheme-website-link';
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = ({en:'Official scheme website', ta:'அதிகாரப்பூர்வ திட்ட இணையதளம்', hi:'योजना की आधिकारिक वेबसाइट'})[lang] || 'Official scheme website';
    link.setAttribute('aria-label', link.textContent + ': ' + (scheme.name[lang] || scheme.name.en));
    return link;
}
function makeSchemeImage(scheme, lang) {
    const asset = typeof SCHEME_IMAGES !== 'undefined' && Object.hasOwn(SCHEME_IMAGES, scheme.id)
        ? SCHEME_IMAGES[scheme.id] : null;
    if (asset?.kind === 'janmitra') return null;
    const filePattern = /^assets\/scheme-images\/[a-z0-9][a-z0-9._-]*\.(?:webp|jpe?g|png|avif)$/i;
    if (!asset || !filePattern.test(asset.file || '') || typeof asset.credit !== 'string' || !asset.credit.trim() || !safePublicUrl(asset.source)) return null;
    const figure = document.createElement('figure');
    figure.className = 'scheme-official-figure';
    const image = document.createElement('img');
    image.className = 'scheme-official-image';
    const alt = lang === 'ta' ? 'அரசுத் திட்டப் படம்' : lang === 'hi' ? 'सरकारी योजना का चित्र' : 'Official scheme visual';
    image.alt = (scheme.name[lang] || scheme.name.en) + ' · ' + (asset.caption?.[lang] || asset.caption?.en || alt);
    image.loading = 'lazy';
    image.decoding = 'async';
    const credit = document.createElement('figcaption');
    credit.className = 'scheme-photo-credit';
    credit.textContent = [asset.caption?.[lang] || asset.caption?.en, asset.credit].filter(Boolean).join(' · ');
    if (asset.kind === 'document') {
        figure.classList.add('scheme-document-figure');
        const preview = document.createElement('button');
        preview.type = 'button';
        preview.className = 'scheme-document-preview';
        preview.setAttribute('aria-expanded', 'false');
        const label = document.createElement('span');
        const copy = ({en:['Tap to enlarge document','Reduce document preview'],ta:['ஆவணத்தைப் பெரிதாக்க','ஆவணத்தைச் சிறிதாக்க'],hi:['दस्तावेज़ बड़ा करें','दस्तावेज़ छोटा करें']})[lang] || ['Tap to enlarge document','Reduce document preview'];
        label.textContent = copy[0];
        preview.append(image, label);
        preview.addEventListener('click', () => {
            const expanded = figure.classList.toggle('is-expanded');
            preview.setAttribute('aria-expanded', String(expanded));
            label.textContent = copy[expanded ? 1 : 0];
        });
        figure.append(preview, credit);
    } else figure.append(image, credit);
    image.addEventListener('load', () => figure.classList.add('is-loaded'), { once: true });
    image.addEventListener('error', () => figure.remove(), { once: true });
    image.src = asset.file;
    return figure;
}
// Keep attribution accessible separately, not as a misleading application
// link underneath the scheme photo.
function makeImageCredits(lang, schemes = Object.values(VERIFIED_SCHEMES)) {
    const details = document.createElement('details');
    details.className = 'scheme-image-credits';
    const summary = document.createElement('summary');
    summary.textContent = ({en:'Image credits',ta:'படங்களுக்கான நன்றியுரை',hi:'चित्र श्रेय'})[lang] || 'Image credits';
    const list = document.createElement('ul');
    for (const scheme of schemes) {
        const asset = typeof SCHEME_IMAGES !== 'undefined' ? SCHEME_IMAGES[scheme.id] : null;
        const url = asset?.file && safePublicUrl(asset.source);
        if (!url || asset.kind === 'janmitra' || !asset.credit) continue;
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = (scheme.name[lang] || scheme.name.en) + ' · ' + asset.credit;
        const caption = asset.caption?.[lang] || asset.caption?.en;
        li.appendChild(link);
        if (caption) li.append(' — ' + caption);
        list.appendChild(li);
    }
    if (!list.children.length) return null;
    details.append(summary, list);
    return details;
}

// Original, local art is labeled independently of all government source links.
function makeJanMitraIllustration(scheme, lang, asset) {
    if (!/^assets\/scheme-images\/[a-z0-9][a-z0-9_-]*\.svg$/i.test(asset.file || '')) return null;
    const label = lang === 'ta' ? 'JanMitra விளக்கப்படம் · அரசு புகைப்படம் அல்ல' :
        lang === 'hi' ? 'JanMitra का चित्रण · सरकारी फ़ोटो नहीं' : 'JanMitra illustration · Not an official photo';
    const fragment = document.createDocumentFragment();
    const figure = document.createElement('figure');
    figure.className = 'scheme-official-figure scheme-janmitra-figure';
    const image = document.createElement('img');
    image.className = 'scheme-official-image scheme-janmitra-image';
    image.alt = (scheme.name[lang] || scheme.name.en) + ' · ' + label;
    image.loading = 'lazy';
    image.decoding = 'async';
    const caption = document.createElement('figcaption');
    caption.textContent = label;
    figure.append(image, caption);
    image.addEventListener('load', () => figure.classList.add('is-loaded'), { once: true });
    image.addEventListener('error', () => figure.remove(), { once: true });
    image.src = asset.file;
    fragment.appendChild(figure);

    // This is a link to the publisher's material, not credit for this illustration.
    if (asset.source) {
        try {
            const source = new URL(asset.source);
            if (source.protocol === 'https:' && !source.username && !source.password) {
                const link = document.createElement('a');
                link.className = 'scheme-official-banner-link';
                link.href = source.href;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = (lang === 'ta' ? 'அரசு பேனரைப் பார்க்க' :
                    lang === 'hi' ? 'सरकारी बैनर देखें' : 'View official banner') +
                    (typeof asset.credit === 'string' && asset.credit.trim() ? ' · ' + asset.credit.trim() : '');
                fragment.appendChild(link);
            }
        } catch {
            // A malformed optional source cannot change illustration provenance.
        }
    }
    return fragment;
}

function makeDocumentHelpLink(guide,lang) {
    const help=documentSupportLink(guide,lang);
    if(!help)return null;
    const link=document.createElement('a');
    link.className='document-official-source document-centre-link';
    link.href=help.url;link.textContent=help.label;link.target='_blank';link.rel='noopener noreferrer';
    return link;
}
function makeDocumentSource(guide, lang) {
    const url=safePublicUrl(guide?.documentsSourceUrl)||safePublicUrl(guide?.sourceUrl);
    if (!url) return null;
    const source = document.createElement('a');
    source.className='document-official-source';
    source.href = url;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = lang === 'ta' ? 'ஆவண வழிகாட்டிக்கான அரசு ஆதாரம்' :
        lang === 'hi' ? 'दस्तावेज़ मार्गदर्शन का सरकारी स्रोत' : 'Government source for document guidance';
    return source;
}

function makeStatusSource(scheme, lang) {
    if (!/^https:\/\//i.test(scheme.statusSourceUrl || '') || scheme.statusSourceUrl === scheme.officialUrl) return null;
    const source = document.createElement('a');
    source.href = scheme.statusSourceUrl;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.className = 'official-scheme-link';
    source.textContent = lang === 'ta' ? 'அரசு ஆதாரத்தைப் பாருங்கள்' :
        lang === 'hi' ? 'सरकारी स्रोत देखें' : 'Government source for this scheme';
    return source;
}

function applicationStatusText(scheme, lang) {
    const status = {
        vetri: {en:'Institution-led distribution; a fresh student application window was not announced.',ta:'கல்வி நிறுவனம் மூலம் விநியோகம்; புதிய மாணவர் விண்ணப்ப காலம் அறிவிக்கப்படவில்லை.',hi:'संस्थान द्वारा वितरण; नया छात्र आवेदन काल घोषित नहीं है।'},
        closed: {en:'The verified district intake ended 17 Dec 2026. Portal remains listed; next application window not confirmed. Check your district office.',ta:'சரிபார்த்த மாவட்ட விண்ணப்ப காலம் 17 டிசம்பர் 2026 முடிந்தது. தளம் உள்ளது; புதிய காலம் உறுதி இல்லை. மாவட்ட அலுவலகத்தில் கேளுங்கள்.',hi:'सत्यापित जिला आवेदन अवधि 17 दिसंबर 2026 को समाप्त हुई। पोर्टल सूचीबद्ध है; नई अवधि अपुष्ट। जिला कार्यालय से पूछें।'},
        studentPass: {en:'Annual issue window: 15 June–30 November; ask the institution about the next cycle.',ta:'ஆண்டு வழங்கல் காலம் ஜூன் 15–நவம்பர் 30; அடுத்த காலத்தை நிறுவனத்தில் கேளுங்கள்.',hi:'वार्षिक जारी अवधि 15 जून–30 नवंबर; अगली अवधि संस्थान से पूछें।'},
        fish: {en:'2026 seasonal disbursement verified; ask Fisheries about the next registration cycle.',ta:'2026 தடைக்காலத் தொகை வழங்கல் உறுதி; அடுத்த பதிவுக் காலத்தை மீன்வளத்துறையில் கேளுங்கள்.',hi:'2026 मौसमी वितरण सत्यापित; अगले पंजीकरण की अवधि मत्स्य विभाग से पूछें।'},
        cuddalore: {en:'Cuddalore district notice: applications through 31 January 2027. Other districts: confirm locally.',ta:'கடலூர் மாவட்ட அறிவிப்பு: 31 ஜனவரி 2027 வரை விண்ணப்பம். பிற மாவட்டங்களில் உறுதிசெய்யுங்கள்.',hi:'कुड्डालोर जिला सूचना: 31 जनवरी 2027 तक आवेदन। अन्य जिलों में स्थानीय पुष्टि करें।'},
        service: {en:'Service access through the official health facility; not a general application window.',ta:'அதிகாரப்பூர்வ மருத்துவ நிலையத்தில் சேவை; பொதுவான விண்ணப்ப காலம் அல்ல.',hi:'आधिकारिक स्वास्थ्य संस्थान से सेवा; सामान्य आवेदन अवधि नहीं।'},
        solarPaused: {en:'Last verified Ministry notice (18 Dec 2026): new applications paused. Current slots unconfirmed; check the national portal.',ta:'கடைசியாகச் சரிபார்த்த 18 டிசம்பர் 2026 அமைச்சக அறிவிப்பு: புதிய விண்ணப்பங்கள் நிறுத்தப்பட்டுள்ளன. நடப்பு இடங்கள் உறுதி செய்யப்படவில்லை; தேசிய தளத்தைப் பார்க்கவும்.',hi:'अंतिम सत्यापित मंत्रालय सूचना (18 दिसंबर 2026): नए आवेदन रुके हैं। वर्तमान स्लॉट पुष्ट नहीं; राष्ट्रीय पोर्टल देखें।'},
        cropInsurance: {en:'Programme operating in 2026–27. Check current state crop, area and season notification, insurer and enrolment cut-off. No all-India open window is confirmed.',ta:'2026–27 திட்டம் செயல்படுகிறது. நடப்பு மாநில பயிர், பகுதி, பருவ அறிவிப்பு, காப்பீட்டாளர், பதிவுக் கடைசி நாள் உறுதி. இந்தியா முழுவதும் ஒரே திறந்த காலம் உறுதி இல்லை.',hi:'2026–27 योजना चल रही है। वर्तमान राज्य फसल, क्षेत्र, मौसम अधिसूचना, बीमाकर्ता व अंतिम तिथि जाँचें। पूरे भारत में एक खुली अवधि पुष्ट नहीं।'},
        gardenQuota: {en:'Official portal: registration stops when a block reaches its kit target. Check the current block and kit before paying; payment does not guarantee allotment.',ta:'அரசு தளம்: வட்டார தொகுப்பு இலக்கு எட்டினால் பதிவு நிற்கும். பணம் செலுத்துமுன் நடப்பு வட்டாரம்/தொகுப்பு உறுதி; பணம் ஒதுக்கீட்டை உறுதி செய்யாது.',hi:'सरकारी पोर्टल: ब्लॉक किट लक्ष्य पूरा होने पर पंजीकरण रुकता है। भुगतान से पहले वर्तमान ब्लॉक/किट जाँचें; भुगतान आवंटन की गारंटी नहीं।'},
        vishwakarmaTarget: {en:'PIB 16 Sep 2026: the 30 lakh registration target was achieved. Existing benefits continue; fresh intake is not confirmed. Ask the official CSC before applying.',ta:'16 செப்டம்பர் 2026 PIB: 30 லட்சம் பதிவு இலக்கு எட்டியது. ஏற்கெனவே உள்ள பயன்கள் தொடர்கின்றன; புதிய பதிவு உறுதியாகவில்லை. விண்ணப்பிக்கும் முன் அரசு CSC-ல் கேளுங்கள்.',hi:'PIB 16 सितंबर 2026: 30 लाख पंजीकरण लक्ष्य पूरा हुआ। मौजूदा लाभ जारी हैं; नया पंजीकरण पुष्ट नहीं। आवेदन से पहले सरकारी CSC से पूछें।'},
        epfJoining: {en:'Part A qualifying joining period: 1 Aug 2025–31 Jul 2027. Employer contribution records and official verification determine payment.',ta:'பிரிவு A சேர்க்கை காலம்: 1 ஆகஸ்ட் 2025–31 ஜூலை 2027. நிறுவனம் பங்களிப்பு மற்றும் அரசு சரிபார்ப்பின் அடிப்படையில் பணம் வழங்கப்படும்.',hi:'भाग A पात्र नियुक्ति अवधि: 1 अगस्त 2025–31 जुलाई 2027। नियोक्ता अंशदान और सरकारी सत्यापन के आधार पर भुगतान।'},
        udyoginiClosed: {"en": "The FY 2026–27 advertised application window ended 30 November 2026 at 5:30 pm. No later reopening verified. Check the corporation for a new call.", "ta": "2026–27 அறிவிக்கப்பட்ட விண்ணப்ப காலம் 30 நவம்பர் 2026 மாலை 5.30 மணிக்கு முடிந்தது. புதிய காலம் உறுதி இல்லை; கழகத்தில் கேளுங்கள்.", "hi": "2026–27 घोषित आवेदन अवधि 30 नवंबर 2026 शाम 5:30 बजे समाप्त हुई। बाद में खुलने की पुष्टि नहीं; निगम से पूछें।"},
        unknown: {en:'Current application window not independently confirmed; check the official source.',ta:'நடப்பு விண்ணப்ப காலம் தனியாக உறுதிசெய்யப்படவில்லை; அதிகாரப்பூர்வ ஆதாரத்தைப் பாருங்கள்.',hi:'वर्तमान आवेदन अवधि स्वतंत्र रूप से पुष्ट नहीं; आधिकारिक स्रोत देखें।'}
    };
    const key = ({
        'vetri-laptop':'vetri','vetri-magalir-goats':'closed','tn-free-milch-cow':'closed',
        'ka-udyogini':'udyoginiClosed','pm-surya-ghar':'solarPaused','pm-viksit-bharat-rozgar':'epfJoining','pm-vishwakarma':'vishwakarmaTarget','tn-vetri-illatharasi-home-garden':'gardenQuota','pm-fasal-bima':'cropInsurance',
        'tn-mtc-free-student-pass':'studentPass','tn-fishing-ban-relief':'fish',
        'tn-disability-student-scholarship':'cuddalore','tn-visual-reader-allowance':'cuddalore',
        'tn-makkalai-thedi-maruthuvam':'service','tn-padham-paadhukappom':'service','tn-innuyir-kaappom-48':'service','tn-jssk':'service'
    })[scheme.id] || 'unknown';
    return status[key][lang] || status[key].en;
}
function makeApplicationStatus(scheme, lang) {
    const el = document.createElement('p');
    el.className = 'scheme-application-status';
    const label = ({en:'Application status: ',ta:'விண்ணப்ப நிலை: ',hi:'आवेदन स्थिति: '})[lang] || 'Application status: ';
    el.textContent = label + applicationStatusText(scheme, lang);
    return el;
}

function makeCatalogCard(scheme, lang, note, url = scheme.officialUrl) {
    const card = document.createElement('article');
    card.className = 'explanation-card catalog-card';
    const image = makeSchemeImage(scheme, lang);
    if (image) card.appendChild(image);
    const website = makeSchemeWebsiteLink(scheme, lang, url);
    if (website) card.appendChild(website);
    const body = document.createElement('div');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = scheme.name[lang] || scheme.name.en;
    const text = document.createElement('p');
    text.textContent = note;
    body.append(link, text, makeApplicationStatus(scheme,lang));
    const guide = typeof SCHEME_GUIDES === 'undefined' ? null : SCHEME_GUIDES[scheme.id];
    if (guide) {
        const copy = resultCopy(lang);
        const detail = document.createElement('details');
        detail.className = 'catalog-application-guide';
        const summary = document.createElement('summary');
        summary.textContent = copy.details;
        detail.appendChild(summary);
        if (typeof makeSchemeEligibilityButton === 'function') detail.appendChild(makeSchemeEligibilityButton(scheme,lang));
        for (const [title, items, fallback, tag] of [
            [copy.apply, guide.apply?.[lang], copy.applyUnknown, 'ol'],
            [copy.documents, guide.documents?.[lang], copy.docsUnknown, 'ul']
        ]) {
            const heading = document.createElement('h4');
            heading.textContent = title;
            const list = document.createElement(tag);
            for (const item of items?.length ? items : [fallback]) {
                const li = document.createElement('li');
                li.textContent = item;
                list.appendChild(li);
            }
            detail.appendChild(heading);
            if(tag==='ol'){
                const video=makeApplicationVideo(scheme,guide,lang);
                const steps=items?.length?items:[fallback];
                if(video&&!itemsHaveSchemeTutorial(scheme))detail.appendChild(video);
                detail.appendChild(guideAudioButton((GUIDE_AUDIO_COPY[lang]||GUIDE_AUDIO_COPY.en).steps,(GUIDE_AUDIO_COPY[lang]||GUIDE_AUDIO_COPY.en).steps,'catalog-application-listen',()=>speakApplicationGuidance(scheme,steps,lang)));
                detail.appendChild(list);
                if(video&&itemsHaveSchemeTutorial(scheme))detail.appendChild(video);
            }else detail.appendChild(list);
            if(tag==='ul'){
                heading.textContent=title+' · '+(scheme.name[lang]||scheme.name.en);
                const evidence=document.createElement('p'); evidence.className='guide-helper document-evidence';
                evidence.textContent=documentEvidenceText(guide,lang); heading.after(evidence);
                const help=makeDocumentHelpLink(guide,lang);if(help)evidence.after(help);
            }
        }
        detail.addEventListener('toggle', () => { if (!detail.open) stopApplicationVideo(); });
        if (guide.sourceUrl?.startsWith('https://')) {
            const source = document.createElement('a');
            source.href = guide.sourceUrl;
            source.target = '_blank';
            source.rel = 'noopener noreferrer';
            source.textContent = copy.source;
            detail.appendChild(source);
        }
        const statusSource = makeStatusSource(scheme, lang);
        if (statusSource) detail.appendChild(statusSource);
        const docSource = makeDocumentSource(guide, lang);
        if (docSource) detail.appendChild(docSource);
        body.appendChild(detail);
    } else if (typeof makeSchemeEligibilityButton === 'function') body.appendChild(makeSchemeEligibilityButton(scheme,lang));
    if (scheme.verifiedOn || scheme.sourceDate) {
        const source = document.createElement('small');
        source.textContent = scheme.verifiedOn ?
            (lang === 'ta' ? 'அரசு ஆதாரம் பார்த்த தேதி: ' :
                lang === 'hi' ? 'आधिकारिक स्रोत जाँचा गया: ' : 'Official source checked: ') + scheme.verifiedOn :
            (lang === 'ta' ? 'அதிகாரப்பூர்வ ஆவணத் தேதி: ' :
                lang === 'hi' ? 'आधिकारिक स्रोत की तारीख: ' : 'Official source date: ') + scheme.sourceDate;
        body.appendChild(source);
    }
    if (typeof CitizenDashboard !== "undefined") body.appendChild(CitizenDashboard.makeSave(scheme,lang));
    card.appendChild(body);
    return card;
}

function makeSchemeCatalog(lang, regionId = 'local-scheme-catalog') {
    const region = document.createElement('section');
    region.id = regionId;
    const prefix = regionId === 'local-scheme-catalog' ? '' : 'results-';
    const title = document.createElement('h3');
    title.textContent = lang === 'ta' ? 'திட்டங்களின் முழுப் பட்டியல்' :
        lang === 'hi' ? 'योजना सूची' : 'Browse this catalog';
    const hint = document.createElement('p');
    hint.textContent = lang === 'ta' ? 'மாநிலம் அல்லது திட்டப் பிரிவு வாரியாகத் தேடலாம். இங்கு பட்டியலிடப்பட்டது என்பதால் தகுதி உறுதியாகாது; புதிய விண்ணப்பம் திறந்துள்ளது என்றும் பொருளல்ல.' :
        lang === 'hi' ? 'राज्य या श्रेणी से खोजें। सूची में होना पात्रता या नए आवेदन खुलने की पुष्टि नहीं है।' :
        'Browse by state or category. Listing here does not mean you are eligible or that new applications are open.';
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'scheme-catalog-search';
    input.placeholder = lang === 'ta' ? 'உள்ளூர் பட்டியலில் திட்டத்தைத் தேடுங்கள்' :
        lang === 'hi' ? 'स्थानीय सूची में योजना खोजें' : 'Search this sample catalog';
    input.setAttribute('aria-label', input.placeholder);
    const results = document.createElement('div');
    results.className = 'scheme-catalog-groups';
    const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
    const all = Object.values(VERIFIED_SCHEMES);
    const copy = SCHEME_DIRECTORY_COPY[lang] || SCHEME_DIRECTORY_COPY.en;
    const stateKey = scheme => scheme.criteria?.state || 'central';
    const categoryKey = scheme => {
        if (Object.hasOwn(SCHEME_DIRECTORY_CATEGORIES, scheme.category)) return scheme.category;
        return LEGACY_SCHEME_CATEGORIES[scheme.id] || 'other';
    };
    const stateKeys = [...new Set(all.map(stateKey))];
    const categoryKeys = [...new Set(all.map(categoryKey))];
    const filters = document.createElement('div');
    filters.className = 'scheme-catalog-filters';
    function makeFilter(labelText, anyText, options, id) {
        const label = document.createElement('label');
        const select = document.createElement('select');
        select.id = id;
        label.append(labelText, select);
        select.add(new Option(anyText, ''));
        for (const [key, name] of options.slice().sort((a, b) => a[1].localeCompare(b[1], lang))) {
            select.add(new Option(name, key));
        }
        filters.appendChild(label);
        return select;
    }
    const state = makeFilter(copy.state, copy.anyState, stateKeys.map(key => [
        key, key === 'central' ? copy.central : DIRECTORY_STATE_NAMES[key] ?
            directoryLabel(DIRECTORY_STATE_NAMES[key], lang) : key.replaceAll('_', ' ')
     ]), prefix + 'catalog-state');
    const category = makeFilter(copy.category, copy.anyCategory, categoryKeys.map(key => [
        key, directoryLabel(SCHEME_DIRECTORY_CATEGORIES[key], lang)
     ]), prefix + 'catalog-category');
    const grouping = document.createElement('select');
    grouping.id = prefix + 'catalog-grouping';
    const groupLabel = document.createElement('label');
    const [groupTitle, byState, byCategory, schemesLabel] = lang === 'ta' ?
        ['பட்டியலைத் தொகுக்க', 'மாநிலம் / ஒன்றியப் பகுதி', 'திட்டப் பிரிவு', 'JanMitra திட்டங்கள்'] :
        lang === 'hi' ? ['सूची का समूह', 'राज्य / केंद्र प्रदेश', 'श्रेणी', 'JanMitra योजनाएँ'] :
        ['Group results by', 'State / UT', 'Category', 'JanMitra schemes'];
    grouping.add(new Option(byState, 'state'));
    grouping.add(new Option(byCategory, 'category'));
    groupLabel.append(groupTitle, grouping);
    filters.appendChild(groupLabel);
    const count = document.createElement('p');
    count.className = 'scheme-catalog-count';
    count.setAttribute('role', 'status');
    const stateName = key => key === 'central' ? copy.central :
        (DIRECTORY_STATE_NAMES[key] ? directoryLabel(DIRECTORY_STATE_NAMES[key], lang) : key.replaceAll('_', ' '));
    const update = () => {
        const q = normalize(input.value);
        const options = all.filter(scheme =>
            (!state.value || stateKey(scheme) === state.value) &&
            (!category.value || categoryKey(scheme) === category.value) &&
            (!q || q.split(' ').every(word => normalize([scheme.id, ...Object.values(scheme.name), ...(scheme.aliases || [])].join(' ')).includes(word))))
            .sort((a, b) => (b.verifiedOn || b.sourceDate || '').localeCompare(a.verifiedOn || a.sourceDate || ''));
        const grouped = new Map();
        const useCategory = grouping.value === 'category';
        for (const scheme of options) {
            const key = useCategory ? categoryKey(scheme) : stateKey(scheme);
            if (!grouped.has(key)) grouped.set(key, []);
            grouped.get(key).push(scheme);
        }
        const nameFor = key => useCategory ? directoryLabel(SCHEME_DIRECTORY_CATEGORIES[key], lang) : stateName(key);
        const sortedGroups = [...grouped.entries()].sort(([a], [b]) => nameFor(a).localeCompare(nameFor(b), lang));
        count.textContent = options.length + ' ' + schemesLabel + ' / ' + all.length;
        results.replaceChildren(...sortedGroups.map(([key, list]) => {
            const section = document.createElement('section');
            section.className = 'scheme-catalog-group';
            const heading = document.createElement('h4');
            heading.textContent = nameFor(key) + ' · ' + list.length;
            const cards = document.createElement('div');
            cards.className = 'scheme-catalog-grid';
            cards.append(...list.map(scheme => makeCatalogCard(scheme, lang, scheme.description[lang] || scheme.description.en)));
            section.append(heading, cards);
            return section;
        }));
        if (!options.length) results.textContent = lang === 'ta' ? 'மாதிரிப் பட்டியலில் இல்லை. அதிகாரப்பூர்வ myScheme-ல் தேடுங்கள்.' :
            lang === 'hi' ? 'स्थानीय सूची में नहीं मिला। आधिकारिक myScheme पर खोजें।' :
            'Not in this sample catalog. Try official myScheme above.';
    };
    input.addEventListener('input', update);
    state.addEventListener('change', update);
    category.addEventListener('change', update);
    grouping.addEventListener('change', update);
    region.append(title, hint, input, filters, count, results);
    const credits = makeImageCredits(lang);
    if (credits) region.appendChild(credits);
    update();
    return region;
}


const CIVIC_RESULT_COPY = {
    en:{match:'Matches your stated details',verify:'Verify official conditions',missing:'More information needed',missingNote:'These are not recommendations yet. Add the missing details to check whether they fit.',benefit:'Scheme overview'},
    ta:{match:'உங்கள் விவரங்களுடன் பொருந்தும்',verify:'அதிகாரப்பூர்வ விதிகள் சரிபார்க்க வேண்டும்',missing:'கூடுதல் விவரங்கள் தேவை',missingNote:'இவை இன்னும் பரிந்துரைகள் அல்ல. விடுபட்ட விவரங்களைச் சேர்த்துச் சரிபாருங்கள்.',benefit:'திட்ட விவரம்'},
    hi:{match:'आपके बताए विवरण से मेल',verify:'आधिकारिक शर्तें जाँचें',missing:'और जानकारी चाहिए',missingNote:'ये अभी सुझाव नहीं हैं। छूटी जानकारी भरकर पात्रता जाँचें।',benefit:'योजना का विवरण'}
};
function relevantMissingSchemes() {
    return (analysisResults?.needsInfo || []).filter(({scheme,result}) =>
        !scheme.browseOnly && !scheme.discoveryOnly && !scheme.scopedScreening && result.match_fields.some(field => field !== 'age') &&
        answerableMissingFields(result).length > 0);
}
function makeResultSummary(entries, lang) {
    const copy = ({en:{match:'Profile match',verify:'Official check',missing:'More details'},ta:{match:'பொருந்தும்',verify:'அதிகாரப்பூர்வ சரிபார்ப்பு',missing:'கூடுதல் விவரம்'},hi:{match:'मेल',verify:'आधिकारिक जाँच',missing:'और विवरण'}})[lang] || CIVIC_RESULT_COPY.en;
    const matched = entries.filter(e => e.result.status === 'eligible').length;
    const verify = entries.filter(e => e.result.status === 'verify_official').length;
    const missing = relevantMissingSchemes().length;
    // Count the already-screened suggestions; pending questions are not matches.
    // The result wording does not change eligibility or imply government approval.
    const message = ({
        en: {
            potential: n => `${n} potentially relevant ${n === 1 ? 'scheme found' : 'schemes found'}. Final eligibility requires official verification.`,
            mixed: (m,v) => `${m} ${m === 1 ? 'scheme matches' : 'schemes match'} your stated details; ${v} ${v === 1 ? 'more needs' : 'more need'} official verification. Confirm final eligibility with the official authority.`,
            matches: n => `${n} ${n === 1 ? 'scheme matches' : 'schemes match'} your stated details. Confirm final eligibility with the official authority.`,
            pending: 'No suggestions confirmed yet. Answer the additional questions below to discover more possibilities.',
            empty: 'No suggestions from the details provided. Edit your profile or explore the scheme catalogue; this is not a government eligibility decision.'
        },
        ta: {
            potential: n => `உங்களுக்குப் பொருந்தக்கூடிய ${n} திட்டங்கள் கண்டறியப்பட்டுள்ளன. இறுதித் தகுதிக்கு அதிகாரப்பூர்வ சரிபார்ப்பு தேவை.`,
            mixed: (m,v) => `${m} திட்டங்கள் உங்கள் விவரங்களுடன் பொருந்துகின்றன; மேலும் ${v} திட்டங்களுக்கு அதிகாரப்பூர்வ சரிபார்ப்பு தேவை. இறுதித் தகுதியை அரசு அலுவலகத்தில் உறுதிசெய்யுங்கள்.`,
            matches: n => `${n} திட்டங்கள் உங்கள் விவரங்களுடன் பொருந்துகின்றன. இறுதித் தகுதியை அரசு அலுவலகத்தில் உறுதிசெய்யுங்கள்.`,
            pending: 'இன்னும் திட்டங்கள் உறுதியாகப் பரிந்துரைக்கப்படவில்லை. கூடுதல் கேள்விகளுக்குப் பதிலளித்தால் மேலும் திட்டங்களைச் சரிபார்க்கலாம்.',
            empty: 'நீங்கள் கொடுத்த விவரங்களின் அடிப்படையில் திட்டப் பரிந்துரைகள் இல்லை. விவரங்களைத் திருத்துங்கள் அல்லது திட்டப் பட்டியலைப் பாருங்கள்; இது அரசு தகுதி முடிவல்ல.'
        },
        hi: {
            potential: n => `आपके लिए ${n} संभावित योजनाएँ मिली हैं। अंतिम पात्रता के लिए आधिकारिक सत्यापन जरूरी है।`,
            mixed: (m,v) => `${m} योजनाएँ आपके बताए विवरण से मेल खाती हैं; ${v} अन्य योजनाओं की आधिकारिक जाँच बाकी है। अंतिम पात्रता सरकारी प्राधिकरण से पुष्टि करें।`,
            matches: n => `${n} योजनाएँ आपके बताए विवरण से मेल खाती हैं। अंतिम पात्रता सरकारी प्राधिकरण से पुष्टि करें।`,
            pending: 'अभी कोई योजना सुझाने की पुष्टि नहीं हुई है। और संभावनाएँ जाँचने के लिए नीचे दिए अतिरिक्त सवालों के जवाब दें।',
            empty: 'दिए गए विवरण से कोई सुझाव नहीं मिला। अपना प्रोफ़ाइल बदलें या योजना सूची देखें; यह सरकारी पात्रता निर्णय नहीं है।'
        }
    })[lang] || null;
    const notice = document.createElement('p');
    notice.className = 'page-desc scheme-summary-explainer';
    notice.textContent = message
        ? (matched && verify ? message.mixed(matched,verify) : verify ? message.potential(verify) :
            matched ? message.matches(matched) : missing ? message.pending : message.empty)
        : resultCopy(lang).disclaimer;
    const region = document.createElement('div');
    region.className = 'scheme-result-summary';
    for (const [label, count] of [[copy.match,matched],[copy.verify,verify],[copy.missing,missing]]) {
        const box = document.createElement('div'), number = document.createElement('strong'), text = document.createElement('span');
        number.textContent = String(count); text.textContent = label; box.append(number, text); region.appendChild(box);
    }
    const summary = document.createDocumentFragment();
    summary.append(notice,region);
    return summary;
}
function makeMissingSchemeSection(lang, edit) {
    const items = relevantMissingSchemes();
    if (!items.length) return null;
    const copy = CIVIC_RESULT_COPY[lang] || CIVIC_RESULT_COPY.en;
    const details = document.createElement('details');
    details.className = 'missing-schemes';
    const heading = document.createElement('summary');
    heading.textContent = copy.missing + ' (' + items.length + ')';
    const note = document.createElement('p'); note.textContent = copy.missingNote;
    const list = document.createElement('ul');
    for (const {scheme,result} of items) {
        const row = document.createElement('li'), title = document.createElement('strong'), reason = document.createElement('p');
        title.textContent = scheme.name[lang] || scheme.name.en;
        const fields = answerableMissingFields(result);
        reason.textContent = missingEligibilityMessage(fields, lang);
        if (fields.length < result.missing_fields.length) {
            reason.textContent += ({en:' Other conditions remain unconfirmed; check the official scheme information.',
                ta:' மற்ற நிபந்தனைகள் இன்னும் உறுதியாகவில்லை; அதிகாரப்பூர்வ திட்ட விவரத்தைச் சரிபாருங்கள்.',
                hi:' अन्य शर्तों की पुष्टि बाकी है; आधिकारिक योजना जानकारी देखें।'})[lang] || '';
        }
        row.append(title, reason);
        const website = makeSchemeWebsiteLink(scheme, lang);
        if (website) row.appendChild(website);
        list.appendChild(row);
    }
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'scheme-listen-btn';
    button.textContent = resultCopy(lang).edit; button.onclick = edit;
    details.append(heading,note,list,button);
    return details;
}

const RECOMMENDATION_COPY = {
 en:{title:'Official evidence for this recommendation',role:'Occupation-specific record',state:'State-specific record',generic:'General catalogue record',note:'Evidence describes scheme rules, not your eligibility approval.',fallback:'Curated catalogue summary only; no additional passage has been indexed for this scheme yet.',source:'Read official source',checked:'Checked',flow:'Relevant scheme records are retrieved first; eligibility rules still check every screenable record.'},
 ta:{title:'இந்தப் பரிந்துரைக்கான அரசு ஆதாரம்',role:'தொழில் சார்ந்த பதிவு',state:'மாநிலம் சார்ந்த பதிவு',generic:'பொதுத் திட்டப் பதிவு',note:'ஆதாரம் திட்ட விதிகளை விளக்குகிறது; இது உங்கள் தகுதிக்கான அரசு ஒப்புதல் அல்ல.',fallback:'தொகுக்கப்பட்ட திட்ட விவரம் மட்டும்; இத்திட்டத்திற்கு கூடுதல் ஆதாரப் பகுதி இன்னும் சேர்க்கப்படவில்லை.',source:'அரசு ஆதாரத்தைப் பாருங்கள்',checked:'சரிபார்த்த நாள்',flow:'பொருத்தமான திட்டப் பதிவுகள் முதலில் தேடப்படும்; தகுதி விதிகள் சரிபார்க்கக்கூடிய அனைத்துப் பதிவுகளையும் பரிசோதிக்கும்.'},
 hi:{title:'इस सुझाव का आधिकारिक प्रमाण',role:'व्यवसाय-विशिष्ट रिकॉर्ड',state:'राज्य-विशिष्ट रिकॉर्ड',generic:'सामान्य योजना रिकॉर्ड',note:'प्रमाण योजना नियम बताता है, आपकी पात्रता की मंजूरी नहीं।',fallback:'क्यूरेटेड योजना सारांश मात्र; इस योजना का अतिरिक्त प्रमाण अंश अभी सूचीबद्ध नहीं है।',source:'आधिकारिक स्रोत पढ़ें',checked:'जाँचा',flow:'प्रासंगिक योजना रिकॉर्ड पहले खोजे जाते हैं; पात्रता नियम सभी जाँचयोग्य रिकॉर्ड पर चलते हैं।'}
};
const RAG_COPY = {
 en:{button:'Get source-backed explanation',disclosure:'Only public scheme ID and language are sent to the JanMitra API. No profile details. Model generation requires authorized demo access; otherwise primary-source retrieval is used.',key:'Optional AI demo access key',loading:'Retrieving official evidence…',selected:'AI-ordered official evidence (unchanged text)',generated:'AI explanation · check original sources',retrieved:'Retrieved official evidence · no model generation',unavailable:'Online explanation unavailable. The local evidence above remains available.',source:'Source'},
 ta:{button:'ஆதாரத்துடன் விளக்கம் பெறுங்கள்',disclosure:'பொதுத் திட்ட ID மற்றும் மொழி மட்டும் JanMitra API-க்கு அனுப்பப்படும். தனிப்பட்ட விவரங்கள் இல்லை. அனுமதிக்கப்பட்ட டெமோ அணுகல் இருந்தால் மட்டும் AI உருவாக்கம்; இல்லையெனில் அரசு ஆதாரம் பெறப்படும்.',key:'விருப்பமான AI டெமோ அணுகல் சாவி',loading:'அரசு ஆதாரம் தேடப்படுகிறது…',selected:'AI வரிசைப்படுத்திய அரசு ஆதாரம் (மாற்றப்படாத உரை)',generated:'AI விளக்கம் · அசல் ஆதாரத்தைச் சரிபார்க்கவும்',retrieved:'அரசு ஆதாரத் தேடல் · AI உருவாக்கம் இல்லை',unavailable:'இணைய விளக்கம் கிடைக்கவில்லை. மேலுள்ள உள்ளூர் ஆதாரத்தைப் பயன்படுத்தவும்.',source:'ஆதாரம்'},
 hi:{button:'स्रोत आधारित व्याख्या पाएँ',disclosure:'JanMitra API को केवल सार्वजनिक योजना ID और भाषा भेजी जाती है। व्यक्तिगत विवरण नहीं। मॉडल निर्माण के लिए अधिकृत डेमो पहुँच चाहिए; अन्यथा आधिकारिक प्रमाण प्राप्त होगा।',key:'वैकल्पिक AI डेमो पहुँच कुंजी',loading:'आधिकारिक प्रमाण खोज रहे हैं…',selected:'AI द्वारा क्रमबद्ध आधिकारिक प्रमाण (अपरिवर्तित पाठ)',generated:'AI व्याख्या · मूल स्रोत जाँचें',retrieved:'आधिकारिक प्रमाण प्राप्त · मॉडल निर्माण नहीं',unavailable:'ऑनलाइन व्याख्या उपलब्ध नहीं। ऊपर का स्थानीय प्रमाण उपयोग करें।',source:'स्रोत'}
};
function makeRagExplanation(scheme,lang,expanded) {
    const copy=RAG_COPY[lang]||RAG_COPY.en, box=document.createElement('div');
    box.className='rag-explanation';
    const note=document.createElement('p');note.textContent=copy.disclosure;
    const button=document.createElement('button');button.type='button';button.className='scheme-listen-btn rag-explanation-button';button.textContent=copy.button;
    let key=null;
    // A demo access key is never persisted or embedded in the public bundle.
    if(expanded&&isLocalDeveloperDemo()){const label=document.createElement('label');label.textContent=copy.key;key=document.createElement('input');key.type='password';key.autocomplete='off';key.maxLength=200;label.appendChild(key);box.appendChild(label);}
    const result=document.createElement('div');result.setAttribute('aria-live','polite');
    button.onclick=async()=>{
        const secret=isLocalDeveloperDemo()?(key?.value.trim()||''):'';if(key)key.value='';
        button.disabled=true;result.textContent=copy.loading;
        const localDemo=['127.0.0.1','localhost'].includes(location.hostname)&&new URLSearchParams(location.search).get('localRag')==='1';
        const control=new AbortController();const timer=setTimeout(()=>control.abort(),localDemo?120000:15000);
        try{
            const headers={'Content-Type':'application/json'};if(secret)headers.Authorization='Bearer '+secret;
            const endpoint=localDemo?'http://127.0.0.1:8000/recommendation-evidence':'https://janmitra-backend.onrender.com/recommendation-evidence';
            const response=await fetch(endpoint,{
                method:'POST',headers,body:JSON.stringify({scheme_id:scheme.id,language:lang}),signal:control.signal,credentials:'omit'
            });
            if(!response.ok)throw Error('unavailable');
            const data=await response.json();
            if(!['generated','model_selected','retrieval'].includes(data.mode)||!Array.isArray(data.claims)||!Array.isArray(data.sources))throw Error('no evidence');
            const byId=new Map(data.sources.filter(r=>r&&typeof r.id==='string'&&safePublicUrl(r.source_url)).map(r=>[r.id,r]));
            if(!data.claims.length||!data.claims.every(c=>typeof c.text==='string'&&Array.isArray(c.citations)&&c.citations.length&&c.citations.every(id=>byId.has(id))))throw Error('invalid citations');
            result.replaceChildren();const heading=document.createElement('strong');heading.textContent=data.mode==='generated'?copy.generated:data.mode==='model_selected'?copy.selected:copy.retrieved;result.appendChild(heading);
            for(const claim of data.claims){const p=document.createElement('p');p.textContent=claim.text+' ';for(const id of claim.citations){const row=byId.get(id),a=document.createElement('a');a.href=safePublicUrl(row.source_url);a.target='_blank';a.rel='noopener noreferrer';a.textContent='['+copy.source+' '+(row.source_section||'')+'] ';p.appendChild(a);}result.appendChild(p);}
        }catch(e){result.textContent=copy.unavailable;}
        finally{clearTimeout(timer);button.disabled=false;}
    };
    box.append(note,button,result);return box;
}
// Main results RAG: send only explicitly requested public scheme IDs.
const MAIN_RAG_COPY = {
 en:{title:'Source-backed recommendation overview',intro:'Review the official evidence for these suggested schemes together. Only the shown public scheme IDs and language are sent; your profile stays on this device.',button:'Get recommendation overview',key:'Optional AI demo key',loading:'Retrieving the reviewed evidence…',selected:'AI-organized official evidence · unchanged text',retrieved:'Retrieved official evidence · no model generation',local:'Local retrieved official evidence · no model generation',unavailable:'Overview unavailable. The local scheme cards and official links remain available.',note:'This overview does not change eligibility, verify application status, or promise approval.'},
 ta:{title:'அரசு ஆதாரத்துடன் பரிந்துரைகளின் சுருக்கம்',intro:'பரிந்துரைக்கப்பட்ட இந்தத் திட்டங்களின் அரசு ஆதாரங்களை ஒன்றாகப் பாருங்கள். காட்டப்பட்ட திட்ட ID மற்றும் மொழி மட்டும் அனுப்பப்படும்; உங்கள் சுயவிவரம் இந்தச் சாதனத்திலேயே இருக்கும்.',button:'பரிந்துரைகளின் சுருக்கம் பெறுங்கள்',key:'விருப்பமான AI டெமோ சாவி',loading:'அரசு ஆதாரம் பெறப்படுகிறது…',selected:'AI வரிசைப்படுத்திய அரசு ஆதாரம் · மாற்றப்படாத உரை',retrieved:'அரசு ஆதாரம் பெறப்பட்டது · AI உருவாக்கம் இல்லை',local:'சாதனத்திலிருந்து பெற்ற அரசு ஆதாரம் · AI உருவாக்கம் இல்லை',unavailable:'சுருக்கம் கிடைக்கவில்லை. உள்ளூர் திட்ட விவரங்களும் அரசு இணைப்புகளும் உள்ளன.',note:'இது தகுதியை மாற்றாது; விண்ணப்ப நிலையை உறுதிப்படுத்தாது; ஒப்புதலுக்கு உத்தரவாதமில்லை.'},
 hi:{title:'आधिकारिक प्रमाण सहित सुझावों का अवलोकन',intro:'इन सुझाई गई योजनाओं के आधिकारिक प्रमाण एक साथ देखें। केवल दिखाई गई सार्वजनिक योजना ID और भाषा भेजी जाती है; आपकी प्रोफ़ाइल इस डिवाइस पर रहती है।',button:'सुझावों का अवलोकन पाएँ',key:'वैकल्पिक AI डेमो कुंजी',loading:'समीक्षित प्रमाण प्राप्त हो रहे हैं…',selected:'AI द्वारा क्रमबद्ध आधिकारिक प्रमाण · अपरिवर्तित पाठ',retrieved:'आधिकारिक प्रमाण प्राप्त · मॉडल निर्माण नहीं',local:'डिवाइस से प्राप्त आधिकारिक प्रमाण · मॉडल निर्माण नहीं',unavailable:'अवलोकन उपलब्ध नहीं। स्थानीय योजना कार्ड और आधिकारिक लिंक उपलब्ध हैं।',note:'यह पात्रता नहीं बदलता, आवेदन की स्थिति सत्यापित नहीं करता और स्वीकृति की गारंटी नहीं देता।'}
};
function mainRagRows(entry,lang) {
    const pool=(entry.retrieval?.passages||[]).filter(r=>r.summary?.[lang]);
    const rows=[];
    for(const topic of ['eligibility','benefit','documents','apply','status','income','age','fee']){
        const ranked=[...pool].sort((a,b)=>Number((b.preferredTopics||[]).includes(topic))-Number((a.preferredTopics||[]).includes(topic)));
        const found=ranked.find(r=>!rows.includes(r)&&r.topics.includes(topic));
        if(found)rows.push(found);
        if(rows.length===6)break;
    }
    for(const row of pool){if(rows.length===6)break;if(!rows.includes(row))rows.push(row);}
    return rows;
}
// Build an identical, source-bound overview from bundled reviewed evidence.
function localMainRagResult(chosen,lang) {
    return {mode:'retrieval',unindexed:[],items:[...chosen].map(([scheme_id,entry])=>{
        const sources=mainRagRows(entry,lang).map(r=>({id:r.id,text:r.summary[lang],source_url:r.url,source_section:r.section,checked:r.checked}));
        return {scheme_id,sources,claims:sources.map(r=>({text:r.text,citations:[r.id]}))};
    })};
}
function makeMainRagPanel(entries,lang) {
    // A laptop CPU demo processes the first recommended scheme per request;
    // all deterministic recommendation cards remain available. Public
    // retrieval keeps the existing three-scheme overview.
    const localMainDemo=isLocalDeveloperDemo();
    const indexed=entries.filter(e=>mainRagRows(e,lang).length).slice(0,localMainDemo?1:3);
    if(!indexed.length)return null;
    const copy=MAIN_RAG_COPY[lang]||MAIN_RAG_COPY.en, box=document.createElement('section');
    box.className='rag-explanation main-rag-panel';
    box.id='main-recommendation-rag';
    const heading=document.createElement('h3');heading.textContent=copy.title;
    const note=document.createElement('p');note.textContent=localMainDemo?({en:'Local AI demonstration: one recommended scheme at a time to keep CPU inference bounded. All the other matching scheme cards remain available. Only the shown scheme ID and language are sent to your laptop server.',ta:'உள்ளூர் AI செயல்விளக்கம்: CPU நேரத்தைக் கட்டுப்படுத்த ஒரே நேரத்தில் ஒரு பரிந்துரைக்கப்பட்ட திட்டம். மற்ற பொருத்தமான திட்ட அட்டைகள் அனைத்தும் உள்ளன. காட்டப்பட்ட திட்ட ID மற்றும் மொழி மட்டும் உங்கள் மடிக்கணினிச் சேவையகத்துக்கு அனுப்பப்படும்.',hi:'स्थानीय AI डेमो: CPU समय सीमित रखने के लिए एक बार में एक सुझाई गई योजना। बाकी मेल खाने वाले योजना कार्ड उपलब्ध हैं। केवल दिखाई गई योजना ID और भाषा आपके लैपटॉप सर्वर को भेजी जाती है।'})[lang]||copy.intro:copy.intro;
    const names=document.createElement('ul');
    for(const e of indexed){const li=document.createElement('li');li.textContent=e.scheme.name[lang]||e.scheme.name.en;names.appendChild(li);}
    const key=document.createElement('input');key.type='password';key.autocomplete='off';key.maxLength=256;
    key.placeholder=copy.key;key.setAttribute('aria-label',copy.key);key.id='main-rag-demo-key';
    const button=document.createElement('button');button.type='button';button.className='scheme-listen-btn';button.id='main-rag-button';button.textContent=copy.button;
    const output=document.createElement('div');output.id='main-rag-output';output.setAttribute('aria-live','polite');
    const warning=document.createElement('p');warning.textContent=copy.note;
    const chosen=new Map(indexed.map(e=>[e.scheme.id,e]));
    const render=(data,label)=>{
        if(!['retrieval','model_selected'].includes(data.mode)||!Array.isArray(data.items)||!Array.isArray(data.unindexed)||data.unindexed.length||data.items.length!==chosen.size)throw Error('incomplete evidence');
        const seen=new Set(),fragment=document.createDocumentFragment();
        const status=document.createElement('strong');status.textContent=label;fragment.appendChild(status);
        for(const item of data.items){
            const entry=chosen.get(item?.scheme_id);
            if(!entry||seen.has(item.scheme_id)||!Array.isArray(item.sources)||!item.sources.length||!Array.isArray(item.claims)||item.claims.length!==item.sources.length)throw Error('invalid group');
            seen.add(item.scheme_id);
            const reviewed=new Map(mainRagRows(entry,lang).map(r=>[r.id,r]));
            if(item.sources.length!==reviewed.size)throw Error('incomplete sources');
            const sources=new Map();
            for(const source of item.sources){
                const row=reviewed.get(source?.id);
                if(!row||sources.has(source.id)||source.text!==row.summary[lang]||source.source_url!==row.url||source.source_section!==row.section||source.checked!==row.checked||!safePublicUrl(row.url))throw Error('unreviewed source');
                sources.set(source.id,source);
            }
            const title=document.createElement('h4');title.textContent=entry.scheme.name[lang]||entry.scheme.name.en;fragment.appendChild(title);
            const cited=new Set();
            for(const claim of item.claims){
                if(!claim||!Array.isArray(claim.citations)||claim.citations.length!==1)throw Error('unsupported claim');
                const id=claim.citations[0],source=sources.get(id);
                if(!source||cited.has(id)||claim.text!==source.text)throw Error('unsupported claim');
                cited.add(id);
                const p=document.createElement('p');p.textContent=claim.text+' ';
                const a=document.createElement('a');a.href=safePublicUrl(source.source_url);a.target='_blank';a.rel='noopener noreferrer';a.textContent='['+(RAG_COPY[lang]||RAG_COPY.en).source+' '+source.source_section+']';p.appendChild(a);fragment.appendChild(p);
            }
        }
        output.replaceChildren(fragment);
    };
    button.onclick=async()=>{
        const token=isLocalDeveloperDemo()&&key.isConnected?key.value.trim():'';key.value='';
        box.querySelector('.network-status')?.remove();
        const snapshot=analysisResults;
        const stillCurrent=()=>box.isConnected&&currentPage===4&&currentLang===lang&&analysisResults===snapshot;
        button.disabled=true;output.textContent=copy.loading;
        const localDemo=['127.0.0.1','localhost'].includes(location.hostname)&&new URLSearchParams(location.search).get('localRag')==='1';
        // Do not wait for Render's cold start before showing the exact reviewed evidence.
        // Explicitly authenticated demo requests retain the original loading/model path.
        let localShown=false;
        if(!token){
            try{render(localMainRagResult(chosen,lang),copy.local);localShown=true;}
            catch{/* Continue to the API; its response must pass the same validation. */}
        }
        const networkStatus=document.createElement('p');networkStatus.className='network-status';networkStatus.setAttribute('role','status');networkStatus.textContent=UI_COPY[lang].connecting;box.insertBefore(networkStatus,output);
        const control=new AbortController();const timer=setTimeout(()=>control.abort(),localDemo?240000:35000);
        try{
            if(!localDemo&&navigator.onLine===false)throw Error('offline');
            const headers={'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;
            // Public explicit click requests bounded cloud Qwen only if the
            // backend is configured; otherwise it returns reviewed retrieval.
            if(!localDemo)headers['X-JanMitra-Model']='qwen';
            const endpoint=(localDemo?'http://127.0.0.1:8000':'https://janmitra-backend.onrender.com')+'/main-recommendations';
            const response=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({scheme_ids:[...chosen.keys()],language:lang}),signal:control.signal,credentials:'omit'});
            if(!response.ok)throw Error('unavailable');
            const data=await response.json();
            if(!stillCurrent())return;
            const cloudQwen=data.mode==='model_selected'&&data.provider==='cloudflare_qwen'&&data.model_id==='@cf/qwen/qwen3.8-27b';
            render(data,data.mode==='model_selected'?(copy.selected+(cloudQwen?' · Qwen 3.8 27B (Cloudflare)':'')):copy.retrieved);
            networkStatus.textContent=UI_COPY[lang].connected;
        }catch(e){
            if(stillCurrent())networkStatus.textContent=UI_COPY[lang].fallback;
            if(stillCurrent()&&!localShown){
                // Reject altered API claims. Keep the existing checked local result,
                // or supply it now for an authenticated demo request.
                try{render(localMainRagResult(chosen,lang),copy.local);}
                catch{output.textContent=copy.unavailable;}
            }
        }
        finally{clearTimeout(timer);if(stillCurrent())button.disabled=false;}
    };
    box.append(heading,note,names);
    if(localMainDemo)box.append(key);
    box.append(button,output,warning);return box;
}
function makeRecommendationEvidence(scheme,result,retrieval,lang,expanded=false) {
    const copy=RECOMMENDATION_COPY[lang]||RECOMMENDATION_COPY.en;
    const details=document.createElement(expanded?'section':'details'); details.className='recommendation-evidence';
    details.dataset.schemeId=scheme.id;
    const summary=document.createElement(expanded?'h4':'summary');summary.textContent=copy.title;
    const context=document.createElement('p');context.className='recommendation-context';
    context.textContent=[retrieval?.roleMatch&&copy.role,retrieval?.stateMatch&&copy.state].filter(Boolean).join(' · ')||copy.generic;
    const note=document.createElement('p');note.className='recommendation-note';note.textContent=copy.note;
    const rows=typeof RecommendationRetrieval==='undefined'?[]:RecommendationRetrieval.evidenceFor(retrieval,result,lang);
    details.dataset.evidenceKind=rows.length?'indexed':'catalog';
    details.append(summary,context,note);
    if(rows.length){
        for(const row of rows){
            const block=document.createElement('div');block.className='recommendation-passage';
            const text=document.createElement('p');text.textContent=row.summary;
            const source=document.createElement('a');source.className='recommendation-source';source.href=row.url;source.target='_blank';source.rel='noopener noreferrer';
            source.textContent=copy.source+' · '+row.section+' · '+copy.checked+' '+row.checked;
            block.append(text,source);details.appendChild(block);
        }
    }else{
        const p=document.createElement('p');p.textContent=copy.fallback;details.appendChild(p);
        const guide=typeof SCHEME_GUIDES==='undefined'?null:SCHEME_GUIDES[scheme.id];
        const url=result?.unchecked_fields?.includes('seniorPmjay')?'https://beneficiary.nha.gov.in/':safePublicUrl(guide?.sourceUrl)||schemeWebsiteUrl(scheme,scheme.officialUrl,result);
        if(url){const a=document.createElement('a');a.className='recommendation-source';a.href=url;a.textContent=copy.source;a.target='_blank';a.rel='noopener noreferrer';details.appendChild(a);}
    }
    if(rows.length)details.appendChild(makeRagExplanation(scheme,lang,expanded));
    return details;
}
function fillPersonalizedCards(el, entries, lang) {
    const copy = resultCopy(lang);
    el.replaceChildren();
    if (!entries.length) {
        const empty = document.createElement('p');
        empty.className = 'page-desc';
        empty.textContent = copy.empty;
        el.appendChild(empty);
    }
    for (const { id, scheme, result, retrieval } of entries) {
        const card = document.createElement('article');
        card.className = 'scheme-card-realistic personalized-scheme-card';
        const body = document.createElement('div');
        body.className = 'scheme-card-content';
        const title = document.createElement('h3');
        title.className = 'scheme-card-name';
        title.textContent = scheme.name[lang] || scheme.name.en;
        const badge = document.createElement('p');
        badge.className = 'scheme-result-status';
        badge.dataset.status = result.status;
        const civic = CIVIC_RESULT_COPY[lang] || CIVIC_RESULT_COPY.en;
        badge.textContent = (result.status === 'eligible' ? '✓ ' + civic.match : '!' + ' ' + civic.verify);
        const category = document.createElement('p');
        category.className = 'scheme-category-tag';
        const categoryKey = scheme.category || LEGACY_SCHEME_CATEGORIES[scheme.id] || 'other';
        category.textContent = directoryLabel(SCHEME_DIRECTORY_CATEGORIES[categoryKey] || SCHEME_DIRECTORY_CATEGORIES.other, lang);
        category.textContent += ' · ' + (scheme.criteria?.state ? (DIRECTORY_STATE_NAMES[scheme.criteria.state] ? directoryLabel(DIRECTORY_STATE_NAMES[scheme.criteria.state],lang) : getProfileStateLabel(scheme.criteria.state,lang)) : (SCHEME_DIRECTORY_COPY[lang]||SCHEME_DIRECTORY_COPY.en).central);
        const description = document.createElement('p');
        description.className = 'scheme-card-description';
        description.textContent = scheme.description[lang] || scheme.description.en;
        const actions = document.createElement('div');
        actions.className = 'scheme-card-actions';
        const guide = document.createElement('button');
        guide.type = 'button';
        guide.className = 'scheme-listen-btn scheme-guide-button';
        guide.textContent = copy.details;
        guide.setAttribute('aria-label', copy.details + ': ' + title.textContent);
        guide.onclick = () => navigateToSchemeDetails(id);
        const listen = document.createElement('button');
        listen.type = 'button';
        listen.className = 'scheme-listen-btn';
        listen.textContent = t('listenBtn', lang);
        listen.onclick = () => speakText(title.textContent + '. ' + description.textContent, lang);
        actions.append(guide, listen);
        if (typeof CitizenDashboard !== "undefined") actions.appendChild(CitizenDashboard.makeSave(scheme,lang));
        body.append(category, title);
        const image = makeSchemeImage(scheme, lang);
        const website = makeSchemeWebsiteLink(scheme, lang, scheme.officialUrl, result);
        if (image) body.appendChild(image);
        if (website && image) body.appendChild(website);
        body.append(badge, description, actions, makeApplicationStatus(scheme,lang), makeEligibilityBreakdown(result, lang, scheme), makeRecommendationEvidence(scheme,result,retrieval,lang));
        if (website && !image) card.appendChild(website);
        card.appendChild(body);
        // Clicking the card opens the guide; the real button also supports Enter and Space.
        card.addEventListener('click', event => {
            if (!event.target.closest('button, a, details, summary, input, label')) guide.click();
        });
        el.appendChild(card);
    }
}

function renderResults(entries, notEligible, lang) {
    const summary = document.getElementById('results-summary');
    document.getElementById('results-title').textContent = matchLabel(lang);
    document.getElementById('results-subtitle').textContent = demoDisclaimer(lang);
    document.getElementById('eligible-title').textContent = String(entries.length) + ' · ' + matchLabel(lang);
    fillPersonalizedCards(document.getElementById('eligible-cards'), entries, lang);
    summary.classList.remove('hidden');
    document.getElementById('explain-btn-text').textContent = resultCopy(lang).results;
}

let guideReturnPage = 4;
let guideReturnFocus = null;

function navigateToSchemeDetails(schemeId) {
    const index = personalizedSchemes().findIndex(e => e.id === schemeId);
    if (index < 0) return;
    activeGuideSchemeIndex = index;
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
function goToExplanations(announceFollowUp = false, announcement = null) {
    if (!analysisResults) return;
    navigateToPage(4, announcement?.session);
    const lang = currentLang;
    const copy = resultCopy(lang);
    const container = document.getElementById('explanation-cards');
    container.replaceChildren();
    const title = document.createElement('h2');
    title.className = 'page-title schemes-section-title eligible-title';
    title.id = 'eligible-title-page4';
    title.tabIndex = -1;
    const entries = personalizedSchemes();
    title.textContent = ({en:'Suggested schemes to review',ta:'பரிசீலிக்க வேண்டிய திட்டங்கள்',hi:'जाँचने के लिए सुझाई गई योजनाएँ'})[lang] + ' (' + entries.length + ')';
    const cards = document.createElement('div');
    cards.className = 'scheme-cards-grid';
    cards.id = 'eligible-cards-page4';
    fillPersonalizedCards(cards, entries, lang);
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'scheme-listen-btn';
    edit.textContent = copy.edit;
    edit.onclick = () => { navigateToPage(2); selectInputMode('manual', false); document.getElementById('input-age')?.focus(); };
    container.append(title, makeResultSummary(entries,lang));
    const sourceFlow=document.createElement('p');sourceFlow.className='recommendation-flow';
    const counts=({en:(a,b)=>a+' rule-checked · '+b+' catalogue-only',ta:(a,b)=>a+' தகுதி சரிபார்ப்பு · '+b+' பட்டியல் மட்டும்',hi:(a,b)=>a+' नियम-जाँच · '+b+' केवल सूची'})[lang]||((a,b)=>a+' rule-checked · '+b+' catalogue-only');
    sourceFlow.textContent=(RECOMMENDATION_COPY[lang]||RECOMMENDATION_COPY.en).flow+' '+counts(analysisResults.evaluatedCount,analysisResults.catalogCount-analysisResults.evaluatedCount)+'.';
    container.appendChild(cards);
    const mainRag=makeMainRagPanel(entries,lang);
    const followUp = makeSmartFollowUp(lang);
    if (followUp) container.appendChild(followUp);
    const missingSection = makeMissingSchemeSection(lang, edit.onclick);
    if (missingSection) container.appendChild(missingSection);
    // New scheme-specific questions are intentionally not global profile fields.
    // Give a direct, optional way to check relevant candidates; never call them eligible.
    const scopedCandidates=(analysisResults.needsInfo||[]).filter(({scheme,result})=>scheme.scopedScreening&&(result.match_fields.includes('state')||(scheme.scopedServiceArea&&normalizeEligibilityState(analysisResults.profile.state)===normalizeEligibilityState(scheme.criteria.state)))&&(!scheme.criteria.occupation||result.match_fields.includes('occupation')));
    if(scopedCandidates.length&&typeof makeSchemeEligibilityButton==='function'){
        const section=document.createElement('details'),summary=document.createElement('summary'),list=document.createElement('ul');
        section.className='scheme-specific-pending';
        summary.textContent=({en:'Additional schemes you can check',ta:'மேலும் தகுதி சரிபார்க்கக்கூடிய திட்டங்கள்',hi:'अतिरिक्त योजनाएँ जिनकी पात्रता जाँच सकते हैं'})[lang]+' ('+scopedCandidates.length+')';
        section.append(summary);
        for(const {scheme} of scopedCandidates){
            const li=document.createElement('li'),title=document.createElement('p');title.textContent=scheme.name[lang]||scheme.name.en;
            li.append(title,makeSchemeEligibilityButton(scheme,lang));list.appendChild(li);
        }
        section.appendChild(list);container.appendChild(section);
    }
    container.append(edit);
    if(mainRag)container.appendChild(mainRag);
    container.append(sourceFlow,makeOfficialSchemeLink(lang));
    if (typeof makeSchemeCheckCatalog === 'function') container.appendChild(makeSchemeCheckCatalog(lang));
    const credits = makeImageCredits(lang, entries.map(entry => entry.scheme));
    if (credits) container.appendChild(credits);
    const fields = [...new Set(analysisResults.needsInfo.filter(e=>!e.scheme.scopedScreening).flatMap(({ result }) => answerableMissingFields(result)))];
    if (fields.length) {
        const missing = document.createElement('p');
        missing.id = 'eligibility-missing-info';
        missing.className = 'page-desc';
        missing.textContent = missingEligibilityMessage(fields, lang);
        container.insertBefore(missing,edit);
    }
    document.getElementById('guide-btn').classList.add('hidden');
    document.getElementById('scam-title').textContent = lang === 'hi' ? 'धोखाधड़ी जांच' : lang === 'ta' ? 'மோசடி சரிபார்ப்பு' : 'Scam Alert Check';
    document.getElementById('scam-desc').textContent = lang === 'hi' ? 'योजना का नाम सूची में देखें। इससे संदेश की सत्यता की पुष्टि नहीं होती।' : lang === 'ta' ? 'பட்டியலில் திட்டப் பெயரைத் தேடலாம். செய்தியின் உண்மைத்தன்மையை இது உறுதி செய்யாது.' : 'Look up a scheme name. This does not verify that a received message is genuine.';
    document.getElementById('scam-input').placeholder = t('scamPlaceholder', lang);
    document.getElementById('scam-verify-btn').textContent = t('scamVerifyBtn', lang);
    title.focus();
    if (announceFollowUp && followUp) {
        const generation = analysisGeneration;
        const announce = () => {
            if (currentPage === 4 && generation === analysisGeneration && followUp.isConnected
                && !activeVoiceCapture && !activeSpeech) followUp.querySelector('.followup-listen')?.click();
        };
        if (announcement?.session && activeSpeech === announcement.session) {
            // Render the results now, but wait for the complete voice message.
            // A user Stop/edit/navigation cancels speech without this callback.
            announcement.whenFinished = announce;
        } else if (!announcement || announcement.finished || !announcement.session) {
            announce();
        }
    }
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
    const matches = findSchemeMatches(text);
    const scheme = matches.length===1 ? matches[0] : null;
    resultDiv.className = 'scam-result unverified';
    if(matches.length>1){
        resultDiv.textContent=({en:'More than one catalog scheme was named. Search for one at a time. This does not verify the message.',
            ta:'ஒன்றுக்கு மேற்பட்ட திட்டங்களின் பெயர்கள் உள்ளன. ஒவ்வொன்றாகத் தேடுங்கள். இதனால் செய்தி உண்மை என்று உறுதி செய்ய முடியாது.',
            hi:'एक से अधिक सूचीबद्ध योजनाओं के नाम मिले। एक-एक करके खोजें। इससे संदेश की सत्यता की पुष्टि नहीं होती।'})[lang];
    } else if (scheme) {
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
    const entries = personalizedSchemes();
    if (!entries.length) return;
    guideReturnPage = document.getElementById('page-4').classList.contains('hidden') ? 3 : 4;
    guideReturnFocus = document.activeElement;
    navigateToPage(5);
    const tabContainer = document.getElementById('guide-scheme-selector');
    tabContainer.replaceChildren();
    const chooser=document.createElement('select');chooser.className='guide-choose';chooser.id='guide-choose';chooser.setAttribute('aria-label',({en:'Choose scheme',ta:'திட்டத்தைத் தேர்ந்தெடு',hi:'योजना चुनें'})[currentLang]);chooser.onchange=()=>switchGuideScheme(Number(chooser.value));
    const disclosure=document.createElement('details');disclosure.className='guide-tab-disclosure';
    const summary=document.createElement('summary');summary.textContent=({en:'See all suggested schemes',ta:'பரிந்துரைத்த திட்டங்கள் அனைத்தும்',hi:'सभी सुझाई गई योजनाएँ'})[currentLang];disclosure.appendChild(summary);
    tabContainer.append(chooser,disclosure);
    entries.forEach(({ scheme }, index) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'guide-scheme-tab';
        tab.textContent = scheme.name[currentLang] || scheme.name.en;
        tab.onclick = () => switchGuideScheme(index);
        disclosure.appendChild(tab);chooser.add(new Option(tab.textContent,String(index)));
    });
    const lang = currentLang;
    document.getElementById('restart-btn-text').textContent = t('restartBtn', lang);
    const back = document.getElementById('guide-back');
    back.textContent = resultCopy(lang).back;
    back.onclick = () => {
        navigateToPage(guideReturnPage);
        if (guideReturnFocus?.matches('button, a')) guideReturnFocus.focus();
        else document.querySelector((guideReturnPage === 4 ? '#eligible-cards-page4' : '#eligible-cards') + ' .scheme-guide-button')?.focus();
    };
    switchGuideScheme(Math.min(activeGuideSchemeIndex, entries.length - 1));
}

function switchGuideScheme(index) {
    const entry = personalizedSchemes()[index];
    if (!entry) return;
    stopSpeech();
    activeGuideSchemeIndex = index;
    const chooser=document.getElementById('guide-choose');if(chooser)chooser.value=String(index);
    document.querySelectorAll('.guide-scheme-tab').forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
        tab.setAttribute('aria-pressed', String(i === index));
    });
    renderGuideContent(entry.scheme, entry.result, analysisResults.profile, currentLang);
}

const GUIDE_STAGE_COPY = {
    en:{stages:['Eligibility','Documents','How to apply'],step:'Step',of:'of',next:'Next',previous:'Previous',listen:'Listen to eligibility explanation',intro:'Review the conditions, prepare the documents, then follow the official application steps.'},
    ta:{stages:['தகுதி','ஆவணங்கள்','விண்ணப்பம்'],step:'படி',of:'/',next:'அடுத்து',previous:'முந்தைய படி',listen:'தகுதி விளக்கத்தைக் கேளுங்கள்',intro:'தகுதி விதிகளைப் பாருங்கள், ஆவணங்களைத் தயார் செய்யுங்கள், பிறகு அதிகாரப்பூர்வ விண்ணப்பப் படிகளைப் பின்பற்றுங்கள்.'},
    hi:{stages:['पात्रता','दस्तावेज़','आवेदन'],step:'चरण',of:'/',next:'आगे',previous:'पिछला चरण',listen:'पात्रता की व्याख्या सुनें',intro:'शर्तें जाँचें, दस्तावेज़ तैयार करें और आधिकारिक आवेदन चरणों का पालन करें।'}
};
const GUIDE_STAGE_IDS = ['guide-eligibility','guide-docs','guide-how-to-apply'];
function showGuideStage(index, lang, focus = true) {
    if (!Number.isInteger(index) || index < 0 || index >= GUIDE_STAGE_IDS.length) return;
    stopSpeech();
    const copy = GUIDE_STAGE_COPY[lang] || GUIDE_STAGE_COPY.en;
    GUIDE_STAGE_IDS.forEach((id,i) => {
        const panel = document.getElementById(id);
        panel.classList.toggle('hidden',i !== index);
        panel.setAttribute('aria-hidden',String(i !== index));
    });
    const nav = document.getElementById('guide-stage-nav');
    nav.querySelectorAll('button').forEach((btn,i) => {
        if (i === index) btn.setAttribute('aria-current','step'); else btn.removeAttribute('aria-current');
    });
    document.getElementById('guide-stage-indicator').textContent = copy.step + ' ' + (index+1) + ' ' + copy.of + ' 3';
    const actions = document.getElementById('guide-stage-actions');
    actions.replaceChildren();
    if (index > 0) actions.appendChild(guideAudioButton('← ' + copy.previous,copy.previous,'guide-stage-previous',() => showGuideStage(index-1,lang)));
    if (index < 2) actions.appendChild(guideAudioButton(copy.next + ': ' + copy.stages[index+1] + ' →',copy.next + ': ' + copy.stages[index+1],'guide-stage-next',() => showGuideStage(index+1,lang)));
    if (focus) {
        const section = document.getElementById(GUIDE_STAGE_IDS[index]);
        section.tabIndex = -1;
        section.focus({preventScroll:true});
        section.scrollIntoView({block:'start',behavior:'auto'});
    }
}
function setupGuideStages(lang) {
    const copy = GUIDE_STAGE_COPY[lang] || GUIDE_STAGE_COPY.en;
    const nav = document.getElementById('guide-stage-nav');
    nav.setAttribute('aria-label',copy.intro);
    nav.replaceChildren(...copy.stages.map((label,i) => {
        const btn = document.createElement('button'), number = document.createElement('span'), text = document.createElement('span');
        btn.type = 'button'; btn.className = 'guide-stage-btn';
        btn.setAttribute('aria-controls', GUIDE_STAGE_IDS[i]);
        number.className = 'guide-stage-number'; number.textContent = String(i+1); number.setAttribute('aria-hidden','true');
        text.textContent = label; btn.append(number,text); btn.onclick = () => showGuideStage(i,lang); return btn;
    }));
    showGuideStage(0,lang,false);
}
// Only real, specifically sourced videos are shown. No generic animation or
// invented walkthrough is substituted when an official tutorial is unavailable.
const OFFICIAL_APPLICATION_VIDEOS = {
  "kl-sthree-suraksha": [
    {
      "kind": "youtube",
      "id": "PeaHBjklQGg",
      "source": "https://melukavupanchayat.lsgkerala.gov.in/en/page/how-do-citizen-login",
      "publisher": "Information Kerala Mission / Kerala LSGD",
      "title": {
        "en": "K-SMART citizen account registration (first step)",
        "ta": "K-SMART குடிமக்கள் கணக்குப் பதிவு (முதல் படி)",
        "hi": "K-SMART नागरिक खाता पंजीकरण (पहला चरण)"
      },
      "scope": {
        "en": "Official K-SMART account creation only, in Malayalam (English auto-dub reported). This is not the full Sthree Suraksha application. Follow the scheme’s written guide.",
        "ta": "மலையாளத்தில் அரசு K-SMART கணக்கு தொடங்கும் வழி மட்டும் (ஆங்கில தானியங்கி மொழிமாற்றம் உள்ளது என தளம் தெரிவிக்கிறது). முழு Sthree Suraksha விண்ணப்பம் அல்ல. திட்டத்தின் எழுத்து வழிகாட்டியைப் பின்பற்றுங்கள்.",
        "hi": "केवल मलयालम में आधिकारिक K-SMART खाता बनाना (अंग्रेज़ी ऑटो-डब की सूचना)। पूरी Sthree Suraksha अर्जी नहीं। योजना की लिखित मार्गदर्शिका देखें।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en",
        "ml"
      ],
      "coverage": "related-prerequisite",
      "language": "ml"
    }
  ],
  "od-cm-kisan": [
    {
      "kind": "youtube",
      "id": "23OLHZ7yFtg",
      "source": "https://agri.odisha.gov.in/en/media-gallery/video-gallery?page=1",
      "publisher": "Odisha Department of Agriculture & Farmers’ Empowerment",
      "title": {
        "en": "CM Kisan Portal registration tutorial",
        "ta": "CM Kisan இணையதளப் பதிவு வழிகாட்டி",
        "hi": "CM Kisan पोर्टल पंजीकरण मार्गदर्शन"
      },
      "scope": {
        "en": "Official department registration walkthrough from September 2024. Check the current CM-KISAN portal for later changes and Farmer ID requirements. Video playback/language not independently verified; registration is not approval.",
        "ta": "செப்டம்பர் 2024 அரசு பதிவுச் செயல்முறை வழிகாட்டி. தற்போதைய மாற்றங்கள், Farmer ID தேவைகளை CM-KISAN தளத்தில் உறுதி செய்யுங்கள். வீடியோ இயக்கம்/மொழி தனியாக உறுதி இல்லை; பதிவு ஒப்புதல் அல்ல.",
        "hi": "सितंबर 2024 का आधिकारिक विभागीय पंजीकरण मार्गदर्शन। नए नियम और Farmer ID की जरूरत वर्तमान CM-KISAN पोर्टल से जाँचें। वीडियो की भाषा/प्लेबैक की स्वतंत्र पुष्टि नहीं हुई; पंजीकरण मंजूरी नहीं है।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    }
  ],
  "employees-state-insurance": [
    {
      "kind": "page",
      "url": "https://www.youtube.com/watch?v=wMd-6DyUIaM",
      "source": "https://roap.esic.gov.in/attachments/circularfile/4e24517c528d455a67cadda37159e4dc.pdf#page=3",
      "publisher": "Employees’ State Insurance Corporation (official channel)",
      "title": {
        "en": "Submit cash benefit claim online (insured person)",
        "ta": "பணப் பலன் கோரிக்கையை ஆன்லைனில் சமர்ப்பிக்கவும்",
        "hi": "ऑनलाइन नकद लाभ दावा जमा करें"
      },
      "scope": {
        "en": "For already-insured ESIC members, not first-time employee enrolment. Official original video; language and device playback not independently verified.",
        "ta": "ஏற்கெனவே ESIC காப்பீடு உள்ளவர்களுக்கு; முதல் பணியாளர் பதிவு அல்ல. அரசு அசல் வீடியோ; மொழி/சாதன இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "पहले से ESIC बीमित सदस्य के लिए, पहला कर्मचारी नामांकन नहीं। मूल आधिकारिक वीडियो; भाषा/डिवाइस प्लेबैक की स्वतंत्र पुष्टि नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "coverage": "application-step"
    },
    {
      "kind": "page",
      "url": "https://www.youtube.com/watch?v=_uIllMaOqhA",
      "source": "https://roap.esic.gov.in/attachments/circularfile/4e24517c528d455a67cadda37159e4dc.pdf#page=3",
      "publisher": "Employees’ State Insurance Corporation (official channel)",
      "title": {
        "en": "Check claim and service request status",
        "ta": "கோரிக்கை மற்றும் சேவை நிலையைப் பார்க்கவும்",
        "hi": "दावा और सेवा अनुरोध की स्थिति देखें"
      },
      "scope": {
        "en": "For already-insured ESIC members, not first-time employee enrolment. Official original video; language and device playback not independently verified.",
        "ta": "ஏற்கெனவே ESIC காப்பீடு உள்ளவர்களுக்கு; முதல் பணியாளர் பதிவு அல்ல. அரசு அசல் வீடியோ; மொழி/சாதன இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "पहले से ESIC बीमित सदस्य के लिए, पहला कर्मचारी नामांकन नहीं। मूल आधिकारिक वीडियो; भाषा/डिवाइस प्लेबैक की स्वतंत्र पुष्टि नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    }
  ],
  "national-apprenticeship-naps2": [
    {
      "kind": "youtube",
      "id": "0dt82kfvbQ4",
      "source": "https://nsdcindia.org/youtube/index.php",
      "publisher": "NSDC India official channel",
      "title": {
        "en": "Candidate profile, uploads and application (18 Jan 2026)",
        "ta": "விண்ணப்பதாரர் பதிவு விவரம், ஆவணம், விண்ணப்பம் (18 ஜன 2026)",
        "hi": "उम्मीदवार प्रोफाइल, अपलोड और आवेदन (18 जनवरी 2026)"
      },
      "scope": {
        "en": "Official NSDC candidate tutorial. Follow current Apprenticeship India portal requirements; registration is not selection or stipend approval. Actual playback/language not independently tested.",
        "ta": "அரசு NSDC விண்ணப்பதாரர் வழிகாட்டி. Apprenticeship India நடப்பு விதிகளைப் பின்பற்றவும்; பதிவு தேர்வு/ஊக்கத்தொகை ஒப்புதல் அல்ல. வீடியோ இயக்கம்/மொழி தனியாகச் சோதிக்கவில்லை.",
        "hi": "आधिकारिक NSDC उम्मीदवार मार्गदर्शिका। वर्तमान Apprenticeship India नियम जाँचें; पंजीकरण चयन या स्टाइपेंड स्वीकृति नहीं। वास्तविक प्लेबैक/भाषा स्वतंत्र रूप से जाँची नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "M-deiGe09RI",
      "source": "https://nsdcindia.org/youtube/index.php",
      "publisher": "NSDC India official channel",
      "title": {
        "en": "Candidate registration walkthrough (22 Feb 2026)",
        "ta": "விண்ணப்பதாரர் பதிவு வழிகாட்டி (22 பிப் 2026)",
        "hi": "उम्मीदवार पंजीकरण मार्गदर्शिका (22 फरवरी 2026)"
      },
      "scope": {
        "en": "Official NSDC candidate tutorial. Follow current Apprenticeship India portal requirements; registration is not selection or stipend approval. Actual playback/language not independently tested.",
        "ta": "அரசு NSDC விண்ணப்பதாரர் வழிகாட்டி. Apprenticeship India நடப்பு விதிகளைப் பின்பற்றவும்; பதிவு தேர்வு/ஊக்கத்தொகை ஒப்புதல் அல்ல. வீடியோ இயக்கம்/மொழி தனியாகச் சோதிக்கவில்லை.",
        "hi": "आधिकारिक NSDC उम्मीदवार मार्गदर्शिका। वर्तमान Apprenticeship India नियम जाँचें; पंजीकरण चयन या स्टाइपेंड स्वीकृति नहीं। वास्तविक प्लेबैक/भाषा स्वतंत्र रूप से जाँची नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    }
  ],
  "pm-vishwakarma": [
    {
      "kind": "youtube",
      "id": "eDbqRJLA7yA",
      "language": "en",
      "source": "https://www.youtube.com/playlist?list=PLmnKPin0sUo9CKvBXEEUAMnjfyQmQu9PI",
      "publisher": "PM Vishwakarma official channel (linked by Press Information Bureau)",
      "title": {
        "en": "Registration and verification process — English",
        "ta": "பதிவு மற்றும் சரிபார்ப்பு செயல்முறை — ஆங்கிலம்",
        "hi": "पंजीकरण और सत्यापन प्रक्रिया — अंग्रेज़ी"
      },
      "scope": {
        "en": "Official 14-minute walkthrough of the CSC registration and verification process, in English. Check current CSC availability and guidance; video listing verified, playback not independently confirmed.",
        "ta": "அரசு CSC பதிவு, சரிபார்ப்பு பற்றி 14 நிமிட வழிகாட்டி — ஆங்கிலம். தற்போதைய CSC நிலை, விதிகளை உறுதி செய்யவும்; வீடியோ பட்டியல் உறுதி, இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "CSC पंजीकरण और सत्यापन की सरकारी 14 मिनट मार्गदर्शिका — अंग्रेज़ी। वर्तमान CSC उपलब्धता और नियम जाँचें; वीडियो सूची सत्यापित, स्वतंत्र प्लेबैक पुष्टि नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "09ddl_78gOE",
      "language": "ta",
      "source": "https://www.youtube.com/playlist?list=PLmnKPin0sUo9CKvBXEEUAMnjfyQmQu9PI",
      "publisher": "PM Vishwakarma official channel (linked by Press Information Bureau)",
      "title": {
        "en": "Registration and verification process — Tamil",
        "ta": "பதிவு மற்றும் சரிபார்ப்பு செயல்முறை — தமிழ்",
        "hi": "पंजीकरण और सत्यापन प्रक्रिया — तमिल"
      },
      "scope": {
        "en": "Official 14-minute walkthrough of the CSC registration and verification process, in Tamil. Check current CSC availability and guidance; video listing verified, playback not independently confirmed.",
        "ta": "அரசு CSC பதிவு, சரிபார்ப்பு பற்றி 14 நிமிட வழிகாட்டி — தமிழ். தற்போதைய CSC நிலை, விதிகளை உறுதி செய்யவும்; வீடியோ பட்டியல் உறுதி, இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "CSC पंजीकरण और सत्यापन की सरकारी 14 मिनट मार्गदर्शिका — तमिल। वर्तमान CSC उपलब्धता और नियम जाँचें; वीडियो सूची सत्यापित, स्वतंत्र प्लेबैक पुष्टि नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "ta"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "PAkbKoWP7EA",
      "language": "hi",
      "source": "https://www.youtube.com/playlist?list=PLmnKPin0sUo9CKvBXEEUAMnjfyQmQu9PI",
      "publisher": "PM Vishwakarma official channel (linked by Press Information Bureau)",
      "title": {
        "en": "Registration and verification process — Hindi",
        "ta": "பதிவு மற்றும் சரிபார்ப்பு செயல்முறை — இந்தி",
        "hi": "पंजीकरण और सत्यापन प्रक्रिया — हिंदी"
      },
      "scope": {
        "en": "Official 14-minute walkthrough of the CSC registration and verification process, in Hindi. Check current CSC availability and guidance; video listing verified, playback not independently confirmed.",
        "ta": "அரசு CSC பதிவு, சரிபார்ப்பு பற்றி 14 நிமிட வழிகாட்டி — இந்தி. தற்போதைய CSC நிலை, விதிகளை உறுதி செய்யவும்; வீடியோ பட்டியல் உறுதி, இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "CSC पंजीकरण और सत्यापन की सरकारी 14 मिनट मार्गदर्शिका — हिंदी। वर्तमान CSC उपलब्धता और नियम जाँचें; वीडियो सूची सत्यापित, स्वतंत्र प्लेबैक पुष्टि नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    }
  ],
  "tn-career-study-circle": [
    {
      "kind": "youtube",
      "id": "OM-hMp2dzeA",
      "source": "https://www.youtube.com/channel/UCJG1RI6Uiv6NvBVDca8PzUA",
      "publisher": "TN Career Services Employment · Government of Tamil Nadu",
      "title": {
        "en": "Register in the Virtual Learning Portal — official tutorial",
        "ta": "மெய்நிகர் கற்றல் தளத்தில் பதிவு — அரசு காணொளி",
        "hi": "वर्चुअल लर्निंग पोर्टल पंजीकरण — सरकारी वीडियो"
      },
      "scope": {
        "en": "Official department channel, 23 Apr 2025. Shows registration, not guaranteed admission to a district class. Metadata verified; playback not independently confirmed.",
        "ta": "அரசுத் துறை சேனல், 23 ஏப்ரல் 2025. பதிவு வழிகாட்டி; மாவட்ட வகுப்பு சேர்க்கை உறுதி அல்ல. காணொளி விவரம் உறுதி; இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "सरकारी विभाग चैनल, 23 अप्रैल 2025। पंजीकरण मार्गदर्शिका, जिला कक्षा प्रवेश की गारंटी नहीं। मेटाडेटा सत्यापित; प्लेबैक स्वतंत्र रूप से अपुष्ट।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ],
      "coverage": "application-step"
    }
  ],
  "pm-surya-ghar": [
    {
      "kind": "youtube",
      "id": "ybAm15bn6ok",
      "source": "https://www.youtube.com/channel/UClk55sdIRCrxHtJe17bicCg",
      "publisher": "mnreindia · Ministry of New and Renewable Energy",
      "title": {
        "en": "Consumer application — 2025-02-16",
        "ta": "நுகர்வோர் விண்ணப்பம் — 2025-02-16",
        "hi": "उपभोक्ता आवेदन — 2025-02-16"
      },
      "scope": {
        "en": "Original ministry walkthrough for this step. Fresh applications were paused on 18 December 2026; use current official rules and check your active case/slot. Metadata verified; playback not independently confirmed.",
        "ta": "இந்தப் படிக்கான அசல் அமைச்சக வீடியோ. 18 டிசம்பர் 2026 புதிய விண்ணப்பம் நிறுத்தப்பட்டது; நடப்பு விதி மற்றும் இடம்/உங்கள் விண்ணப்பத்தை உறுதிசெய்யவும். வீடியோ விவரம் உறுதி; இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "इस चरण का मूल मंत्रालय वीडियो। 18 दिसंबर 2026 नया आवेदन रुका; वर्तमान नियम व अपना सक्रिय आवेदन/स्लॉट जाँचें। मेटाडेटा सत्यापित; प्लेबैक स्वतंत्र रूप से अपुष्ट।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "V8s0QiYYncg",
      "source": "https://www.youtube.com/channel/UClk55sdIRCrxHtJe17bicCg",
      "publisher": "mnreindia · Ministry of New and Renewable Energy",
      "title": {
        "en": "Submit installation details — 2025-02-18",
        "ta": "நிறுவல் விவரங்களைச் சமர்ப்பிக்கவும் — 2025-02-18",
        "hi": "स्थापना विवरण जमा — 2025-02-18"
      },
      "scope": {
        "en": "Original ministry walkthrough for this step. Fresh applications were paused on 18 December 2026; use current official rules and check your active case/slot. Metadata verified; playback not independently confirmed.",
        "ta": "இந்தப் படிக்கான அசல் அமைச்சக வீடியோ. 18 டிசம்பர் 2026 புதிய விண்ணப்பம் நிறுத்தப்பட்டது; நடப்பு விதி மற்றும் இடம்/உங்கள் விண்ணப்பத்தை உறுதிசெய்யவும். வீடியோ விவரம் உறுதி; இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "इस चरण का मूल मंत्रालय वीडियो। 18 दिसंबर 2026 नया आवेदन रुका; वर्तमान नियम व अपना सक्रिय आवेदन/स्लॉट जाँचें। मेटाडेटा सत्यापित; प्लेबैक स्वतंत्र रूप से अपुष्ट।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "xAOc5eP1mkA",
      "source": "https://www.youtube.com/channel/UClk55sdIRCrxHtJe17bicCg",
      "publisher": "mnreindia · Ministry of New and Renewable Energy",
      "title": {
        "en": "Redeem subsidy — 2025-02-16",
        "ta": "மானியம் கோருவது — 2025-02-16",
        "hi": "सब्सिडी दावा — 2025-02-16"
      },
      "scope": {
        "en": "Original ministry walkthrough for this step. Fresh applications were paused on 18 December 2026; use current official rules and check your active case/slot. Metadata verified; playback not independently confirmed.",
        "ta": "இந்தப் படிக்கான அசல் அமைச்சக வீடியோ. 18 டிசம்பர் 2026 புதிய விண்ணப்பம் நிறுத்தப்பட்டது; நடப்பு விதி மற்றும் இடம்/உங்கள் விண்ணப்பத்தை உறுதிசெய்யவும். வீடியோ விவரம் உறுதி; இயக்கம் தனியாக உறுதி இல்லை.",
        "hi": "इस चरण का मूल मंत्रालय वीडियो। 18 दिसंबर 2026 नया आवेदन रुका; वर्तमान नियम व अपना सक्रिय आवेदन/स्लॉट जाँचें। मेटाडेटा सत्यापित; प्लेबैक स्वतंत्र रूप से अपुष्ट।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ],
      "coverage": "application-step"
    }
  ],
  "pmay": [
    {
      "kind": "youtube",
      "id": "7tPaQyig528",
      "source": "https://www.mohua.gov.in/static/uploads/2026/03/edbb360029a90ef2efe3632e8ead794e.pdf#page=112",
      "publisher": "PMAY-Urban · Ministry of Housing and Urban Affairs",
      "title": {
        "en": "BLC: construction on eligible own land — 2026-04-07",
        "ta": "BLC: தகுதியான சொந்த நிலத்தில் கட்டுமானம் — 2026-04-07",
        "hi": "BLC: पात्र अपनी भूमि पर निर्माण — 2026-04-07"
      },
      "scope": {
        "en": "Original official application walkthrough for this component only. Choose the correct route; language may differ. Metadata verified, playback not independently confirmed.",
        "ta": "இந்தப் பிரிவுக்கு மட்டும் அசல் அரசு விண்ணப்ப வீடியோ. சரியான பிரிவைத் தேர்வு செய்யவும்; மொழி மாறலாம். வீடியோ விவரம் உறுதி; இயக்கம் தனியாக உறுதி செய்யப்படவில்லை.",
        "hi": "केवल इस घटक के लिए मूल आधिकारिक आवेदन वीडियो। सही घटक चुनें; भाषा अलग हो सकती है। मेटाडेटा सत्यापित, प्लेबैक स्वतंत्र रूप से सत्यापित नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "vGQynWezqoA",
      "source": "https://www.mohua.gov.in/static/uploads/2026/03/edbb360029a90ef2efe3632e8ead794e.pdf#page=112",
      "publisher": "PMAY-Urban · Ministry of Housing and Urban Affairs",
      "title": {
        "en": "AHP: eligible affordable-housing project purchase — 2026-07-16",
        "ta": "AHP: தகுதியான மலிவு வீட்டுத் திட்டத்தில் வாங்குதல் — 2026-07-16",
        "hi": "AHP: पात्र किफायती आवास परियोजना में खरीद — 2026-07-16"
      },
      "scope": {
        "en": "Original official application walkthrough for this component only. Choose the correct route; language may differ. Metadata verified, playback not independently confirmed.",
        "ta": "இந்தப் பிரிவுக்கு மட்டும் அசல் அரசு விண்ணப்ப வீடியோ. சரியான பிரிவைத் தேர்வு செய்யவும்; மொழி மாறலாம். வீடியோ விவரம் உறுதி; இயக்கம் தனியாக உறுதி செய்யப்படவில்லை.",
        "hi": "केवल इस घटक के लिए मूल आधिकारिक आवेदन वीडियो। सही घटक चुनें; भाषा अलग हो सकती है। मेटाडेटा सत्यापित, प्लेबैक स्वतंत्र रूप से सत्यापित नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "LtQjfjZCgrY",
      "source": "https://www.mohua.gov.in/static/uploads/2026/03/edbb360029a90ef2efe3632e8ead794e.pdf#page=112",
      "publisher": "PMAY-Urban · Ministry of Housing and Urban Affairs",
      "title": {
        "en": "ISS: eligible home-loan interest subsidy — 2026-07-16",
        "ta": "ISS: தகுதியான வீட்டுக் கடனுக்கு வட்டி மானியம் — 2026-07-16",
        "hi": "ISS: पात्र आवास ऋण पर ब्याज सब्सिडी — 2026-07-16"
      },
      "scope": {
        "en": "Original official application walkthrough for this component only. Choose the correct route; language may differ. Metadata verified, playback not independently confirmed.",
        "ta": "இந்தப் பிரிவுக்கு மட்டும் அசல் அரசு விண்ணப்ப வீடியோ. சரியான பிரிவைத் தேர்வு செய்யவும்; மொழி மாறலாம். வீடியோ விவரம் உறுதி; இயக்கம் தனியாக உறுதி செய்யப்படவில்லை.",
        "hi": "केवल इस घटक के लिए मूल आधिकारिक आवेदन वीडियो। सही घटक चुनें; भाषा अलग हो सकती है। मेटाडेटा सत्यापित, प्लेबैक स्वतंत्र रूप से सत्यापित नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ],
      "coverage": "application-step"
    }
  ],
  "pm-employment-generation": [
    {
      "kind": "youtube",
      "id": "7ngtHGNQvcM",
      "source": "https://www.kvic.gov.in/kvicres/aboutkvic.php",
      "publisher": "Khadi India · Khadi and Village Industries Commission (KVIC)",
      "title": {
        "en": "PMEGP individual online application walkthrough (2019)",
        "ta": "PMEGP தனிநபர் ஆன்லைன் விண்ணப்ப வீடியோ (2019)",
        "hi": "PMEGP व्यक्तिगत ऑनलाइन आवेदन वीडियो (2019)"
      },
      "scope": {
        "en": "Original KVIC channel walkthrough from 2019. The form and subsidy rules may have changed; use the latest official portal and written instructions. Video metadata verified; playback not independently confirmed.",
        "ta": "2019 அசல் KVIC வீடியோ. படிவமும் மானிய விதிகளும் மாறியிருக்கலாம்; நடப்பு அரசு தளம் மற்றும் எழுத்து வழிமுறையைப் பயன்படுத்தவும். வீடியோ விவரம் உறுதி; இயக்கம் தனியாக உறுதி செய்யப்படவில்லை.",
        "hi": "2019 का मूल KVIC वीडियो। फॉर्म व सब्सिडी नियम बदल सकते हैं; नवीन आधिकारिक पोर्टल और लिखित निर्देश देखें। वीडियो मेटाडेटा सत्यापित, प्लेबैक स्वतंत्र रूप से सत्यापित नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "coverage": "application-step"
    }
  ],
  "e-shram-registration": [
    {
      "kind": "youtube",
      "id": "a0fE5dlaJVM",
      "source": "https://www.youtube.com/channel/UCqj7BBWpocS3c7Xmv5XUTQg",
      "publisher": "Ministry of Labour & Employment, Government of India",
      "title": {
        "en": "Steps to register on e-Shram One Stop Solution",
        "ta": "e-Shram ஒருங்கிணைந்த தளத்தில் பதிவு செய்யும் படிகள்",
        "hi": "ई-श्रम वन स्टॉप सॉल्यूशन पर पंजीकरण के चरण"
      },
      "scope": {
        "en": "Official ministry registration steps for unorganised workers (March 2025). Check the current portal and CSC-assisted route if needed; registration is not benefit approval.",
        "ta": "மார்ச் 2025 அரசு அமைப்புசாரா தொழிலாளர் பதிவுப் படிகள். நடப்பு அரசு தளத்தையும் தேவைப்பட்டால் CSC உதவி வழியையும் பாருங்கள்; பதிவு பலன் ஒப்புதல் அல்ல.",
        "hi": "मार्च 2025 के असंगठित कामगार पंजीकरण के सरकारी चरण। वर्तमान पोर्टल और जरूरत होने पर CSC सहायता मार्ग देखें; पंजीकरण लाभ की मंजूरी नहीं है।"
      },
      "coverage": "application-step",
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable"
    },
    {
      "kind": "youtube",
      "id": "jU2NQviABB8",
      "source": "https://www.youtube.com/channel/UCqj7BBWpocS3c7Xmv5XUTQg",
      "publisher": "Ministry of Labour & Employment, Government of India",
      "title": {
        "en": "e-Shram registration and UAN short guide (August 2026)",
        "ta": "e-Shram பதிவு மற்றும் UAN குறு வழிகாட்டி (ஆகஸ்ட் 2026)",
        "hi": "ई-श्रम पंजीकरण और UAN संक्षिप्त मार्गदर्शन (अगस्त 2026)"
      },
      "scope": {
        "en": "Official newer registration and UAN demonstration; follow the written steps and current rules. It does not approve any particular scheme.",
        "ta": "புதிய அரசு பதிவு மற்றும் UAN வழிகாட்டி; நடப்பு விதிகளையும் எழுத்து வழிமுறைகளையும் பின்பற்றுங்கள். எந்தத் திட்டத்திற்கும் ஒப்புதல் அல்ல.",
        "hi": "नया सरकारी पंजीकरण और UAN प्रदर्शन; लिखित चरण व वर्तमान नियम देखें। किसी विशेष योजना की मंजूरी नहीं है।"
      },
      "coverage": "application-step",
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ]
    }
  ],
  "scholarship-nsp": [
    {
      "kind": "mp4",
      "url": "https://egrantz.kerala.gov.in/assets/video/nsp_video.mp4",
      "source": "https://egrantz.kerala.gov.in/",
      "publisher": "Government of Kerala · e-Grantz",
      "title": {
        "en": "How to get your NSP One Time Registration (OTR) number",
        "ta": "NSP ஒருமுறை பதிவெண்ணை (OTR) பெறுவது எப்படி",
        "hi": "NSP एक बार पंजीकरण (OTR) नंबर कैसे प्राप्त करें"
      },
      "scope": {
        "en": "Official registration tutorial; OTR is the first step, not the scholarship submission itself.",
        "ta": "அரசு பதிவு வழிகாட்டி; OTR முதல் படி மட்டுமே. உதவித்தொகை விண்ணப்பத்தைத் தனியாகச் சமர்ப்பிக்க வேண்டும்.",
        "hi": "आधिकारिक पंजीकरण वीडियो; OTR पहला चरण है, छात्रवृत्ति आवेदन अलग से करना होगा।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "http-range",
      "coverage": "application-step"
    }
  ],
  "national-apprenticeship-nats": [
    {
      "kind": "youtube",
      "id": "JgLfMePA31Q",
      "source": "https://nats.education.gov.in/help_video.php",
      "publisher": "NATS 2.0 government portal-linked tutorial (Team Bharat)",
      "title": {
        "en": "Student registration on NATS 2.0 (Part 1)",
        "ta": "NATS 2.0 மாணவர் பதிவு (பகுதி 1)",
        "hi": "NATS 2.0 छात्र पंजीकरण (भाग 1)"
      },
      "scope": {
        "en": "First part of student registration; not a complete registration or apprenticeship application. Follow the current official portal instructions for the remaining steps.",
        "ta": "மாணவர் பதிவின் முதல் பகுதி; முழுப் பதிவோ பயிற்சி விண்ணப்பமோ அல்ல. மீதமுள்ள படிகளுக்கு நடப்பு அரசு தள வழிமுறைகளைப் பின்பற்றவும்.",
        "hi": "छात्र पंजीकरण का पहला भाग; पूर्ण पंजीकरण या अप्रेंटिसशिप आवेदन नहीं। शेष चरणों के लिए वर्तमान आधिकारिक पोर्टल निर्देश देखें।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ],
      "coverage": "application-step"
    },
    {
      "kind": "youtube",
      "id": "5z8BXutpsSI",
      "source": "https://nats.education.gov.in/student_register.php",
      "publisher": "NATS 2.0 government portal-linked tutorial (Team Bharat)",
      "title": {
        "en": "Create APAAR ID using the ABC website",
        "ta": "ABC தளத்தில் APAAR எண்ணை உருவாக்குதல்",
        "hi": "ABC वेबसाइट पर APAAR आईडी बनाएँ"
      },
      "scope": {
        "en": "Supporting registration requirement for the passed-out student route, not an apprenticeship application.",
        "ta": "படிப்பை முடித்த மாணவர் பதிவிற்கான துணைப் படி; பயிற்சி விண்ணப்பம் அல்ல.",
        "hi": "उत्तीर्ण छात्र पंजीकरण का सहायक चरण; अप्रेंटिसशिप आवेदन नहीं।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "en"
      ],
      "coverage": "related-prerequisite"
    },
    {
      "kind": "youtube",
      "id": "rPSltNCGT1c",
      "source": "https://nats.education.gov.in/help_video.php",
      "publisher": "NATS 2.0 government portal-linked tutorial (Team Bharat)",
      "title": {
        "en": "How to apply for an advertised apprenticeship in the student dashboard",
        "ta": "மாணவர் டாஷ்போர்டில் பயிற்சி வேலைக்கு விண்ணப்பிப்பது எப்படி",
        "hi": "छात्र डैशबोर्ड में विज्ञापित अप्रेंटिसशिप के लिए आवेदन कैसे करें"
      },
      "scope": {
        "en": "NATS portal help video for applying to an advertisement after registration.",
        "ta": "பதிவு செய்த பிறகு அறிவிக்கப்பட்ட பயிற்சிக்கு விண்ணப்பிக்கும் NATS வழிகாட்டி.",
        "hi": "पंजीकरण के बाद विज्ञापन में आवेदन करने के लिए NATS पोर्टल का सहायक वीडियो।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "ar",
        "bn",
        "nl",
        "en",
        "fr",
        "de",
        "iw",
        "hi",
        "id",
        "it",
        "ja",
        "ko",
        "ml",
        "pl",
        "pt",
        "pa",
        "ru",
        "es",
        "ta",
        "te",
        "uk"
      ],
      "coverage": "application-step"
    }
  ],
  "pm-viksit-bharat-rozgar": [
    {
      "kind": "youtube",
      "id": "w0wP4Aiw3IA",
      "source": "https://www.youtube.com/channel/UClmVVcYuH0ZPm3qsPm1TQIg",
      "publisher": "Employees’ Provident Fund Organisation (OFFICIAL EPFO)",
      "title": {
        "en": "Employer: register your establishment for PM-VBRY",
        "ta": "நிறுவனம்: PM-VBRY திட்டத்தில் பதிவு செய்வது",
        "hi": "नियोक्ता: PM-VBRY के लिए प्रतिष्ठान पंजीकरण"
      },
      "scope": {
        "en": "Employer/HR registration on the official PM-VBRY portal, not an employee’s personal application. Registration is not approval of the incentive.",
        "ta": "முதலாளர் அல்லது மனிதவளப் பிரிவு அரசு PM-VBRY தளத்தில் பதிவு செய்வது; பணியாளரின் தனி விண்ணப்பம் அல்ல. பதிவு ஊக்கத்தொகை ஒப்புதல் அல்ல.",
        "hi": "आधिकारिक PM-VBRY पोर्टल पर नियोक्ता/HR का प्रतिष्ठान पंजीकरण, कर्मचारी का निजी आवेदन नहीं। पंजीकरण प्रोत्साहन की मंजूरी नहीं है।"
      },
      "coverage": "application-step",
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ]
    },
    {
      "kind": "youtube",
      "id": "EO-oUZep1Bg",
      "source": "https://www.youtube.com/channel/UClmVVcYuH0ZPm3qsPm1TQIg",
      "publisher": "Employees’ Provident Fund Organisation (OFFICIAL EPFO)",
      "title": {
        "en": "Employee Part A: UAN activation and required steps",
        "ta": "பணியாளர் பகுதி A: UAN செயல்படுத்துதல் மற்றும் தேவையான படிகள்",
        "hi": "कर्मचारी भाग A: UAN सक्रिय करना और आवश्यक चरण"
      },
      "scope": {
        "en": "Employee Part A route: UAN generation, activation, authentication and financial-literacy course for the later instalment. Official records determine entitlement.",
        "ta": "பணியாளர் பகுதி A: UAN உருவாக்குதல், செயல்படுத்துதல், உறுதிப்படுத்துதல் மற்றும் அடுத்த தவணைக்கான நிதி அறிவுக் கற்றல். அரசு பதிவுகள் தகுதியை நிர்ணயிக்கும்.",
        "hi": "कर्मचारी भाग A: UAN बनाना, सक्रिय करना, प्रमाणीकरण और बाद की किस्त के लिए वित्तीय साक्षरता पाठ्यक्रम। आधिकारिक रिकॉर्ड पात्रता तय करेंगे।"
      },
      "coverage": "application-step",
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "hi"
      ]
    }
  ],
  "ayushman-bharat": [
    {
      "kind": "youtube",
      "id": "Z0dY_dATErE",
      "source": "https://ayushmanup.in/",
      "publisher": "PMJAY-UP · State Health Agency (SACHIS)",
      "title": {
        "en": "How to create an Ayushman Card in the Ayushman App",
        "ta": "Ayushman செயலியில் அட்டையை உருவாக்குவது எப்படி",
        "hi": "आयुष्मान ऐप में आयुष्मान कार्ड कैसे बनाएं"
      },
      "scope": {
        "en": "Official state health agency demonstration of the national app; check your own state and eligibility.",
        "ta": "தேசிய செயலியைப் பயன்படுத்தும் உத்தரப் பிரதேச அரசு விளக்கம்; உங்கள் மாநிலம் மற்றும் தகுதியை உறுதி செய்யுங்கள்.",
        "hi": "राष्ट्रीय ऐप का उत्तर प्रदेश राज्य स्वास्थ्य एजेंसी प्रदर्शन; अपने राज्य और पात्रता की जाँच करें।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "provider-playable",
      "autoCaptionLanguages": [
        "bn",
        "en",
        "hi"
      ],
      "coverage": "application-step"
    }
  ]
};
// Accessible official portal references; not counted as direct verified tutorial media.
const OFFICIAL_APPLICATION_TUTORIAL_PAGES = {
  "od-krishi-vidya": [
    {
      "kind": "page",
      "url": "https://scholarship.odisha.gov.in/website/how-to-apply",
      "source": "https://agri.odisha.gov.in/en/node/193535",
      "publisher": "Odisha State Scholarship Portal – Government of Odisha",
      "title": {
        "en": "Official shared scholarship portal tutorial page",
        "ta": "அரசு பொதுவான உதவித்தொகை தள வழிகாட்டிப் பக்கம்",
        "hi": "आधिकारिक साझा छात्रवृत्ति पोर्टल ट्यूटोरियल पृष्ठ"
      },
      "scope": {
        "en": "Official portal reference. The page could be reached but the individual scheme video and its playback were not independently verified. Use the written instructions below.",
        "ta": "அரசு தளக் குறிப்பு. பக்கம் கிடைத்தாலும் தனித் திட்ட வீடியோவும் அதன் இயக்கமும் தனியாக உறுதி செய்யப்படவில்லை. கீழே உள்ள எழுத்து வழிமுறைகளைப் பின்பற்றுங்கள்.",
        "hi": "आधिकारिक पोर्टल संदर्भ। पृष्ठ उपलब्ध था, पर अलग योजना वीडियो और उसका प्लेबैक स्वतंत्र रूप से सत्यापित नहीं हुआ। नीचे लिखित चरण देखें।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "directory-only",
      "coverage": "directory-only"
    }
  ],
  "pm-fasal-bima": [
    {
      "kind": "page",
      "url": "https://pmfby.gov.in/lms/",
      "source": "https://pmfby.gov.in/lms/",
      "publisher": "Ministry of Agriculture & Farmers Welfare – official PMFBY LMS",
      "title": {
        "en": "Official farmer self-enrolment / mobile app tutorial courses",
        "ta": "அரசு விவசாயி சுய பதிவு / கைபேசி செயலி வழிகாட்டிப் பாடங்கள்",
        "hi": "सरकारी किसान स्वयं-नामांकन / मोबाइल ऐप ट्यूटोरियल पाठ्यक्रम"
      },
      "scope": {
        "en": "Official portal reference. The page could be reached but the individual scheme video and its playback were not independently verified. Use the written instructions below.",
        "ta": "அரசு தளக் குறிப்பு. பக்கம் கிடைத்தாலும் தனித் திட்ட வீடியோவும் அதன் இயக்கமும் தனியாக உறுதி செய்யப்படவில்லை. கீழே உள்ள எழுத்து வழிமுறைகளைப் பின்பற்றுங்கள்.",
        "hi": "आधिकारिक पोर्टल संदर्भ। पृष्ठ उपलब्ध था, पर अलग योजना वीडियो और उसका प्लेबैक स्वतंत्र रूप से सत्यापित नहीं हुआ। नीचे लिखित चरण देखें।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "directory-only",
      "coverage": "directory-only"
    }
  ],
  "pm-matru-vandana": [
    {
      "kind": "page",
      "url": "https://web.umang.gov.in/landing/scheme/detail/pmmvy.html",
      "source": "https://web.umang.gov.in/landing/scheme/detail/pmmvy.html",
      "publisher": "Government of India · UMANG / Ministry of Women & Child Development",
      "title": {
        "en": "Citizen Training Video (PMMVY)",
        "ta": "PMMVY குடிமக்களுக்கான பயிற்சி வீடியோ",
        "hi": "PMMVY नागरिक प्रशिक्षण वीडियो"
      },
      "scope": {
        "en": "Official portal reference. The page could be reached but the individual scheme video and its playback were not independently verified. Use the written instructions below.",
        "ta": "அரசு தளக் குறிப்பு. பக்கம் கிடைத்தாலும் தனித் திட்ட வீடியோவும் அதன் இயக்கமும் தனியாக உறுதி செய்யப்படவில்லை. கீழே உள்ள எழுத்து வழிமுறைகளைப் பின்பற்றுங்கள்.",
        "hi": "आधिकारिक पोर्टल संदर्भ। पृष्ठ उपलब्ध था, पर अलग योजना वीडियो और उसका प्लेबैक स्वतंत्र रूप से सत्यापित नहीं हुआ। नीचे लिखित चरण देखें।"
      },
      "reviewedOn": "2026-12-31",
      "mediaStatus": "directory-only",
      "coverage": "directory-only"
    }
  ]
};
const APPLICATION_VIDEO_COPY = {
    en:{title:'Official application videos',play:'▶ Load original video',close:'Close video',open:'Watch on original website',source:'Official source',loadNote:'The original provider will load only when you tap. Video language and interface may differ. Check the current rules on the official scheme website.',fail:'Video unavailable in this browser. Use the original website link or follow the written or audio instructions.',page:'Open official video tutorial page',missing:'An official video tutorial is currently unavailable. Please follow the step-by-step written guide below or listen to the audio instructions.'},
    ta:{title:'அரசு விண்ணப்ப வீடியோக்கள்',play:'▶ அசல் வீடியோவைத் திறக்கவும்',close:'வீடியோவை மூடு',open:'அசல் இணையதளத்தில் பார்க்கவும்',source:'அரசு ஆதாரம்',loadNote:'நீங்கள் அழுத்திய பிறகே அசல் வீடியோ சேவை திறக்கும். வீடியோ மொழியும் இணையதளத் தோற்றமும் மாறலாம். தற்போதைய விதிகளை அரசு தளத்தில் உறுதிசெய்யுங்கள்.',fail:'இந்த உலாவியில் வீடியோ இயங்கவில்லை. அசல் இணையதள இணைப்பு அல்லது எழுத்து, குரல் வழிமுறைகளைப் பயன்படுத்தவும்.',page:'அரசு வீடியோ வழிகாட்டி பக்கத்தைத் திறக்கவும்',missing:'தற்போது அதிகாரப்பூர்வ வீடியோ வழிகாட்டி கிடைக்கவில்லை. கீழே உள்ள படிப்படியான எழுத்து வழிமுறைகளைப் பின்பற்றுங்கள் அல்லது குரல் வழிமுறைகளைக் கேளுங்கள்.'},
    hi:{title:'आधिकारिक आवेदन वीडियो',play:'▶ मूल वीडियो खोलें',close:'वीडियो बंद करें',open:'मूल वेबसाइट पर देखें',source:'आधिकारिक स्रोत',loadNote:'टैप करने पर ही मूल वीडियो प्रदाता लोड होगा। वीडियो की भाषा और इंटरफ़ेस अलग हो सकते हैं। वर्तमान नियम आधिकारिक योजना वेबसाइट पर जाँचें।',fail:'इस ब्राउज़र में वीडियो उपलब्ध नहीं है। मूल वेबसाइट का लिंक या लिखित अथवा ऑडियो निर्देश इस्तेमाल करें।',page:'आधिकारिक वीडियो मार्गदर्शन पृष्ठ खोलें',missing:'फ़िलहाल कोई आधिकारिक वीडियो ट्यूटोरियल उपलब्ध नहीं है। कृपया नीचे दिए गए चरणबद्ध लिखित निर्देशों का पालन करें या ऑडियो निर्देश सुनें।'}
};
let activeApplicationVideo = null;
function stopApplicationVideo() {
    const player = activeApplicationVideo;
    activeApplicationVideo = null;
    player?.pause();
}
function itemsHaveDirectVideo(scheme){return !!OFFICIAL_APPLICATION_VIDEOS[scheme.id]?.length;}
function itemsHaveSchemeTutorial(scheme){return (OFFICIAL_APPLICATION_VIDEOS[scheme.id]||[]).some(v=>v.coverage!=='related-prerequisite');}
function speakApplicationGuidance(scheme,steps,lang,onComplete=null) {
    const notices=itemsHaveSchemeTutorial(scheme)?[]:[(APPLICATION_VIDEO_COPY[lang]||APPLICATION_VIDEO_COPY.en).missing];
    speakDocumentGuidance([...notices,...steps],lang,onComplete);
}
function makeApplicationVideo(scheme, guide, lang) {
    const copy = APPLICATION_VIDEO_COPY[lang] || APPLICATION_VIDEO_COPY.en;
    const registeredItems = OFFICIAL_APPLICATION_VIDEOS[scheme.id];
    // Put the official video in the selected language first, preserving all alternatives.
    const items = registeredItems?.some(item => item.language === lang) ? [...registeredItems].sort((a,b)=>Number(b.language===lang)-Number(a.language===lang)) : registeredItems;
    if (!items?.length) {
        // No false player or repetitive material for unverified schemes.
        const note = document.createElement('p'); note.className = 'application-video-missing';
        note.textContent = copy.missing;
        const pages=OFFICIAL_APPLICATION_TUTORIAL_PAGES[scheme.id]||[];
        if(!pages.length)return note;
        const fallback=document.createElement('section');fallback.className='application-video-fallback';fallback.appendChild(note);
        for(const item of pages){
            const link=document.createElement('a');link.className='official-tutorial-directory';link.href=item.url;link.target='_blank';link.rel='noopener noreferrer';
            link.textContent=item.title[lang]||item.title.en;
            const limitation=document.createElement('p');limitation.className='application-video-note';limitation.textContent=item.scope[lang]||item.scope.en;
            fallback.append(link,limitation);
        }
        return fallback;
    }
    const wrapper = document.createElement('section');
    wrapper.className = 'application-video-guide';
    wrapper.dataset.schemeId = scheme.id;
    wrapper.setAttribute('aria-label',copy.title);
    const heading = document.createElement('h5'); heading.textContent = copy.title;
    if(!itemsHaveSchemeTutorial(scheme)){
        const missing=document.createElement('p');missing.className='application-video-missing';missing.textContent=copy.missing;wrapper.appendChild(missing);
        heading.textContent=({en:'Related official prerequisite tutorial',ta:'தொடர்புடைய அரசு முன்நிபந்தனை வழிகாட்டி',hi:'संबंधित आधिकारिक पूर्व-शर्त मार्गदर्शिका'}[lang]||'Related official prerequisite tutorial');
    }
    wrapper.append(heading);
    const externalLink = (label,url,cls) => {
        const a = document.createElement('a'); a.className = cls; a.href = url;
        a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = label;
        return a;
    };
    for (const item of items) {
        const entry = document.createElement('article'); entry.className = 'official-video-entry';
        const title = document.createElement('h6'); title.textContent = item.title[lang] || item.title.en;
        const publisher = document.createElement('p'); publisher.className = 'official-video-publisher'; publisher.textContent = item.publisher;
        const language=document.createElement('p');language.className='application-video-note application-video-language';
        const videoLanguageNames={en:{en:'English',ta:'Tamil',hi:'Hindi',ml:'Malayalam',or:'Odia',kn:'Kannada',te:'Telugu',mr:'Marathi',bn:'Bengali',gu:'Gujarati'},ta:{en:'ஆங்கிலம்',ta:'தமிழ்',hi:'இந்தி',ml:'மலையாளம்',or:'ஒடியா',kn:'கன்னடம்',te:'தெலுங்கு',mr:'மராத்தி',bn:'வங்காளம்',gu:'குஜராத்தி'},hi:{en:'अंग्रेज़ी',ta:'तमिल',hi:'हिंदी',ml:'मलयालम',or:'ओड़िया',kn:'कन्नड़',te:'तेलुगु',mr:'मराठी',bn:'बंगाली',gu:'गुजराती'}};
        const languageCopy={en:['Video language: ','Spoken language not independently verified.'],ta:['வீடியோ மொழி: ','பேசும் மொழி தனியாக உறுதி செய்யப்படவில்லை.'],hi:['वीडियो की भाषा: ','बोली जाने वाली भाषा स्वतंत्र रूप से सत्यापित नहीं है।']}[lang]||['Video language: ','Spoken language not independently verified.'];
        language.textContent=item.language&&videoLanguageNames[lang]?.[item.language]?languageCopy[0]+videoLanguageNames[lang][item.language]:languageCopy[1];
        const caps=(item.autoCaptionLanguages||[]).map(code=>videoLanguageNames[lang]?.[code]||code);
        if(caps.length)language.textContent+=' '+({en:'Auto-caption tracks: ',ta:'தானியங்கி வசனங்கள்: ',hi:'स्वचालित कैप्शन: '}[lang]||'Auto-caption tracks: ')+caps.join(', ')+'.';
        const review=document.createElement('p');review.className='application-video-note application-video-review';
        review.textContent=item.mediaStatus==='provider-playable'?({en:'Original provider reports playable; device playback not independently verified (31 Dec 2026).',ta:'அசல் தளம் இயக்க இயலும் எனத் தெரிவிக்கிறது; சாதனத்தில் இயக்கம் தனியாக உறுதி இல்லை (31 டிசம்பர் 2026).',hi:'मूल प्रदाता प्लेबैक उपलब्ध बताता है; डिवाइस पर स्वतंत्र पुष्टि नहीं (31 दिसंबर 2026)।'}[lang]):({en:'Original media response verified; device playback not independently verified (31 Dec 2026).',ta:'அசல் ஊடக இணைப்பு உறுதி; சாதன இயக்கம் தனியாக உறுதி இல்லை (31 டிசம்பர் 2026).',hi:'मूल मीडिया लिंक सत्यापित; डिवाइस पर प्लेबैक की स्वतंत्र पुष्टि नहीं (31 दिसंबर 2026)।'}[lang]);
        const scope = document.createElement('p'); scope.className = 'application-video-note'; scope.textContent = item.scope[lang] || item.scope.en;
        const url = item.kind === 'youtube' ? 'https://www.youtube.com/watch?v=' + item.id : item.url;
        const media = document.createElement('div'); media.className = 'official-video-player';
        const state = document.createElement('p'); state.className = 'application-video-state'; state.setAttribute('role','status');
        entry.append(title,publisher,language,scope,review);
        if (item.kind !== 'page') {
            const play = guideAudioButton(copy.play, copy.play, 'application-video-play', () => {
                if (activeApplicationVideo === controller) { stopApplicationVideo(); return; }
                if (activeVoiceCapture) return;
                stopSpeech();
                state.textContent = '';
                activeApplicationVideo = controller;
                play.textContent = copy.close; play.setAttribute('aria-label',copy.close);
                if (item.kind === 'youtube') {
                    const iframe = document.createElement('iframe');
                    iframe.title = title.textContent;
                    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
                    iframe.allow = 'encrypted-media; picture-in-picture; fullscreen';
                    iframe.allowFullscreen = true;
                    iframe.src = 'https://www.youtube-nocookie.com/embed/' + item.id;
                    media.replaceChildren(iframe);
                } else {
                    const video = document.createElement('video'); video.controls = true;
                    video.preload = 'metadata'; video.playsInline = true;
                    // Media may recover after a slow/transient fetch error. Only the
                    // currently attached player can change its own status message.
                    const isCurrent = () => activeApplicationVideo===controller && media.contains(video);
                    video.addEventListener('error',() => { if(isCurrent() && video.error) state.textContent=copy.fail; });
                    for (const event of ['loadedmetadata','loadeddata','canplay','playing']) {
                        video.addEventListener(event,() => { if(isCurrent()) state.textContent=''; });
                    }
                    media.replaceChildren(video); video.src = url;
                }
            });
            const controller = {pause() {
                media.querySelector('video')?.pause();
                media.replaceChildren(); state.textContent=''; play.textContent=copy.play; play.setAttribute('aria-label',copy.play);
            }};
            entry.append(play,media,state);
        }
        entry.append(externalLink(item.kind === 'page' ? copy.page : copy.open,url,'application-official-video'));
        if(item.source!==url) entry.append(externalLink(copy.source,item.source,'official-video-source'));
        wrapper.append(entry);
    }
    const note = document.createElement('p'); note.className = 'application-video-note'; note.textContent = copy.loadNote;
    wrapper.append(note);
    return wrapper;
}

function renderGuideContent(scheme, result, profile, lang) {
    const copy = resultCopy(lang);
    const baseGuide = typeof SCHEME_GUIDES === 'undefined' ? null : SCHEME_GUIDES[scheme.id];
    const senior = result.unchecked_fields?.includes('seniorPmjay');
    const data = senior ? baseGuide?.variants?.seniorPmjay : baseGuide;
    const localized = (group, fallback) =>
        Array.isArray(group?.[lang]) && group[lang].length ? group[lang] : [fallback];
    const docs = localized(data?.documents, copy.docsUnknown);
    const apply = localized(data?.apply, copy.applyUnknown);
    const summary = scheme.description[lang] || scheme.description.en;
    const title = document.getElementById('page5-title');
    title.textContent = scheme.name[lang] || scheme.name.en;
    title.tabIndex = -1;
    const verification = result.status === 'verify_official' ? result.explanation : '';
    document.getElementById('page5-desc').textContent = (GUIDE_STAGE_COPY[lang] || GUIDE_STAGE_COPY.en).intro;
    document.getElementById('guide-profile').classList.add('hidden');
    document.getElementById('guide-steps').classList.add('hidden');
    document.getElementById('human-loop-card').classList.add('hidden');
    document.getElementById('json-panel').closest('.json-section').classList.add('hidden');
    document.getElementById('guide-docs-title').textContent = copy.documents;
    document.getElementById('guide-how-to-apply-title').textContent = copy.apply;
    const eligibilitySection = document.getElementById('guide-eligibility');
    const eligibilityHeading = document.createElement('h3');
    eligibilityHeading.className = 'guide-stage-heading';
    eligibilityHeading.textContent = (GUIDE_STAGE_COPY[lang] || GUIDE_STAGE_COPY.en).stages[0];
    const overview = document.createElement('p'); overview.className = 'page-desc';
    overview.textContent = [summary,verification].filter(Boolean).join(' ');
    const breakdown = makeEligibilityBreakdown(result,lang,scheme);
    const listenLabel = (GUIDE_STAGE_COPY[lang] || GUIDE_STAGE_COPY.en).listen;
    const listenEligibility = guideAudioButton(listenLabel,listenLabel,'eligibility-listen',() => {
        // The bundled Tamil summary is deliberately not a claim of approval.
        // Detailed personalized narration still uses a compatible native voice.
        if (lang === 'ta' && !findVoiceForLang(lang)) {
            const message = result.status === 'eligible'
                ? 'நீங்கள் வழங்கிய விவரங்கள், இங்கு சரிபார்த்த விதிகளுடன் பொருந்துகின்றன. இது அரசு அங்கீகாரம் அல்ல. கீழே உள்ள தகுதி விவரங்களைப் பார்த்து, அதிகாரப்பூர்வ தளத்தில் உறுதி செய்யுங்கள்.'
                : 'இந்தத் திட்டம் உங்கள் சில விவரங்களுடன் பொருந்துகிறது. மேலும் சில விதிகளை அதிகாரப்பூர்வமாகச் சரிபார்க்க வேண்டும். கீழே உள்ள தகுதி விவரங்களைப் பாருங்கள். இது அரசு அங்கீகாரம் அல்ல.';
            speakText(message,lang); return;
        }
        const statements = [overview.textContent, ...Array.from(breakdown.querySelectorAll('.criterion-row')).map(row => row.innerText), guideCopy(lang).note];
        speakGuideSequence(statements,lang);
    });
    const retrieval=personalizedSchemes().find(e=>e.id===scheme.id)?.retrieval;
    eligibilitySection.replaceChildren(eligibilityHeading,overview,listenEligibility,makeApplicationStatus(scheme,lang),breakdown,makeRecommendationEvidence(scheme,result,retrieval,lang,true));
    document.querySelector('#guide-eligibility details').open = true;
    const how = document.getElementById('guide-how-to-apply-content');
    const source = document.createElement('a');
    source.className = 'official-scheme-link';
    source.href = result.unchecked_fields?.includes('seniorPmjay') ? 'https://beneficiary.nha.gov.in/' :
        (/^https:\/\//i.test(data?.sourceUrl || '') ? data.sourceUrl : scheme.officialUrl);
    source.rel = 'noopener noreferrer';
    source.target = '_blank';
    source.textContent = copy.source;
    const listening = document.createElement('button');
    listening.type = 'button';
    listening.className = 'scheme-listen-btn';
    listening.textContent = (GUIDE_AUDIO_COPY[lang] || GUIDE_AUDIO_COPY.en).steps;
    listening.classList.add('application-listen-all');
    listening.onclick = () => speakApplicationGuidance(scheme, apply, lang);
    const docContainer = document.getElementById('guide-doc-list');
    docContainer.replaceChildren(makeDocumentChecklist(docs, scheme, lang, documentReviewable(data,lang), senior ? 'senior' : 'base'));
    const docSource = makeDocumentSource(data, lang);
    const docTitle=document.createElement('h3');
    docTitle.className='guide-stage-heading'; docTitle.textContent=copy.documents+' · '+(scheme.name[lang]||scheme.name.en);
    docContainer.prepend(docTitle);
    if (docSource) docContainer.appendChild(docSource);
    const website = makeSchemeWebsiteLink(scheme, lang, scheme.officialUrl, result);
    const videoGuide = makeApplicationVideo(scheme, data, lang);
    const missingVideo=!itemsHaveSchemeTutorial(scheme);
    how.replaceChildren(...(missingVideo?[videoGuide]:[]),listening, makeSpokenSteps(apply, lang), ...(videoGuide&&!missingVideo ? [videoGuide] : []), ...(website && website.href !== source.href ? [website] : []), source);
    const statusSource = makeStatusSource(scheme, lang);
    if (statusSource) how.appendChild(statusSource);
    setupGuideStages(lang);
    addCitizenGuideTools(scheme,result,lang);
    title.focus();
}

function buildJsonOutput() {
    if (!analysisResults) return;
    const lang = currentLang;
    const output = {
        agent: "JanMitra AI", language: lang,
        profile: { age: analysisResults.profile.age, occupation: analysisResults.profile.occupation, gender: analysisResults.profile.gender, state: analysisResults.profile.state },
        eligible_schemes: analysisResults.eligible.map(({ scheme, result }) => ({ scheme_name: scheme.name[lang], eligible: true, rule_coverage: result.rule_coverage, explanation: result.explanation.substring(0, 200) + '...', documents_required: result.missing_documents, next_steps: result.next_steps, official_url: scheme.officialUrl })),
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
function toggleChatbot(restoreFocus = true) {
    const panel = document.getElementById('chatbot-panel');
    const fab = document.getElementById('chatbot-fab');
    if (!panel || !fab) return;
    chatbotOpen = !chatbotOpen;
    fab.setAttribute('aria-expanded',String(chatbotOpen));
    updateAccessibleControls();
    if (chatbotOpen) {
        cancelVoiceCapture();
        stopSpeech();
        chatbotReturnFocus = document.activeElement;
        panel.classList.remove('hidden');
        fab.classList.add('active');
        fitChatbotViewport();
        // Focus the named region without forcing the mobile keyboard open.
        panel.focus({preventScroll:true});
        const msgs = document.getElementById('chatbot-messages');
        if (msgs.children.length === 0) addChatbotMessage(citizenCopy(currentLang).choose, 'bot');
    } else {
        panel.classList.add('hidden');
        fab.classList.remove('active');
        cancelVoiceCapture();
        stopSpeech();
        if(restoreFocus) {
            const target = chatbotReturnFocus;
            if (target && target.isConnected && target !== document.body &&
                !target.closest?.('.hidden')) target.focus({preventScroll:true});
            else fab.focus({preventScroll:true});
        }
        chatbotReturnFocus = null;
    }
}

function addChatbotMessage(text, sender, readAloud = true, grounded = null) {
    const msgs = document.getElementById('chatbot-messages');
    const div = document.createElement('div');
    div.className = `chatbot-msg chatbot-msg-${sender}`;
    div.setAttribute('role','group');
    const copy=CHAT_ACCESS[currentLang]||CHAT_ACCESS.en;
    div.setAttribute('aria-label',sender==='bot'?copy.bot:copy.user);
    const bubble = document.createElement('div');
    bubble.className = 'chatbot-msg-bubble';
    bubble.textContent = text;
    div.appendChild(bubble);
    if (sender === 'bot') {
        const lang = currentLang;
        if (grounded?.website && safePublicUrl(grounded.website) && grounded.website!==grounded.documentSource) {
            const source = document.createElement('a');
            source.href = grounded.website;
            source.target = '_blank';
            source.rel = 'noopener noreferrer';
            source.className = 'chatbot-official-link';
            source.textContent = citizenCopy(lang).source;
            bubble.append(document.createElement('br'), source);
        }
        if (grounded?.documentSource && safePublicUrl(grounded.documentSource)) {
            const evidenceLink=document.createElement('a'); evidenceLink.href=grounded.documentSource;
            evidenceLink.target='_blank'; evidenceLink.rel='noopener noreferrer';
            evidenceLink.className='chatbot-official-link';
            evidenceLink.textContent=lang==='ta'?'ஆவண ஆதாரம்':lang==='hi'?'दस्तावेज़ स्रोत':'Document source';
            bubble.append(document.createElement('br'),evidenceLink);
        }
        for (const item of grounded?.links || []) {
            const url=safePublicUrl(item.url);
            if (!url) continue;
            const link=document.createElement('a');
            link.href=url; link.target='_blank'; link.rel='noopener noreferrer';
            link.className='chatbot-official-link'; link.textContent=item.label;
            bubble.append(document.createElement('br'),link);
        }
        const replay = document.createElement('button');
        replay.type = 'button';
        replay.className = 'chatbot-replay';
        replay.textContent = (PLAYBACK_LABELS[lang] || PLAYBACK_LABELS.en).replay;
        replay.addEventListener('click', () => readGroundedReply(text,lang,grounded));
        div.appendChild(replay);
    }
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    if (sender === 'bot' && readAloud) readGroundedReply(text,currentLang,grounded);
}

// Use the exact bundled Tamil notice and every available document clip.
 // If a device lacks a Tamil voice and an item has no recording, say so visually
 // after the available sequence rather than substituting a different document.
function speakDocumentGuidance(items,lang,onComplete=null){
    if(lang==='ta'&&!findVoiceForLang(lang)){
        const available=items.filter(item=>typeof TAMIL_PROMPT_AUDIO!=='undefined'&&TAMIL_PROMPT_AUDIO[item.trim()]);
        if(available.length){speakGuideSequence(available,lang,()=>{const partial=available.length!==items.length;if(partial)showPlaybackStatus('noVoice',lang);onComplete?.(partial);});return;}
    }
    if(!findVoiceForLang(lang)){stopSpeech();showPlaybackStatus('noVoice',lang);onComplete?.(true);return;}
    speakGuideSequence(items,lang,()=>onComplete?.(false));
}
function readGroundedReply(text,lang,grounded) {
    // On devices without Tamil TTS, use the existing scheme-specific recordings
    // for verified documents/steps rather than reading an unrelated prompt.
    if(grounded?.documentAudio && grounded.audioItems?.length){speakDocumentGuidance(grounded.audioItems,lang);return;}
    if(lang==='ta'&&!findVoiceForLang(lang)&&grounded?.audioItems?.length &&
        grounded.audioItems.every(item=>typeof TAMIL_PROMPT_AUDIO!=='undefined'&&TAMIL_PROMPT_AUDIO[item.trim()])) {
        speakGuideSequence(grounded.audioItems,lang);
    } else speakText(text,lang);
}

function sendChatbotMessage() {
    const input = document.getElementById('chatbot-input');
    const text = input.value.trim();
    if (!text) return;
    cancelVoiceCapture();
    stopSpeech();
    input.value = '';
    addChatbotMessage(text, 'user');
    try {
        const response=processChatbotQuery(text,currentLang);
        addChatbotMessage(response,'bot',true,lastGroundedAnswer);
    } catch(error) {
        lastGroundedAnswer=null; conversationScheme=null;
        addChatbotMessage(citizenCopy(currentLang).unknown,'bot',false);
    }
}

function processChatbotQuery(query, lang) {
    return localSchemeAnswer(query, lang);
}

function toggleChatbotMic() {
    if (activeVoiceCapture) { cancelVoiceCapture(); return; }
    const input = document.getElementById('chatbot-input');
    const mic = document.getElementById('chatbot-mic');
    mic?.setAttribute('aria-pressed','true');
    captureVoice({
        onFinish:()=>mic?.setAttribute('aria-pressed','false'),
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
    cancelPendingAnalysis();
    cancelVoiceCapture();
    stopSpeech();
    document.getElementById('applicant-form')?.reset();
    updateConditionalFields();
    document.getElementById('ai-detected-card')?.classList.add('hidden');
    setVoiceNotice(null);
    resetConversationState();
    clearCitizenSession();
    collectedRawText = '';
    detectedData = {};
    clearHeardTranscript();
    analysisResults = null;
    document.getElementById('detected-grid')?.replaceChildren();
    clearPersonalizedView();
    if (chatbotOpen) toggleChatbot(false);
    guideReview.clear();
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
function updateConditionalFields() {
    const job = normalizeOccupation(document.getElementById('input-occupation')?.value);
    const student = document.getElementById('student-extra-fields');
    const farmer = document.getElementById('farmer-extra-fields');
    for (const [panel, show] of [[student, job === 'student'], [farmer, job === 'farmer']]) {
        if (!panel) continue;
        panel.classList.toggle('hidden', !show);
        panel.querySelectorAll('select').forEach(field => {field.disabled = !show;});
    }
    const jobPanel=document.getElementById('job-extra-fields');
    if(jobPanel){
        let visible=false;
        for(const row of jobPanel.querySelectorAll('.job-detail')){
            const roleMatch=!!job&&(row.dataset.jobRoles==='any'||row.dataset.jobRoles.split(',').includes(job));
            const tnOnly=['tnStateEmployee','tnStatePensioner','boardMembership','boardSpectacles','parentBoardEducation','handloomCoopMember','handloomSavingsMember'].includes(row.dataset.jobField);
            const show=roleMatch&&(!tnOnly||normalizeEligibilityState(document.getElementById('input-state')?.value)==='tamilnadu');
            row.classList.toggle('hidden',!show);row.querySelector('select').disabled=!show;visible ||= show;
        }
        jobPanel.classList.toggle('hidden',!visible);
    }
    const tnStudent=job==='student' && normalizeEligibilityState(document.getElementById('input-state')?.value)==='tamilnadu';
    for(const field of student?.querySelectorAll('.tn-admission-field') || []){
        field.classList.toggle('hidden',!tnStudent);
        field.querySelectorAll('select').forEach(select=>{select.disabled=!tnStudent;});
    }
}

function submitApplicantForm() {
    if (currentPage !== 2) return;
    const name = document.getElementById('input-name')?.value.trim();
    const age = Number(document.getElementById('input-age')?.value);
    const gender = document.getElementById('input-gender')?.value;
    const occupation = document.getElementById('input-occupation')?.value;
    const state = document.getElementById('input-state')?.value;
    const incomeRaw = document.getElementById('input-income')?.value;
    const income = incomeRaw === '' || incomeRaw == null ? null : Number(incomeRaw);
    const district = document.getElementById('input-district')?.value.trim() || null;
    const residence = document.getElementById('input-residence')?.value || null;
    
    // Validation
    if (!age || !gender || !occupation || !state) {
        showToast('⚠️', currentLang === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : currentLang === 'ta' ? 'தயவுசெய்து அனைத்து தேவையான புலங்களையும் நிரப்பவும்' : 'Please fill all required fields');
        return;
    }
    
    if (!Number.isInteger(age) || age < 1 || age > 120) {
        showToast('⚠️', currentLang === 'hi' ? 'कृपया मान्य उम्र दर्ज करें' : currentLang === 'ta' ? 'சரியான வயதை உள்ளிடவும்' : 'Please enter a valid age');
        return;
    }
    
    if (income !== null && (!Number.isSafeInteger(income) || income < 0 || income > 1000000000)) {
        document.getElementById('input-income')?.reportValidity();
        return;
    }
    // The reviewed form is authoritative; a late microphone callback must
    // not change it after submission.
    cancelVoiceCapture();
    clearHeardTranscript();
    stopSpeech();
    // Do not let the previous confirmed profile answer questions while
    // the new profile is being evaluated.
    analysisResults = null;
    guideReview.clear();
    clearCitizenSession();
    if (chatbotOpen) toggleChatbot(false);
    // Update collected profile
    collectedProfile.annualFamilyIncome = income;
    collectedProfile.district = district;
    collectedProfile.residence = residence;
    const readConditional = id => {
        const element = document.getElementById(id);
        return element && !element.disabled ? element.value || null : null;
    };
    collectedProfile.courseType = readConditional('input-course');
    collectedProfile.institutionType = readConditional('input-institution');
    const year = readConditional('input-year');
    collectedProfile.studyYear = year ? Number(year) : null;
    collectedProfile.firstGraduate = readConditional('input-firstgraduate');
    collectedProfile.counsellingAdmission = readConditional('input-counselling');
    collectedProfile.siblingConcession = readConditional('input-siblingconcession');
    collectedProfile.parentIncomeBelow8L = readConditional('input-parentincome');
    collectedProfile.bcCommunity = readConditional('input-bccommunity');
    collectedProfile.bcCourseTrack = readConditional('input-bccoursetrack');
    collectedProfile.parentIncomeAtMost250k = readConditional('input-bcparentincome');
    collectedProfile.firstDiplomaGraduate = readConditional('input-bcfirstdiploma');
    collectedProfile.governmentQuota = readConditional('input-bcgovtquota');
    collectedProfile.govtSchoolHistory = readConditional('input-govtschool');
    collectedProfile.familyLand = readConditional('input-familyland');
    collectedProfile.informalWorker = readConditional('input-informalworker');
    collectedProfile.monthlyIncome15k = readConditional('input-monthly15k');
    collectedProfile.incomeTaxpayer = readConditional('input-taxpayer');
    collectedProfile.tnStateEmployee = readConditional('input-tnstateemployee');
    collectedProfile.tnStatePensioner = readConditional('input-tnstatepensioner');
    collectedProfile.esiInsured = readConditional('input-esiinsured');
    collectedProfile.firstEpfJob = readConditional('input-firstepfjob');
    collectedProfile.epfJoiningWage = readConditional('input-epfwage');
    collectedProfile.epfSixMonths = readConditional('input-epfsixmonths');
    collectedProfile.newEnterprise = readConditional('input-newenterprise');
    collectedProfile.traderEligible = readConditional('input-tradereligible');
    collectedProfile.hasBankAccount = readConditional('input-hasbankaccount');
    collectedProfile.insuranceAccount = readConditional('input-insuranceaccount');
    collectedProfile.boardMembership = readConditional('input-boardmembership');
    collectedProfile.boardSpectacles = readConditional('input-boardspectacles');
    collectedProfile.parentBoardEducation = readConditional('input-parentboardeducation');
    collectedProfile.handloomCoopMember = readConditional('input-handloomcoopmember');
    collectedProfile.handloomSavingsMember = readConditional('input-handloomsavingsmember');
    collectedProfile.streetVendor = readConditional('input-streetvendor');
    collectedProfile.pmvTrade = readConditional('input-pmvtrade');
    collectedProfile.pmvFamilyClear = readConditional('input-pmvfamilyclear');
    collectedProfile.pmvLoanClear = readConditional('input-pmvloanclear');
    collectedProfile.pmegpBasic = readConditional('input-pmegpBasic');
    collectedProfile.age = age;
    collectedProfile.gender = gender;
    collectedProfile.occupation = normalizeOccupation(occupation);
    collectedProfile.state = state;
    
    // Voice confirmation
    const confirmMsg = currentLang === 'hi' 
        ? `धन्यवाद${name ? ' '+name : ''}। अब मैं आपके लिए योजनाओं का विश्लेषण कर रहा हूं।`
        : currentLang === 'ta'
        ? `நன்றி${name ? ' '+name : ''}. இப்போது உங்களுக்கான திட்டங்களை பகுப்பாய்வு செய்கிறேன்.`
        : `Thank you${name ? ' '+name : ''}. Now analyzing schemes for you.`;
    
    // Only one submitted profile can navigate to analysis. Keep its speech
    // session alive during the automatic transition but cancel stale submits
    // and stale speech on edits, reset, explicit Stop or user navigation.
    cancelPendingAnalysis();
    const announcement = {session: null, finished: false, whenFinished: null};
    speakText(confirmMsg, currentLang, () => {
        announcement.finished = true;
        announcement.whenFinished?.();
    });
    announcement.session = activeSpeech;
    scheduleAnalysisStep(() => runAgentAnalysis(announcement), 800);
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
    setText('voice-capture-stop', ({en:'Stop listening',ta:'கேட்பதை நிறுத்து',hi:'सुनना बंद करें'})[lang] || 'Stop listening');
    const optionalLabels = {
        en: ['Annual family income in rupees (optional)', 'District (optional)', 'Rural or urban (optional)', 'Rural', 'Urban', 'Optional details help narrow schemes. Leave unknown fields blank. Do not enter Aadhaar, bank details or identity numbers.'],
        ta: ['குடும்ப ஆண்டு வருமானம் ரூபாயில் (விருப்பம்)', 'மாவட்டம் (விருப்பம்)', 'கிராமம் அல்லது நகரம் (விருப்பம்)', 'கிராமம்', 'நகரம்', 'விருப்ப விவரங்கள் திட்டங்களைத் தேர்வு செய்ய உதவும். தெரியாத விவரங்களை காலியாக விடுங்கள். ஆதார், வங்கி விவரங்கள் அல்லது அடையாள எண்களை உள்ளிட வேண்டாம்.'],
        hi: ['वार्षिक पारिवारिक आय रुपये में (वैकल्पिक)', 'जिला (वैकल्पिक)', 'ग्रामीण या शहरी (वैकल्पिक)', 'ग्रामीण', 'शहरी', 'वैकल्पिक जानकारी योजनाओं को सीमित करने में मदद करती है। अज्ञात जानकारी खाली छोड़ें। आधार, बैंक विवरण या पहचान संख्या न डालें।']
    }[lang] || [];
    ['label-income','label-district','label-residence','opt-rural','opt-urban','optional-profile-note'].forEach((id,i)=>{ if(optionalLabels[i]) setText(id,optionalLabels[i]); });
    setText('student-details-heading',({en:'Student details (optional)',ta:'மாணவர் விவரங்கள் (விருப்பம்)',hi:'छात्र विवरण (वैकल्पिक)'})[lang]);
    setText('farmer-details-heading',({en:'Farmer details (optional)',ta:'விவசாயி விவரங்கள் (விருப்பம்)',hi:'किसान विवरण (वैकल्पिक)'})[lang]);
    const additionalLabels = {
        en: ['Course type (optional)','Institution type (optional)','Current year of study (optional)','First graduate in your family? (optional)','School type for classes 6–12 (optional)','Does your family have registered cultivable land? (optional)'],
        ta: ['படிப்பு வகை (விருப்பம்)','கல்வி நிறுவன வகை (விருப்பம்)','படிக்கும் ஆண்டு (விருப்பம்)','குடும்பத்தில் முதல் பட்டதாரியா? (விருப்பம்)','6–12 வகுப்புகளில் பள்ளி வகை (விருப்பம்)','குடும்பத்துக்கு பதிவுசெய்யப்பட்ட விவசாய நிலம் உள்ளதா? (விருப்பம்)'],
        hi: ['पाठ्यक्रम प्रकार (वैकल्पिक)','संस्थान प्रकार (वैकल्पिक)','अध्ययन वर्ष (वैकल्पिक)','परिवार में प्रथम स्नातक? (वैकल्पिक)','कक्षा 6–12 में स्कूल का प्रकार (वैकल्पिक)','परिवार की पंजीकृत कृषि भूमि है? (वैकल्पिक)']
    }[lang];
    ['course','institution','year','firstgraduate','govtschool','familyland'].forEach((key,i)=>setText('label-'+key,additionalLabels[i]));
    const admissionLabels = {
      en:['TN: Admitted through single-window counselling? Leave blank if not yet admitted.','Has a sibling already received First Graduate fee concession? (optional)','Combined parental annual income below ₹8 lakh? (optional)'],
      ta:['தமிழ்நாடு: ஒற்றைச் சாளரக் கலந்தாய்வு மூலம் சேர்ந்தீர்களா? இன்னும் சேரவில்லை என்றால் காலியாக விடுங்கள்.','சகோதரர் அல்லது சகோதரி முதல் பட்டதாரி கட்டணச் சலுகை ஏற்கெனவே பெற்றாரா? (விருப்பம்)','பெற்றோரின் மொத்த ஆண்டு வருமானம் ₹8 லட்சத்திற்குக் குறைவா? (விருப்பம்)'],
      hi:['तमिलनाडु: एकल-खिड़की काउंसलिंग से प्रवेश लिया? अभी प्रवेश नहीं हुआ तो खाली छोड़ें।','क्या भाई या बहन पहले प्रथम स्नातक शुल्क रियायत ले चुके हैं? (वैकल्पिक)','माता-पिता की कुल वार्षिक आय ₹8 लाख से कम है? (वैकल्पिक)']
    }[lang];
    ['counselling','siblingconcession','parentincome'].forEach((key,i)=>setText('label-'+key,admissionLabels[i]));
    const bcLabels={"bccommunity": {"en": "Do you belong to a Tamil Nadu BC, MBC or DNC category? (optional; no certificate number needed)", "ta": "தமிழ்நாடு BC, MBC அல்லது DNC பிரிவைச் சேர்ந்தவரா? (விருப்பம்; சான்றிதழ் எண் தேவையில்லை)", "hi": "क्या आप तमिलनाडु BC, MBC या DNC वर्ग में आते हैं? (वैकल्पिक; प्रमाणपत्र नंबर नहीं चाहिए)"}, "bccoursetrack": {"en": "Which scholarship course track applies? (optional)", "ta": "எந்த உதவித்தொகைப் படிப்பு வகை பொருந்துகிறது? (விருப்பம்)", "hi": "कौन-सा छात्रवृत्ति पाठ्यक्रम वर्ग लागू है? (वैकल्पिक)"}, "bcparentincome": {"en": "Is the combined annual parent/guardian income ₹2.5 lakh or less? (optional)", "ta": "பெற்றோர்/பாதுகாவலரின் மொத்த ஆண்டு வருமானம் ₹2.5 லட்சம் அல்லது அதற்குக் குறைவா? (விருப்பம்)", "hi": "क्या माता-पिता/अभिभावक की कुल वार्षिक आय ₹2.5 लाख या कम है? (वैकल्पिक)"}, "bcfirstdiploma": {"en": "Are you the first diploma holder or graduate in your family? (optional)", "ta": "குடும்பத்தில் முதல் பட்டயதாரி அல்லது பட்டதாரி நீங்களா? (விருப்பம்)", "hi": "क्या आप परिवार के पहले डिप्लोमा धारक या स्नातक हैं? (वैकल्पिक)"}, "bcgovtquota": {"en": "For a self-financing institution, is your seat in the government quota? (optional)", "ta": "சுயநிதி நிறுவனத்தில் உங்கள் சேர்க்கை அரசு ஒதுக்கீட்டு இடமா? (விருப்பம்)", "hi": "स्ववित्तपोषित संस्थान में क्या आपकी सीट सरकारी कोटे की है? (वैकल्पिक)"}};
    for(const [id,labels] of Object.entries(bcLabels))setText('label-'+id,labels[lang]||labels.en);
    const bcChoices={"degree3": {"en": "Three-year undergraduate degree", "ta": "மூன்றாண்டு பட்டப்படிப்பு", "hi": "तीन वर्षीय स्नातक डिग्री"}, "poly3": {"en": "Three-year polytechnic diploma", "ta": "மூன்றாண்டு பாலிடெக்னிக் பட்டயம்", "hi": "तीन वर्षीय पॉलिटेक्निक डिप्लोमा"}, "prof4": {"en": "Four-year professional undergraduate degree", "ta": "நான்காண்டு தொழில்முறை பட்டப்படிப்பு", "hi": "चार वर्षीय पेशेवर स्नातक डिग्री"}, "other": {"en": "Other course", "ta": "பிற படிப்பு", "hi": "अन्य पाठ्यक्रम"}};
    const jobLabels={"informalworker": {"en": "Do you work in the unorganised sector and have no EPFO, ESIC or government-funded NPS membership?", "ta": "அமைப்புசாரா துறையில் பணிபுரிகிறீர்களா, மேலும் EPFO, ESIC அல்லது அரசு நிதியுதவி NPS உறுப்பினராக இல்லையா?", "hi": "क्या आप असंगठित क्षेत्र में काम करते हैं और EPFO, ESIC या सरकारी NPS सदस्य नहीं हैं?"}, "monthly15k": {"en": "Is your own monthly income ₹15,000 or less (not family income)?", "ta": "உங்கள் தனிப்பட்ட மாத வருமானம் ₹15,000 அல்லது அதற்குக் குறைவா (குடும்ப வருமானம் அல்ல)?", "hi": "क्या आपकी व्यक्तिगत मासिक आय ₹15,000 या कम है (पारिवारिक आय नहीं)?"}, "taxpayer": {"en": "Are you an income tax payer?", "ta": "நீங்கள் வருமானவரி செலுத்துபவரா?", "hi": "क्या आप आयकरदाता हैं?"}, "tnstateemployee": {"en": "Are you a Tamil Nadu State government employee or employee of an organisation covered by TN NHIS?", "ta": "நீங்கள் தமிழக அரசு ஊழியரா அல்லது தமிழக NHIS-ல் உள்ள நிறுவன ஊழியரா?", "hi": "क्या आप तमिलनाडु राज्य सरकार या TN NHIS में शामिल संस्था के कर्मचारी हैं?"}, "tnstatepensioner": {"en": "Do you draw Tamil Nadu treasury pension/family pension or qualify under the specified CPS/TAPS retirement route?", "ta": "தமிழக கருவூல ஓய்வூதியம்/குடும்ப ஓய்வூதியம் பெறுகிறீர்களா அல்லது குறிப்பிட்ட CPS/TAPS ஓய்வு பிரிவில் தகுதி உள்ளதா?", "hi": "क्या आपको तमिलनाडु कोषागार पेंशन/परिवार पेंशन मिलती है या निर्दिष्ट CPS/TAPS सेवानिवृत्ति मार्ग पात्र है?"}, "esiinsured": {"en": "Are you already registered as an ESI-insured employee through your employer?", "ta": "உங்கள் முதலாளி மூலம் ESI காப்பீட்டில் ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளீர்களா?", "hi": "क्या आप नियोक्ता द्वारा ESI बीमित कर्मचारी के रूप में पहले से पंजीकृत हैं?"}, "firstepfjob": {"en": "Was your first-ever EPF-contributing job started between 1 Aug 2025 and 31 Jul 2027?", "ta": "உங்கள் முதல் EPF பங்களிப்பு வேலை 1 ஆகஸ்ட் 2025 முதல் 31 ஜூலை 2027 வரை தொடங்கியதா?", "hi": "क्या आपकी पहली EPF अंशदान वाली नौकरी 1 अगस्त 2025 से 31 जुलाई 2027 के बीच शुरू हुई?"}, "epfwage": {"en": "Were your gross monthly wages at joining ₹1 lakh or less?", "ta": "பணியில் சேர்ந்தபோது உங்கள் மொத்த மாத ஊதியம் ₹1 லட்சம் அல்லது அதற்குக் குறைவா?", "hi": "क्या नौकरी शुरू करते समय आपका सकल मासिक वेतन ₹1 लाख या कम था?"}, "epfsixmonths": {"en": "Have you completed the required six months of EPF contributions with the same employer (seasonal exception as applicable)?", "ta": "அதே முதலாளியிடம் தேவையான ஆறு மாத EPF பங்களிப்பை முடித்துள்ளீர்களா (பொருந்தும் பருவகால விதியுடன்)?", "hi": "क्या उसी नियोक्ता के साथ आवश्यक छह माह EPF अंशदान पूरा हुआ (लागू मौसमी नियम सहित)?"}, "newenterprise": {"en": "Are you planning to start a qualifying new enterprise (not simply expand an existing one)?", "ta": "ஏற்கெனவே உள்ள தொழிலை விரிவாக்குவது அல்லாமல் தகுதியான புதிய தொழில் தொடங்கத் திட்டமிடுகிறீர்களா?", "hi": "क्या आप मौजूदा व्यवसाय के विस्तार के बजाय पात्र नया उद्यम शुरू करना चाहते हैं?"}, "tradereligible": {"en": "Are you a trader, shopkeeper or self-employed person with annual turnover ₹1.5 crore or less, not paying income tax, and not enrolled in EPFO, ESIC, NPS or PM-SYM?", "ta": "நீங்கள் வணிகர், கடைக்காரர் அல்லது சுயதொழிலாளரா? ஆண்டு விற்றுமுதல் ₹1.5 கோடி வரை, வருமானவரி செலுத்தாதவர், EPFO, ESIC, NPS, PM-SYM உறுப்பினர் அல்லாதவரா?", "hi": "क्या आप ₹1.5 करोड़ तक वार्षिक कारोबार वाले व्यापारी, दुकानदार या स्वरोजगार वाले हैं, आयकरदाता नहीं और EPFO, ESIC, NPS या PM-SYM सदस्य नहीं?"}, "hasbankaccount": {"en": "Do you already have a bank account? (Optional; no account details)", "ta": "உங்களுக்கு ஏற்கெனவே வங்கிக் கணக்கு உள்ளதா? (விருப்பம்; கணக்கு விவரங்கள் வேண்டாம்)", "hi": "क्या आपका पहले से बैंक खाता है? (वैकल्पिक; खाता विवरण नहीं)"}, "insuranceaccount": {"en": "Do you have an individual account at a participating bank or post office and want to check low-cost insurance? (No enrolment or payment here.)", "ta": "பங்கேற்கும் வங்கி அல்லது அஞ்சலகத்தில் தனிப்பட்ட கணக்கு உள்ளதா, குறைந்த கட்டணக் காப்பீட்டை அறிய விரும்புகிறீர்களா? (இங்கு பதிவு அல்லது பணம் செலுத்த வேண்டாம்.)", "hi": "क्या भागीदार बैंक या डाकघर में व्यक्तिगत खाता है और कम लागत बीमा देखना चाहते हैं? (यहाँ नामांकन या भुगतान नहीं।)"}};
    Object.assign(jobLabels,{"boardmembership": {"en": "Do you have active membership in a Tamil Nadu construction, drivers or manual workers welfare board at the qualifying event?", "ta": "தகுதி நிகழ்வின்போது தமிழக கட்டுமான, ஓட்டுநர் அல்லது உடலுழைப்புத் தொழிலாளர் நலவாரியத்தில் உங்கள் பதிவு நடப்பில் இருந்ததா?", "hi": "पात्र घटना के समय क्या तमिलनाडु निर्माण, चालक या श्रमिक कल्याण बोर्ड में आपका पंजीकरण सक्रिय था?"}, "boardspectacles": {"en": "Do you have an eye specialist prescription, a dated numbered spectacles receipt and no earlier board spectacles benefit?", "ta": "கண் மருத்துவர் பரிந்துரை, தேதி மற்றும் எண் உள்ள கண்கண்ணாடி ரசீது உள்ளதா, மேலும் இதற்கு முன் வாரிய கண்கண்ணாடி உதவி பெறவில்லையா?", "hi": "क्या आपके पास नेत्र विशेषज्ञ की पर्ची, दिनांक व क्रमांक वाली चश्मे की रसीद है और पहले बोर्ड से चश्मा सहायता नहीं ली?"}, "parentboardeducation": {"en": "Is a parent actively registered with a Tamil Nadu workers welfare board, within the two-child education assistance limit, with only one parent claiming?", "ta": "தமிழக தொழிலாளர் நலவாரியத்தில் பெற்றோர் பதிவு நடப்பில் உள்ளதா, இரண்டு குழந்தைகள் கல்வி உதவி வரம்புக்குள் ஒரு பெற்றோர் மட்டும் கோருகிறாரா?", "hi": "क्या माता या पिता का तमिलनाडु श्रमिक कल्याण बोर्ड पंजीकरण सक्रिय है, दो बच्चों की शिक्षा सहायता सीमा के भीतर, और केवल एक अभिभावक दावा कर रहा है?"}});
    Object.assign(jobLabels,{"handloomcoopmember": {"en": "Are you an enrolled member of a Tamil Nadu handloom weavers cooperative society? (optional)", "ta": "தமிழ்நாடு கைத்தறி நெசவாளர் கூட்டுறவு சங்கத்தின் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु हथकरघा बुनकर सहकारी समिति के पंजीकृत सदस्य हैं? (वैकल्पिक)"}, "handloomsavingsmember": {"en": "Are you enrolled in the Tamil Nadu Co-operative Handloom Weavers Savings and Security Scheme? (optional)", "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் சேமிப்பு பாதுகாப்புத் திட்டத்தில் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु सहकारी हथकरघा बुनकर बचत एवं सुरक्षा योजना में पंजीकृत हैं? (वैकल्पिक)"}});
    Object.assign(jobLabels,{"streetvendor": {"en": "Do you currently sell goods or services as a street vendor or hawker in a covered town? (optional)", "ta": "பொருந்தும் நகரத்தில் தெருவோர வியாபாரியாக பொருட்கள் அல்லது சேவைகளை விற்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप किसी पात्र नगर में पथ विक्रेता या फेरीवाले के रूप में सामान या सेवाएँ बेचते हैं? (वैकल्पिक)"}, "pmvtrade": {"en": "Do you currently work independently with hands/tools in one of the 18 PM Vishwakarma traditional trades listed in the scheme guide? (optional)", "ta": "திட்ட வழிகாட்டியில் உள்ள PM விஸ்வகர்மாவின் 18 பாரம்பரிய தொழில்களில் ஒன்றில் கைகள்/கருவிகளுடன் சுயதொழில் செய்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप योजना मार्गदर्शिका के 18 पीएम विश्वकर्मा पारंपरिक ट्रेडों में हाथ/औजार से स्वतंत्र काम करते हैं? (वैकल्पिक)"}, "pmvfamilyclear": {"en": "Is no member of your family (self, spouse, unmarried children) already registered under PM Vishwakarma or in government service? (optional)", "ta": "குடும்பத்தில் (நீங்கள், துணை, திருமணமாகாத குழந்தைகள்) யாரும் PM விஸ்வகர்மா பதிவு செய்யாதவராகவும் அரசுப் பணியில் இல்லாதவராகவும் இருக்கிறார்களா? (விருப்பம்)", "hi": "क्या परिवार (स्वयं, जीवनसाथी, अविवाहित बच्चे) में कोई पीएम विश्वकर्मा में पहले से पंजीकृत या सरकारी सेवा में नहीं है? (वैकल्पिक)"}, "pmvloanclear": {"en": "Have you avoided similar government self-employment loans in the last 5 years, or fully repaid an earlier MUDRA/PM SVANidhi loan as permitted? (optional)", "ta": "கடந்த 5 ஆண்டில் இதே போன்ற அரசு சுயதொழில் கடன் பெறவில்லையா அல்லது விதிப்படி MUDRA/PM SVANidhi கடனை முழுமையாகத் திருப்பிச் செலுத்திவிட்டீர்களா? (விருப்பம்)", "hi": "क्या पिछले 5 वर्षों में समान सरकारी स्वरोजगार ऋण नहीं लिया, या अनुमत पिछले MUDRA/PM SVANidhi ऋण को पूरा चुका दिया? (वैकल्पिक)"}, "pmegpBasic": {"en": "Is your planned new PMEGP project non-farm, with capital expenditure, no previous subsidy for the unit and no other family member claiming this new-unit benefit? (optional)", "ta": "புதிய PMEGP திட்டம் விவசாயமல்லாதது, மூலதனச் செலவுடன், அலகுக்கு முந்தைய மானியமின்றி, குடும்பத்தில் வேறு யாரும் இதே உதவியைக் கோராததா? (விருப்பம்)", "hi": "क्या नया PMEGP गैर-कृषि उद्यम पूंजीगत खर्च वाला है, इकाई को पूर्व सब्सिडी नहीं और परिवार का कोई दूसरा सदस्य यह लाभ नहीं ले रहा? (वैकल्पिक)"}});
    setText('job-details-heading',({en:'Employment and business details (optional)',ta:'பணி மற்றும் தொழில் விவரங்கள் (விருப்பம்)',hi:'रोजगार और व्यवसाय विवरण (वैकल्पिक)'})[lang]);
    for(const [id,labels] of Object.entries(jobLabels))setText('label-'+id,labels[lang]);
    const choiceLabels = {
        en:{engineering:'B.E./B.Tech.',professional:'Other professional degree',undergraduate:'Other undergraduate degree',diploma:'Diploma/ITI',postgraduate:'Postgraduate/PhD',school:'School',government:'Government',aided:'Government-aided',private:'Private/self-financing',other:'Other',yes:'Yes',no:'No','':'Not sure / prefer not to say'},
        ta:{engineering:'B.E./B.Tech.',professional:'பிற தொழில்முறை பட்டப்படிப்பு',undergraduate:'பிற பட்டப்படிப்பு',diploma:'பட்டயம்/ITI',postgraduate:'முதுகலை/PhD',school:'பள்ளி',government:'அரசு',aided:'அரசு உதவிபெறும்',private:'தனியார்/சுயநிதி',other:'மற்றவை',yes:'ஆம்',no:'இல்லை','':'தெரியவில்லை / சொல்ல விரும்பவில்லை'},
        hi:{engineering:'B.E./B.Tech.',professional:'अन्य व्यावसायिक डिग्री',undergraduate:'अन्य स्नातक',diploma:'डिप्लोमा/ITI',postgraduate:'परास्नातक/PhD',school:'स्कूल',government:'सरकारी',aided:'सरकारी सहायता प्राप्त',private:'निजी/स्ववित्तपोषित',other:'अन्य',yes:'हाँ',no:'नहीं','':'पता नहीं / नहीं बताना'}
    }[lang];
    ['course','institution','firstgraduate','govtschool','familyland','counselling','siblingconcession','parentincome',...Object.keys(bcLabels),...Object.keys(jobLabels)].forEach(id=>{
        for(const option of document.getElementById('input-'+id)?.options || []) {
            const schoolChoices={
                en:{yes:'Government schools (all classes 6–12)',aided_tamil:'Government-aided schools, Tamil medium (all classes 6–12)',no:'Other school history'},
                ta:{yes:'அரசுப் பள்ளி (6–12 முழுவதும்)',aided_tamil:'அரசு உதவிபெறும் தமிழ்வழிப் பள்ளி (6–12 முழுவதும்)',no:'பிற பள்ளிப் படிப்பு'},
                hi:{yes:'सरकारी स्कूल (पूरी कक्षा 6–12)',aided_tamil:'सरकारी सहायता प्राप्त तमिल माध्यम स्कूल (पूरी कक्षा 6–12)',no:'अन्य स्कूली शिक्षा'}
            };
            if(id==='bccoursetrack'&&Object.hasOwn(bcChoices,option.value))option.textContent=bcChoices[option.value][lang];
            else if(id==='govtschool'&&Object.hasOwn(schoolChoices[lang],option.value))option.textContent=schoolChoices[lang][option.value];
            else if(Object.hasOwn(choiceLabels,option.value))option.textContent=choiceLabels[option.value];
        }
    });
    for (const option of document.getElementById('input-occupation')?.options || []) {
        if (option.value) option.textContent = getOccupationLabel(normalizeOccupation(option.value), lang);
    }
    for (const option of document.getElementById('input-state')?.options || []) {
        if (option.value) option.textContent = getProfileStateLabel(option.value, lang);
    }
    const choose=({en:'Choose...',ta:'தேர்வு செய்யுங்கள்',hi:'चुनें'})[lang]||'Choose...';
    for (const field of ['gender','occupation','state','residence']) {
        const blank=document.getElementById('input-'+field)?.querySelector('option[value=""]');
        if(blank)blank.textContent=choose;
    }
    for (const field of ['name', 'age', 'gender', 'occupation', 'state', 'income', 'residence']) {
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
function startVoiceInput(fieldType, followUp = false) {
    cancelProfileSubmissionForEdit();
    if (activeVoiceCapture) { cancelVoiceCapture(); return; }
    if (!fieldType) return;
    const field = document.getElementById('input-' + fieldType);
    const status = document.getElementById('voice-status');
    if (!field || !status) return;
    status.classList.remove('hidden');
    captureVoice({
        onTranscript: transcript => {
            const parsed = parseUserInput(transcript, currentLang);
            let value;
            if (fieldType === 'name') {
                value = extractProfileName(transcript, {bare:true});
            } else if (fieldType === 'age') {
                value = parsed.age;
            } else if (fieldType === 'gender') {
                value = parsed.gender;
            } else if (fieldType === 'income') {
                value = parseAnnualFamilyIncome(transcript, {bare:true});
            } else if (fieldType === 'residence') {
                value = parseResidence(transcript, {bare:true});
            } else if (fieldType === 'state') {
                const key = normalizeEligibilityState(parsed.state || (/^(?:up|mp)$/i.test(transcript.trim()) ? extractStateFromSpeech(transcript) : transcript));
                value = [...field.options].find(option => key && normalizeEligibilityState(option.value) === key)?.value;
            } else if (fieldType === 'occupation') {
                const spoken = transcript.trim().replace(/[.!?।]$/u,'').toLowerCase();
                const key = normalizeOccupation(parsed.occupation || (/^(?:other|மற்றவை|பிற தொழில்|अन्य)$/u.test(spoken) ? 'other' : spoken));
                value = [...field.options].find(option => key && normalizeOccupation(option.value) === key)?.value;
            }
            if (value !== null && value !== undefined && value !== '') {
                field.value = value;
                if (fieldType === 'occupation' || fieldType === 'state') updateConditionalFields();
                if (!document.getElementById('ai-detected-card')?.classList.contains('hidden')) {
                    refreshVoiceReview(followUp);
                }
                if (followUp) {
                    if (missingVoiceFields().length) promptMissingVoiceField();
                    else speakText(({en:'Thank you. Please review and confirm your details.',ta:'நன்றி. உங்கள் விவரங்களை சரிபார்த்து உறுதிப்படுத்துங்கள்.',hi:'धन्यवाद। अपनी जानकारी जाँचकर पुष्टि करें।'})[currentLang], currentLang);
                }
            } else {
                showToast('🎤', voiceMessage('field'));
                if (followUp) {
                    const retry = ({en:'I did not recognize that detail. Please say it again or type it.',ta:'இந்த விவரம் புரியவில்லை. மீண்டும் சொல்லுங்கள் அல்லது டைப் செய்யுங்கள்.',hi:'यह जानकारी समझ नहीं आई। फिर से बोलें या टाइप करें।'})[currentLang];
                    speakText(retry, currentLang, () => promptMissingVoiceField(false));
                }
            }
        },
        onFailure: reason => {
            showToast('🎤', voiceMessage(reason));
            if (followUp && reason === 'retry') {
                speakText(voiceMessage(reason), currentLang, () => promptMissingVoiceField(false));
            }
        },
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

// Deduplicate only the focus+click pair from one interaction, never later taps.
let lastGuidanceFocus = null;
function cancelProfileSubmissionForEdit() {
    if (currentPage === 2 && analysisTimers.size) {
        cancelPendingAnalysis();
        showToast('✎', ({
            en:'Details changed. Please review and analyze again.',
            ta:'விவரங்கள் மாறிவிட்டன. சரிபார்த்து மீண்டும் பகுப்பாய்வு செய்யுங்கள்.',
            hi:'जानकारी बदल गई है। जाँचकर फिर से विश्लेषण करें।'
        })[currentLang]);
    }
}

function initVoiceGuidanceForInputFields() {
    const inputFields = [
        { id: 'input-name', key: 'voiceGuidanceName' },
        { id: 'input-age', key: 'voiceGuidanceAge' },
        { id: 'input-gender', key: 'voiceGuidanceGender' },
        { id: 'input-occupation', key: 'voiceGuidanceOccupation' },
        { id: 'input-state', key: 'voiceGuidanceState' },
        { id: 'input-income', key: 'label-income' },
        { id: 'input-district', key: 'label-district' },
        { id: 'input-residence', key: 'label-residence' },
        { id: 'input-course', key: 'label-course' },
        { id: 'input-institution', key: 'label-institution' },
        { id: 'input-year', key: 'label-year' },
        { id: 'input-firstgraduate', key: 'label-firstgraduate' },
        { id: 'input-govtschool', key: 'label-govtschool' },
        { id: 'input-familyland', key: 'label-familyland' }
    ];
    for (const field of document.querySelectorAll('.job-detail select')) inputFields.push({id:field.id,key:'label-'+field.id.replace('input-','')});
    const form = document.getElementById('applicant-form');
    // A typed correction always wins over a still-pending speech result.
    // Cancel a queued submission too: the edited form needs fresh consent.
    const manualCorrection = () => {
        cancelVoiceCapture();
        cancelProfileSubmissionForEdit();
        stopSpeech();
    };
    form?.addEventListener('input', manualCorrection);
    form?.addEventListener('change', () => {
        manualCorrection();
        if (!document.getElementById('ai-detected-card')?.classList.contains('hidden')) {
            refreshVoiceReview(false);
        }
    });
    inputFields.forEach(field => {
        const element = document.getElementById(field.id);
        if (!element) return;
        element.addEventListener('focus', () => {
            lastGuidanceFocus = {key:field.key, time:performance.now()};
            triggerVoiceInstruction(field.key, currentLang);
        });
        element.addEventListener('click', () => {
            const sameInteraction = lastGuidanceFocus?.key === field.key && performance.now() - lastGuidanceFocus.time < 400;
            lastGuidanceFocus = null;
            if (!sameInteraction) triggerVoiceInstruction(field.key, currentLang);
        });
    });
}
function triggerVoiceInstruction(fieldKey, selectedLanguage) {
    const voiceText = fieldKey.startsWith('label-') ? document.getElementById(fieldKey)?.textContent : t(fieldKey, selectedLanguage);
    if (voiceText && voiceText !== fieldKey) speakText(voiceText, selectedLanguage);
}
function resetVoiceGuidanceState() { lastGuidanceFocus = null; }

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
        clearHeardTranscript();
    }
    return originalNavigateToPage.apply(this, arguments);
};
