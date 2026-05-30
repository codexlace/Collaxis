const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const planets = {
  sun: {
    name: "Sun",
    glyph: "☉",
    function: "identity, vitality, selfhood, life direction",
    hunger: "to feel alive and self-authored",
    question: "What wants to become visible?",
    light: "confidence, purpose, creative presence",
    shadow: "ego fixation, over-identification, performance pressure",
    poetic: "the inner lantern deciding where to shine"
  },
  moon: {
    name: "Moon",
    glyph: "☽",
    function: "emotional needs, memory, instinct, safety",
    hunger: "to feel safe enough to be real",
    question: "What does this person need to feel emotionally held?",
    light: "care, intuition, emotional intelligence",
    shadow: "reactivity, dependency, mood flooding",
    poetic: "the inner weather system"
  },
  mercury: {
    name: "Mercury",
    glyph: "☿",
    function: "thought, language, perception, learning",
    hunger: "to name, understand, translate, and exchange",
    question: "How does the mind gather and deliver meaning?",
    light: "curiosity, adaptability, verbal skill",
    shadow: "overthinking, trickery, nervous scattering",
    poetic: "the quick silver messenger"
  },
  venus: {
    name: "Venus",
    glyph: "♀",
    function: "love, beauty, desire, values, attraction",
    hunger: "to connect with what feels worthwhile",
    question: "What does this person value, desire, and soften toward?",
    light: "charm, harmony, pleasure, aesthetic intelligence",
    shadow: "people-pleasing, vanity, avoidance of conflict",
    poetic: "the velvet compass of desire"
  },
  mars: {
    name: "Mars",
    glyph: "♂",
    function: "drive, anger, action, courage, pursuit",
    hunger: "to act, claim, defend, and move",
    question: "How does this person pursue what they want?",
    light: "bravery, stamina, decisiveness",
    shadow: "impatience, aggression, needless combat",
    poetic: "the red engine beneath the ribs"
  },
  jupiter: {
    name: "Jupiter",
    glyph: "♃",
    function: "growth, belief, wisdom, abundance, meaning",
    hunger: "to expand into a larger story",
    question: "Where does faith, luck, or excess grow?",
    light: "generosity, optimism, teaching, vision",
    shadow: "overpromise, indulgence, moral inflation",
    poetic: "the wide gate of possibility"
  },
  saturn: {
    name: "Saturn",
    glyph: "♄",
    function: "limits, discipline, responsibility, mastery",
    hunger: "to build something real and durable",
    question: "Where does life ask for maturity and structure?",
    light: "endurance, wisdom, boundaries, accountability",
    shadow: "fear, rigidity, shame, delay",
    poetic: "the old stone gatekeeper"
  },
  uranus: {
    name: "Uranus",
    glyph: "♅",
    function: "freedom, disruption, awakening, invention",
    hunger: "to break stale patterns",
    question: "Where does originality demand liberation?",
    light: "innovation, authenticity, radical insight",
    shadow: "detachment, chaos, rebellion without roots",
    poetic: "the lightning key"
  },
  neptune: {
    name: "Neptune",
    glyph: "♆",
    function: "dreams, spirituality, imagination, dissolution",
    hunger: "to merge with mystery and meaning",
    question: "Where does the boundary blur?",
    light: "compassion, artistry, spiritual sensitivity",
    shadow: "confusion, escapism, idealization",
    poetic: "the fog-lit ocean of longing"
  },
  pluto: {
    name: "Pluto",
    glyph: "♇",
    function: "power, transformation, obsession, deep truth",
    hunger: "to shed false skins and reclaim power",
    question: "Where does intensity force transformation?",
    light: "depth, resilience, psychological x-ray vision",
    shadow: "control, compulsion, fear of vulnerability",
    poetic: "the underworld furnace"
  }
};

const signs = {
  aries: {
    name: "Aries",
    glyph: "♈",
    style: "direct, urgent, instinctive, brave",
    element: "Fire",
    modality: "Cardinal",
    light: "courage, freshness, self-starting energy",
    shadow: "impatience, combativeness, impulsiveness",
    poetic: "the first spark striking the dark"
  },
  taurus: {
    name: "Taurus",
    glyph: "♉",
    style: "steady, sensual, patient, embodied",
    element: "Earth",
    modality: "Fixed",
    light: "stability, devotion, craft, grounded pleasure",
    shadow: "stubbornness, possessiveness, resistance to change",
    poetic: "a garden learning to keep its own rhythm"
  },
  gemini: {
    name: "Gemini",
    glyph: "♊",
    style: "curious, verbal, quick, multi-threaded",
    element: "Air",
    modality: "Mutable",
    light: "wit, learning, flexibility, connection",
    shadow: "scattering, restlessness, surface-skimming",
    poetic: "two silver birds trading secrets"
  },
  cancer: {
    name: "Cancer",
    glyph: "♋",
    style: "protective, feeling-led, nostalgic, receptive",
    element: "Water",
    modality: "Cardinal",
    light: "nurture, memory, emotional loyalty",
    shadow: "defensiveness, clinging, indirectness",
    poetic: "a shell holding moonwater"
  },
  leo: {
    name: "Leo",
    glyph: "♌",
    style: "expressive, warm, dramatic, proud",
    element: "Fire",
    modality: "Fixed",
    light: "creative radiance, generosity, heart",
    shadow: "pride, attention hunger, theatrical insecurity",
    poetic: "a crown lit from the inside"
  },
  virgo: {
    name: "Virgo",
    glyph: "♍",
    style: "precise, improving, analytical, useful",
    element: "Earth",
    modality: "Mutable",
    light: "discernment, skill, humility, healing craft",
    shadow: "perfectionism, worry, harsh self-editing",
    poetic: "a needle threading order through chaos"
  },
  libra: {
    name: "Libra",
    glyph: "♎",
    style: "relational, aesthetic, diplomatic, balanced",
    element: "Air",
    modality: "Cardinal",
    light: "grace, fairness, beauty, social intelligence",
    shadow: "indecision, appeasement, image management",
    poetic: "a mirror framed in rose-gold law"
  },
  scorpio: {
    name: "Scorpio",
    glyph: "♏",
    style: "intense, private, penetrating, transformative",
    element: "Water",
    modality: "Fixed",
    light: "depth, loyalty, emotional courage",
    shadow: "suspicion, control, emotional extremity",
    poetic: "a locked door with a pulse behind it"
  },
  sagittarius: {
    name: "Sagittarius",
    glyph: "♐",
    style: "expansive, blunt, searching, philosophical",
    element: "Fire",
    modality: "Mutable",
    light: "wisdom, humor, adventure, honest vision",
    shadow: "recklessness, exaggeration, preaching",
    poetic: "an arrow fired toward meaning"
  },
  capricorn: {
    name: "Capricorn",
    glyph: "♑",
    style: "disciplined, strategic, reserved, ambitious",
    element: "Earth",
    modality: "Cardinal",
    light: "mastery, responsibility, patience, authority",
    shadow: "coldness, pessimism, status anxiety",
    poetic: "a mountain wearing time as armor"
  },
  aquarius: {
    name: "Aquarius",
    glyph: "♒",
    style: "unusual, cerebral, future-facing, detached",
    element: "Air",
    modality: "Fixed",
    light: "originality, reform, friendship, systems vision",
    shadow: "aloofness, contrarianism, emotional distance",
    poetic: "a signal from tomorrow"
  },
  pisces: {
    name: "Pisces",
    glyph: "♓",
    style: "imaginative, porous, compassionate, mystical",
    element: "Water",
    modality: "Mutable",
    light: "empathy, artistry, surrender, spiritual perception",
    shadow: "escapism, confusion, martyrdom",
    poetic: "a dream dissolving into the sea"
  }
};

const houses = {
  first: {
    name: "1st House",
    domain: "identity, body, first impressions, self-presentation",
    question: "How does this energy enter the room?",
    light: "presence, self-definition, embodiment",
    shadow: "self-consciousness, projection, over-identification",
    poetic: "the front door of the self"
  },
  second: {
    name: "2nd House",
    domain: "money, values, self-worth, possessions, stability",
    question: "What does this energy need to feel secure?",
    light: "resourcefulness, grounded value, self-trust",
    shadow: "scarcity fear, attachment, worth confusion",
    poetic: "the velvet vault of value"
  },
  third: {
    name: "3rd House",
    domain: "communication, learning, siblings, daily mind",
    question: "How does this energy speak, learn, and notice?",
    light: "curiosity, language, connection",
    shadow: "mental noise, gossip, scattered attention",
    poetic: "the little bridge between thoughts"
  },
  fourth: {
    name: "4th House",
    domain: "home, roots, family, privacy, emotional foundations",
    question: "Where does this energy live underneath the surface?",
    light: "belonging, inner safety, ancestral wisdom",
    shadow: "family scripts, retreat, emotional regression",
    poetic: "the cellar where the moon keeps records"
  },
  fifth: {
    name: "5th House",
    domain: "creativity, romance, play, joy, self-expression",
    question: "How does this energy create and delight?",
    light: "playfulness, artistry, confidence",
    shadow: "drama, validation hunger, creative fear",
    poetic: "the theater of the heart"
  },
  sixth: {
    name: "6th House",
    domain: "work, routines, health, service, skill-building",
    question: "How does this energy become useful in daily life?",
    light: "practice, refinement, care, technique",
    shadow: "overwork, criticism, anxious maintenance",
    poetic: "the workbench of becoming"
  },
  seventh: {
    name: "7th House",
    domain: "partnerships, mirrors, contracts, one-to-one bonds",
    question: "How does this energy meet the other?",
    light: "collaboration, intimacy, mutuality",
    shadow: "projection, dependency, conflict avoidance",
    poetic: "the mirror with another heartbeat"
  },
  eighth: {
    name: "8th House",
    domain: "intimacy, shared resources, grief, power, transformation",
    question: "Where does this energy cross a threshold?",
    light: "trust, depth, regeneration",
    shadow: "control, fear, entanglement",
    poetic: "the locked chamber of transformation"
  },
  ninth: {
    name: "9th House",
    domain: "belief, travel, higher learning, philosophy, meaning",
    question: "How does this energy seek a larger horizon?",
    light: "wisdom, exploration, faith",
    shadow: "dogma, restlessness, moral superiority",
    poetic: "the far road under a wild sky"
  },
  tenth: {
    name: "10th House",
    domain: "career, visibility, reputation, legacy, public role",
    question: "Where does this energy seek recognition?",
    light: "purpose, mastery, contribution",
    shadow: "pressure, image fixation, ambition anxiety",
    poetic: "the mountain seen by everyone"
  },
  eleventh: {
    name: "11th House",
    domain: "friendships, networks, hopes, communities, future visions",
    question: "How does this energy belong to something larger?",
    light: "community, ideals, innovation",
    shadow: "detachment, social performance, alienation",
    poetic: "the constellation of chosen futures"
  },
  twelfth: {
    name: "12th House",
    domain: "the unconscious, solitude, dreams, hidden patterns, spiritual release",
    question: "Where does this energy become invisible or sacred?",
    light: "surrender, compassion, imagination",
    shadow: "avoidance, self-undoing, secrecy",
    poetic: "the room behind the dream"
  }
};

const toneIntros = {
  balanced: "Read this as a layered placement: practical enough to use, symbolic enough to feel alive.",
  gentle: "Approach this placement softly. Its patterns may need patience before they become clear.",
  psychological: "Look for the inner mechanism: the need, defense, desire, and repeated emotional script.",
  mythic: "Treat this placement as a tiny myth inside the chart, a character with a task and a threshold.",
  practical: "Translate this into behavior, choices, habits, relationships, and visible life patterns.",
  shadow: "Focus on distortion without doom. The shadow is information wearing a dramatic coat.",
  romantic: "Let beauty, longing, attraction, and inner atmosphere lead the reading.",
  beginner: "Keep the formula simple: planet is the action, sign is the style, house is the life area."
};



const aspectData = {
  conjunction: {
    name: "Conjunction",
    angle: "0°",
    coreDynamic: "Fusion, amplification, blending, and shared identity between two planetary functions.",
    beginnerMeaning: "A conjunction means two planets are working in the same room. Their meanings blend together and become hard to separate.",
    lightExpression: "Strong focus, natural intensity, unified motivation, and a powerful sense that these two parts of the psyche belong together.",
    shadowExpression: "Over-identification, lack of perspective, one planet overwhelming the other, or difficulty telling the two needs apart.",
    growthLesson: "Learn to recognize both planetary voices inside the fusion so neither one gets swallowed.",
    relationshipMetaphor: "Two people speaking into the same microphone: powerful, loud, and intimate, but they may need to take turns.",
    interpretationQuestion: "How do these two planetary functions merge, intensify, or define each other?",
    commonMistake: "Assuming conjunctions are automatically easy or positive; they are strong first, and the quality depends on awareness and context."
  },
  opposition: {
    name: "Opposition",
    angle: "180°",
    coreDynamic: "Polarity, mirroring, tension, projection, and the need to integrate two opposing functions.",
    beginnerMeaning: "An opposition means two planets face each other across the chart. They may feel separate at first, but they are trying to teach balance.",
    lightExpression: "Perspective, relational awareness, productive contrast, self-understanding through others, and the ability to hold complexity.",
    shadowExpression: "Projection, inner tug-of-war, swinging between extremes, or feeling like one side must win.",
    growthLesson: "Stop choosing one planet against the other; build a bridge where both can speak.",
    relationshipMetaphor: "Two people sitting across a table, each holding a truth the other needs.",
    interpretationQuestion: "What two needs are asking to be balanced instead of treated as enemies?",
    commonMistake: "Reading oppositions as permanent conflict rather than a polarity that can become wisdom, awareness, and integration."
  },
  square: {
    name: "Square",
    angle: "90°",
    coreDynamic: "Friction, pressure, activation, challenge, and forced growth between two planetary functions.",
    beginnerMeaning: "A square means two planets push against each other. This can feel frustrating, but it often creates movement, skill, and strength.",
    lightExpression: "Motivation, resilience, productive tension, problem-solving, courage, and the ability to grow through effort.",
    shadowExpression: "Stress loops, defensiveness, internal conflict, impatience, or repeating the same reaction until it becomes conscious.",
    growthLesson: "Use friction as information. The square does not ask for perfection; it asks for practice.",
    relationshipMetaphor: "Two gears grinding until they learn how to turn the same machine.",
    interpretationQuestion: "Where does tension between these functions create pressure to act, learn, or mature?",
    commonMistake: "Treating squares as bad news instead of recognizing them as dynamic growth engines."
  },
  trine: {
    name: "Trine",
    angle: "120°",
    coreDynamic: "Flow, ease, natural support, talent, and instinctive harmony between two planetary functions.",
    beginnerMeaning: "A trine means two planets understand each other easily. Their energies tend to cooperate without much force.",
    lightExpression: "Natural ability, confidence, grace, emotional ease, creative flow, and supportive inner rhythm.",
    shadowExpression: "Complacency, underuse of talent, passivity, or assuming ease means no effort is needed.",
    growthLesson: "Use the gift consciously instead of letting it stay automatic or invisible.",
    relationshipMetaphor: "Two musicians who already know the same song and can harmonize without rehearsal.",
    interpretationQuestion: "What comes naturally here, and how can this person use it with intention?",
    commonMistake: "Assuming trines always produce visible success; they show ease, but ease still needs engagement."
  },
  sextile: {
    name: "Sextile",
    angle: "60°",
    coreDynamic: "Opportunity, cooperation, skill-building, friendly exchange, and usable support between two planetary functions.",
    beginnerMeaning: "A sextile means two planets can help each other, especially when the person chooses to work with the opportunity.",
    lightExpression: "Practical talent, curiosity, flexibility, creative problem-solving, and growth through small intentional choices.",
    shadowExpression: "Missed opportunities, scattered interest, or waiting for potential to activate itself.",
    growthLesson: "Say yes to the opening. Sextiles become stronger through participation.",
    relationshipMetaphor: "Two neighbors with useful tools who become more powerful when they actually collaborate.",
    interpretationQuestion: "What opportunity appears when these two planetary functions cooperate?",
    commonMistake: "Reading sextiles as automatic gifts instead of available skills that need activation."
  },
  quincunx: {
    name: "Quincunx",
    angle: "150°",
    coreDynamic: "Adjustment, awkwardness, mismatch, adaptation, and the need to reconcile functions that do not naturally understand each other.",
    beginnerMeaning: "A quincunx means two planets have trouble finding a shared language. They are not enemies, but they require adjustment.",
    lightExpression: "Adaptability, subtle awareness, creative problem-solving, humility, and the ability to refine patterns over time.",
    shadowExpression: "Irritation, confusion, overcompensation, feeling out of sync, or trying to force two different needs into one shape.",
    growthLesson: "Do not force harmony. Create a custom adjustment that lets both needs exist without pretending they are the same.",
    relationshipMetaphor: "Two artists sharing a studio with completely different tools, schedules, and instincts.",
    interpretationQuestion: "What needs subtle adjustment because these two functions operate by different rules?",
    commonMistake: "Ignoring the quincunx because it is less familiar, even though it often describes important patterns of adjustment and discomfort."
  }
};

const aspectTones = {
  clear: {
    label: "Clear Teacher",
    opening: "This aspect describes how two planetary functions relate.",
    readingStyle: "plain, beginner-friendly, direct"
  },
  poetic: {
    label: "Poetic Teacher",
    opening: "This aspect is a relationship between two inner forces.",
    readingStyle: "symbolic, elegant, emotionally vivid"
  },
  psychological: {
    label: "Psychological Teacher",
    opening: "This aspect shows a psychological pattern between two needs or drives.",
    readingStyle: "reflective, nuanced, growth-focused"
  },
  practical: {
    label: "Practical Teacher",
    opening: "This aspect helps explain how two parts of the chart can work in real life.",
    readingStyle: "usable, grounded, behavior-focused"
  }
};

function cleanSentence(text = "") {
  return text
    .trim()
    .replace(/\.$/, "")
    .replace(/^to\s+/i, "");
}

function lowerFirst(text = "") {
  if (!text) return "";
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function randomDifferentKey(source, avoidKey) {
  const keys = Object.keys(source).filter(key => key !== avoidKey);
  return keys[Math.floor(Math.random() * keys.length)];
}

function interpretAspect(planetAKey, planetBKey, aspectKey, toneKey = "clear") {
  const planetA = planets?.[planetAKey];
  const planetB = planets?.[planetBKey];
  const aspect = aspectData?.[aspectKey];
  const tone = aspectTones?.[toneKey] || aspectTones.clear;

  if (!planetA) {
    return {
      error: true,
      message: `Planet A key "${planetAKey}" was not found.`
    };
  }

  if (!planetB) {
    return {
      error: true,
      message: `Planet B key "${planetBKey}" was not found.`
    };
  }

  if (!aspect) {
    return {
      error: true,
      message: `Aspect key "${aspectKey}" was not found.`
    };
  }

  const planetAWants = planetA.hunger || planetA.function;
  const planetBWants = planetB.hunger || planetB.function;

  const planetAFunction = cleanSentence(planetA.function).toLowerCase();
  const planetBFunction = cleanSentence(planetB.function).toLowerCase();
  const aspectDynamic = cleanSentence(aspect.coreDynamic).toLowerCase();

  const oneSentenceReading = `${planetA.name} ${aspect.name} ${planetB.name} describes ${planetAFunction} entering a ${aspect.name.toLowerCase()} relationship with ${planetBFunction}, creating a pattern of ${aspectDynamic}.`;

  const practiceQuestion = `How can ${planetA.name}'s need to ${cleanSentence(planetAWants).toLowerCase()} work with ${planetB.name}'s need to ${cleanSentence(planetBWants).toLowerCase()} without turning the aspect into a fixed outcome?`;

  return {
    title: `${planetA.glyph || ""} ${planetA.name} ${aspect.name} ${planetB.glyph || ""} ${planetB.name}`,
    tone: tone.label,
    aspectName: aspect.name,
    angle: aspect.angle,

    planetA: {
      name: planetA.name,
      glyph: planetA.glyph,
      wants: planetAWants,
      function: planetA.function
    },

    planetB: {
      name: planetB.name,
      glyph: planetB.glyph,
      wants: planetBWants,
      function: planetB.function
    },

    aspectDynamic: aspect.coreDynamic,
    beginnerMeaning: aspect.beginnerMeaning,
    gift: aspect.lightExpression,
    shadow: aspect.shadowExpression,
    growth: aspect.growthLesson,
    relationshipMetaphor: aspect.relationshipMetaphor,
    interpretationQuestion: aspect.interpretationQuestion,
    commonMistake: aspect.commonMistake,
    oneSentenceReading,
    practiceQuestion,

    teachingText: `${tone.opening} ${planetA.name} brings ${planetAFunction}. ${planetB.name} brings ${planetBFunction}. Through the ${aspect.name.toLowerCase()}, these functions relate through ${aspectDynamic}. The gift is ${lowerFirst(cleanSentence(aspect.lightExpression))}. The shadow is ${lowerFirst(cleanSentence(aspect.shadowExpression))}. The growth lesson is: ${aspect.growthLesson}`
  };
}

function renderAspectReading(data) {
  const target = $("#aspectCard");

  if (data.error) {
    target.innerHTML = `
      <div class="layer">
        <h4>Aspect Error</h4>
        <p>${data.message}</p>
      </div>
    `;
    return;
  }

  target.innerHTML = `
    <div class="reading-title">
      <div>
        <p class="eyebrow">${data.aspectName} · ${data.angle} · ${data.tone}</p>
        <h3>${data.title}</h3>
      </div>

      <button class="ghost-btn save-aspect-reading" type="button">
        Save Aspect
      </button>
    </div>

    <div class="chips">
      <span class="chip">${data.planetA.name}: ${data.planetA.function}</span>
      <span class="chip">${data.planetB.name}: ${data.planetB.function}</span>
      <span class="chip">${data.aspectDynamic}</span>
    </div>

    <div class="layer-grid" style="margin-top:16px;">
      ${layer("Beginner Meaning", data.beginnerMeaning)}
      ${layer("Planet A Wants", `${data.planetA.name} wants ${data.planetA.wants}`)}
      ${layer("Planet B Wants", `${data.planetB.name} wants ${data.planetB.wants}`)}
      ${layer("Aspect Dynamic", data.aspectDynamic)}
      ${layer("Gift", data.gift)}
      ${layer("Shadow", data.shadow)}
      ${layer("Growth Lesson", data.growth)}
      ${layer("Relationship Metaphor", data.relationshipMetaphor)}
      ${layer("One-Sentence Reading", data.oneSentenceReading)}
      ${layer("Practice Question", data.practiceQuestion)}
      ${layer("Common Mistake", data.commonMistake)}
      ${layer("Teaching Text", data.teachingText)}
    </div>
  `;

  $(".save-aspect-reading", target).addEventListener("click", () => {
    saveJournal({
      type: "Aspect",
      title: data.title,
      body: `${data.teachingText}

Gift: ${data.gift}

Shadow: ${data.shadow}

Growth: ${data.growth}

Practice: ${data.practiceQuestion}`
    });
  });
}

const motionStates = {
  direct: {
    label: "Direct",
    chip: "Direct motion",
    meaning: "The planet expresses more straightforwardly. Its function tends to move outward with less internal delay.",
    nuance: "Read this as the planet doing its usual job with clearer external expression.",
    shadow: "The challenge is usually not hiddenness, but over-identifying with the planet's default behavior.",
    practice: "Ask: How does this planet act when it is allowed to move plainly?"
  },
  rx: {
    label: "Retrograde / RX",
    chip: "RX introspection",
    meaning: "The planet turns inward. Its function may feel private, revised, delayed, self-questioning, or unusually internalized.",
    nuance: "Read RX as a spiral rather than a broken wire: the person may revisit this planetary theme many times until it becomes self-owned.",
    shadow: "The distortion can show as second-guessing, inhibition, delayed confidence, or feeling out of sync with ordinary expectations.",
    practice: "Ask: Where does this person need to reclaim the planet from inside rather than performing it normally?"
  },
  stationRx: {
    label: "Stationed RX",
    chip: "Stationed retrograde",
    meaning: "The planet is intensified at the turning point into retrograde. Its symbolism may feel loud, fated, concentrated, or impossible to ignore.",
    nuance: "This is not just inward motion. It is the threshold where the planet stops and turns inward, making its lesson feel highly charged.",
    shadow: "The person may feel stuck on this theme until they learn to witness it instead of forcing it forward.",
    practice: "Ask: What life theme keeps pausing here, demanding deeper review?"
  },
  stationDirect: {
    label: "Stationed Direct",
    chip: "Stationed direct",
    meaning: "The planet is intensified at the turning point back into direct motion. Something internal is preparing to become visible.",
    nuance: "Read this as a release point: a private process slowly finding external direction, voice, or momentum.",
    shadow: "The person may swing between hesitation and sudden urgency, especially when this planet's topic is activated.",
    practice: "Ask: What inner lesson is ready to become an outer choice?"
  },
  preShadow: {
    label: "Pre-Shadow",
    chip: "Pre-shadow phase",
    meaning: "The planet is entering territory it will later review. The theme may appear before the person understands why it matters.",
    nuance: "Read this as foreshadowing: the chart topic begins dropping clues, repeating symbols, or subtle unease.",
    shadow: "The person may ignore early signals and only recognize the pattern after repetition.",
    practice: "Ask: What small clue appears before the bigger lesson arrives?"
  },
  postShadow: {
    label: "Post-Shadow",
    chip: "Post-shadow phase",
    meaning: "The planet is moving through territory already reviewed. The person may be integrating, repairing, or testing what was learned.",
    nuance: "Read this as aftermath and embodiment: the lesson is no longer theoretical, but it still needs practice.",
    shadow: "The person may think the lesson is complete before the new behavior is stable.",
    practice: "Ask: How does this person prove they have actually changed the pattern?"
  }
};

const state = {
  currentPractice: null
};

function optionize(select, source) {
  select.innerHTML = Object.entries(source)
    .map(([key, item]) => `<option value="${key}">${item.glyph ? item.glyph + " " : ""}${item.name}</option>`)
    .join("");
}

function populateControls() {
  optionize($("#planetSelect"), planets);
  optionize($("#signSelect"), signs);
  optionize($("#houseSelect"), houses);
  optionize($("#aspectPlanetA"), planets);
  optionize($("#aspectPlanetB"), planets);

  $$(".weavePlanet").forEach(s => optionize(s, planets));
  $$(".weaveSign").forEach(s => optionize(s, signs));
  $$(".weaveHouse").forEach(s => optionize(s, houses));

  $(".weavePlanet:nth-of-type(1)");
}

function getPlacement() {
  return {
    planetKey: $("#planetSelect").value,
    signKey: $("#signSelect").value,
    houseKey: $("#houseSelect").value,
    motionKey: $("#motionSelect").value,
    tone: $("#toneSelect").value
  };
}

function interpretPlacement(planetKey, signKey, houseKey, tone = "balanced", motionKey = "direct") {
  const planet = planets[planetKey];
  const sign = signs[signKey];
  const house = houses[houseKey];
  const motion = motionStates[motionKey] || motionStates.direct;

  const motionTitle = motionKey === "direct" ? "" : ` · ${motion.label}`;

  return {
    title: `${planet.glyph} ${planet.name} in ${sign.glyph} ${sign.name} in the ${house.name}${motionTitle}`,
    chips: [planet.function, `${sign.element} · ${sign.modality}`, house.domain, motion.chip],
    literal: `${planet.name} describes ${planet.function}. In ${sign.name}, it expresses through a ${sign.style} style. In the ${house.name}, this becomes visible through ${house.domain}.`,
    formula: `${planet.name} asks: “${planet.question}” ${sign.name} answers through ${sign.style}. The ${house.name} places the whole pattern in ${house.domain}.`,
    emotional: `Emotionally, this can feel like ${planet.hunger}, but filtered through ${sign.name}'s ${sign.style} rhythm. The person may experience this most strongly around ${house.domain}.`,
    motion: `${motion.label}: ${motion.meaning} ${motion.nuance}`,
    gift: `The gift is ${planet.light}, strengthened by ${sign.light}, and given a life stage through ${house.light}.`,
    shadow: `The distortion may appear as ${planet.shadow}, colored by ${sign.shadow}, especially when the ${house.name} themes become pressured: ${house.shadow}. Motion note: ${motion.shadow}`,
    growth: `The growth path is to let ${planet.name} mature through ${sign.name}: less automatic reaction, more conscious expression. Practice this through the ${house.name} topics of ${house.domain}. ${motion.practice}`,
    poetic: `${planet.poetic} moves like ${sign.poetic} through ${house.poetic}.`,
    lens: toneIntros[tone]
  };
}

function renderReading(data, target = $("#interpretationCard"), saveable = true) {
  target.innerHTML = `
    <div class="reading-title">
      <div>
        <p class="eyebrow">Generated Reading</p>
        <h3>${data.title}</h3>
      </div>
      ${saveable ? `<button class="ghost-btn save-reading" type="button">Save Reading</button>` : ""}
    </div>

    <div class="chips">
      ${data.chips.map(chip => `<span class="chip">${chip}</span>`).join("")}
    </div>

    <div class="layer-grid" style="margin-top:16px;">
      ${layer("Tone Lens", data.lens)}
      ${layer("Literal Layer", data.literal)}
      ${layer("Interpretation Formula", data.formula)}
      ${layer("Emotional Layer", data.emotional)}
      ${layer("Motion / RX Layer", data.motion || "Direct motion: the planet expresses in a clearer outward stream.")}
      ${layer("Gift Layer", data.gift)}
      ${layer("Shadow Layer", data.shadow)}
      ${layer("Growth Path", data.growth)}
      ${layer("Poetic Thread", data.poetic)}
    </div>
  `;

  const saveBtn = $(".save-reading", target);
  if (saveBtn) {
    saveBtn.addEventListener("click", () => saveJournal({
      type: "Reading",
      title: data.title,
      body: `${data.literal}\n\n${data.emotional}\n\nGift: ${data.gift}\n\nShadow: ${data.shadow}\n\nGrowth: ${data.growth}\n\nPoetic: ${data.poetic}`
    }));
  }
}

function layer(title, text) {
  return `<section class="layer"><h4>${title}</h4><p>${text}</p></section>`;
}

function renderSymbols(kind = "planets") {
  const source = kind === "planets" ? planets : kind === "signs" ? signs : houses;
  $("#symbolCards").innerHTML = Object.entries(source).map(([key, item]) => {
    if (kind === "planets") {
      return `
        <article class="symbol-card">
          <h3>${item.glyph} ${item.name}</h3>
          <p><strong>Function:</strong> ${item.function}</p>
          <p><strong>Hunger:</strong> ${item.hunger}</p>
          <p><strong>Question:</strong> ${item.question}</p>
          <p><strong>Light:</strong> ${item.light}</p>
          <p><strong>Shadow:</strong> ${item.shadow}</p>
          <p><strong>Poetic key:</strong> ${item.poetic}</p>
        </article>
      `;
    }

    if (kind === "signs") {
      return `
        <article class="symbol-card">
          <h3>${item.glyph} ${item.name}</h3>
          <p><strong>Style:</strong> ${item.style}</p>
          <p><strong>Element:</strong> ${item.element}</p>
          <p><strong>Modality:</strong> ${item.modality}</p>
          <p><strong>Light:</strong> ${item.light}</p>
          <p><strong>Shadow:</strong> ${item.shadow}</p>
          <p><strong>Poetic key:</strong> ${item.poetic}</p>
        </article>
      `;
    }

    return `
      <article class="symbol-card">
        <h3>${item.name}</h3>
        <p><strong>Domain:</strong> ${item.domain}</p>
        <p><strong>Question:</strong> ${item.question}</p>
        <p><strong>Light:</strong> ${item.light}</p>
        <p><strong>Shadow:</strong> ${item.shadow}</p>
        <p><strong>Poetic key:</strong> ${item.poetic}</p>
      </article>
    `;
  }).join("");
}

function randomKey(obj) {
  const keys = Object.keys(obj);
  return keys[Math.floor(Math.random() * keys.length)];
}

function newPractice() {
  const planetKey = randomKey(planets);
  const signKey = randomKey(signs);
  const houseKey = randomKey(houses);
  const motionKey = ["direct", "rx", "stationRx", "stationDirect", "preShadow", "postShadow"][Math.floor(Math.random() * 6)];
  state.currentPractice = { planetKey, signKey, houseKey, motionKey };
  const p = planets[planetKey];
  const s = signs[signKey];
  const h = houses[houseKey];
  const m = motionStates[motionKey];

  $("#practicePrompt").textContent = `Interpret ${p.name} in ${s.name} in the ${h.name} — ${m.label}.`;
  $("#practiceText").value = "";
  $("#practiceScaffold").classList.add("hidden");
  $("#practiceScaffold").innerHTML = "";
}

function revealPractice() {
  if (!state.currentPractice) newPractice();
  const { planetKey, signKey, houseKey, motionKey } = state.currentPractice;
  const p = planets[planetKey];
  const s = signs[signKey];
  const h = houses[houseKey];
  const m = motionStates[motionKey];
  const reading = interpretPlacement(planetKey, signKey, houseKey, "beginner", motionKey);

  $("#practiceScaffold").innerHTML = `
    <div class="layer-grid">
      ${layer("Symbol Scaffold", `${p.name} = ${p.function}. ${s.name} = ${s.style}. ${h.name} = ${h.domain}. Motion = ${m.label}.`)}
      ${layer("One Sentence Model", reading.literal)}
      ${layer("Motion Hint", reading.motion)}
      ${layer("Nuance Hint", `Ask how ${p.hunger} behaves when it must move through ${s.name}'s ${s.style} style inside ${h.domain}, while ${m.label.toLowerCase()} changes the timing or direction of expression.`)}
      ${layer("Common Mistake", `Do not read RX or stations as simply bad. Motion describes pacing, visibility, revision, pressure, or integration.`)}
    </div>
  `;
  $("#practiceScaffold").classList.remove("hidden");
}

function weavePattern() {
  const builders = $$(".mini-builder").map(builder => ({
    planetKey: $(".weavePlanet", builder).value,
    signKey: $(".weaveSign", builder).value,
    houseKey: $(".weaveHouse", builder).value,
    motionKey: $(".weaveMotion", builder).value
  }));

  const readings = builders.map(b => interpretPlacement(b.planetKey, b.signKey, b.houseKey, "balanced", b.motionKey));
  const planetFunctions = builders.map(b => planets[b.planetKey].function).join("; ");
  const signStyles = builders.map(b => signs[b.signKey].style).join("; ");
  const houseDomains = builders.map(b => houses[b.houseKey].domain).join("; ");
  const motionPatterns = builders.map(b => motionStates[b.motionKey].label).join("; ");

  const title = "Three-Thread Chart Pattern";
  const data = {
    title,
    chips: readings.map(r => r.title),
    lens: "A chart pattern is not a pile of meanings. It is a repeating atmosphere formed by several symbols pulling on the same inner weather.",
    literal: `This weave combines functions of ${planetFunctions}. These functions move through styles of ${signStyles}, land in life areas connected to ${houseDomains}, and move through motion states of ${motionPatterns}.`,
    formula: readings.map((r, i) => `Thread ${i + 1}: ${r.formula}`).join(" "),
    emotional: `Look for the emotional rhythm between these placements. Are they all asking for safety, visibility, freedom, depth, or mastery? The motion states show whether the pattern moves outward, turns inward, pauses, reviews, or integrates.`,
    motion: `Motion pattern: ${motionPatterns}. Direct placements tend to externalize; RX placements revise inwardly; stations intensify; shadow phases show foreshadowing or integration.`,
    gift: `The gift comes from letting each placement keep its own job: one may show the need, one may show the style, and one may show the arena where the pattern becomes visible.`,
    shadow: `The shadow appears when one thread tries to do every job. Watch for overcompensation, contradiction, avoidance, or repeating the same problem in different costumes.`,
    growth: `Interpret the pattern by moving from separate meanings into relationship: compare the planet functions, contrast the sign styles, then ask where the houses repeat a life theme.`,
    poetic: "Three symbols cross the loom. One brings the question, one brings the weather, one brings the room."
  };

  renderReading(data, $("#weaveResult"), true);
}

function saveJournal(entry) {
  const journal = JSON.parse(localStorage.getItem("collaxisJournal") || "[]");
  journal.unshift({
    id: crypto.randomUUID(),
    date: new Date().toLocaleString(),
    ...entry
  });
  localStorage.setItem("collaxisJournal", JSON.stringify(journal));
  renderJournal();
  toast("Saved to your journal.");
}

function renderJournal() {
  const journal = JSON.parse(localStorage.getItem("collaxisJournal") || "[]");
  $("#journalList").innerHTML = journal.length ? journal.map(item => `
    <article class="journal-card">
      <p class="eyebrow">${item.type} · ${item.date}</p>
      <h3>${item.title}</h3>
      <p>${item.body.replaceAll("\n", "<br>")}</p>
      <button class="ghost-btn delete-entry" data-id="${item.id}" type="button">Remove</button>
    </article>
  `).join("") : `<article class="journal-card"><h3>No saved relics yet.</h3><p>Your readings and practice attempts will appear here.</p></article>`;

  $$(".delete-entry").forEach(btn => {
    btn.addEventListener("click", () => {
      const filtered = journal.filter(item => item.id !== btn.dataset.id);
      localStorage.setItem("collaxisJournal", JSON.stringify(filtered));
      renderJournal();
    });
  });
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2100);
}

async function askOracle() {
  const key = $("#apiKeyInput").value.trim() || localStorage.getItem("collaxisOpenRouterKey");
  const model = $("#modelInput").value.trim();
  const question = $("#oracleQuestion").value.trim();

  if (!key) return toast("Add an OpenRouter key first.");
  if (!model) return toast("Add a model name first.");
  if (!question) return toast("Ask the Oracle something first.");

  $("#oracleAnswer").textContent = "Consulting the symbolic fog...";

  const systemPrompt = `You are Collaxis, an astrology interpretation tutor. Teach nuanced interpretation by separating planet function, sign style, house arena, planet motion such as Direct/RX/Stationed RX/Stationed Direct/Pre-Shadow/Post-Shadow if mentioned, aspect dynamics if mentioned, shadow, gift, growth, and one practice question. Be beautiful but clear. Do not make absolute predictions.`;

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json",
        "HTTP-Referer": location.origin,
        "X-Title": "Collaxis Astrology PWA"
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question }
        ]
      })
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text);
    }

    const data = await res.json();
    $("#oracleAnswer").textContent = data.choices?.[0]?.message?.content || "No answer returned.";
  } catch (err) {
    $("#oracleAnswer").textContent = `Oracle error:\n${err.message}`;
  }
}

function bindEvents() {
  $$(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".tab").forEach(t => t.classList.remove("active"));
      $$(".panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      $(`#${tab.dataset.tab}`).classList.add("active");
    });
  });

  $("#generateBtn").addEventListener("click", () => {
    const { planetKey, signKey, houseKey, motionKey, tone } = getPlacement();
    renderReading(interpretPlacement(planetKey, signKey, houseKey, tone, motionKey));
  });

  $("#surpriseBtn").addEventListener("click", () => {
    $("#planetSelect").value = randomKey(planets);
    $("#signSelect").value = randomKey(signs);
    $("#houseSelect").value = randomKey(houses);
    $("#motionSelect").value = ["direct", "rx", "stationRx", "stationDirect", "preShadow", "postShadow"][Math.floor(Math.random() * 6)];
    $("#toneSelect").value = ["balanced", "gentle", "psychological", "mythic", "practical", "shadow", "romantic", "beginner"][Math.floor(Math.random() * 8)];
    $("#generateBtn").click();
  });

  $$(".symbol-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".symbol-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSymbols(btn.dataset.kind);
    });
  });

  $("#newPracticeBtn").addEventListener("click", newPractice);
  $("#revealPracticeBtn").addEventListener("click", revealPractice);
  $("#savePracticeBtn").addEventListener("click", () => {
    if (!state.currentPractice) return toast("Generate a practice prompt first.");
    const body = $("#practiceText").value.trim();
    if (!body) return toast("Write your attempt first.");
    const p = planets[state.currentPractice.planetKey];
    const s = signs[state.currentPractice.signKey];
    const h = houses[state.currentPractice.houseKey];
    saveJournal({
      type: "Practice",
      title: `${p.name} in ${s.name} in the ${h.name} — ${motionStates[state.currentPractice.motionKey].label}`,
      body
    });
  });


  $("#generateAspectBtn").addEventListener("click", () => {
    const reading = interpretAspect(
      $("#aspectPlanetA").value,
      $("#aspectPlanetB").value,
      $("#aspectSelect").value,
      $("#aspectToneSelect").value
    );

    renderAspectReading(reading);
  });

  $("#randomAspectBtn").addEventListener("click", () => {
    const planetAKey = randomKey(planets);
    const planetBKey = randomDifferentKey(planets, planetAKey);

    $("#aspectPlanetA").value = planetAKey;
    $("#aspectPlanetB").value = planetBKey;
    $("#aspectSelect").value = randomKey(aspectData);

    const toneKeys = Object.keys(aspectTones);
    $("#aspectToneSelect").value = toneKeys[Math.floor(Math.random() * toneKeys.length)];

    $("#generateAspectBtn").click();
  });

  $("#weaveBtn").addEventListener("click", weavePattern);

  $("#clearJournalBtn").addEventListener("click", () => {
    if (confirm("Clear all saved Collaxis journal entries?")) {
      localStorage.removeItem("collaxisJournal");
      renderJournal();
      toast("Journal cleared.");
    }
  });

  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "pearl" ? "velvet" : "pearl";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("collaxisTheme", next);
  });

  $("#saveKeyBtn").addEventListener("click", () => {
    const key = $("#apiKeyInput").value.trim();
    if (!key) return toast("Paste a key first.");
    localStorage.setItem("collaxisOpenRouterKey", key);
    toast("Key saved locally.");
  });

  $("#askOracleBtn").addEventListener("click", askOracle);
}

let deferredPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  $("#installBtn").classList.remove("hidden");
});

$("#installBtn").addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  $("#installBtn").classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js"));
}

function init() {
  document.documentElement.dataset.theme = localStorage.getItem("collaxisTheme") || "velvet";
  populateControls();
  bindEvents();
  renderSymbols("planets");
  newPractice();
  $("#generateBtn").click();
  renderJournal();

  const savedKey = localStorage.getItem("collaxisOpenRouterKey");
  if (savedKey) $("#apiKeyInput").value = savedKey;
}

init();
