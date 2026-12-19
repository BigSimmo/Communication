import type { CardData } from "../card-types";

export const TC118: CardData = {
  id: "TC118",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC118/TC118_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC118/TC118_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC118/TC118_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC118/TC118_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC118/TC118_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Ponsot et al. (2018), Cracking the social code of speech prosody (PNAS)",
      url: "https://doi.org/10.1073/pnas.1716090115",
    },
    {
      label:
        "Cheng, Tracy, Ho & Henrich (2016), Dynamic vocal signals of dominance (JEP: General)",
      url: "https://doi.org/10.1037/xge0000166",
    },
    {
      label:
        "Banse & Scherer (1996), Acoustic profiles in vocal emotion expression (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.70.3.614",
    },
  ],
  whyItWorks:
    "Acoustic studies show that vocal warmth, relaxed breath support, and clear lower harmonics strongly shape how trustworthy, calm, and competent a voice sounds (Ponsot et al., 2018; Banse & Scherer, 1996; Cheng et al., 2016). Reject the myth of forcing an unnaturally deep 'radio baritone'—pushing your pitch artificially low strains the vocal folds and sounds theatrical. Real resonance comes from releasing tension in your jaw, shoulders, and throat so your own natural voice resonates cleanly on relaxed ribcage breath. While TC028 shapes your social tone and phrasing, TC118 focuses on the physical ease of your sound.",
  whatItIsNot: [
    "It is not putting on a fake deep baritone or 'radio announcer' voice.",
    "It is not forcing vocal fry to sound laid-back.",
    "It is not whispering softly when people actually need clear volume (use TC122 for projection).",
    "It is not replacing clear words with smooth vocal tone (remember Mehrabian's limits).",
    "It is not sounding sleepy or syrupy, since warmth still needs clear words and some energy.",
  ],
  overview: {
    coreFormula: [
      "Unclench back teeth and drop your jaw slightly + exhale cleanly + speak on relaxed breath from your ribs rather than a tight throat.",
      "Phone pick-up: \"Hi Maya, it's Sam calling about Thursday's booking.\" (easy, relaxed breath)",
      'Greeting: "Really good to hear your voice."',
      'Repair: "Excuse the croaky voice, haven\'t talked all morning."',
    ],
    minimumViableMove:
      "Breathe low and relax your jaw and throat so your natural voice sounds rich, not tight.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Pressing your larynx down into an artificial low pitch, which strains your voice and reads as fake.",
    bestFor: [
      "Phone calls and voice notes where body language isn't visible.",
      "Stopping your voice going thin, nasal, or tight when tired or nervous.",
      "Warm greetings at the start of a meeting or dinner.",
      "Delivering a serious message calmly without sounding clipped.",
      "Recovering vocal ease after hours hunched quietly over a keyboard.",
      "Welcoming guests at the door or on arrival.",
    ],
  },
  notFor: [
    "Speaking across a loud pub or large hall where forward breath projection matters most (use TC122).",
    "Moments when you have a sore throat or laryngitis: rest your voice instead of forcing resonance.",
    "Trying to imitate someone else's lower pitch range.",
    "Singing or theatrical performance techniques that feel odd in normal everyday talk.",
    "Voice-overs or acting, where trained technique is a different skill.",
    "A short yes or no answer, where nothing needs warming up.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Clean phone and hallway openers",
      tone: "Quick",
      phrases: [
        "Hey, good to catch you.",
        "Morning, it's Alex calling.",
        "Yeah, that works well for me.",
        "Hi Maya, it's Sam here.",
        "Afternoon, thanks for picking up.",
        "Sounds good, see you at three.",
        "Hey, thanks for ringing.",
        "Morning, it's Sam from next door.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Open, relaxed welcome",
      tone: "Warm",
      phrases: [
        "Really good to hear your voice.",
        "Come on in, grab a chair.",
        "I'm glad you brought that up.",
        "Lovely to catch up properly.",
        "Pull up a chair, how's your week been?",
        "Thanks for ringing back so quickly.",
        "It's lovely to hear from you.",
        "Settle in, there's no rush.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Calls, options, and briefings",
      tone: "Professional",
      phrases: [
        "Thanks everyone for jumping on early.",
        "Here's how I'm reading the options.",
        "Let's take a look at the next quarter.",
        "I'm calling about Thursday's booking.",
        "Let's walk through the two changes cleanly.",
        "Appreciate everyone making time this morning.",
        "Good morning, thanks for taking my call.",
        "Let me run through the schedule.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Grounded clarity without tightness",
      tone: "Direct",
      phrases: [
        "No, I won't be able to make Thursday.",
        "Let's keep this simple.",
        "That timeline doesn't work on our side.",
        "Here's what we need before Friday.",
        "My answer is still no, though thanks for checking.",
        "I can't do Tuesday, but Wednesday works.",
        "Here's my answer, and I'll explain why.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Clearing a tight or rusty morning voice",
      tone: "Repair",
      phrases: [
        "Excuse the croaky voice, haven't talked all morning.",
        "Hang on, let me grab a sip of water and say that properly.",
        "Voice went a bit tight there, let me reset.",
        "Sorry, sounded clipped there on the phone, I meant Tuesday works.",
        "First words out loud today, give me a second to warm up.",
        "My voice went a bit thin there, let me start again.",
        "Sorry, I was whispering without meaning to.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Calm gravity for serious conversations",
      tone: "High-stakes",
      phrases: [
        "Let's sit down and talk this through calmly.",
        "I want to be honest about where things stand.",
        "This matters too much to rush over text.",
        "I hear how serious that was for you.",
        "Let's take the time to get this decision right.",
        "I'd like to talk this through with you calmly.",
        "Let's take this one step at a time.",
      ],
    },
    {
      id: "voice-warmups",
      label: "Phone / audio",
      tag: "Easy vowels for audio clarity",
      tone: "Warm",
      phrases: [
        "Hey, just leaving a quick voice note about Saturday.",
        "No rush on replying, catch me whenever you're free.",
        "Good morning, hope your week's off to a smooth start.",
        "Quick ring to confirm our four o'clock catch-up.",
        "Glad we got a minute on the phone to sort this.",
        "Hi, it's me, ringing about dinner.",
        "Hey, just a quick voice note before the weekend.",
      ],
    },
    {
      id: "family-friends",
      label: "In person at home",
      tag: "Warm voice, relaxed breath",
      tone: "Warm",
      phrases: [
        "Come on in, mate, it's cold out there.",
        "Good to see you, how's the family?",
        "Take a seat, I'll put the kettle on.",
        "I'm so glad you rang.",
        "Sit down and tell me how you're going.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "You realise your jaw is clenched right before answering the phone",
      action:
        "Let your back teeth part slightly, exhale once quietly, and speak on the next easy breath.",
      phrase: "Morning, it's Alex calling.",
    },
    {
      condition:
        "Your voice comes out croaky or thin after hours of silent screen work",
      action:
        "Do a silent hum or take a sip of water, drop your shoulders, and own it lightly if needed.",
      phrase: "Hang on, let me grab a sip of water and say that properly.",
    },
    {
      condition: "You catch yourself pushing your pitch artificially deep",
      action:
        "Stop forcing it low; simply relax your throat and speak at your natural mid-pitch.",
      phrase: "Let's keep this simple.",
    },
    {
      condition: "The room gets noisy and relaxed warmth stops carrying",
      action: "Keep the throat open and add steady breath projection (TC122).",
      phrase: "Let's take a look at the next quarter.",
    },
    {
      condition: "Your voice goes high and thin when you feel nervous",
      action:
        "Let your shoulders drop, breathe out slowly, and start the next sentence on the exhale.",
      phrase: "Let's take this one step at a time.",
    },
    {
      condition: "You are leaving a voice note and feel yourself rushing",
      action:
        "Take one easy breath, smile lightly, and speak at an unhurried pace.",
      phrase: "Hey, just a quick voice note before the weekend.",
    },
  ],
  ladder: [
    {
      weak: "Braced shoulders, clenched jaw, tight nasal 'Hi! Yeah, um, sorry to bother you!'",
      better: "Clears throat abruptly and rushes into the booking details.",
      best: "\"Hi Maya, it's Sam calling about Thursday's booking.\"",
    },
    {
      weak: "Forced artificial baritone that sounds stiff and strained.",
      better: "Neutral relaxed pitch, though breath runs shallow at the end.",
      best: '"Really good to hear your voice."',
    },
    {
      weak: "High, tight, apologetic pitch when saying no.",
      better: "Drops volume into a mumble.",
      best: '"No, I won\'t be able to make Thursday."',
    },
    {
      weak: '"Hello? Hi, um, is this a good time?" (tight and mumbled)',
      better: '"Hi, is this a good time?"',
      best: '"Hi, it\'s Sam, thanks for taking my call."',
    },
  ],
  scenarios: [
    {
      situation: "Making an important phone call after silent desk work",
      move: "Unclench your jaw, hum gently once before dialling, exhale, and speak from a relaxed chest.",
      phrase: "Hi Maya, it's Sam calling about Thursday's booking.",
    },
    {
      situation: "Speaking up in a group after staying quiet for 20 minutes",
      move: "Take a low ribcage breath before your first word so your opener doesn't crack.",
      phrase: "Here's how I'm reading the options.",
    },
    {
      situation: "Delivering a serious personal boundary",
      move: "Relax your throat and shoulders on an exhale so your firmness sounds steady, not shrill.",
      phrase: "No, I won't be able to make Thursday.",
    },
    {
      situation: "Recording a voice note when tired",
      move: "Sit upright enough for an easy breath, keep jaw soft, and speak warmly.",
      phrase: "Hey, just leaving a quick voice note about Saturday.",
    },
    {
      situation: "Catching a dry or croaky voice mid-sentence",
      move: "Pause, sip water, and reset warmly instead of pushing through a strained throat.",
      phrase: "Hang on, let me grab a sip of water and say that properly.",
    },
    {
      situation: "Welcoming a guest at the door",
      move: "Drop your shoulders, take an easy breath, and greet them on the exhale.",
      phrase: "Come on in, mate, it's cold out there.",
    },
  ],
  calibration: {
    working: [
      "Your throat feels completely effortless even after a long conversation.",
      "People don't mistake your calm firmness for tension or irritation.",
      "Phone calls feel warmer without you having to force extra cheer.",
      "Your voice stays comfortable through a long run of calls.",
      "People tell you that you sound calm on the phone.",
      "You stop clearing your throat before every first sentence.",
    ],
    adjust: [
      "Your throat feels sore or tight: you are pushing pitch down manually. Let pitch return to your natural talking range and only relax the jaw.",
      "Your voice goes breathy or quiet: support the breath lightly from your belly/ribs (TC122).",
      "You sound sleepy on a lively topic: keep the open throat while adding crisp consonants and pace contrast (TC115).",
      "Your voice sounds breathy: bring a little more crispness to your consonants and keep the sound forward (TC122).",
      "You hear a rumble at the end of lines: raise your pitch a touch and finish each sentence on a full breath.",
      "Your voice sounds sleepy rather than warm: sit upright and smile lightly before speaking.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot jaw tension",
      task: "Notice three times today when your back teeth are clenched or shoulders crept up before you even spoke.",
    },
    {
      day: "Day 2",
      title: "Pre-call gentle hum",
      task: "Before two phone calls or meetings, exhale gently on a soft 'mmm' with relaxed lips to wake up natural resonance.",
    },
    {
      day: "Day 3",
      title: "Open-jaw greeting",
      task: "Say five everyday hellos today with slightly parted back teeth and relaxed shoulders.",
    },
    {
      day: "Day 4",
      title: "Low breath vs tight throat",
      task: "In one conversation today, notice how much richer your voice sounds right after a quiet sigh out.",
    },
    {
      day: "Day 5",
      title: "Phone playback test",
      task: "Record one sentence with tight shoulders, then the same sentence after a jaw-drop exhale, and hear the difference.",
    },
    {
      day: "Day 6",
      title: "Carry it into a direct call",
      task: "Give one honest opinion or small no today on relaxed breath rather than a tight throat.",
    },
    {
      day: "Day 7",
      title: "Naturalness check",
      task: "Check that your voice sounds like your own rested voice—never put-on or strained.",
    },
  ],
  checklist: [
    "Did I unclench my jaw and drop my shoulders before speaking?",
    "Did I breathe low from my ribs rather than speaking off shallow chest tension?",
    "Did I keep my natural pitch range instead of forcing an artificial low voice?",
    "Did I drink water or reset lightly if my throat felt croaky?",
    "Did I take a sip of water before a long stretch of talking?",
    "Did I smile lightly before speaking so my voice brightened naturally?",
  ],
  example: {
    without: [
      '(Braced shoulders, clenched jaw, tight nasal voice): "Hi! Yeah, um, sorry to bother you, just calling about Thursday\'s booking?"',
      'Receptionist: "Hold on, let me put you on hold for a sec."',
      "Why it's weak: upper-chest tension makes the voice sound thin, hurried, and apologetic before the ask even starts.",
    ],
    with: [
      "(Quiet exhale, shoulders dropped, relaxed jaw.)",
      "You: \"Hi Maya, it's Sam calling about Thursday's booking.\"",
      'Maya: "Hey Sam! No problem, let\'s pull that up for you."',
      "Why this works: relaxed vocal ease sounds grounded, friendly, and immediately pleasant on the ear.",
    ],
    note: "Warm vocal resonance isn't lowering your voice—it's taking the squeeze out of your jaw and throat.",
  },
  influencePayoff: {
    feeling: '"Their voice is just really easy and steady to listen to."',
    principle:
      "Relaxing jaw and throat tension lets your natural vocal harmonics ring clearly, conveying warmth and steadiness without strain.",
    gains: [
      "Transforms how you sound on phone calls and voice notes.",
      "Prevents nerves from turning your voice thin or squeaky.",
      "Gives serious boundaries calm warmth without needing extra volume.",
    ],
    whyMostFail: [
      "They try to fake a low pitch and end up straining their throat.",
      "They forget to breathe out before speaking after hours of silent typing.",
      "They drop volume into a whisper instead of keeping breath behind the tone.",
    ],
  },
  fieldTip: {
    headline: "Relax the squeeze; don't fake a low voice.",
    body: "Unclench your back teeth, exhale once quietly, and speak on an easy ribcage breath. When throat tension drops, your natural warmth shows up by itself.",
    example:
      "Quiet hum/exhale first, then: \"Hi Maya, it's Sam calling about Thursday's booking.\"",
    dont: "Don't push your larynx down into an unnatural baritone.",
    do: "Release jaw and shoulder tension and let natural resonance carry.",
  },
  method: [
    {
      step: "1",
      title: "Release jaw and shoulders",
      body: "Notice if your back teeth are clamped shut; let them part slightly and drop your shoulders on an exhale.",
    },
    {
      step: "2",
      title: "Warm up quietly after silence",
      body: "Before a call or big room, take a sip of water and let out a soft silent hum or sigh.",
    },
    {
      step: "3",
      title: "Speak on easy low breath",
      body: "Let your ribs expand gently as you breathe in, then let the words ride out smoothly without squeezing your throat.",
      examples: [
        {
          label: "Natural",
          text: '"Really good to hear your voice."',
        },
      ],
    },
    {
      step: "4",
      title: "Smile lightly before you speak",
      body: "A small smile lifts your cheeks and brightens your tone without any effort in the throat.",
      examples: [
        {
          label: "Bright start",
          text: '"Hi, it\'s Sam, thanks for taking my call."',
        },
      ],
    },
    {
      step: "5",
      title: "Check how it sounds",
      body: "Record a voice note and listen back. If you sound tight, add one more exhale before the first word.",
    },
  ],
  liveThreadClues: [
    "Your voice sounds thin, tight, or high when stressed or tired.",
    "You are about to make an important phone call after silent screen work.",
    "Your throat tightens just before speaking up in a group.",
    "You notice your voice sounds clipped in audio messages.",
    "You have just finished a run of back-to-back calls and your voice sounds thin.",
    "You hear a clipped tone in a message you just recorded.",
  ],
  depthDial: [
    {
      depth: "Jaw & breath release",
      useWhen: "Quick phone call or video check-in",
      phrase: '"Morning, it\'s Alex calling."',
    },
    {
      depth: "Natural chest warmth",
      useWhen: "1-on-1 catch-up or warm welcome",
      phrase: '"Really good to hear your voice."',
    },
    {
      depth: "Grounded gravity",
      useWhen: "Serious conversation or clear boundary",
      phrase: '"Let\'s sit down and talk this through calmly."',
    },
    {
      depth: "Voice note",
      useWhen: "Recording audio when tired or short on time",
      phrase: '"Hey, just a quick voice note before the weekend."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Fake baritone push",
      soundsLike:
        "Artificially deep, forced vocal tone that tires your throat.",
      better:
        "Stay in your natural pitch and simply release jaw/throat tightness.",
    },
    {
      mistake: "Breathy whisper",
      soundsLike: "Dropping breath support so people can barely hear you.",
      better: "Keep clear articulation and pair with TC122 in noisy spaces.",
    },
    {
      mistake: "Speaking right on empty lungs",
      soundsLike: "Voice croaking or fading on the final words.",
      better: "Take a quiet easy breath before starting the sentence.",
    },
    {
      mistake: "Tight smile voice",
      soundsLike: "A bright, strained, sing-song tone that sounds rehearsed.",
      better: "Smile lightly and keep your throat soft.",
    },
    {
      mistake: "Speaking while out of breath",
      soundsLike: "A shaky voice after rushing to the phone.",
      better: "Take two slow breaths before picking up or starting.",
    },
    {
      mistake: "Hunching over the desk",
      soundsLike: "A squashed, flat tone because your chest is collapsed.",
      better: "Sit tall enough to breathe low and easily.",
    },
    {
      mistake: "Whispering to be gentle",
      soundsLike:
        "Dropping so quiet that people have to ask you to repeat yourself.",
      better: "Stay warm at a normal volume.",
    },
  ],
  recoveryPhrases: [
    "Excuse the croaky voice, haven't talked all morning.",
    "Hang on, let me grab a sip of water and say that properly.",
    "Voice went a bit tight there, let me reset.",
    "Sorry, sounded clipped there on the phone, I meant Tuesday works.",
    "First words out loud today, give me a second to warm up.",
    "Sorry, my voice hasn't woken up yet, let me start again.",
    "Give me a second, I'll take a breath and say that more clearly.",
  ],
  bestRecoveryLine:
    "Hang on, let me grab a sip of water and say that properly.",
  chains: [
    {
      label: "Warm phone call",
      sequence:
        "Grounded posture reset, warm vocal resonance, then warm vocal baseline",
      example: [
        "\"Hi Maya, it's Sam calling about Thursday's booking.\"",
        '"Thanks for ringing back so quickly."',
      ],
    },
    {
      label: "Calm boundary",
      sequence:
        "Warm vocal resonance, downward inflection, then strategic pause",
      example: [
        '"No, I won\'t be able to make Thursday."',
        '"I can do Monday morning instead if that helps."',
      ],
    },
    {
      label: "Warm callback",
      sequence: "Warm vocal resonance, then specific appreciation",
      example: [
        '"Hi, it\'s Sam, thanks for ringing back."',
        '"I really appreciate you making time today."',
      ],
    },
    {
      label: "Steady message",
      sequence: "Warm vocal resonance, then BLUF",
      example: [
        '"Hi, it\'s Alex, quick update on Thursday."',
        '"We\'re confirmed for three, so please bring the plans."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC028",
      reason:
        "TC028 Warm vocal baseline is the social tone and unhurried manner; TC118 is the physical jaw, throat, and breath ease that produces warm vocal timbre.",
    },
    {
      id: "TC122",
      reason:
        "TC122 Steady voice projection turns relaxed vocal resonance into clear room reach without shouting.",
    },
    {
      id: "TC110",
      reason:
        "TC110 Downward inflection lands clean statement endings smoothly when backed by relaxed breath.",
    },
    {
      id: "TC123",
      reason:
        "TC123 Grounded posture reset opens your ribcage and drops your shoulders so vocal resonance comes easily.",
    },
    {
      id: "TC115",
      reason:
        "TC115 Vocal pace and contrast gives a warm tone some shape so it never sounds sleepy.",
    },
    {
      id: "TC116",
      reason:
        "TC116 Clean silent beat keeps filler words out of a relaxed, easy-sounding delivery.",
    },
  ],
};
