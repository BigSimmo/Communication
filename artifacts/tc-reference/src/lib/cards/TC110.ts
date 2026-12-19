import type { CardData } from "../card-types";

export const TC110: CardData = {
  id: "TC110",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC110/TC110_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC110/TC110_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC110/TC110_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC110/TC110_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC110/TC110_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Warren (2016), Uptalk: The Phenomenon of Rising Intonation (Cambridge UP)",
      url: "https://doi.org/10.1017/CBO9781316403570",
    },
    {
      label:
        "Calhoun & White (2025), Age and affective meanings of uptalk and creak (Lang Speech)",
      url: "https://doi.org/10.1177/00238309251314863",
    },
    {
      label:
        "Jiang & Pell (2017), The sound of confidence and doubt (Speech Commun)",
      url: "https://doi.org/10.1016/j.specom.2017.01.011",
    },
  ],
  whyItWorks:
    "In everyday Australian English, rising intonation at the end of statements (uptalk) often functions socially to check that the listener is following, not because the speaker lacks backbone (Warren, 2016; Calhoun & White, 2025). Even so, acoustic research shows listeners reliably read falling pitch at the end of a phrase as certainty and finality, while rising pitch on a statement can sound tentative or like you are asking permission (Jiang & Pell, 2017). Treating downward inflection as a deliberate gear for decisions, introductions, and clear limits lets your point land cleanly without stripping the natural warmth out of your everyday speech.",
  whatItIsNot: [
    "It is not barking orders, putting on a forced radio voice, or flattening every lively story.",
    "It is not erasing natural Australian rising tone from casual chats or genuine questions.",
    "It is not dropping pitch so sharply that you sound angry or cold.",
    "It is not adding extra words: it is a tiny pitch settle on the final two syllables.",
    "It is not a judgement on anyone's natural accent or a rule for how other people should speak.",
  ],
  overview: {
    coreFormula: [
      "Easy breath + say the sentence cleanly + let your pitch settle slightly down on the last two words + close your mouth for half a beat.",
      'Introduction: "I\'m Sam, good to meet you." (relaxed drop on "meet you")',
      'Recommendation: "I\'d hold the launch till Thursday." (even tone, crisp settle on "Thursday")',
      'Clear limit: "That doesn\'t work for me this week." (warm voice, steady downward finish)',
    ],
    minimumViableMove:
      "Drop your pitch at the end of a key sentence so it lands as a statement, not a question.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Using a heavy downward drop on every single sentence, which sounds robotic, lecturing, or chilly when you actually meant to invite a response.",
    bestFor: [
      "Introducing yourself at a dinner, party, or meeting.",
      "Stating a recommendation, price, or call at work.",
      "Saying no or setting a clear limit without sounding apologetic.",
      "Wrapping up a point in a meeting so people hear you are finished.",
      "Answering a direct yes or no question without trailing off.",
      "Leaving voice notes or speaking on phone calls where body language cannot help.",
    ],
  },
  notFor: [
    "You are asking a genuine open question where rising warmth invites their view.",
    "Someone is distressed and needs soft, unhurried care rather than brisk finality.",
    "You are already feeling angry, and a hard downward snap would sound hostile.",
    "Casual banter where light Aussie rising inflection is keeping the mood relaxed.",
    "You haven't decided what you actually mean yet.",
    "You are reading out a list, where a rising tone between items tells listeners there is more to come.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Short everyday settles",
      tone: "Quick",
      phrases: [
        "Sounds good, let's lock in Tuesday.",
        "I'm Jordan, good to meet you.",
        "Yep, I can cover the morning shift.",
        "Sorted, I'll send that through now.",
        "That works for me.",
        "See you out front at six.",
        "Cheers, that's all sorted.",
        "Righto, I'll see you Monday.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Friendly without drifting upward",
      tone: "Warm",
      phrases: [
        "Happy to catch up on Friday if that suits.",
        "I had a really good weekend down south.",
        "Thanks for flagging that early.",
        "Lovely to finally put a face to the name.",
        "Grab a seat, I'll put the kettle on.",
        "Really glad you could make it tonight.",
        "Thanks for having us over.",
        "It was great to see everyone.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Calls, quotes, and decisions",
      tone: "Professional",
      phrases: [
        "My call is to stick with the first supplier.",
        "The budget caps out at four thousand.",
        "Let's wrap up this item and move on.",
        "We'll review the numbers again on Thursday morning.",
        "The quote covers parts and labour.",
        "I'd recommend waiting until the test results land.",
        "The deadline is the end of the month.",
        "I'll send the summary through by three.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Clear answers and boundaries",
      tone: "Direct",
      phrases: [
        "No, I can't take on another shift.",
        "I need the figures by midday Thursday.",
        "That's as far as I can stretch on price.",
        "I'm heading off at five tonight.",
        "We're sticking with the original date.",
        "Short answer is no, thanks for asking though.",
        "I'm not available on Friday.",
        "The answer is yes, with one condition.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Restating cleanly after trailing off",
      tone: "Repair",
      phrases: [
        "Let me put that more plainly: I can't make Saturday.",
        "To be clear, I'm a no on that one.",
        "Sorry, I hedged that a second ago. I'd hold off.",
        "Let me say that cleanly: the price is three hundred.",
        "I sounded unsure there, though I'm actually keen.",
        "I'm sure about this one, so let me say it again.",
        "Let me finish that sentence properly: we go with option two.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Standing firm when tested",
      tone: "High-stakes",
      phrases: [
        "I stand by that call.",
        "We're not ready to sign off today.",
        "That's not something I'm willing to agree to.",
        "I hear your view, and my decision stays the same.",
        "This needs to wait until Monday.",
        "That is my final position.",
        "We won't be proceeding this quarter.",
      ],
    },
    {
      id: "social-everyday",
      label: "Social / casual",
      tag: "Orders, names, and plans",
      tone: "Warm",
      phrases: [
        "Just a flat white on regular milk, thanks.",
        "I'm Sam, I work with Priya.",
        "Let's grab the corner table outside.",
        "I'll bring a salad for Sunday lunch.",
        "Catch you at training next week.",
        "My name's Dev, I live next door.",
        "I'm heading home after this one.",
      ],
    },
    {
      id: "voice-notes",
      label: "Voice notes and calls",
      tag: "Landing it with no body language",
      tone: "Quick",
      phrases: [
        "Hi, it's Sam. I'll be there at six.",
        "Just a quick one to say the parcel arrived.",
        "Ring me back when you're free, there's no rush.",
        "Hey, it's me, running ten minutes late.",
        "Thanks for the call, I'll confirm by tomorrow.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You hear your voice lift on the last word of a decision",
      action: "Restate the core call once cleanly with a gentle downward drop.",
      phrase: "To be clear, I'd hold until Thursday.",
    },
    {
      condition: "They keep pushing because your answer sounded tentative",
      action: "Keep your tone warm, shorten the sentence, and drop the ending.",
      phrase: "That doesn't work for me this week.",
    },
    {
      condition: "The drop came out sharper or colder than you meant",
      action: "Soften your face and add one warm follow-up sentence.",
      phrase: "Thanks for checking with me, though.",
    },
    {
      condition: "You actually want their opinion after stating yours",
      action:
        "Land your statement down, pause half a beat, then ask an open question.",
      phrase: "I'd go with option B. How does that look from your side?",
    },
    {
      condition: "You are introducing yourself in a noisy room",
      action:
        "Say your name at steady volume with a clean settle on your surname or greeting.",
      phrase: "Hi, I'm Alex, good to meet you.",
    },
    {
      condition: "You replay a voice note and the last line sounds unsure",
      action:
        "Re-record only the final sentence and settle the last two words.",
      phrase: "I'll be there at six.",
    },
  ],
  ladder: [
    {
      weak: '"Yeah, maybe we could hold off till Thursday?" (rising pitch on Thursday)',
      better: '"I think we should hold off till Thursday."',
      best: '"I\'d hold the launch till Thursday."',
    },
    {
      weak: '"Hi, I\'m Sam?" (sounds unsure of your own name)',
      better: '"Hi, I\'m Sam, nice to meet you."',
      best: '"I\'m Sam, good to meet you."',
    },
    {
      weak: '"Um, I probably can\'t do Saturday, sorry?"',
      better: '"Sorry, I can\'t do Saturday."',
      best: '"I can\'t make Saturday, though thanks for the invite."',
    },
    {
      weak: '"So the quote is around four hundred?"',
      better: '"The quote is four hundred."',
      best: '"The quote is four hundred, parts and labour included."',
    },
    {
      weak: '"We could maybe do the invoice on Friday, or something?"',
      better: '"We could do the invoice on Friday."',
      best: '"The invoice goes out Friday."',
    },
  ],
  scenarios: [
    {
      situation: "Giving a price or fee",
      move: "Breathe easily, keep your voice level, and drop your pitch gently on the number.",
      phrase: "The full job comes to six hundred dollars.",
    },
    {
      situation: "Meeting someone new",
      move: "Meet their eyes, smile after half a beat, and land your name downwards.",
      phrase: "I'm Sam, good to meet you.",
    },
    {
      situation: "Saying no to extra work",
      move: "Keep your voice warm and settle the final two words downward, then pause.",
      phrase: "I can't take on another shift this week.",
    },
    {
      situation: "Making a recommendation in a meeting",
      move: "State the call in one short sentence with downward inflection, then invite views.",
      phrase: "My call is to stick with the first supplier.",
    },
    {
      situation: "Ordering or asking for service",
      move: "Speak clearly without rising into an apology on the last word.",
      phrase: "Could I grab a flat white and a toasted sandwich, thanks.",
    },
    {
      situation: "Correcting a tentative answer",
      move: "Repeat only the decision cleanly instead of adding excuses.",
      phrase: "To be clear, we're not ready to sign off today.",
    },
    {
      situation: "Leaving a voice note or phone message",
      move: "Say the key detail slowly, settle the last two words, then stop rather than trailing off.",
      phrase: "Hi, it's Sam. I'll be there at six.",
    },
  ],
  calibration: {
    working: [
      "People treat your call as settled instead of re-opening it straight away.",
      "Fewer people interrupt mid-thought because your sentence endings sound complete.",
      "Clients or colleagues accept your price or timeframe without haggling by default.",
      "Your own voice feels steadier and less breathless at the end of sentences.",
      "You need fewer follow-up clarifications to prove you meant no.",
      "Voice notes and phone messages get a clear reply instead of a follow-up asking what you meant.",
    ],
    adjust: [
      "People go quiet or ask if you're annoyed: ease the drop and soften your face.",
      "You sound like a newsreader to yourself: only drop the key sentence, not casual chat.",
      "Your voice cracks or drops into harsh throat fry: take a slightly deeper breath first.",
      "You notice you dropped down on an actual question and closed them off: lift lightly on real questions.",
      "People repeat your answer back to check: your drop may be too soft, so finish the last word with a touch more air and volume.",
      "Friends think you're annoyed: add a small smile on the last word and keep your eyebrows relaxed.",
      "You sound flat on the phone: put more warmth into the first half, then settle only the final words (TC118).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot your uptalk triggers",
      task: "Notice three moments today when your pitch rises at the end of a statement: intros, prices, or saying no. Do not force a change yet.",
    },
    {
      day: "Day 2",
      title: "Land your own name",
      task: 'Say "I\'m Sam, good to meet you" (using your own name) five times aloud with a gentle downward settle on the last word.',
    },
    {
      day: "Day 3",
      title: "Record a 20-second call",
      task: "Record a short voice memo recommending a café or weekend plan. Play it back and notice whether the final line rises or lands.",
    },
    {
      day: "Day 4",
      title: "Coffee counter reps",
      task: "Place two everyday orders today with warm politeness and a relaxed downward drop on 'thanks'.",
    },
    {
      day: "Day 5",
      title: "Work statement plus question",
      task: 'Deliver one work recommendation downward ("I\'d hold till Thursday."), pause a beat, then ask an open question ("What\'s your read?").',
    },
    {
      day: "Day 6",
      title: "One clean limit",
      task: "Say no to one small request or suggestion with warm tone and downward pitch on the final two words.",
    },
    {
      day: "Day 7",
      title: "Gear-shift check",
      task: "Review the week: keep natural Aussie warmth in casual chats, and save downward inflection for calls, numbers, intros, and limits.",
    },
  ],
  checklist: [
    "Did I save downward inflection for key statements, numbers, intros, and limits?",
    "Did my voice stay warm and relaxed rather than clipped or bossy?",
    "Did I close my mouth cleanly after the final word instead of tacking on 'maybe'?",
    "Did I still let genuine questions rise naturally so people felt invited in?",
    "Did the sentence land as decided without sounding angry?",
    "Did I stop speaking after the last word instead of filling the gap?",
  ],
  example: {
    without: [
      'Colleague: "Can we push this live today?"',
      'You (pitch rising on tight and wait): "Look, the testing\'s a bit tight? Maybe we could wait?"',
      "Colleague: \"Oh, it'll probably be fine, let's just send it anyway.\"",
      "Why it's weak: the rising ending makes a firm judgement sound like a nervous guess, inviting pushback.",
    ],
    with: [
      'Colleague: "Can we push this live today?"',
      'You (warm tone, clean downward settle on tomorrow): "The testing isn\'t finished yet. We should hold until tomorrow."',
      'Colleague: "Fair enough, what\'s left to check?"',
      'You: "Just the payment screen. I\'ll update you at nine."',
      "Why this works: the statement lands cleanly as a call rather than a plea for permission, while keeping the room collaborative.",
    ],
    note: "You didn't need harsher words or louder volume. Settling the last two words downward changed how the exact same judgement landed.",
  },
  influencePayoff: {
    feeling: '"They know where they stand, and they aren\'t barking about it."',
    principle:
      "Clear pitch closure signals that a thought is finished and decided, so listeners respond to your judgement instead of testing whether you mean it.",
    gains: [
      "Decisions and boundaries hold on the first pass with less back-and-forth.",
      "Introductions sound grounded and memorable.",
      "You sound decisive without needing to raise your volume or act tough.",
      "Creates natural punctuation before a strategic pause (TC035).",
    ],
    whyMostFail: [
      "They try to purge every rising tone from casual Aussie speech and end up sounding stiff.",
      "They drop pitch by tightening their throat instead of relaxing on an exhale.",
      "They drop pitch on the words, then add an upward 'if that's okay?' right after.",
    ],
  },
  fieldTip: {
    headline: "Drop the last two words, then close your mouth.",
    body: "You don't need to talk in a deep voice all sentence. Keep your normal warm tone for the start, let your pitch settle down slightly on the last two syllables, and stop speaking for half a beat.",
    example:
      '"I\'d hold the launch till Thursday." (settle slightly downward on Thurs-day)',
    dont: "Don't turn every casual question into a flat command.",
    do: "Use downward inflection as a gear for names, numbers, calls, and limits.",
  },
  method: [
    {
      step: "1",
      title: "Spot the statement that needs weight",
      body: "Notice when you are stating a decision, a number, your name, or a limit rather than asking a social question.",
    },
    {
      step: "2",
      title: "Keep the start warm and easy",
      body: "Begin at your normal conversational pitch with relaxed shoulders and jaw. Do not drop into a fake bass register.",
      examples: [
        {
          label: "Natural start",
          text: '"The budget caps out at four thousand."',
        },
      ],
    },
    {
      step: "3",
      title: "Settle gently on the final two syllables",
      body: "Imagine placing a glass squarely on a table on the last word instead of tossing it upward.",
      examples: [
        {
          label: "Rising (hears as unsure)",
          text: '"Four thousand?"',
        },
        {
          label: "Settled (hears as clear)",
          text: '"Four thousand."',
        },
      ],
    },
    {
      step: "4",
      title: "Hold half a beat after the finish",
      body: "Close your mouth for half a second so you don't tack on 'yeah?' or 'if that makes sense?' and undo the landing.",
    },
    {
      step: "5",
      title: "Check it landed",
      body: "Notice whether they respond to the decision itself or ask you to confirm it. If they re-check, restate once cleanly and keep your face warm.",
      examples: [
        {
          label: "Restate once",
          text: '"To be clear, we hold until Thursday."',
        },
      ],
    },
  ],
  liveThreadClues: [
    "You are about to introduce yourself to someone new.",
    "You are giving a price, quote, timeframe, or recommendation.",
    "You are saying no or setting a practical limit.",
    "People keep treating your clear decisions as open suggestions.",
    "You hear yourself adding 'if that's okay?' at the end of a settled point.",
    "You are leaving a voice note or about to ring someone to confirm a plan.",
  ],
  depthDial: [
    {
      depth: "Warm settle",
      useWhen: "Social introductions and everyday plans",
      phrase: '"I\'m Sam, nice to meet you."',
    },
    {
      depth: "Clean decision",
      useWhen: "Work recommendations, quotes, and scheduling",
      phrase: '"I\'d hold the launch till Thursday."',
    },
    {
      depth: "Firm limit",
      useWhen: "Handling pushback or saying no clearly",
      phrase: '"That doesn\'t work for me this week."',
    },
    {
      depth: "Phone and voice note",
      useWhen:
        "No face to soften the message, so the ending carries the meaning",
      phrase: "\"Hi, it's Sam. I'll be there at six.\"",
    },
  ],
  commonMistakes: [
    {
      mistake: "Trailing 'if that makes sense?' tag",
      soundsLike: "\"I'd wait till Friday, if that's okay?\"",
      better: '"I\'d wait till Friday. How does that fit your schedule?"',
    },
    {
      mistake: "Forced radio baritone",
      soundsLike: "Unnaturally low, stiff delivery across the whole sentence.",
      better: "Keep your normal tone and settle only the last two words.",
    },
    {
      mistake: "Using downward snap on a genuine question",
      soundsLike: '"What did you think." (flat, interrogating)',
      better: "Let genuine open questions stay warm and curious.",
    },
    {
      mistake: "Vocal fry at the bottom",
      soundsLike: "Voice runs out of breath and croaks on the final syllable.",
      better: "Take an easy breath first so the final word stays clear.",
    },
    {
      mistake: "Dropping pitch when already angry",
      soundsLike: "A sharp bark that escalates the room.",
      better:
        "Pair downward pitch with warm vocal baseline (TC028) and relaxed shoulders.",
    },
    {
      mistake: "Settling after every item in a list",
      soundsLike:
        '"We need milk. Eggs. Bread." (every item sounds like the end)',
      better: "Lift lightly between items and settle only on the last one.",
    },
    {
      mistake: "Fading volume with the drop",
      soundsLike:
        "The last two words shrink to a mumble and the point disappears.",
      better: "Keep your volume steady and let only the pitch settle.",
    },
  ],
  recoveryPhrases: [
    "Let me put that more plainly: I can't make Saturday.",
    "To be clear, I'm a no on that one.",
    "Sorry, I hedged that a second ago. I'd hold off.",
    "Let me say that cleanly: the price is three hundred.",
    "Thanks for checking with me, though.",
    "Let me say that again properly: Thursday works for me.",
    "Sorry, that came out like a question. It's a yes from me.",
  ],
  bestRecoveryLine: "Let me put that more plainly: I can't make Saturday.",
  chains: [
    {
      label: "Decision then pause",
      sequence: "Downward inflection, strategic pause, then invite their view",
      example: [
        '"I\'d hold the launch till Thursday."',
        '"What snag do you see from your end?"',
      ],
    },
    {
      label: "Warm boundary",
      sequence: "Warm vocal baseline, positive no, then downward inflection",
      example: [
        '"Thanks for asking me."',
        '"I can\'t take on another shift this week."',
      ],
    },
    {
      label: "First impression",
      sequence: "Arrival presence, delayed smile, then downward inflection",
      example: [
        '"Hi, I\'m Alex, good to meet you."',
        '"Have you been to one of these before?"',
      ],
    },
    {
      label: "Voice note close",
      sequence: "Contextual opener, downward inflection, then a clean stop",
      example: [
        '"Hi, it\'s Sam, just confirming dinner."',
        '"I\'ll see you at six."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC028",
      reason:
        "TC028 Warm vocal baseline keeps your voice approachable so downward inflection lands as steady and friendly rather than cold.",
    },
    {
      id: "TC035",
      reason:
        "TC035 Strategic pause adds a 1 to 3 second beat right after your downward ending so the point registers cleanly.",
    },
    {
      id: "TC118",
      reason:
        "TC118 Warm vocal resonance gives you the relaxed breath support to settle downward without throat strain or vocal fry.",
    },
    {
      id: "TC102",
      reason:
        "TC102 Positive no gives you the structure of a clear refusal; downward inflection delivers the 'no' cleanly.",
    },
    {
      id: "TC107",
      reason:
        "TC107 Fogging and broken record gives you a calm way to repeat a settled answer when someone keeps pushing.",
    },
    {
      id: "TC115",
      reason:
        "TC115 Vocal pace and contrast slows the key line so the settled ending stands out.",
    },
  ],
};
