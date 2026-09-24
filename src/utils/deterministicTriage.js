// Keyword-based fallback classifier.
// Used when Gemini AI is unavailable or rate-limited.
// Scans the user's raw text for keywords to guess category + urgency.

import { ACTION_STEPS_I18N } from './i18n.js';

const CATEGORY_KEYWORDS = {
  medical: ['heart attack', 'bleeding', 'unconscious', 'ambulance', 'chest pain', 'breathing', 'overdose', 'seizure', 'injured', 'injury'],
  police: ['robbery', 'robbed', 'theft', 'stolen', 'assault', 'attacked', 'knife', 'weapon', 'burglary', 'break in', 'threatening', 'threat'],
  fire: ['fire', 'burning', 'smoke', 'explosion', 'gas leak', 'caught fire'],
  women_helpline: ['eve teasing', 'molestation', 'women safety', 'catcalling', 'harassment at workplace'],
  child_abuse: ['child abuse', 'child labor', 'child trafficking', 'minor abuse', 'child safety', 'child missing', 'missing child', 'child'],
  cybercrime: ['hacked', 'phishing', 'otp', 'fraud', 'scam', 'upi', 'bank account', 'stolen money', 'credit card', 'online fraud', 'cyber'],
  domestic_violence: ['domestic violence', 'beaten', 'threatened by husband', 'threatened by wife', 'domestic abuse', 'stalking'],
  disaster: ['flood', 'earthquake', 'building collapse', 'landslide', 'cyclone', 'trapped'],
  anti_poison: ['poison', 'poisoning', 'snake bite', 'toxic', 'ingested chemical'],
  railway: ['train', 'railway', 'railway station', 'platform'],
  road_accident: ['car accident', 'bike accident', 'road accident', 'collision', 'hit and run', 'vehicle accident'],
  mental_health: ['suicide', 'suicidal', 'self harm', 'depression', 'mental health crisis'],
  senior_citizen: ['elderly abuse', 'senior citizen', 'old age abuse'],
  document_loss: ['passport', 'aadhaar', 'lost document', 'license lost', 'id card', 'certificate lost'],
  missing_person: ['missing person', 'went missing', 'kidnap', 'abduct', 'child missing', 'missing child', 'lost child', 'missing kid']
};

const CRITICAL_KEYWORDS = ['dying', 'unconscious', 'not breathing', 'severe bleeding', 'trapped', 'gun', 'weapon', 'life threat', 'suicide', 'suicidal'];
const HIGH_KEYWORDS = ['urgent', 'emergency', 'help now', 'immediately', 'injured', 'attacked'];

function detectCategory(text) {
  const lowerText = text.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      return category;
    }
  }
  return 'other';
}

function detectUrgency(text) {
  const lowerText = text.toLowerCase();
  if (CRITICAL_KEYWORDS.some(k => lowerText.includes(k))) return 'CRITICAL';
  if (HIGH_KEYWORDS.some(k => lowerText.includes(k))) return 'HIGH';
  if (lowerText.length > 0) return 'MEDIUM';
  return 'LOW';
}

function generateActionSteps(category, language = 'en') {
  const steps = ACTION_STEPS_I18N[language] || ACTION_STEPS_I18N['en'];
  return steps[category] || steps.other;
}

export function localFallbackParse(userNarrative, language = 'en') {
  const category = detectCategory(userNarrative);
  const urgencyScore = detectUrgency(userNarrative);
  const actionSteps = generateActionSteps(category, language);

  return {
    category,
    urgencyScore,
    extractedDetails: {
      suspectInfo: '',
      stolenAssets: '',
      victimStatus: ''
    },
    actionSteps
  };
}