/* =============================================================================
   Dream Meaning Decoder — Knowledge Base
   -----------------------------------------------------------------------------
   A structured, embedded reference of dream symbolism drawn from Jungian
   archetypes, cross-cultural mythology, and common psychological associations.
   Each entry provides multiple contextual meanings, associated emotions, and a
   poetic phrase used by the interpretation generator to craft varied readings.

   Loaded as a plain global (window.DMDB) so the app works from file:// without
   a build step or module loader.
   ============================================================================= */
(function (global) {
  "use strict";

  const KNOWLEDGE_BASE = {
    /* ----------------------------- Nature ----------------------------- */
    water: {
      symbol: "water",
      category: "nature",
      keywords: ["water", "ocean", "sea", "river", "lake", "rain", "stream", "waves", "swim", "swimming", "flood", "tide", "pond", "pool", "puddle", "current", "ripple"],
      meanings: [
        "the vast unconscious, those depths where feeling gathers unseen",
        "the ever-moving current of your emotional life, renewing as it flows",
        "a great mirror of the inner world, calm or restless exactly as the heart"
      ],
      emotions: ["deep", "flowing", "overwhelming", "cleansing"],
      poetic: "the moving mirror of feeling"
    },
    fire: {
      symbol: "fire",
      category: "nature",
      keywords: ["fire", "flame", "flames", "burn", "burning", "blaze", "ember", "embers", "spark", "bonfire", "candle", "inferno"],
      meanings: [
        "transformation in its most vivid form, the old self alight and becoming ash",
        "a passion or anger that refuses to stay quiet in the dark",
        "purification, the burning-away of what no longer shelters you"
      ],
      emotions: ["intense", "consuming", "passionate", "dangerous"],
      poetic: "the bright forge of becoming"
    },
    moon: {
      symbol: "the moon",
      category: "nature",
      keywords: ["moon", "moonlight", "lunar", "crescent", "full moon", "new moon", "moonbeam"],
      meanings: [
        "the realm of intuition and the dreaming mind itself, silver light on hidden things",
        "cycles and return, what wanes will wax again",
        "the feminine principle, reflection, and the pull of the tides within"
      ],
      emotions: ["mysterious", "longing", "luminous", "reflective"],
      poetic: "silver lantern of the unseen"
    },
    sun: {
      symbol: "the sun",
      category: "nature",
      keywords: ["sun", "sunlight", "sunshine", "solar", "dawn", "sunrise", "sunlight"],
      meanings: [
        "consciousness itself, clarity breaking over what was dim",
        "vitality and the life-force that warms and grows",
        "the father-principle, illumination, and the courage to be seen"
      ],
      emotions: ["hopeful", "vital", "revealing", "warm"],
      poetic: "the eye of waking life"
    },
    forest: {
      symbol: "the forest",
      category: "nature",
      keywords: ["forest", "woods", "trees", "jungle", "woods", "thicket", "grove", "woodland"],
      meanings: [
        "the unexplored self, dense with the unknown and the fertile",
        "a passage through instinct and shadow toward deeper knowing",
        "the wild feminine, growth that follows its own quiet law"
      ],
      emotions: ["lost", "wondering", "hidden", "alive"],
      poetic: "the green labyrinth of the self"
    },
    mountain: {
      symbol: "the mountain",
      category: "nature",
      keywords: ["mountain", "mountains", "peak", "summit", "cliff", "hill", "ridge", "crag"],
      meanings: [
        "an ascent toward aspiration, a goal that asks for steady breath",
        "a vantage of perspective, the long view earned by climbing",
        "an obstacle of the spirit, immovable until you change your path"
      ],
      emotions: ["determined", "awe", "daunted", "elevated"],
      poetic: "the slow throne of ambition"
    },
    storm: {
      symbol: "the storm",
      category: "nature",
      keywords: ["storm", "thunder", "lightning", "tempest", "gale", "hurricane", "tornado", "downpour", "clap of thunder"],
      meanings: [
        "emotional upheaval breaking suddenly across the inner sky",
        "conflict gathering to a head, the charge before something shifts",
        "catharsis, the necessary fury that clears the air"
      ],
      emotions: ["fearful", "charged", "overwhelmed", "released"],
      poetic: "the quarrel of the inner sky"
    },
    sky: {
      symbol: "the sky",
      category: "nature",
      keywords: ["sky", "cloud", "clouds", "heavens", "firmament", "horizon"],
      meanings: [
        "the realm of possibility and the mind's own spaciousness",
        "the mood of the dream itself, read in cloud and color",
        "the threshold between earthbound life and something higher"
      ],
      emotions: ["open", "longing", "small", "free"],
      poetic: "the country of the possible"
    },
    wind: {
      symbol: "the wind",
      category: "nature",
      keywords: ["wind", "breeze", "gust", "gale", "gusty", "whirlwind", "draft"],
      meanings: [
        "the breath of change, invisible but felt in everything it moves",
        "spirit and inspiration, the unseen force that carries words and seeds",
        "restlessness, a dispersal of what you try to hold still"
      ],
      emotions: ["restless", "moved", "unsettled", "free"],
      poetic: "the invisible hand of change"
    },
    snow: {
      symbol: "snow",
      category: "nature",
      keywords: ["snow", "ice", "frost", "blizzard", "frozen", "icicle", "winter", "cold"],
      meanings: [
        "stillness and suspension, feeling held in a quiet hush",
        "emotional coldness or a frozen grief waiting to thaw",
        "a clean slate, the world made new beneath white forgetting"
      ],
      emotions: ["numb", "still", "lonely", "pure"],
      poetic: "the white pause of the heart"
    },
    tree: {
      symbol: "the tree",
      category: "nature",
      keywords: ["tree", "trees", "branch", "branches", "roots", "trunk", "oak", "willow", "blossom"],
      meanings: [
        "the self as a living whole, roots in the deep and arms to the light",
        "growth across time, rings of becoming you cannot rush",
        "ancestry and rootedness, the lineage that feeds you"
      ],
      emotions: ["grounded", "growing", "sheltered", "patient"],
      poetic: "the slow architecture of the soul"
    },
    rainbow: {
      symbol: "the rainbow",
      category: "nature",
      keywords: ["rainbow", "rainbows", "prism", "spectrum"],
      meanings: [
        "a covenant of hope after the rain, a bridge of promise",
        "the full spectrum of feeling held in a single arc",
        "transformation made visible, despair refracted into color"
      ],
      emotions: ["hopeful", "renewed", "wonder", "relief"],
      poetic: "the bridge the storm left behind"
    },
    night: {
      symbol: "the night",
      category: "nature",
      keywords: ["night", "midnight", "darkness", "dark", "dusk", "twilight", "nightfall"],
      meanings: [
        "the unknown and the unconscious, the field where dreams are sown",
        "a veil over something not yet ready to be seen",
        "rest, mystery, and the fertile dark from which the new day grows"
      ],
      emotions: ["mysterious", "afraid", "quiet", "hidden"],
      poetic: "the velvet seedbed of the self"
    },
    dawn: {
      symbol: "the dawn",
      category: "nature",
      keywords: ["dawn", "sunrise", "morning", "daybreak", "first light", "daylight"],
      meanings: [
        "a beginning, the first light of understanding after confusion",
        "hope renewed, the return of clarity and warmth",
        "a threshold between dreaming and waking life"
      ],
      emotions: ["hopeful", "awakened", "tender", "new"],
      poetic: "the soft edge of becoming"
    },
    garden: {
      symbol: "the garden",
      category: "nature",
      keywords: ["garden", "flowers", "flower", "bloom", "meadow", "field", "grass", "petals"],
      meanings: [
        "the cultivated soul, what you tend grows and what you neglect wilts",
        "innocence and paradise, a longing for a sweeter original place",
        "growth and care, the slow reward of attention"
      ],
      emotions: ["tender", "peaceful", "nostalgic", "nurturing"],
      poetic: "the tended ground of the heart"
    },

    /* ----------------------------- Animals ----------------------------- */
    cat: {
      symbol: "the cat",
      category: "animals",
      keywords: ["cat", "cats", "kitten", "kitty", "feline"],
      meanings: [
        "independence and the mystery of the self that walks its own path",
        "intuition sharpened, the senses that see in the dark",
        "comfort and the pleasure of solitude, curling close to warmth"
      ],
      emotions: ["curious", "aloof", "comforted", "independent"],
      poetic: "the small guardian of mystery"
    },
    dog: {
      symbol: "the dog",
      category: "animals",
      keywords: ["dog", "dogs", "puppy", "hound", "pup"],
      meanings: [
        "loyalty and unconditional love, the companion who never leaves",
        "instinct and protection, the faithful guardian of the heart",
        "a relationship of trust, perhaps one you are grieving or longing for"
      ],
      emotions: ["loyal", "grieving", "comforted", "trusting"],
      poetic: "the faithful echo of love"
    },
    bird: {
      symbol: "the bird",
      category: "animals",
      keywords: ["bird", "birds", "sparrow", "dove", "raven", "crow", "eagle", "robin", "feather", "wings"],
      meanings: [
        "the soul's longing to rise above the weight of earthbound life",
        "a message carried on the wind, freedom calling from afar",
        "thoughts taking flight, the mind released from its cage"
      ],
      emotions: ["free", "longing", "hopeful", "light"],
      poetic: "the messenger of the air"
    },
    snake: {
      symbol: "the snake",
      category: "animals",
      keywords: ["snake", "serpent", "snake", "viper", "python", "cobra"],
      meanings: [
        "transformation and renewal, the shedding of an old skin",
        "hidden fears or a tempting knowledge both dangerous and wise",
        "healing energy coiled at the base of the self, kundalini waking"
      ],
      emotions: ["fearful", "wary", "transformed", "fascinated"],
      poetic: "the wisdom that sheds its skin"
    },
    wolf: {
      symbol: "the wolf",
      category: "animals",
      keywords: ["wolf", "wolves", "werewolf"],
      meanings: [
        "the wild instinct within, untamed and loyal to its own kind",
        "a hunger or a fear that hunts at the edges of your life",
        "the pathfinder who finds their way by moonlight alone"
      ],
      emotions: ["wild", "hunted", "lonely", "fierce"],
      poetic: "the loner who knows the way"
    },
    horse: {
      symbol: "the horse",
      category: "animals",
      keywords: ["horse", "horses", "stallion", "mare", "pony", "foal"],
      meanings: [
        "vitality and the drive that carries you forward through life",
        "instinct and freedom, the power beneath you that you must learn to ride",
        "the body's own intelligence, strong and sensitive to the slightest cue"
      ],
      emotions: ["free", "powerful", "fearful", "alive"],
      poetic: "the thundering heart of drive"
    },
    spider: {
      symbol: "the spider",
      category: "animals",
      keywords: ["spider", "web", "cobweb", "spiderweb"],
      meanings: [
        "the patient weaver of your own fate, a destiny spun thread by thread",
        "a tangled situation or a feeling caught and unable to move",
        "creativity and the feminine, the maker who works in silence"
      ],
      emotions: ["trapped", "patient", "fearful", "woven"],
      poetic: "the quiet architect of fate"
    },
    fish: {
      symbol: "the fish",
      category: "animals",
      keywords: ["fish", "fishes", "goldfish", "whale", "dolphin"],
      meanings: [
        "insights surfacing from the deep unconscious into the light of day",
        "spiritual nourishment and the plenty hidden beneath the surface",
        "something slippery you are trying to grasp, a truth that evades the net"
      ],
      emotions: ["curious", "elusive", "nourished", "calm"],
      poetic: "the gleam beneath the surface"
    },
    butterfly: {
      symbol: "the butterfly",
      category: "animals",
      keywords: ["butterfly", "butterflies", "moth", "cocoon", "chrysalis"],
      meanings: [
        "metamorphosis, the self dissolving its old form to take wing",
        "the soul and its lightness, a beauty that arrives only after the dark waiting",
        "a transformation already underway, fragile and irrevocable"
      ],
      emotions: ["transformed", "fragile", "hopeful", "light"],
      poetic: "the soul taking wing"
    },
    owl: {
      symbol: "the owl",
      category: "animals",
      keywords: ["owl", "owls"],
      meanings: [
        "wisdom that sees clearly in the dark of not-knowing",
        "a messenger from the unseen, silent and deliberate",
        "the feminine knowing that hunts by intuition, not by sight"
      ],
      emotions: ["wise", "watchful", "mysterious", "still"],
      poetic: "the knowing eye of the dark"
    },
    deer: {
      symbol: "the deer",
      category: "animals",
      keywords: ["deer", "fawn", "doe", "stag", "elk"],
      meanings: [
        "gentleness and a vulnerability that must move softly through the world",
        "the heart's own timidity, alert and quick to flee",
        "a grace that survives by sensitivity rather than strength"
      ],
      emotions: ["gentle", "fearful", "tender", "alert"],
      poetic: "the trembling grace of the heart"
    },

    /* ----------------------------- Body ----------------------------- */
    eyes: {
      symbol: "the eyes",
      category: "body",
      keywords: ["eyes", "eye", "gaze", "stare", "looking", "sight", "blind", "vision"],
      meanings: [
        "how you see and are seen, the gaze that judges or loves",
        "insight and the fear of seeing a truth you have turned from",
        "vigilance or surveillance, the feeling of being watched"
      ],
      emotions: ["watched", "seen", "fearful", "aware"],
      poetic: "the lanterns of knowing"
    },
    hands: {
      symbol: "the hands",
      category: "body",
      keywords: ["hands", "hand", "fingers", "fist", "palm", "grip", "grasp", "touch"],
      meanings: [
        "agency and what you hold, make, or must let slip through your fingers",
        "connection and touch, the reaching toward another or the pulling away",
        "the capacity to shape your life, or a powerlessness when they cannot hold on"
      ],
      emotions: ["longing", "powerless", "holding", "reaching"],
      poetic: "the makers and the holders"
    },
    teeth: {
      symbol: "the teeth",
      category: "body",
      keywords: ["teeth", "tooth", "fangs", "falling out tooth", "rotting teeth"],
      meanings: [
        "a fear of loss, of power or appearance slipping away",
        "anxieties around speech, confidence, or being heard clearly",
        "a rite of passage, the shedding of an old self-image"
      ],
      emotions: ["anxious", "vulnerable", "embarrassed", "losing"],
      poetic: "the edge of confidence"
    },
    heart: {
      symbol: "the heart",
      category: "body",
      keywords: ["heart", "heartbeat", "chest", "pulse", "blood"],
      meanings: [
        "the emotional core, love and grief beating beneath the ribs",
        "vulnerability and the courage it takes to keep feeling",
        "the seat of your truest longing, calling for attention"
      ],
      emotions: ["loving", "grieving", "vulnerable", "yearning"],
      poetic: "the drum at the center of things"
    },
    feet: {
      symbol: "the feet",
      category: "body",
      keywords: ["feet", "foot", "barefoot", "legs", "walking", "steps", "toes"],
      meanings: [
        "your grounding and direction, the path you walk through life",
        "stability or its loss, the fear of losing your footing",
        "humility and contact with the real, the earth beneath you"
      ],
      emotions: ["grounded", "unsteady", "lost", "moving"],
      poetic: "the small negotiators with the earth"
    },
    hair: {
      symbol: "the hair",
      category: "body",
      keywords: ["hair", "locks", "tresses", "bald", "shaving", "cutting hair"],
      meanings: [
        "vitality and self-image, the strength you wear on the outside",
        "freedom or its loss, what is cut away in times of change",
        "the thread of personal power, sensitive and symbolic"
      ],
      emotions: ["vulnerable", "changing", "exposed", "free"],
      poetic: "the visible thread of power"
    },
    voice: {
      symbol: "the voice",
      category: "body",
      keywords: ["voice", "scream", "screaming", "shout", "whisper", "speak", "silent", "silence", "singing"],
      meanings: [
        "self-expression and the fear of being unheard or silenced",
        "a truth trying to break free, sometimes louder than you intend",
        "intuition speaking, the inner voice you have learned to ignore"
      ],
      emotions: ["frustrated", "unheard", "urgent", "silenced"],
      poetic: "the sound the self makes"
    },
    face: {
      symbol: "the face",
      category: "body",
      keywords: ["face", "smile", "frown", "expression", "mask", "reflection"],
      meanings: [
        "identity and how you present yourself to the world",
        "the mask you wear versus the feeling hidden beneath",
        "recognition or its eerie absence, the face that is and isn't yours"
      ],
      emotions: ["exposed", "hidden", "uncertain", "seen"],
      poetic: "the mask and what it hides"
    },

    /* ----------------------------- Objects ----------------------------- */
    door: {
      symbol: "the door",
      category: "objects",
      keywords: ["door", "doors", "gateway", "gate", "entrance", "doorway", "threshold"],
      meanings: [
        "a threshold between one state of being and the next",
        "an opportunity, opening or closing exactly as your readiness shifts",
        "a barrier guarding something within, locked until you find the key"
      ],
      emotions: ["hopeful", "blocked", "anticipating", "fearful"],
      poetic: "the hinged edge of change"
    },
    mirror: {
      symbol: "the mirror",
      category: "objects",
      keywords: ["mirror", "reflection", "reflecting", "glass", "looking glass"],
      meanings: [
        "self-examination, the self turned to meet its own gaze",
        "a hidden aspect asking to be acknowledged, the shadow face-to-face",
        "the difference between who you believe you are and who looks back"
      ],
      emotions: ["self-aware", "unsettled", "revealed", "uncertain"],
      poetic: "the honest glass of the self"
    },
    key: {
      symbol: "the key",
      category: "objects",
      keywords: ["key", "keys", "unlock", "locked", "lock", "padlock"],
      meanings: [
        "a solution or access to something long closed within you",
        "knowledge that opens a door others cannot",
        "responsibility and trust, what has been placed in your keeping"
      ],
      emotions: ["hopeful", "searching", "responsible", "anticipating"],
      poetic: "the small answer to a large door"
    },
    clock: {
      symbol: "the clock",
      category: "objects",
      keywords: ["clock", "time", "watch", "hour", "midnight", "deadline", "ticking", "late"],
      meanings: [
        "anxiety about time, the pressure of what is passing or running out",
        "a recognition of mortality and the preciousness of the present",
        "a rhythm or cycle demanding your attention, an appointment with the self"
      ],
      emotions: ["anxious", "rushed", "urgent", "reflective"],
      poetic: "the patient measurer of loss"
    },
    house: {
      symbol: "the house",
      category: "objects",
      keywords: ["house", "home", "room", "rooms", "attic", "basement", "kitchen", "building", "childhood home"],
      meanings: [
        "the self, each room a facet of your mind and memory",
        "a sense of security or its absence, the shelter of the known",
        "an inheritance of family patterns you still inhabit"
      ],
      emotions: ["safe", "uneasy", "nostalgic", "exploring"],
      poetic: "the dwelling place of the self"
    },
    window: {
      symbol: "the window",
      category: "objects",
      keywords: ["window", "windows", "pane", "sill", "looking out", "looking through"],
      meanings: [
        "a view onto possibility, a glimpse of life beyond your walls",
        "a longing to reach what you can see but not yet touch",
        "a frame on perspective, the filter through which you witness the world"
      ],
      emotions: ["longing", "hopeful", "wistful", "curious"],
      poetic: "the framed invitation of elsewhere"
    },
    bridge: {
      symbol: "the bridge",
      category: "objects",
      keywords: ["bridge", "crossing", "span", "overpass"],
      meanings: [
        "a passage between two states, selves, or chapters of life",
        "a connection longing to be made, or a fragile link under strain",
        "the act of transition itself, neither here nor there for a moment"
      ],
      emotions: ["transitional", "hopeful", "precarious", "moving"],
      poetic: "the held breath between two shores"
    },
    path: {
      symbol: "the path",
      category: "objects",
      keywords: ["path", "road", "trail", "way", "track", "lane", "journey", "walking down"],
      meanings: [
        "your life's direction and the choices that shape it",
        "the search for purpose, a way forward that may be hidden or overgrown",
        "destiny and the feeling of being led, willingly or not"
      ],
      emotions: ["searching", "lost", "determined", "curious"],
      poetic: "the line your life is drawing"
    },
    stairs: {
      symbol: "the stairs",
      category: "objects",
      keywords: ["stairs", "staircase", "steps", "ladder", "climbing stairs", "descending"],
      meanings: [
        "a gradual ascent or descent between levels of awareness",
        "effort toward a higher goal, or a reluctant drop into the depths",
        "ranked stages of growth, each step a small transformation"
      ],
      emotions: ["determined", "weary", "anticipating", "daunted"],
      poetic: "the slow ladder of becoming"
    },
    book: {
      symbol: "the book",
      category: "objects",
      keywords: ["book", "books", "pages", "reading", "library", "letter", "writing"],
      meanings: [
        "knowledge and the story you are writing with your life",
        "a hidden truth waiting to be read, perhaps in a language half-remembered",
        "memory and record, the chapters of self you carry forward"
      ],
      emotions: ["curious", "searching", "revealed", "reflective"],
      poetic: "the unfolding story of the self"
    },
    candle: {
      symbol: "the candle",
      category: "objects",
      keywords: ["candle", "lamp", "lantern", "flame", "light", "torch", "glow"],
      meanings: [
        "hope and guidance, a small steady light against a great dark",
        "the fragile flame of the spirit, sheltered and easily guttered",
        "devotion and remembrance, a light kept burning for someone"
      ],
      emotions: ["hopeful", "tender", "fragile", "guided"],
      poetic: "the small brave flame against the dark"
    },
    shoes: {
      symbol: "the shoes",
      category: "objects",
      keywords: ["shoes", "shoe", "barefoot", "boots", "sandals"],
      meanings: [
        "the role you walk in, the path and pace you have chosen",
        "grounding and protection, or the discomfort of ill-fitting choices",
        "empathy, the old wish to walk a mile in another's place"
      ],
      emotions: ["grounded", "uncomfortable", "moving", "uncertain"],
      poetic: "the shape of where you walk"
    },
    knife: {
      symbol: "the knife",
      category: "objects",
      keywords: ["knife", "blade", "sword", "dagger", "cut", "cutting"],
      meanings: [
        "a severing, the sharp decision that divides one thing from another",
        "conflict and the capacity to wound or to defend",
        "discernment, the mind's edge that separates truth from illusion"
      ],
      emotions: ["fearful", "decisive", "tense", "guarded"],
      poetic: "the dividing edge"
    },

    /* ----------------------------- Actions ----------------------------- */
    flying: {
      symbol: "flying",
      category: "actions",
      keywords: ["flying", "fly", "soar", "soaring", "floating", "levitate", "wings", "airborne"],
      meanings: [
        "liberation and the rise above what once weighed you down",
        "ambition and the desire to transcend your present limits",
        "a newfound freedom or the fear of losing your grip on the ground"
      ],
      emotions: ["free", "exhilarated", "fearful", "liberated"],
      poetic: "the self unburdened of gravity"
    },
    falling: {
      symbol: "falling",
      category: "actions",
      keywords: ["falling", "fall", "fell", "dropped", "plummet", "plummeting", "slipping"],
      meanings: [
        "a loss of control or support, the ground giving way beneath trust",
        "a fear of failure or the freefall of an unexpected transition",
        "the letting-go of what you can no longer hold, a surrender in motion"
      ],
      emotions: ["fearful", "powerless", "surrendering", "anxious"],
      poetic: "the long exhale of letting go"
    },
    running: {
      symbol: "running",
      category: "actions",
      keywords: ["running", "run", "ran", "fleeing", "escape", "chased", "chasing", "pursued", "sprint"],
      meanings: [
        "a flight from something unresolved, fear keeping you in motion",
        "the drive toward a goal, ambition propelling you forward",
        "a pursuit, whether of safety, of desire, or of your own shadow"
      ],
      emotions: ["fearful", "urgent", "determined", "hunted"],
      poetic: "the body's argument with fear"
    },
    climbing: {
      symbol: "climbing",
      category: "actions",
      keywords: ["climbing", "climb", "ascend", "scaling", "creeping up"],
      meanings: [
        "the effortful rise toward a goal, aspiration measured in breath",
        "the overcoming of obstacles, one handhold of difficulty at a time",
        "ambition and the fear of the long fall should you slip"
      ],
      emotions: ["determined", "weary", "ambitious", "fearful"],
      poetic: "the upward argument with gravity"
    },
    drowning: {
      symbol: "drowning",
      category: "actions",
      keywords: ["drowning", "drown", "sinking", "submerged", "underwater", "suffocating", "can't breathe"],
      meanings: [
        "being overwhelmed by feeling or circumstance, unable to catch breath",
        "a fear of losing yourself in another person or a consuming situation",
        "the longing to resurface, to find air and solid ground again"
      ],
      emotions: ["overwhelmed", "fearful", "suffocated", "desperate"],
      poetic: "the breath that will not come"
    },
    searching: {
      symbol: "searching",
      category: "actions",
      keywords: ["searching", "search", "looking for", "seeking", "find", "found", "lost", "looking everywhere"],
      meanings: [
        "a longing for something missing, a part of the self gone astray",
        "the quest for meaning or belonging, the treasure half-remembered",
        "the fear that what you seek may be lost for good"
      ],
      emotions: ["longing", "anxious", "hopeful", "grieving"],
      poetic: "the hands moving in the dark"
    },
    opening: {
      symbol: "opening",
      category: "actions",
      keywords: ["opening", "open", "opened", "unlocked", "revealing", "unfolding"],
      meanings: [
        "a willingness to receive, a new possibility making room for itself",
        "the lifting of a barrier, an arrival long awaited",
        "vulnerability, the self laid open to what may enter"
      ],
      emotions: ["hopeful", "vulnerable", "anticipating", "relieved"],
      poetic: "the hinge turning toward yes"
    },
    wandering: {
      symbol: "wandering",
      category: "actions",
      keywords: ["wandering", "wander", "roaming", "drifting", "strolling", "lost", "aimless"],
      meanings: [
        "a searching without a map, the soul adrift between directions",
        "the need to explore, to follow curiosity before commitment",
        "a feeling of being unmoored, unsure where you truly belong"
      ],
      emotions: ["lost", "curious", "restless", "adrift"],
      poetic: "the compass spinning freely"
    },
    losing: {
      symbol: "losing",
      category: "actions",
      keywords: ["losing", "lost", "misplaced", "can't find", "gone missing", "disappeared"],
      meanings: [
        "the fear of misplacing something precious, a person, a part of yourself",
        "a transition in which an old identity is slipping away",
        "the grief of impermanence, what you cannot hold onto"
      ],
      emotions: ["grieving", "anxious", "longing", "bereft"],
      poetic: "the empty shape where something was"
    },
    waiting: {
      symbol: "waiting",
      category: "actions",
      keywords: ["waiting", "wait", "stood still", "lingered", "hesitated"],
      meanings: [
        "a readiness held in suspension, the pause before something begins",
        "frustration with what you cannot hasten, time testing your patience",
        "an intuition that something is coming, if only you stay"
      ],
      emotions: ["anticipating", "frustrated", "patient", "hopeful"],
      poetic: "the held breath before arrival"
    },
    hiding: {
      symbol: "hiding",
      category: "actions",
      keywords: ["hiding", "hide", "hid", "concealed", "crouching", "hiding place"],
      meanings: [
        "a need for safety, the instinct to shield a tender part of yourself",
        "the concealment of a truth you are not yet ready to face",
        "shame or the fear of being truly seen"
      ],
      emotions: ["fearful", "ashamed", "protected", "isolated"],
      poetic: "the small dark where you feel safe"
    },
    waking: {
      symbol: "waking",
      category: "actions",
      keywords: ["woke up", "waking", "awoke", "awakened", "woke before", "snapped awake"],
      meanings: [
        "an interruption, the dream cut short before its meaning lands",
        "a call toward consciousness, an insight nudging you awake to something",
        "the threshold between the inner and outer life, a return"
      ],
      emotions: ["startled", "interrupted", "relieved", "curious"],
      poetic: "the dream's sudden door"
    },

    /* ----------------------------- Archetypal Figures ----------------------------- */
    mother: {
      symbol: "the mother",
      category: "figures",
      keywords: ["mother", "mom", "mum", "mama", "maternal"],
      meanings: [
        "nurture and the source of life, the sheltering or the smothering",
        "your relationship with care, given and received",
        "the Great Mother archetype, creation and the ground of being"
      ],
      emotions: ["comforted", "suffocated", "longing", "grateful"],
      poetic: "the first shelter and the first wound"
    },
    father: {
      symbol: "the father",
      category: "figures",
      keywords: ["father", "dad", "papa", "paternal", "daddy"],
      meanings: [
        "authority and protection, the structure that holds or confines",
        "your relationship with guidance, approval, and the law of your life",
        "the Father archetype, order and the call to take responsibility"
      ],
      emotions: ["protected", "judged", "longing", "pressured"],
      poetic: "the first authority of the self"
    },
    child: {
      symbol: "the child",
      category: "figures",
      keywords: ["child", "children", "baby", "infant", "kid", "little one", "inner child"],
      meanings: [
        "your own inner child, vulnerable and full of original wonder",
        "new beginnings and potential, something small that needs protecting",
        "innocence lost or longed for, the self before the world got hold of it"
      ],
      emotions: ["tender", "protective", "nostalgic", "vulnerable"],
      poetic: "the small self still waiting"
    },
    stranger: {
      symbol: "the stranger",
      category: "figures",
      keywords: ["stranger", "strangers", "unknown man", "unknown woman", "figure", "someone i didn't know"],
      meanings: [
        "an unknown aspect of yourself, the shadow arriving in unfamiliar form",
        "the Other, a part of life you have not yet understood",
        "a hidden potential or a fear of the foreign within"
      ],
      emotions: ["uneasy", "curious", "fearful", "intrigued"],
      poetic: "the face you have not yet recognized"
    },
    lover: {
      symbol: "the lover",
      category: "figures",
      keywords: ["lover", "love", "beloved", "partner", "kiss", "embrace", "romance", "crush"],
      meanings: [
        "the longing for union, with another or with a lost part of yourself",
        "intimacy and the vulnerability of being truly known",
        "the anima or animus, the inner beloved who completes the self"
      ],
      emotions: ["loving", "longing", "vulnerable", "yearning"],
      poetic: "the half the self remembers"
    },
    guide: {
      symbol: "the guide",
      category: "figures",
      keywords: ["guide", "wise old man", "wise woman", "sage", "teacher", "elder", "monk", "shaman"],
      meanings: [
        "inner wisdom offering direction when the path is unclear",
        "the Self archetype, the wholeness toward which you are growing",
        "a trusted part of you that already knows the way"
      ],
      emotions: ["guided", "reassured", "searching", "trusting"],
      poetic: "the knowing hand in the dark"
    },
    shadow: {
      symbol: "the shadow",
      category: "figures",
      keywords: ["shadow", "dark figure", "silhouette", "presence", "something following", "figure in the dark"],
      meanings: [
        "the disowned self, what you have refused to see chasing you into the light",
        "repressed anger, desire, or fear demanding recognition",
        "the necessary counterpart, wholeness that includes the dark"
      ],
      emotions: ["fearful", "haunted", "confronted", "unsettled"],
      poetic: "the self you left behind"
    },
    death: {
      symbol: "death",
      category: "figures",
      keywords: ["death", "die", "died", "dying", "grave", "funeral", "coffin", "graveyard", "cemetery"],
      meanings: [
        "transformation and the end of one chapter, rarely a literal ending",
        "the shedding of an old self so a new one may take its place",
        "the fear of impermanence and the preciousness it confers on life"
      ],
      emotions: ["grieving", "fearful", "transformed", "reflective"],
      poetic: "the great threshing floor"
    },
    angel: {
      symbol: "the angel",
      category: "figures",
      keywords: ["angel", "angels", "wings of light", "spirit", "guardian", "halo"],
      meanings: [
        "protection and a message from the deepest self or beyond",
        "the longing for mercy, guidance, and unseen care",
        "the higher self reaching down toward the struggling everyday one"
      ],
      emotions: ["comforted", "hopeful", "guided", "awe"],
      poetic: "the unseen hand at your shoulder"
    },

    /* ----------------------------- Emotions ----------------------------- */
    fear: {
      symbol: "fear",
      category: "emotions",
      keywords: ["afraid", "scared", "fear", "fearful", "terrified", "frightened", "panic", "dread", "horror"],
      meanings: [
        "an unresolved threat your unconscious is asking you to face",
        "the protective edge of the self, alerting you to what needs care",
        "the shadow of growth, for you fear most what you most need to cross"
      ],
      emotions: ["fearful", "vigilant", "overwhelmed", "pressed"],
      poetic: "the sentry at the edge of growth"
    },
    joy: {
      symbol: "joy",
      category: "emotions",
      keywords: ["joy", "happy", "happiness", "delight", "elated", "glee", "laughing", "bliss"],
      meanings: [
        "recognition, the self greeting a part of life that belongs to it",
        "a release of long-held tension, lightness returning after weight",
        "an invitation to remember what truly enlivens you"
      ],
      emotions: ["joyful", "light", "grateful", "alive"],
      poetic: "the self recognizing itself"
    },
    grief: {
      symbol: "grief",
      category: "emotions",
      keywords: ["grief", "grieving", "sad", "sadness", "sorrow", "mourning", "weeping", "crying", "tears", "loss"],
      meanings: [
        "the heart's slow honoring of something or someone gone",
        "an unwept loss surfacing now, asking finally to be felt",
        "the necessary clearing that makes room for what is yet to come"
      ],
      emotions: ["grieving", "tender", "heavy", "release"],
      poetic: "love's long after-echo"
    },
    anger: {
      symbol: "anger",
      category: "emotions",
      keywords: ["angry", "anger", "rage", "furious", "mad", "irritated", "resentment"],
      meanings: [
        "a boundary speaking up, the self defending what it values",
        "a buried frustration finally given voice and heat",
        "energy for change, the fuel that says: this must not continue"
      ],
      emotions: ["angry", "charged", "defensive", "pressured"],
      poetic: "the guardian at the boundary"
    },
    love: {
      symbol: "love",
      category: "emotions",
      keywords: ["love", "loved", "loving", "affection", "tenderness", "devotion"],
      meanings: [
        "the longing for union and the courage of vulnerability",
        "the binding force that tells you what truly matters",
        "an opening of the self, the heart expanding to make room"
      ],
      emotions: ["loving", "vulnerable", "longing", "tender"],
      poetic: "the open hand of the self"
    },
    loneliness: {
      symbol: "loneliness",
      category: "emotions",
      keywords: ["lonely", "loneliness", "alone", "isolated", "abandoned", "left behind", "no one"],
      meanings: [
        "a longing for connection, with others or with a part of yourself",
        "the ache of feeling unseen, asking whom you have left out",
        "an invitation into solitude, to meet the self without distraction"
      ],
      emotions: ["lonely", "longing", "aching", "reflective"],
      poetic: "the empty room that echoes you"
    },
    peace: {
      symbol: "peace",
      category: "emotions",
      keywords: ["peace", "peaceful", "calm", "serene", "tranquil", "rest", "stillness", "quiet"],
      meanings: [
        "integration, the self at rest within its own house",
        "a healing pause, the breath between one trial and the next",
        "an arrival, the inner storm having spent itself at last"
      ],
      emotions: ["peaceful", "whole", "rested", "still"],
      poetic: "the still pool after the storm"
    },
    confusion: {
      symbol: "confusion",
      category: "emotions",
      keywords: ["confused", "confusion", "uncertain", "lost", "unsure", "don't understand", "puzzled", "bewildered"],
      meanings: [
        "a threshold of not-knowing, the necessary fog before clarity",
        "a part of life outgrowing its old shape, not yet settled into the new",
        "an invitation to release certainty and let the question itself teach"
      ],
      emotions: ["confused", "lost", "searching", "unsettled"],
      poetic: "the fog that precedes the view"
    },

    /* ----------------------------- Colors ----------------------------- */
    colorWhite: {
      symbol: "white",
      category: "colors",
      keywords: ["white", "pure white", "snow white", "ivory"],
      meanings: [
        "purity and a clean beginning, the slate wiped clear",
        "clarity and illumination, light without shadow",
        "the void and potential, the silence before creation"
      ],
      emotions: ["pure", "hopeful", "still", "open"],
      poetic: "the color of beginning"
    },
    colorBlack: {
      symbol: "black",
      category: "colors",
      keywords: ["black", "pitch black", "darkness", "inky", "obsidian"],
      meanings: [
        "the unknown and the unconscious, the fertile dark",
        "grief or the shadow self, what waits to be illuminated",
        "mystery and protection, the cloak of the unformed"
      ],
      emotions: ["mysterious", "grieving", "fearful", "hidden"],
      poetic: "the color of the unseen"
    },
    colorRed: {
      symbol: "red",
      category: "colors",
      keywords: ["red", "crimson", "scarlet", "blood red", "ruby"],
      meanings: [
        "vitality, passion, and the life-force in the blood",
        "anger or alarm, the body's urgent flag",
        "love and desire, the warm pulse of the heart"
      ],
      emotions: ["passionate", "urgent", "loving", "alarmed"],
      poetic: "the color of the body awake"
    },
    colorBlue: {
      symbol: "blue",
      category: "colors",
      keywords: ["blue", "deep blue", "azure", "sapphire", "sky blue", "navy"],
      meanings: [
        "calm and depth, the color of still water and clear sky",
        "melancholy or reflection, the bittersweet blue of longing",
        "truth and the spiritual, the vast blue of the open"
      ],
      emotions: ["calm", "melancholy", "reflective", "vast"],
      poetic: "the color of distance and depth"
    },
    colorGreen: {
      symbol: "green",
      category: "colors",
      keywords: ["green", "emerald", "mint", "olive", "leaf green"],
      meanings: [
        "growth and renewal, the green shoot pressing up through earth",
        "healing and the heart, the color of nature's restore",
        "envy or the longing to grow into something more"
      ],
      emotions: ["growing", "healing", "envious", "fresh"],
      poetic: "the color of becoming"
    },
    colorGold: {
      symbol: "gold",
      category: "colors",
      keywords: ["gold", "golden", "gilded", "yellow", "amber"],
      meanings: [
        "value and illumination, the treasure of the awakened self",
        "divinity and the highest, light made precious",
        "the goal of the quest, the hidden worth you are searching for"
      ],
      emotions: ["hopeful", "valued", "illuminated", "awe"],
      poetic: "the color of the treasure found"
    },
    colorPurple: {
      symbol: "purple",
      category: "colors",
      keywords: ["purple", "violet", "lavender", "lilac", "plum"],
      meanings: [
        "spirituality and intuition, the bridge between earth and sky",
        "transformation and mystery, the color of the threshold",
        "royalty of the soul, the dignity of inner authority"
      ],
      emotions: ["mysterious", "spiritual", "transformed", "dignified"],
      poetic: "the color of the in-between"
    },
    colorSilver: {
      symbol: "silver",
      category: "colors",
      keywords: ["silver", "silvery", "grey", "gray", "pearl"],
      meanings: [
        "reflection and the moon, light borrowed and made gentle",
        "wisdom and intuition, the cool clear knowing of the feminine",
        "transition and liminality, the shimmer between states"
      ],
      emotions: ["reflective", "mysterious", "calm", "luminous"],
      poetic: "the color of borrowed light"
    }
  };

  /* Build a fast lookup index: lowercased keyword -> entry id.              */
  const KEYWORD_INDEX = {};
  Object.keys(KNOWLEDGE_BASE).forEach(function (id) {
    const entry = KNOWLEDGE_BASE[id];
    entry.id = id;
    entry.keywords.forEach(function (kw) {
      KEYWORD_INDEX[kw.toLowerCase()] = id;
    });
  });

  global.DMDB = {
    entries: KNOWLEDGE_BASE,
    index: KEYWORD_INDEX
  };
})(typeof window !== "undefined" ? window : this);
