const synth = window.speechSynthesis;
let voices = [];

function findVoice(tokens){
  const english = voices.filter(v => /^en/i.test(v.lang || ''));
  for(const t of tokens){
    const found = english.find(v => (v.name + ' ' + v.lang).toLowerCase().includes(t.toLowerCase()));
    if(found) return found;
  }
  return english[0] || voices[0] || null;
}

function loadVoices(){
  voices = synth.getVoices();
  const voiceBtn = document.getElementById('voice-btn');
  if(voiceBtn){ voiceBtn.disabled = false; voiceBtn.textContent = 'Play Cedar sample'; }
}

loadVoices();
if(speechSynthesis.onvoiceschanged !== undefined) speechSynthesis.onvoiceschanged = loadVoices;

document.getElementById('voice-btn')?.addEventListener('click', function(){
  const utter = new SpeechSynthesisUtterance('Welcome to the French Quarter. Let us take this walk slowly and enjoy the layers of history, music, and architecture around us.');
  const voice = findVoice(['cedar','daniel','davis','google us english','alex']);
  if(voice) utter.voice = voice;
  utter.rate = 0.93; utter.pitch = 0.95;
  synth.speak(utter);
});

function playAudio(text){
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = findVoice(['cedar','daniel','davis','google us english','alex']);
  if(voice) utter.voice = voice;
  utter.rate = 0.93; utter.pitch = 0.95;
  synth.speak(utter);
}

if(document.getElementById('play-stop-btn')){
  document.getElementById('play-stop-btn').addEventListener('click', function(){
    playAudio(this.dataset.audio);
  });
}
