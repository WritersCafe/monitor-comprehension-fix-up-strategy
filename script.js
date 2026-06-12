const content = {
  en: {
    ui: {
      eyebrow: "WritersCafe208 Presents",
      appTitle: "Reading Rescue Station",
      subtitle: "When understanding breaks down, choose a fix-up strategy.",
      tapNote: "Click a strategy.",
      coachLabel: "Ms. Direct says...",
      tryNow: "Try it now",
      selectionTip: "Highlight any sentence, then click “Read Selected.”",
      videoTitle: "Ms. Direct Video",
      langButton: "Español",
      readButton: "🔊 Read Selected",
      stopButton: "Stop",
      videoButton: "▶ Ms. Direct Video",
      noSelection: "Select the text you want me to read first.",
      btnReread: "Re-read",
      btnQuestions: "Ask Questions",
      btnParaphrase: "Paraphrase",
      btnAnnotate: "Annotate",
      btnBackground: "Connect",
      btnEvidence: "Find Evidence",
      btnContext: "Context Clues",
      btnFeatures: "Notice Features"
    },
    strategies: {
      reread: { title: "Re-read a Portion", message: "When meaning breaks down, strong readers go back. Re-read slowly and pay attention to words, punctuation, and details you may have missed.", try: "Re-read the last paragraph. What detail makes more sense the second time?" },
      questions: { title: "Ask Questions", message: "Questions are clues that your brain is still working. Ask what feels confusing, surprising, or unfinished.", try: "Write one question that begins with who, what, why, or how." },
      paraphrase: { title: "Paraphrase & Summarize", message: "Put the text into your own words. If you can explain it simply, you are rebuilding understanding.", try: "Retell this section in one clear sentence." },
      annotate: { title: "Annotate Your Thinking", message: "Annotations make invisible thinking visible. Mark what matters, write questions, and note connections.", try: "Add one margin note: I noticed…, I wonder…, or This matters because…" },
      background: { title: "Use Background Knowledge", message: "Connect the text to something you already know. Prior knowledge can help unlock meaning.", try: "What does this remind you of from life, another text, or something you learned before?" },
      evidence: { title: "Search for Evidence", message: "Do not guess—investigate. Go back to the text and find the words or details that support your thinking.", try: "Highlight one sentence that proves or supports your idea." },
      context: { title: "Use Context Clues", message: "When a word is unfamiliar, look around it. The sentence, examples, and nearby ideas can help you infer meaning.", try: "Circle the unknown word. What clues around it help you figure it out?" },
      features: { title: "Notice Significant Features", message: "Pay attention to what stands out: repeated words, important images, character changes, conflicts, and big ideas.", try: "Name one feature that seems important and explain why it matters." }
    }
  },
  es: {
    ui: {
      eyebrow: "WritersCafe208 presenta",
      appTitle: "Estación de Rescate de Lectura",
      subtitle: "Cuando se rompe la comprensión, escoge una estrategia de reparación.",
      tapNote: "Haz clic en una estrategia.",
      coachLabel: "Ms. Direct dice...",
      tryNow: "Inténtalo ahora",
      selectionTip: "Resalta una oración y luego haz clic en “Leer selección.”",
      videoTitle: "Video de Ms. Direct",
      langButton: "English",
      readButton: "🔊 Leer selección",
      stopButton: "Detener",
      videoButton: "▶ Video de Ms. Direct",
      noSelection: "Primero selecciona el texto que quieres que lea.",
      btnReread: "Releer",
      btnQuestions: "Hacer preguntas",
      btnParaphrase: "Parafrasear",
      btnAnnotate: "Anotar",
      btnBackground: "Conectar",
      btnEvidence: "Buscar evidencia",
      btnContext: "Pistas de contexto",
      btnFeatures: "Notar detalles"
    },
    strategies: {
      reread: { title: "Releer una parte", message: "Cuando se rompe el significado, los buenos lectores regresan. Relee despacio y presta atención a palabras, puntuación y detalles que tal vez no viste.", try: "Relee el último párrafo. ¿Qué detalle entiendes mejor la segunda vez?" },
      questions: { title: "Hacer preguntas", message: "Las preguntas son pistas de que tu cerebro sigue trabajando. Pregunta qué parece confuso, sorprendente o incompleto.", try: "Escribe una pregunta que empiece con quién, qué, por qué o cómo." },
      paraphrase: { title: "Parafrasear y resumir", message: "Pon el texto en tus propias palabras. Si puedes explicarlo de forma sencilla, estás reconstruyendo la comprensión.", try: "Cuenta esta sección en una oración clara." },
      annotate: { title: "Anotar tu pensamiento", message: "Las anotaciones hacen visible el pensamiento invisible. Marca lo importante, escribe preguntas y nota conexiones.", try: "Agrega una nota al margen: Noté…, Me pregunto…, o Esto importa porque…" },
      background: { title: "Usar conocimiento previo", message: "Conecta el texto con algo que ya sabes. Tu conocimiento previo puede ayudarte a desbloquear el significado.", try: "¿A qué te recuerda esto de tu vida, otro texto o algo que aprendiste antes?" },
      evidence: { title: "Buscar evidencia", message: "No adivines: investiga. Regresa al texto y encuentra las palabras o detalles que apoyan tu idea.", try: "Resalta una oración que pruebe o apoye tu idea." },
      context: { title: "Usar pistas de contexto", message: "Cuando una palabra no es familiar, mira alrededor. La oración, los ejemplos y las ideas cercanas pueden ayudarte a inferir el significado.", try: "Encierra la palabra desconocida. ¿Qué pistas alrededor te ayudan a entenderla?" },
      features: { title: "Notar detalles importantes", message: "Presta atención a lo que sobresale: palabras repetidas, imágenes importantes, cambios de personaje, conflictos e ideas grandes.", try: "Nombra un detalle que parece importante y explica por qué importa." }
    }
  }
};

let currentLang = "en";
let currentKey = null;
const panel = document.getElementById('panel');
const scrim = document.getElementById('scrim');
const title = document.getElementById('panelTitle');
const message = document.getElementById('panelMessage');
const tryText = document.getElementById('panelTry');
const langToggle = document.getElementById('langToggle');
const readSelectedBtn = document.getElementById('readSelectedBtn');
const stopAudioBtn = document.getElementById('stopAudioBtn');
const videoBtn = document.getElementById('videoBtn');
const videoModal = document.getElementById('videoModal');
const videoCloseBtn = document.getElementById('videoCloseBtn');
const introVideo = document.getElementById('introVideo');
const panelLangToggle = document.getElementById('panelLangToggle');
const panelReadSelectedBtn = document.getElementById('panelReadSelectedBtn');
const panelStopAudioBtn = document.getElementById('panelStopAudioBtn');

function applyLanguage(){
  const ui = content[currentLang].ui;
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if(ui[key]) el.textContent = ui[key];
  });
  langToggle.textContent = ui.langButton;
  readSelectedBtn.textContent = ui.readButton;
  stopAudioBtn.textContent = ui.stopButton;
  videoBtn.textContent = ui.videoButton;
  if(panelLangToggle) panelLangToggle.textContent = ui.langButton;
  if(panelReadSelectedBtn) panelReadSelectedBtn.textContent = ui.readButton;
  if(panelStopAudioBtn) panelStopAudioBtn.textContent = ui.stopButton;
  if(currentKey) populatePanel(currentKey);
}

function populatePanel(key){
  const data = content[currentLang].strategies[key];
  title.textContent = data.title;
  message.textContent = data.message;
  tryText.textContent = data.try;
}
function openPanel(key){
  currentKey = key;
  populatePanel(key);
  panel.classList.add('open');
  scrim.classList.add('open');
  panel.setAttribute('aria-hidden','false');
}
function closePanel(){
  panel.classList.remove('open');
  scrim.classList.remove('open');
  panel.setAttribute('aria-hidden','true');
}
function openVideo(){
  videoModal.classList.add('open');
  scrim.classList.add('open');
  videoModal.setAttribute('aria-hidden','false');
}
function closeVideo(){
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden','true');
  // YouTube iframe is embedded; no local MP4 pause needed.
  if(!panel.classList.contains('open')) scrim.classList.remove('open');
}
function readSelectedText(){
  const selected = window.getSelection().toString().trim();
  if(!selected){
    alert(content[currentLang].ui.noSelection);
    return;
  }
  if(!('speechSynthesis' in window)){
    alert('Text-to-speech is not available in this browser.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(selected);
  utterance.lang = currentLang === 'es' ? 'es-US' : 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

document.querySelectorAll('.strategy').forEach(btn => btn.addEventListener('click', () => openPanel(btn.dataset.key)));
document.getElementById('closeBtn').addEventListener('click', closePanel);
scrim.addEventListener('click', () => { closePanel(); closeVideo(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ closePanel(); closeVideo(); }});
function toggleLanguage(){ currentLang = currentLang === 'en' ? 'es' : 'en'; applyLanguage(); }
langToggle.addEventListener('click', toggleLanguage);
readSelectedBtn.addEventListener('click', readSelectedText);
if(panelReadSelectedBtn) panelReadSelectedBtn.addEventListener('click', readSelectedText);
stopAudioBtn.addEventListener('click', () => { if('speechSynthesis' in window) window.speechSynthesis.cancel(); });
if(panelStopAudioBtn) panelStopAudioBtn.addEventListener('click', () => { if('speechSynthesis' in window) window.speechSynthesis.cancel(); });
if(panelLangToggle) panelLangToggle.addEventListener('click', toggleLanguage);
videoBtn.addEventListener('click', openVideo);
videoCloseBtn.addEventListener('click', closeVideo);
applyLanguage();
