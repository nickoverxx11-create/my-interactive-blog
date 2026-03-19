import nlp from 'compromise';
import topicLexicon from '../data/topicLexicon.json';

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function axisPoint(x, y, size = 340, pad = 34) {
  const chart = size - pad * 2;
  return {
    x: pad + (x / 10) * chart,
    y: size - pad - (y / 10) * chart,
  };
}

function stemToken(token) {
  if (token.length <= 3) {
    return token;
  }

  if (token.endsWith('ies') && token.length > 4) {
    return `${token.slice(0, -3)}y`;
  }
  if (token.endsWith('ing') && token.length > 5) {
    return token.slice(0, -3);
  }
  if (token.endsWith('ed') && token.length > 4) {
    return token.slice(0, -2);
  }
  if (token.endsWith('es') && token.length > 4) {
    return token.slice(0, -2);
  }
  if (token.endsWith('s') && token.length > 3) {
    return token.slice(0, -1);
  }
  return token;
}

function normalizeTopicTokens(text) {
  const normalized = nlp(text)
    .normalize({
      case: true,
      punctuation: true,
      whitespace: true,
      plurals: true,
      verbs: true,
    })
    .terms()
    .out('array');

  return normalized
    .map((term) => {
      const lowered = term.toLowerCase().replace(/[^a-z0-9+]/g, '');
      if (lowered === 'c++') {
        return 'cplusplus';
      }
      return stemToken(lowered);
    })
    .filter(Boolean);
}

export function sentenceToTechFoodScores(sentence) {
  const words = normalizeTopicTokens(sentence);
  let tech = 0;
  let food = 0;
  let hits = 0;
  const recognized = [];

  words.forEach((word) => {
    const mixedWeights = topicLexicon.mixed[word];
    const techWeight = mixedWeights?.technology ?? topicLexicon.technology[word] ?? 0;
    const foodWeight = mixedWeights?.food ?? topicLexicon.food[word] ?? 0;
    if (!techWeight && !foodWeight) {
      return;
    }
    hits += 1;
    recognized.push(word);
    tech += techWeight;
    food += foodWeight;
  });

  if (!hits) {
    return { tech: 0, food: 0, recognized: [] };
  }

  return { tech: tech / hits, food: food / hits, recognized };
}
