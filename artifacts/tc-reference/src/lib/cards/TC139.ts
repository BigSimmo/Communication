import type { CardData } from "../card-types";

export const TC139: CardData = {
  id: "TC139",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC139/TC139_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC139/TC139_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC139/TC139_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC139/TC139_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC139/TC139_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Sacks, Schegloff & Jefferson (1974), Simplest systematics for turn-taking (Language)",
      url: "https://doi.org/10.2307/412243",
    },
    {
      label:
        "Mendelberg, Karpowitz & Oliphant (2014), Gender Inequality in Deliberation (Perspect Polit)",
      url: "https://doi.org/10.1017/S1537592713003691",
    },
  ],
  whyItWorks:
    "Fast-moving group chats and meetings constantly create overlapping speaking turns (Sacks, Schegloff & Jefferson, 1974). Research on group deliberation (Mendelberg, Karpowitz & Oliphant, 2014) shows interruptions disproportionately silence quieter or lower-status speakers unless turn rights are calmly re-established. Going silent erases your point, while snapping raises heat. A steady physical hold plus a short promise to hand back right after lets you finish cleanly while protecting everyone's dignity.",
  whatItIsNot: [
    "Not shouting over the other person until they back down.",
    "Not sulking quietly and bringing it up angrily later.",
    "Not monologuing forever once you get the floor back.",
    "Not blocking urgent safety interruptions or quick factual corrections.",
    "Not a way of keeping the floor for yourself indefinitely.",
  ],
  overview: {
    coreFormula: [
      "Keep your gaze steady, raise a relaxed palm slightly if in person, and name the finish.",
      '"Hold on one sec, let me land this point first."',
      '"I want to hear that. Give me ten seconds to finish this bit."',
      "Finish in under twenty seconds, then hand the floor back as promised.",
    ],
    minimumViableMove:
      "Hold a steady hand or voice, acknowledge the cut-in briefly, and finish your point.",
    impact: "High",
    difficulty: "Medium",
    misuse:
      "It turns selfish if you claim the floor when you have already spoken far longer than everyone else, or if you promise 'ten seconds' and then ramble for three minutes without handing back.",
    bestFor: [
      "Meetings where someone talks across your final point",
      "Video calls where audio lag causes accidental double-talk",
      "Dinner tables or group catch-ups where louder voices take over",
      "Returning to a point you started before the room jumped ahead",
      "Holding your turn without sounding spiky or apologetic",
      "Phone or video calls where several people start talking at once",
    ],
  },
  notFor: [
    "Urgent safety or time-critical warnings",
    "When you have already held the floor far longer than others",
    "Helpful clarifying questions that stop you going down the wrong track",
    "You're the one who has been interrupting others and should be listening.",
    "The person speaking over you is giving an instruction and your point can wait until after.",
    "A lively group chat where everyone expects overlap and enjoys it.",
  ],
  phraseBank: [
    {
      id: "mid_sentence_hold",
      label: "Mid-sentence holds",
      tag: "Keep the floor smoothly",
      tone: "Direct",
      phrases: [
        "Hold on one sec, let me land this point first.",
        "Just let me finish this last piece, then I'll hand over.",
        "Bear with me ten seconds, I'm nearly at the end of it.",
        "One quick breath, let me wrap this thought up.",
        "Just one more sentence, then over to you.",
        "Let me finish this thought, then I'm all yours.",
        "Give me a tick, I'm nearly there.",
        "Let me get to the end of this and then it's yours.",
      ],
    },
    {
      id: "warm_defer_back",
      label: "Warm promise back",
      tag: "Honour their point too",
      tone: "Warm",
      phrases: [
        "I want to hear that. Give me ten seconds to finish this bit.",
        "Good point, hang onto that for one second while I finish.",
        "Come straight in right after me, I've got one line left.",
        "Keen to hear your view right after I land this last bit.",
        "Hold that thought, I'll pass straight back to you in a moment.",
        "I'd love your take, just let me finish this bit first.",
        "You'll want to hear this next bit, then you can jump in.",
      ],
    },
    {
      id: "delayed_reclaim",
      label: "Delayed reclaim",
      tag: "When the room jumped ahead",
      tone: "Direct",
      phrases: [
        "Can I quickly finish my thought from a minute ago?",
        "Jumping back to what I was saying before we jumped ahead.",
        "Before we move on, I've got one quick line left on the earlier point.",
        "Let me jump back to the timeline point I started.",
        "Before we lock that in, let me finish the piece I started.",
        "Sorry to circle back, there was one more part to that point.",
        "Going back to the earlier bit for a second, I didn't get to finish.",
      ],
    },
    {
      id: "work_meetings",
      label: "Meetings and calls",
      tag: "Workplace and Zoom",
      tone: "Professional",
      phrases: [
        "I'll pass to you in a moment, just want to finish the budget piece.",
        "Small lag on the call, let me wrap this sentence and hand straight over.",
        "Hang on one moment, let me finish the recommendation so we have the full picture.",
        "I'm nearly done on the timing, then let's hear your read.",
        "Thanks, let's get your view right after I finish this last point.",
        "Before we move to the next item, could I add the last piece on this one?",
        "Can I get thirty more seconds on this, then I'll stop?",
      ],
    },
    {
      id: "quick_overlap",
      label: "Accidental overlap",
      tag: "Short fast reset",
      tone: "Quick",
      phrases: [
        "Sorry, you go, or I'll finish in five seconds.",
        "One quick line left, then over to you.",
        "Just wrapping up, go ahead straight after.",
        "Nearly done, ten seconds.",
        "Let me land this last bit.",
        "Go ahead, then I'll pick it back up.",
      ],
    },
    {
      id: "firm_boundary",
      label: "Serial interrupter",
      tag: "When politeness isn't landing",
      tone: "High-stakes",
      phrases: [
        "Alex, please let me finish my sentence before jumping in.",
        "I keep getting cut off before I finish. Give me twenty seconds to land it.",
        "Hold on, I haven't finished speaking yet.",
        "I always wait for your turn. Let me finish mine.",
        "I'd like to finish my sentence before we move on.",
        "Let me complete this thought, it's the bit that matters most.",
      ],
    },
    {
      id: "repair",
      label: "After a sharp hold",
      tag: "Keep warmth after reclaiming",
      tone: "Repair",
      phrases: [
        "That came out sharper than I meant, I just wanted to finish the thought.",
        "Sorry, over to you now, thanks for waiting.",
        "Thanks for holding on. What were you going to add?",
        "Sorry if that sounded blunt, I didn't want to lose the thread. Over to you.",
        "Thanks for letting me finish. Your turn.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "It is an honest overlap or video-call lag",
      action: "Keep your voice steady, give a five-second bridge, and wrap up.",
      phrase: "One quick line left, then over to you.",
    },
    {
      condition: "An eager person cuts across you mid-thought",
      action: "Acknowledge their energy and promise the very next turn.",
      phrase: "I want to hear that. Give me ten seconds to finish this bit.",
    },
    {
      condition: "The conversation already moved past your point",
      action: "Wait for a natural breath, then bridge back cleanly.",
      phrase: "Can I quickly finish my thought from a minute ago?",
    },
    {
      condition: "The same person interrupts you repeatedly",
      action: "Name it plainly in a calm, downward tone.",
      phrase: "Alex, please let me finish my sentence before jumping in.",
    },
    {
      condition: "Your reclaim sounded stiffer than intended",
      action: "Hand back warmly as soon as you finish.",
      phrase: "Thanks for holding on. What were you going to add?",
    },
    {
      condition: "Lag on a video call keeps making you talk over each other",
      action: "Wait for a clear gap and signal your last line.",
      phrase:
        "Sorry, the lag's making us talk over each other. Let me finish this bit and then I'll pass to you.",
    },
  ],
  ladder: [
    {
      weak: "(Stops talking completely and looks down)",
      better: '"Excuse me, I was speaking!"',
      best: '"I want to hear that. Give me ten seconds to finish this bit."',
    },
    {
      weak: "(Talks faster and louder until both voices clash)",
      better: '"Wait, hang on."',
      best: '"Hold on one sec, let me land this point first."',
    },
    {
      weak: "(Stays quiet the whole meeting, then vents afterwards)",
      better: '"Sorry to interrupt the new topic..."',
      best: '"Can I quickly finish my thought from a minute ago?"',
    },
    {
      weak: '(Laughs awkwardly and says "never mind")',
      better: '"Sorry, can I just finish?"',
      best: '"Give me ten seconds to wrap this up, then I\'d love your view."',
    },
  ],
  scenarios: [
    {
      situation: "Team meeting where a colleague jumps in over your last point",
      move: "Hold steady gaze, raise one relaxed hand slightly, and promise their turn next.",
      phrase: "I want to hear that. Give me ten seconds to finish this bit.",
    },
    {
      situation: "Dinner table story gets hijacked mid-punchline",
      move: "Keep smiling, signal one line left, and land it fast.",
      phrase: "Hold on one sec, let me land this point first.",
    },
    {
      situation: "Video call lag causes repeated double-talk",
      move: "Name the lag lightly and take a crisp ten-second finish.",
      phrase:
        "Small lag on the call, let me wrap this sentence and hand straight over.",
    },
    {
      situation: "The group moved on before you finished an important snag",
      move: "Wait for a breath, then reclaim briefly without apologising.",
      phrase: "Can I quickly finish my thought from a minute ago?",
    },
    {
      situation: "A chronic interrupter cuts across you a third time",
      move: "Drop pitch and set a clean turn boundary.",
      phrase: "Alex, please let me finish my sentence before jumping in.",
    },
    {
      situation: "A family catch-up where everyone is talking over each other",
      move: "Raise a hand gently and say how long you need.",
      phrase: "Hang on, let me finish this one bit and then it's your turn.",
    },
  ],
  calibration: {
    working: [
      "The interrupter pauses and nods.",
      "You finish concisely in under twenty seconds.",
      "You hand the floor back smoothly as promised.",
      "The room treats your point as part of the decision.",
      "You don't feel resentful after the meeting.",
      "People start waiting for your last sentence before they speak.",
    ],
    adjust: [
      "They keep talking straight over you: ask an ally or use TC150, or state a direct firm boundary.",
      "You notice you're rambling after reclaiming the floor: land the plane fast (TC151).",
      "Your voice crept up in pitch and speed: drop your pace by one notch.",
      "You apologised three times just for speaking: swap 'sorry' for 'give me ten seconds'.",
      "You get the floor and go well past twenty seconds: stop at the headline and hand it back (TC044).",
      "They cut in again right after you hand over: acknowledge them and let them go, you've already made your point.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot self-silencing",
      task: "Notice every time today you swallow the rest of your sentence when someone overlaps you. Just log it without judging.",
    },
    {
      day: "Day 2",
      title: "Keep steady volume",
      task: "Practise finishing a sentence at the exact same calm volume when background noise or cross-talk starts, instead of trailing off.",
    },
    {
      day: "Day 3",
      title: "The 10-second promise",
      task: 'Say "I want to hear that. Give me ten seconds to finish this bit" out loud three times until it sounds warm and natural.',
    },
    {
      day: "Day 4",
      title: "Delayed reclaim",
      task: 'Practise "Can I quickly finish my thought from a minute ago?" for moments where the topic already jumped ahead.',
    },
    {
      day: "Day 5",
      title: "Video-call lag reset",
      task: "On your next online call, use a calm five-second hold once instead of awkwardly bowing out every time audio overlaps.",
    },
    {
      day: "Day 6",
      title: "Finish fast and hand back",
      task: "Time yourself landing your reclaimed point in under fifteen seconds, then immediately invite the other person in.",
    },
    {
      day: "Day 7",
      title: "Live test and review",
      task: "Use one graceful floor reclaim in a real meeting or group dinner, then note how smoothly the turn transferred.",
    },
  ],
  checklist: [
    "Did I hold a calm, steady volume instead of trailing off or shouting?",
    "Did I avoid apologising for taking a normal turn?",
    "Did I promise their turn next when helpful?",
    "Did I finish concisely instead of dragging it out?",
    "Did I actually hand the floor back as promised?",
    "Did I keep it friendly rather than telling them off?",
  ],
  example: {
    without: [
      "You: \"The main catch with Friday's roster is we haven't checked...\"",
      'Maya: "Oh, we should definitely add two extra shifts on Saturday!"',
      'You: "Actually, okay, never mind, you go."',
      "Why it fails: you vanish mid-sentence, the real snag stays hidden, and you feel sidelined.",
    ],
    with: [
      "You: \"The main catch with Friday's roster is we haven't checked\" (Maya starts talking over you)",
      'Maya: "Oh, we should definitely add two extra shifts on Saturday!"',
      "You: \"I want to hear that. Give me ten seconds to finish this bit. We haven't checked who has keys for early open, so let's lock that in first. Over to you, Maya.\"",
      'Maya: "Good catch, sorry for jumping in. What did you think about Saturday?"',
      "Why it works: acknowledging Maya's enthusiasm while holding ten seconds keeps everyone warm and gets the real point landed.",
    ],
    note: "Promising the very next turn makes almost any interrupter pause willingly.",
  },
  influencePayoff: {
    feeling:
      '"They hold their ground without making anyone feel slapped down."',
    principle:
      "Calmly reclaiming your turn protects both your contribution and the warmth of the room, preventing silent resentment or shouting matches.",
    gains: [
      "Your key points actually get heard and acted on",
      "Prevents the resentment of constantly being talked over",
      "Keeps group conversations civil without power struggles",
      "Models turn-taking respect for quieter people in the room (TC150)",
      "Builds quiet authority in meetings and social groups",
    ],
    whyMostFail: [
      "They drop their voice and trail off the instant someone overlaps.",
      "They speed up frantically, losing clarity and sounding rattled.",
      "They snap angrily, turning a minor overlap into a turf war.",
      "They win the floor back and then ramble for three minutes.",
    ],
  },
  fieldTip: {
    headline: "Promise them the very next turn.",
    body: "Scolding an interrupter makes them defensive. Telling them 'I want to hear that, give me ten seconds to finish this bit' signals respect while keeping your turn, then hand straight back as promised.",
    example: '"Hold on one sec, let me land this point first."',
    dont: '"Excuse me, I wasn\'t finished!"',
    do: '"I want to hear that. Give me ten seconds to finish this bit."',
  },
  method: [
    {
      step: "1",
      title: "Don't flinch or drop volume",
      body: "Keep your breathing steady and your volume level. Trailing off signals that you are yielding the floor.",
    },
    {
      step: "2",
      title: "Use a calm physical cue",
      body: "In person, raise a relaxed open palm slightly or hold steady eye contact. On a call, keep your tone unhurried.",
    },
    {
      step: "3",
      title: "Bridge with a short time promise",
      body: "Acknowledge their eagerness in two words and ask for five or ten seconds to land your point.",
      examples: [
        {
          label: "Say",
          text: '"Hold on one sec, let me land this point first."',
        },
        {
          label: "Warm",
          text: '"I want to hear that. Give me ten seconds to finish this bit."',
        },
      ],
    },
    {
      step: "4",
      title: "Land in under twenty seconds",
      body: "Give the headline cleanly (TC044 / TC151). Earning the floor back comes with the duty to be crisp.",
    },
    {
      step: "5",
      title: "Hand back as promised",
      body: "Pass straight back to them once your last line lands so the promise builds trust.",
    },
  ],
  liveThreadClues: [
    "Someone starts speaking over your last clause",
    "Online call lag causing awkward double-talk",
    "A dominant talker hijacks your half-finished idea",
    "You swallow your sentence mid-air",
    "You catch yourself speeding up to beat an interruption",
    "You notice you've stopped mid-sentence and nobody has noticed.",
  ],
  depthDial: [
    {
      depth: "Micro-hold",
      useWhen: "accidental overlap or quick video-call lag",
      phrase: "Just one more sentence, then over to you.",
    },
    {
      depth: "Named promise",
      useWhen: "someone eager cuts across you mid-point",
      phrase: "I want to hear that. Give me ten seconds to finish this bit.",
    },
    {
      depth: "Delayed loop",
      useWhen: "the room already jumped onto the next topic",
      phrase: "Can I quickly finish my thought from a minute ago?",
    },
    {
      depth: "Firm boundary",
      useWhen: "a chronic interrupter keeps cutting you off",
      phrase: "Alex, please let me finish my sentence before jumping in.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Speeding up frantically when interrupted",
      soundsLike: "Rushing twenty words into one breathless blurt",
      better: '"Hold on one sec, let me land this point first."',
    },
    {
      mistake: "Apologising for speaking",
      soundsLike: '"Sorry, sorry, it doesn\'t matter, go ahead."',
      better: '"Just one more sentence, then over to you."',
    },
    {
      mistake: "Monologuing after winning the floor",
      soundsLike: "Promising ten seconds and talking for three minutes",
      better: "Give one crisp sentence, then pass straight back.",
    },
    {
      mistake: "Snapping in frustration",
      soundsLike: '"Can nobody let me speak for once?!"',
      better: '"Alex, please let me finish my sentence before jumping in."',
    },
    {
      mistake: "Waiting for a perfect gap",
      soundsLike: "Sitting on your point until the meeting ends.",
      better: '"Before we move on, can I add one thing on that?"',
    },
    {
      mistake: "Naming the interrupter",
      soundsLike: '"You always do this."',
      better: '"I want to hear that. Give me ten seconds first."',
    },
    {
      mistake: "Pitching your voice up",
      soundsLike: "Getting higher and faster to talk over the top of them.",
      better:
        "Keep your pace steady and slightly lower, then use the hold line.",
    },
  ],
  recoveryPhrases: [
    "That came out sharper than I meant, I just wanted to finish the thought.",
    "Sorry, over to you now, thanks for waiting.",
    "Thanks for holding on. What were you going to add?",
    "Sorry if that sounded blunt, I didn't want to lose the thread. Over to you.",
    "Sorry, I said that more sharply than I meant. Over to you.",
    "Thanks for waiting, that was the last bit. What did you want to add?",
    "I know I held you up there, so what was your point?",
  ],
  bestRecoveryLine:
    "Sorry if that sounded sharp, I just didn't want to lose the thread. Over to you.",
  chains: [
    {
      label: "Reclaim then land the plane",
      sequence:
        "Graceful floor reclaim (TC139), then landing the plane (TC151)",
      example: [
        '"Hold on one sec, let me land this point first."',
        '"Good chat, let\'s lock in the next step before we move on."',
      ],
    },
    {
      label: "Reclaim then rescue others",
      sequence:
        "Graceful floor reclaim (TC139), then conversation re-entry after interruption (TC071)",
      example: [
        '"Let me wrap this last bit, then I want to bring Sam back in."',
        '"Sam, you were saying something earlier before we got cut off, want to pick that back up?"',
      ],
    },
    {
      label: "Reclaim then pause",
      sequence: "Graceful floor reclaim (TC139), then strategic pause (TC035)",
      example: [
        '"Give me ten seconds to finish this bit."',
        '"That\'s the last piece. Over to you."',
      ],
    },
    {
      label: "Reclaim then bring others in",
      sequence:
        "Graceful floor reclaim (TC139), then bringing quiet voices in (TC150)",
      example: [
        '"Let me finish this point and then I\'ll hand over."',
        "\"Before we move on, I'd like to hear from anyone who hasn't had a say yet.\"",
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC071",
      reason:
        "Conversation re-entry after interruption: use TC071 to rescue someone else who got cut off; use TC139 to hold your own floor.",
    },
    {
      id: "TC150",
      reason:
        "Bringing quiet voices in: invite quieter people back after loud cross-talk.",
    },
    {
      id: "TC114",
      reason:
        "Calm stillness: steady posture and hands make a floor hold look effortless.",
    },
    {
      id: "TC151",
      reason:
        "Landing the plane: finish crisply once you have reclaimed the floor.",
    },
    {
      id: "TC044",
      reason:
        "BLUF gives the headline fast so your reclaimed ten seconds are used well.",
    },
    {
      id: "TC035",
      reason:
        "Strategic pause lets your last line sit before you hand the floor back.",
    },
  ],
};
