import type { WordEntry } from '../types';

// facile: mots concrets du quotidien -> associations très prévisibles (peu de points si tout le monde matche)
// moyen: mots courants avec plusieurs angles possibles
// difficile: concepts abstraits / émotionnels -> associations plus personnelles
// expert: notions rares ou très abstraites -> matcher dessus vaut gros

export const WORD_BANK: WordEntry[] = [
  // --- facile ---
  { word: 'Plage', difficulty: 'facile', category: 'quotidien' },
  { word: 'Pizza', difficulty: 'facile', category: 'nourriture' },
  { word: 'Noël', difficulty: 'facile', category: 'fêtes' },
  { word: 'Chat', difficulty: 'facile', category: 'animaux' },
  { word: 'Anniversaire', difficulty: 'facile', category: 'fêtes' },
  { word: 'Piscine', difficulty: 'facile', category: 'quotidien' },
  { word: 'Café', difficulty: 'facile', category: 'nourriture' },
  { word: 'Neige', difficulty: 'facile', category: 'nature' },
  { word: 'Vacances', difficulty: 'facile', category: 'quotidien' },
  { word: 'Barbecue', difficulty: 'facile', category: 'nourriture' },
  { word: 'Football', difficulty: 'facile', category: 'sport' },
  { word: 'École', difficulty: 'facile', category: 'quotidien' },
  { word: 'Pluie', difficulty: 'facile', category: 'nature' },
  { word: 'Chocolat', difficulty: 'facile', category: 'nourriture' },
  { word: 'Mariage', difficulty: 'facile', category: 'fêtes' },
  { word: 'Cinéma', difficulty: 'facile', category: 'culture' },
  { word: 'Téléphone', difficulty: 'facile', category: 'technologie' },
  { word: 'Chien', difficulty: 'facile', category: 'animaux' },
  { word: 'Été', difficulty: 'facile', category: 'nature' },
  { word: 'Bébé', difficulty: 'facile', category: 'quotidien' },
  { word: 'Voiture', difficulty: 'facile', category: 'quotidien' },
  { word: 'Montagne', difficulty: 'facile', category: 'nature' },
  { word: 'Sommeil', difficulty: 'facile', category: 'quotidien' },
  { word: 'Fête', difficulty: 'facile', category: 'fêtes' },
  { word: 'Camping', difficulty: 'facile', category: 'quotidien' },

  // --- moyen ---
  { word: 'Voyage', difficulty: 'moyen', category: 'aventure' },
  { word: 'Amitié', difficulty: 'moyen', category: 'émotions' },
  { word: 'Argent', difficulty: 'moyen', category: 'société' },
  { word: 'Travail', difficulty: 'moyen', category: 'société' },
  { word: 'Souvenir', difficulty: 'moyen', category: 'temps' },
  { word: 'Enfance', difficulty: 'moyen', category: 'temps' },
  { word: 'Réussite', difficulty: 'moyen', category: 'société' },
  { word: 'Confiance', difficulty: 'moyen', category: 'émotions' },
  { word: 'Patience', difficulty: 'moyen', category: 'émotions' },
  { word: 'Aventure', difficulty: 'moyen', category: 'aventure' },
  { word: 'Curiosité', difficulty: 'moyen', category: 'émotions' },
  { word: 'Habitude', difficulty: 'moyen', category: 'quotidien' },
  { word: 'Routine', difficulty: 'moyen', category: 'quotidien' },
  { word: 'Changement', difficulty: 'moyen', category: 'société' },
  { word: 'Rêve', difficulty: 'moyen', category: 'émotions' },
  { word: 'Écran', difficulty: 'moyen', category: 'technologie' },
  { word: 'Réseaux sociaux', difficulty: 'moyen', category: 'technologie' },
  { word: 'Nature', difficulty: 'moyen', category: 'nature' },
  { word: 'Solitude', difficulty: 'moyen', category: 'émotions' },
  { word: 'Créativité', difficulty: 'moyen', category: 'art' },
  { word: 'Motivation', difficulty: 'moyen', category: 'émotions' },
  { word: 'Équilibre', difficulty: 'moyen', category: 'abstrait' },
  { word: 'Racines', difficulty: 'moyen', category: 'abstrait' },
  { word: 'Musique', difficulty: 'moyen', category: 'art' },
  { word: 'Distance', difficulty: 'moyen', category: 'abstrait' },

  // --- difficile ---
  { word: 'Liberté', difficulty: 'difficile', category: 'philosophie' },
  { word: 'Nostalgie', difficulty: 'difficile', category: 'émotions' },
  { word: 'Identité', difficulty: 'difficile', category: 'philosophie' },
  { word: 'Authenticité', difficulty: 'difficile', category: 'philosophie' },
  { word: 'Vulnérabilité', difficulty: 'difficile', category: 'émotions' },
  { word: 'Impermanence', difficulty: 'difficile', category: 'philosophie' },
  { word: 'Absurde', difficulty: 'difficile', category: 'philosophie' },
  { word: 'Vide', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Chaos', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Harmonie', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Résilience', difficulty: 'difficile', category: 'émotions' },
  { word: 'Mélancolie', difficulty: 'difficile', category: 'émotions' },
  { word: 'Innocence', difficulty: 'difficile', category: 'émotions' },
  { word: 'Éphémère', difficulty: 'difficile', category: 'temps' },
  { word: 'Incertitude', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Vertige', difficulty: 'difficile', category: 'émotions' },
  { word: 'Renaissance', difficulty: 'difficile', category: 'temps' },
  { word: 'Illusion', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Instinct', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Frontière', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Dérive', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Empreinte', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Écho', difficulty: 'difficile', category: 'abstrait' },
  { word: 'Origine', difficulty: 'difficile', category: 'philosophie' },
  { word: 'Métamorphose', difficulty: 'difficile', category: 'abstrait' },

  // --- expert ---
  { word: 'Entropie', difficulty: 'expert', category: 'science' },
  { word: 'Symbiose', difficulty: 'expert', category: 'science' },
  { word: 'Palimpseste', difficulty: 'expert', category: 'art' },
  { word: 'Éther', difficulty: 'expert', category: 'abstrait' },
  { word: 'Anachronisme', difficulty: 'expert', category: 'temps' },
  { word: 'Catharsis', difficulty: 'expert', category: 'philosophie' },
  { word: 'Épiphanie', difficulty: 'expert', category: 'philosophie' },
  { word: 'Antinomie', difficulty: 'expert', category: 'philosophie' },
  { word: 'Diaspora', difficulty: 'expert', category: 'société' },
  { word: 'Liminal', difficulty: 'expert', category: 'abstrait' },
  { word: 'Sublime', difficulty: 'expert', category: 'art' },
  { word: 'Dissonance', difficulty: 'expert', category: 'art' },
  { word: 'Transcendance', difficulty: 'expert', category: 'philosophie' },
  { word: 'Utopie', difficulty: 'expert', category: 'philosophie' },
  { word: 'Paradoxe', difficulty: 'expert', category: 'philosophie' },
  { word: 'Éternité', difficulty: 'expert', category: 'temps' },
  { word: 'Abysse', difficulty: 'expert', category: 'nature' },
  { word: 'Genèse', difficulty: 'expert', category: 'temps' },
  { word: 'Équinoxe', difficulty: 'expert', category: 'nature' },
  { word: 'Mirage', difficulty: 'expert', category: 'abstrait' },
  { word: 'Périphérie', difficulty: 'expert', category: 'abstrait' },
  { word: 'Latence', difficulty: 'expert', category: 'science' },
  { word: 'Interstice', difficulty: 'expert', category: 'abstrait' },
  { word: 'Cristallisation', difficulty: 'expert', category: 'science' },
  { word: 'Réminiscence', difficulty: 'expert', category: 'temps' },
];

export function pickWord(usedWords: string[], allowed: WordEntry['difficulty'][]): WordEntry {
  const pool = WORD_BANK.filter(
    (w) => allowed.includes(w.difficulty) && !usedWords.includes(w.word)
  );
  const fallback = WORD_BANK.filter((w) => allowed.includes(w.difficulty));
  const source = pool.length > 0 ? pool : fallback;
  return source[Math.floor(Math.random() * source.length)];
}
