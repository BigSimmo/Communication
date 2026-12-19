import type { CardData } from "../card-types";

export const TC138: CardData = {
  id: "TC138",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC138/TC138_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC138/TC138_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC138/TC138_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC138/TC138_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC138/TC138_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Keltner et al. (2001), Just teasing: A conceptual analysis and empirical review (Psychol Bull / PubMed)",
      url: "https://pubmed.ncbi.nlm.nih.gov/11316012/",
    },
    {
      label: "McGraw & Warren (2010), Benign violations (Psychol Sci)",
      url: "https://doi.org/10.1177/0956797610376073",
    },
  ],
  whyItWorks:
    "Teasing sits on a thin line between mild provocation and playful social bonding (Keltner et al., 2001). When a mate or colleague ribs you lightly, snapping back seriously or freezing in place signals low ease and turns harmless banter into status friction. Under benign-violation theory (McGraw & Warren, 2010), humour stays safe when both people signal playfulness without real threat. Owning or playfully amplifying a light jab for one beat, then steering smoothly back to the conversation, keeps the vibe warm and takes the sting out straight away.",
  whatItIsNot: [
    "Not putting up with genuine bullying, cruelty, or repeated disrespect.",
    "Not trying to out-roast the other person in front of a crowd.",
    "Not laughing along when a joke actually crosses your line.",
    "Not swallowing barbed digs disguised as 'only joking' (switch to TC140 if it repeats).",
    "Not a performance where you have to be funnier than the person teasing.",
  ],
  overview: {
    coreFormula: [
      "Read the tone first: harmless stir or real barb.",
      "Keep your face and shoulders loose, then smile, own it lightly, or playfully exaggerate it.",
      'Steer straight on: "Fair call, I definitely earned that one. How\'s your week looking?"',
      "If the joke turns sharp or repetitive, set a calm, plain cap and move on.",
    ],
    minimumViableMove:
      "Smile, agree-and-amplify or shrug lightly, then steer back without biting.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "It backfires if you escalate into a point-scoring roast battle, or force a tight smile while visibly bristling. Never use light banter deflection to excuse repeated personal attacks.",
    bestFor: [
      "Friendly BBQ, pub, or sideline ribbing among mates and family",
      "Light colleague teasing about a quirk, coffee order, or minor slip",
      "Early-stage dates where playful teasing tests warmth and ease",
      "Groups watching to see whether you stay relaxed under a mild poke",
      "Turning an awkward moment into shared laughter without tension",
      "Welcoming ribbing at a new workplace or social club without bristling",
    ],
  },
  notFor: [
    "Repeated targeted digs disguised as jokes",
    "Power-imbalanced harassment where a direct boundary is needed",
    "Moments where someone is genuinely upset or hurt",
    "Serious feedback or safety conversations",
    "A topic you've already asked people to leave alone.",
    "A formal setting where banter would sound out of place, like a client presentation.",
  ],
  phraseBank: [
    {
      id: "agree_amplify",
      label: "Agree and amplify",
      tag: "Playful self-own",
      tone: "Warm",
      phrases: [
        "Fair call, I definitely earned that one.",
        "Look, someone had to keep standards low today.",
        "Guilty as charged, I'll own that.",
        "Yeah, peak form right there.",
        "Honestly, that might be my personal best.",
        "I walked straight into that one.",
        "Yep, it's a gift, really.",
        "I'll take that on the chin.",
      ],
    },
    {
      id: "quick_shrug",
      label: "Quick light shrugs",
      tag: "One-beat ease",
      tone: "Quick",
      phrases: [
        "Touché.",
        "Fair shot.",
        "You got me there.",
        "Can't even argue with that.",
        "Yeah, fair enough.",
        "Rough, no mercy in this room.",
        "Ha, fair.",
        "You've got me.",
      ],
    },
    {
      id: "light_pivot",
      label: "Own it and steer",
      tag: "Back to the thread",
      tone: "Warm",
      phrases: [
        "Haha, alright, fair shot. Back to the weekend though, how was the trip?",
        "Touché. Anyway, did you end up hearing back from them?",
        "Rough, no mercy in this room. So what's the actual plan?",
        "I walked right into that. Moving on, what did you think of the game?",
        "I'll take the hit on that. So how did yesterday go?",
        "Fair hit, still turned up with snacks though. How's work been?",
        "Fair enough, I did earn that. Now, what are we eating?",
      ],
    },
    {
      id: "work_banter",
      label: "At work",
      tag: "Relaxed colleague ribbing",
      tone: "Professional",
      phrases: [
        "Look, it keeps the team humble.",
        "Good to know my colour-coding finally got noticed.",
        "Fair call, I'll cop that. Now let's look at Friday's schedule.",
        "I'm keeping everyone entertained, clearly. Ready to kick off?",
        "Haha, noted. On the actual numbers though, here's where we sit.",
        "Guilty, the spreadsheet does have too many tabs. Right, who's got the update?",
      ],
    },
    {
      id: "cool_boundary",
      label: "Calm cap if it drags",
      tag: "When banter gets old",
      tone: "Direct",
      phrases: [
        "Alright, I get the joke. Let's leave that one there.",
        "Funny once, getting a bit old now.",
        "Easy, I'm all good on that topic.",
        "Alright, joke's done its dash. What's next?",
        "I hear you, let's park that one and move on.",
        "Okay, that one's had its run. What else is on?",
      ],
    },
    {
      id: "repair",
      label: "If you bit back too hard",
      tag: "Reset warmth",
      tone: "Repair",
      phrases: [
        "Sorry, bit touchy today, I know you were only stirring.",
        "Alright, I bit too hard on that one. All good.",
        "Sorry, bit tired today, I know you were only stirring.",
        "Came back a bit sharp there, my bad. Carry on.",
        "Let me laugh that one off properly, I walked right into it.",
        "Ha, sorry, that came out snippier than I meant.",
      ],
    },
    {
      id: "high_stakes",
      label: "Testing if it's serious",
      tag: "When the crowd watches",
      tone: "High-stakes",
      phrases: [
        "Sounds like there might be a real point under that joke. Want to tell me straight?",
        "Happy to laugh at myself, though let me know if that's actually bugging you.",
        "We can joke about it later, right now let's sort the plan.",
        "I'm all for a stir, just not on that topic today.",
        "I don't mind a stir, though that particular topic isn't one I'm keen on today.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "It is friendly, one-off ribbing",
      action: "Smile, own it lightly, and move on.",
      phrase: "Fair call, I walked straight into that one.",
    },
    {
      condition: "The whole group is laughing along",
      action: "Agree and playfully exaggerate it without biting back.",
      phrase: "Look, someone had to lower the bar for everyone else.",
    },
    {
      condition: "The same joke is getting dragged out or sharp",
      action: "Cap it calmly without heat and steer to the next topic.",
      phrase: "Alright, joke's done its dash. What's next?",
    },
    {
      condition: "The tease hides a real dig or resentment",
      action: "Drop banter mode and invite straight talk cleanly (TC140).",
      phrase: "Sounds like there might be a real point under that. What's up?",
    },
    {
      condition: "You already snapped defensively",
      action: "Name it lightly once and reset the room.",
      phrase: "Sorry, bit tired today, I know you were only stirring.",
    },
    {
      condition: "Someone teases you in front of people you've just met",
      action: "Stay relaxed and make a quick joke at your own expense.",
      phrase: "Yep, that's me, always the last one in the door.",
    },
  ],
  ladder: [
    {
      weak: '"Why are you always having a go at me?"',
      better: '"Haha, very funny."',
      best: '"Fair shot, I walked straight into that. How\'s your week going?"',
    },
    {
      weak: '"At least I don\'t dress like you." (retaliating)',
      better: '"Yeah, well, I was busy."',
      best: '"Guilty as charged. Honestly, that might be my personal best."',
    },
    {
      weak: "(Stiff silence and tight jaw while everyone watches)",
      better: '"Okay, can we drop it?"',
      best: '"Alright, I get the joke. Let\'s park that one and move on."',
    },
    {
      weak: '"Oh, so you think you\'re funny, do you?"',
      better: '"Ha, okay, very good."',
      best: '"You got me, that\'s a decent one. Anyway, how did the match go?"',
    },
  ],
  scenarios: [
    {
      situation: "Mates ribbing you at a BBQ for arriving late",
      move: "Own it lightly with a grin and pivot to catching up.",
      phrase: "Fair call, I definitely earned that one. How's your week been?",
    },
    {
      situation: "Colleague teasing your super-neat desk",
      move: "Playfully exaggerate it and bring them back to the task.",
      phrase:
        "Good to know my colour-coding finally got noticed. Ready to kick off?",
    },
    {
      situation: "Date teasing your overly complicated coffee order",
      move: "Agree and amplify, then bounce curiosity back.",
      phrase:
        "Someone had to keep the barista on their toes. What's your go-to order?",
    },
    {
      situation: "A mate keeps recycling the same embarrassing story",
      move: "Cap it evenly without losing your cool.",
      phrase:
        "Funny once, getting a bit old now. How did Saturday end up going?",
    },
    {
      situation: "You realise you got prickly over a harmless stir",
      move: "Drop the guard and reset in one short line.",
      phrase: "Sorry, bit tired today, I know you were only stirring.",
    },
    {
      situation: "Teased about your team losing the footy",
      move: "Cop it with a grin and turn the question back.",
      phrase: "Fair enough, we were terrible. How did your lot go?",
    },
  ],
  calibration: {
    working: [
      "Laughter settles naturally and everyone relaxes.",
      "The banter moves on within one or two beats.",
      "The person who teased warms up or shifts to real chat.",
      "You feel loose in your shoulders instead of braced.",
      "Nobody feels humiliated or cornered.",
      "You find yourself laughing properly instead of only for show.",
    ],
    adjust: [
      "They double down with sharper jabs: switch to TC140 to clarify or set a limit.",
      "Your smile feels tight and your jaw is clenched: drop your shoulders and use a plain cap.",
      "The joke touches something genuinely painful: say clearly that topic is off limits.",
      "You accidentally turned it into a roast contest: stop trading shots and pivot.",
      "Someone else in the group is the target: step in and redirect rather than piling on.",
      "They keep going after you've laughed it off: use a calm cap such as 'Alright, enough of that one'.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the bristle",
      task: "Notice the first half-second urge to defend yourself when someone ribs you. Change nothing yet, just catch the reflex.",
    },
    {
      day: "Day 2",
      title: "Relax the face first",
      task: "Practise dropping your shoulders and giving a half-smile before answering any mild tease.",
    },
    {
      day: "Day 3",
      title: "Agree-and-amplify reps",
      task: 'Write three playful self-owns for things friends stir you about, such as "Guilty as charged" or "Someone had to keep standards low."',
    },
    {
      day: "Day 4",
      title: "One-breath pivot",
      task: "Pair one playful line with a forward question so the joke ends naturally in under five seconds.",
    },
    {
      day: "Day 5",
      title: "Sort banter from digs",
      task: "Write down two signs of harmless play (warm eyes, one-off) versus two signs of a real barb (repetitive, chilly crowd).",
    },
    {
      day: "Day 6",
      title: "Practise the calm cap",
      task: 'Say "Alright, I get the joke. Let\'s leave that one there" out loud in a flat, relaxed voice with zero heat.',
    },
    {
      day: "Day 7",
      title: "Real-world test",
      task: "Handle one piece of everyday ribbing with a relaxed shrug or amplify-and-pivot, and note how fast the vibe stayed warm.",
    },
  ],
  checklist: [
    "Did I check whether the intent was playful or sharp?",
    "Did I keep my face and shoulders loose?",
    "Did I avoid firing a defensive counter-jab?",
    "Did I pivot smoothly within one breath?",
    "If it crossed a line, did I cap it calmly instead of faking a laugh?",
    "Did I leave the other person's dignity alone while I was being playful?",
  ],
  example: {
    without: [
      'Mate: "Look who finally turned up. Did you get lost on the way from the couch?"',
      'You: "That\'s actually pretty rude, I had heaps on this morning."',
      'Mate: "Easy mate, just stirring."',
      'You: "Yeah well, it\'s annoying."',
      "Why it fails: treating a light stir like a courtroom accusation makes the moment heavy and puts everyone on edge.",
    ],
    with: [
      'Mate: "Look who finally turned up. Did you get lost on the way from the couch?"',
      'You: "Fair hit, I walked straight into that. Still turned up with snacks though. How\'s your week been?"',
      'Mate: "Haha, alright, snacks buy you a pass. How\'s the new place going?"',
      "Why it works: owning it lightly removes all the friction in one beat and gets the catch-up rolling.",
    ],
    note: "Banter only lands as an attack if you brace against it. Stay loose, smile, and steer straight on.",
  },
  influencePayoff: {
    feeling:
      '"They don\'t take themselves too seriously, and nothing rattles them."',
    principle:
      "Meeting light teasing with warmth and humour signals high social comfort, whereas biting back or sulking amplifies the jab.",
    gains: [
      "Keeps friendly catch-ups and work banter relaxed",
      "Signals confidence without having to out-roast anyone",
      "Diffuses awkward attention in groups in seconds",
      "Separates harmless mateship from real boundary breaches",
      "Prevents minor teasing from spiralling into touchy resentment",
    ],
    whyMostFail: [
      "They answer playful teasing like a literal criticism.",
      "They try to fire back a harsher roast and escalate tension.",
      "They force a stiff fake laugh while visibly fuming.",
      "They laugh along with repeated disrespect instead of capping it.",
    ],
  },
  fieldTip: {
    headline:
      "Banter loses all its sting the second you refuse to treat it like an attack.",
    body: "When someone ribs you lightly, drop your shoulders first. One warm grin and a playful agree-and-amplify line turns you from a target into a co-conspirator, then lets you steer straight back to what matters.",
    example:
      '"Fair call, I definitely earned that one. How\'s your week looking?"',
    dont: '"Why do you always have to bring that up?"',
    do: '"Guilty as charged. Anyway, how did yesterday go?"',
  },
  method: [
    {
      step: "1",
      title: "Read the intent",
      body: "Check whether it is a playful nudge (warm eyes, shared laugh, one-off) or a real barb (chilly tone, repeated, punching down).",
    },
    {
      step: "2",
      title: "Loosen face and shoulders",
      body: "Drop your shoulders and soften your expression before speaking. Your body sets whether the room reads play or threat.",
    },
    {
      step: "3",
      title: "Own or amplify for one beat",
      body: "Agree lightly or exaggerate the joke for two seconds so there is nothing to push against.",
      examples: [
        { label: "Own it", text: '"Fair call, I definitely earned that one."' },
        {
          label: "Amplify",
          text: '"Look, someone had to keep standards low today."',
        },
      ],
    },
    {
      step: "4",
      title: "Pivot to a live thread",
      body: "Don't linger on the joke. Ask a natural forward question in the same breath.",
    },
    {
      step: "5",
      title: "Cap it if it repeats",
      body: "If the teasing drags on or gets sharp, switch cleanly to a calm limit without drama.",
      examples: [
        {
          label: "Calm cap",
          text: "\"Alright, joke's done its dash. What's next?\"",
        },
      ],
    },
  ],
  liveThreadClues: [
    "Light smirk or raised eyebrow paired with a jab",
    "Group glancing at you to see if you bristle",
    "'Only joking!' testing your reaction",
    "Friendly ribbing about a minor quirk or mistake",
    "Feeling your jaw tighten over a harmless stir",
    "The room laughs and then looks at you for your reply.",
  ],
  depthDial: [
    {
      depth: "Warm shrug",
      useWhen: "harmless matey teasing in passing",
      phrase: "Guilty as charged.",
    },
    {
      depth: "Playful amplify",
      useWhen: "friendly banter in a group",
      phrase: "Honestly, that might be my personal best.",
    },
    {
      depth: "Light pivot",
      useWhen: "you want to move the chat straight on",
      phrase: "I'll take the hit on that. So how did yesterday go?",
    },
    {
      depth: "Clean stop",
      useWhen: "the joke drags on or gets sharp",
      phrase: "Alright, let's park that one and move on.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Escalating into a roast battle",
      soundsLike: '"At least I don\'t mess up my own slides!"',
      better: '"Fair hit. Now, what\'s the actual plan for Friday?"',
    },
    {
      mistake: "Tight fake smile while fuming",
      soundsLike: '"Haha... yeah, hilarious." (stiff and clipped)',
      better: '"Alright, I get the joke. Let\'s leave that one there."',
    },
    {
      mistake: "Lecturing on harmless play",
      soundsLike: '"That kind of humour isn\'t constructive."',
      better: '"Touché. Anyway, how was your weekend?"',
    },
    {
      mistake: "Swallowing real bullying",
      soundsLike: "Laughing along every week while feeling miserable",
      better:
        "\"I hear the joke, though I'm not keen on that topic. Let's drop it.\"",
    },
    {
      mistake: "Getting stuck explaining yourself",
      soundsLike: '"Actually, the train was delayed four minutes and..."',
      better: '"Guilty as charged. Moving on, ready to grab a coffee?"',
    },
    {
      mistake: "Joking at someone else's expense",
      soundsLike: "Turning the joke onto a third person who isn't even there.",
      better: '"Fair shot, I earned that."',
    },
    {
      mistake: "Over-agreeing for ages",
      soundsLike:
        "Keeping the self-mocking going for five minutes until it turns uncomfortable.",
      better: "One beat of agreement, then pivot.",
    },
  ],
  recoveryPhrases: [
    "Sorry, bit touchy today, I know you were only stirring.",
    "Alright, I bit too hard on that one. All good.",
    "Sorry, bit tired today, I know you were only stirring.",
    "Came back a bit sharp there, my bad. Carry on.",
    "Let me laugh that one off properly, I walked right into it.",
    "Ha, sorry, that came out snippier than I meant.",
    "I took that too seriously, my bad. Go on, what were you saying?",
  ],
  bestRecoveryLine: "Sorry, bit tired today, I know you were only stirring.",
  chains: [
    {
      label: "Banter into inside-joke callback",
      sequence:
        "Playful banter deflection (TC138), then light inside-joke callback (TC156)",
      example: [
        '"Fair call, I definitely earned that one."',
        '"Still bringing better snacks than last month though."',
      ],
    },
    {
      label: "When banter turns barbed",
      sequence:
        "Playful banter deflection (TC138), then defusing passive-aggression (TC140)",
      example: [
        '"Alright, joke\'s done its dash."',
        "\"If something actually isn't working for you, I'd rather hear it straight.\"",
      ],
    },
    {
      label: "When the tease keeps repeating",
      sequence:
        "Playful banter deflection (TC138), then fogging and broken record (TC107)",
      example: [
        '"You might be right that I\'m fussy about my coffee."',
        '"I\'m still sticking with my usual order though."',
      ],
    },
    {
      label: "Banter then conversation thread",
      sequence:
        "Playful banter deflection (TC138), then conversation threading (TC038)",
      example: [
        '"Fair shot, I walked straight into that."',
        '"Speaking of walking in late, how did that trip you mentioned last time go?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC140",
      reason:
        "Defusing passive-aggression: switch here when teasing isn't playful and carries real hostility.",
    },
    {
      id: "TC141",
      reason:
        "Shaking off a social slip: use when you caused the awkward moment yourself rather than being ribbed.",
    },
    {
      id: "TC091",
      reason:
        "Forced-humour restraint: the flip side, knowing when NOT to make a joke yourself.",
    },
    {
      id: "TC107",
      reason:
        "Fogging and broken record: calm agreement plus steady repetition when someone won't drop a dig.",
    },
    {
      id: "TC156",
      reason:
        "Light inside-joke callbacks: turn shared teasing into warm ongoing rapport.",
    },
    {
      id: "TC038",
      reason:
        "Conversation threading helps you pivot off the joke onto something they said earlier.",
    },
  ],
};
