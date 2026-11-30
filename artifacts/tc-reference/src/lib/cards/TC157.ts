import type { CardData } from "../card-types";

export const TC157: CardData = {
  id: "TC157",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC157/TC157_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC157/TC157_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC157/TC157_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC157/TC157_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC157/TC157_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Cantarero, Byrka & Van Tilburg (2019), Saying good and bad things behind someone's back or to their face (Soc Psychol Bull)",
      url: "https://doi.org/10.32872/spb.v14i1.25804",
    },
    {
      label:
        "Feinberg et al. (2012), The virtues of gossip: Reputational information sharing as prosocial behavior (JPSP)",
      url: "https://doi.org/10.1037/a0026650",
    },
  ],
  whyItWorks:
    "Behind-the-back praise means noticing and stating one specific, grounded strength about someone when they are not in the room. It also includes passing along kind words you heard someone else say about the person in front of you. Because there is zero obvious flattery payoff when the target cannot hear you, listeners read it as fair-minded and trustworthy, and positive reputation norms spread naturally through the group (Cantarero, Byrka & Van Tilburg, 2019 and Feinberg et al., 2012). Keep every compliment true, specific, and plain rather than sycophantic spin.",
  whatItIsNot: [
    "Not sycophantic spin, office politics, or sucking up through third parties.",
    "Not vague hype like 'She is an absolute legend' with zero concrete basis.",
    "Not praising one friend mainly to put down someone else in the room.",
    "Not sharing private stories about someone under the cover of a compliment.",
    "Not expecting a favour back or asking the listener to pass it on.",
  ],
  overview: {
    coreFormula: [
      "Wait for a natural moment where the absent person's name or work comes up.",
      "Name one concrete, honest thing they did well.",
      "Keep your tone matter-of-fact rather than gushing.",
      "Move right on with the conversation without expecting applause.",
    ],
    minimumViableMove:
      "Say one specific, genuine good thing about someone when they are not in the room.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Using strategic flattery about powerful people so word gets back to them, exaggerating minor effort into overblown praise, or praising one person to subtly belittle someone present.",
    bestFor: [
      "Casual friend catch-ups when mutual friends come up naturally",
      "Team meetings or coffee chats when an absent colleague deserves credit",
      "Warming up two people's impression of each other before they meet",
      "Relaying genuine appreciation you heard someone else say earlier",
      "Setting a fair, generous tone in a group that sometimes slips into complaining",
    ],
  },
  notFor: [
    "Turning a genuine conflict resolution into fake positivity",
    "Using praise about Person A to subtly criticise Person B sitting opposite you",
    "Passing on words the original speaker meant privately or sarcastically",
    "Inflating ordinary competence when everyone knows something actually went wrong",
    "Performing loyalty to impress a boss or senior gatekeeper",
  ],
  phraseBank: [
    {
      id: "quick-social",
      label: "Quick everyday nods",
      tag: "Casual and natural",
      tone: "Quick",
      phrases: [
        "Honestly, Liam is the reason that dinner even came together. He sorted half the prep quietly.",
        "You would like working with Priya. She keeps her head when things get noisy.",
        "To be fair, Maya handled that tricky client call brilliantly yesterday.",
        "Dan is really thorough on the detail. Worth asking him before you lock it in.",
        "Chloe always remembers everyone's birthdays without making a song and dance about it.",
        "Sam is quietly one of the easiest people to travel with.",
      ],
    },
    {
      id: "relay-praise",
      label: "Passing kind words along",
      tag: "Deliver positive reputation",
      tone: "Warm",
      phrases: [
        "By the way, Tom told me earlier how helpful your notes were last week.",
        "Just so you know, Hannah was raving about that pasta bake you made on Sunday.",
        "Jess mentioned yesterday how calm you kept when the bookings got muddled.",
        "Before I forget, Ben said working with you on the draft saved him half a day.",
        "Sarah told me you gave her the best advice about shifting suburbs.",
        "Marcus said your checklist is the only reason Tuesday ran on time.",
      ],
    },
    {
      id: "work-credit",
      label: "Workplace fairness",
      tag: "Matter-of-fact credit",
      tone: "Professional",
      phrases: [
        "Nadia actually spotted that schedule clash two weeks ago before it bit us.",
        "A lot of why this looks tidy today is Owen's cleanup on the early numbers.",
        "Leo has a great knack for keeping quiet people included in workshops.",
        "Rachel wrote the clearest summary I have read all month on that issue.",
        "If anyone knows the messy history cleanly without blaming people, it is Tessa.",
        "Devon picked up the new system faster than anyone else I have seen join this year.",
      ],
    },
    {
      id: "direct-specific",
      label: "Direct recommendation",
      tag: "Grounded and crisp",
      tone: "Direct",
      phrases: [
        "Ask Claire. She never sugar-coats things and always knows the practical fix.",
        "If you need someone reliable on the Friday shift, Jordan never drops the ball.",
        "Tariq is the person I trust most when a plan needs a sanity check.",
        "Keira follows through on what she promises, every single time.",
        "Nina explains technical stuff without ever making anyone feel silly.",
      ],
    },
    {
      id: "warm-family",
      label: "Friends and family",
      tag: "Protect goodwill in circles",
      tone: "Warm",
      phrases: [
        "Alex was so thoughtful checking in on Dad while I was away.",
        "I really respect how patient Mia is with the younger kids at family lunches.",
        "Callum never turns a small favour into a big deal.",
        "Even when things are flat out, Kate still makes time to drop a quick voice note.",
        "Dave is the first person to turn up with a trailer when anyone moves house.",
      ],
    },
    {
      id: "repair-gossip",
      label: "Countering unfair sniping",
      tag: "Keep tone generous, not preachy",
      tone: "Repair",
      phrases: [
        "That bit was frustrating, though to his credit he did flag the delay early.",
        "Fair enough on the timing, and I will say she usually turns things round fast.",
        "Maybe that email came out blunt, though in person she is always generous with her time.",
        "That decision was messy, though Dan genuinely stayed late trying to fix the roster.",
        "Let us be fair, Priya carried most of the boring admin nobody else wanted.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Someone brings up a mutual friend or absent colleague",
      action: "Add one specific, true good detail in plain words.",
      phrase:
        "You would like working with Priya. She keeps her head when things get noisy.",
    },
    {
      condition: "You heard someone praise the person sitting across from you",
      action:
        "Pass the specific compliment along casually while keeping attribution accurate.",
      phrase:
        "By the way, Tom told me earlier how helpful your notes were last week.",
    },
    {
      condition:
        "A group starts drifting into petty complaining about an absent peer",
      action:
        "Balance the room calmly with one fair fact without lecturing anyone.",
      phrase:
        "That bit was frustrating, though to his credit he did flag the delay early.",
    },
    {
      condition: "Someone asks who is trustworthy or good at a specific task",
      action: "Give one grounded concrete strength instead of vague hype.",
      phrase:
        "Dan is really thorough on the detail. Worth asking him before you lock it in.",
    },
    {
      condition:
        "You notice your praise sounds like flattery aimed at getting back to a boss",
      action:
        "Strip out superlatives and state only the plain factual contribution.",
      phrase:
        "Nadia actually spotted that schedule clash two weeks ago before it bit us.",
    },
  ],
  ladder: [
    {
      weak: '"Priya is amazing, literally an angel, everyone loves her so much!"',
      better: '"Priya is really nice."',
      best: '"You would like working with Priya. She keeps her head when things get noisy."',
    },
    {
      weak: "Letting an absent friend get unfairly trashed when you know they did the hard work.",
      better: '"Yeah, well, he is okay I guess."',
      best: '"Let us be fair, Priya carried most of the boring admin nobody else wanted."',
    },
    {
      weak: "Forgetting to pass along nice feedback someone shared about your friend.",
      better: '"Tom mentioned you the other day."',
      best: '"By the way, Tom told me earlier how helpful your notes were last week."',
    },
  ],
  scenarios: [
    {
      situation:
        "Grabbing lunch with a new colleague who has not met the whole team",
      move: "Give a real, useful preview of an absent teammate's strength.",
      phrase:
        "You would like working with Priya. She keeps her head when things get noisy.",
    },
    {
      situation: "Dinner party guests praising the smooth evening",
      move: "Credit the absent or quiet helper specifically.",
      phrase:
        "Honestly, Liam is the reason that dinner even came together. He sorted half the prep quietly.",
    },
    {
      situation: "Catching up with a friend after an exhausting week at work",
      move: "Pass on genuine behind-the-back praise you heard earlier.",
      phrase:
        "By the way, Tom told me earlier how helpful your notes were last week.",
    },
    {
      situation: "A teammate asks who should review a tricky plan",
      move: "Vouch clearly based on concrete habits you have seen.",
      phrase:
        "Dan is really thorough on the detail. Worth asking him before you lock it in.",
    },
    {
      situation: "Group chat starts piling onto someone over one late reply",
      move: "Add one calm counter-fact without scolding the group.",
      phrase:
        "That bit was frustrating, though to his credit he did flag the delay early.",
    },
    {
      situation: "Giving a manager honest context in a project wrap-up",
      move: "Point straight to the person who did the unseen lift.",
      phrase:
        "A lot of why this looks tidy today is Owen's cleanup on the early numbers.",
    },
  ],
  calibration: {
    working: [
      "The listener visibly relaxes and nods, trusting you are fair.",
      "People start speaking more generously about others around you.",
      "When word travels back naturally, nobody feels manipulated.",
      "Friends and colleagues feel safer knowing you protect their good name.",
    ],
    adjust: [
      "It sounds sycophantic or over-hyped: drop adjectives and name one concrete action.",
      "Someone gets defensive because they felt compared: refocus strictly on the absent person.",
      "You are only praising high-status people: notice the quiet people doing steady work too.",
      "The person present has a real grievance: hear their concern first instead of steamrolling it with praise.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice who stays unseen",
      task: "Spot three people today who made something go smoothly behind the scenes without getting credit.",
    },
    {
      day: "Day 2",
      title: "Drop vague adjectives",
      task: "Replace 'amazing' or 'awesome' with one plain sentence saying exactly what the absent person did well.",
    },
    {
      day: "Day 3",
      title: "Say one good line absent",
      task: "In an ordinary conversation, share one true, concrete compliment about someone not in the room.",
    },
    {
      day: "Day 4",
      title: "Pass positive words along",
      task: "Deliver one real compliment you heard someone else say about a friend or teammate.",
    },
    {
      day: "Day 5",
      title: "Check your status radar",
      task: "Make sure today's behind-the-back praise is for someone junior, quiet, or peer-level rather than only senior people.",
    },
    {
      day: "Day 6",
      title: "Add fair balance once",
      task: "If a chat slips into unfair grumbling, offer one fair grounding line without sounding preachy.",
    },
    {
      day: "Day 7",
      title: "Keep it brief",
      task: "Notice how a single grounded sentence carries far more weight than a long speech about how great someone is.",
    },
  ],
  checklist: [
    "Is this genuinely true and based on something specific I observed?",
    "Did I avoid over-the-top hype or political flattery?",
    "Am I making sure not to put down anyone present by comparison?",
    "If relaying someone else's praise, is it accurate and respectful?",
    "Did I say it plainly and move on without fishing for credit?",
  ],
  example: {
    without: [
      'Colleague: "I have not worked with Priya yet."',
      'You: "Oh yeah, she is great, super nice." (Vague, forgettable.)',
    ],
    with: [
      'Colleague: "I have not worked with Priya yet."',
      'You: "You would like working with Priya. She keeps her head when things get noisy."',
      'Colleague: "Good to know, especially before Friday."',
    ],
    note: "One concrete, honest detail gives the listener confidence in both Priya and your fairness.",
  },
  influencePayoff: {
    feeling:
      '"If they speak that fairly when people are out of the room, I can trust them too."',
    principle:
      "People infer how you talk about them in their absence directly from how you talk about everyone else.",
    gains: [
      "Earns quiet, durable trust with whoever is listening.",
      "Lifts group norms away from cynical gossip without moralising.",
      "Prepares warmer first meetings between colleagues and friends.",
      "Makes people feel genuinely noticed when kind feedback reaches them.",
    ],
    whyMostFail: [
      "They only talk about absent people when something went wrong.",
      "They layer on hollow hype that listeners read as spin.",
      "They praise someone selectively just to score points with higher-ups.",
      "They keep nice words they heard from others to themselves.",
    ],
  },
  fieldTip: {
    headline: "Say one specific true thing when they cannot hear you.",
    body: "Generic gushing sounds fake, while one concrete fact sounds fair. Say what someone actually did well in one plain sentence and let the conversation continue.",
    example:
      "You would like working with Priya. She keeps her head when things get noisy.",
    dont: '"She is literally the best human alive!"',
    do: "Name one specific habit or contribution plainly when their name comes up.",
  },
  method: [
    {
      step: "1",
      title: "Catch a natural opening",
      body: "Notice when an absent friend or teammate is mentioned, or when someone asks for a read on them.",
    },
    {
      step: "2",
      title: "Pick one concrete example",
      body: "Skip broad labels and choose a real habit, calm reaction, or helpful piece of unseen work.",
    },
    {
      step: "3",
      title: "Deliver it flat and warm",
      body: "State it simply in everyday language with zero dramatic spin or expectation of reward.",
    },
    {
      step: "4",
      title: "Pass praise forward when heard",
      body: "Whenever you hear Person A praise Person B warmly, make a quick mental note to tell Person B next time you chat.",
    },
    {
      step: "5",
      title: "Keep it fair around frustration",
      body: "Even when discussing a genuine snag, hold space for what the absent person still did well.",
    },
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Passing mention of an absent friend or colleague",
      phrase:
        "You would like working with Priya. She keeps her head when things get noisy.",
    },
    {
      depth: "Medium",
      useWhen:
        "Relaying real praise or making sure an unseen helper gets credit",
      phrase:
        "By the way, Tom told me earlier how helpful your notes were last week.",
    },
    {
      depth: "Deep",
      useWhen: "Steadying an unfair pile-on without sounding preachy",
      phrase:
        "That bit was frustrating, though to his credit he did flag the delay early.",
    },
  ],
  liveThreadClues: [
    "Someone mentions they are about to work with or meet a friend of yours.",
    "A group thanks the organiser when someone quieter did half the work.",
    "A friend asks whether anyone noticed their quiet effort last week.",
    "A conversation drifts toward grousing about someone who is not there.",
  ],
  commonMistakes: [
    {
      mistake: "Sycophantic exaggeration",
      soundsLike: '"Everything she touches turns to pure gold!"',
      better:
        '"Nadia actually spotted that schedule clash two weeks ago before it bit us."',
    },
    {
      mistake: "Praise as a disguised dig",
      soundsLike: '"Unlike some people, Dan actually reads his emails."',
      better:
        '"Dan is really thorough on the detail. Worth asking him before you lock it in."',
    },
    {
      mistake: "Sitting on good relayed feedback",
      soundsLike: "Hearing someone praise a friend and never passing it along.",
      better:
        '"By the way, Tom told me earlier how helpful your notes were last week."',
    },
    {
      mistake: "Forcing praise over a live mistake",
      soundsLike: '"Never mind the missed deadline, he is a great guy!"',
      better:
        '"That bit was frustrating, though to his credit he did flag the delay early."',
    },
    {
      mistake: "Breaking confidence to sound warm",
      soundsLike:
        "Sharing someone's private struggle just to admire how resilient they are.",
      better: "Stick strictly to public actions and everyday habits.",
    },
  ],
  recoveryPhrases: [
    "To be fair, I sounded more critical than I meant there. She genuinely put huge care into the setup.",
    "Let me not overstate it either, it is mostly that he keeps calm under pressure.",
    "Anyway, Tom specifically wanted me to pass on how helpful those notes were.",
    "Wait, I should also say Liam sorted half of that before any of us arrived.",
    "I do not mean to compare anyone, I just meant Priya's checklist made life easier.",
  ],
  bestRecoveryLine:
    "To be fair, I sounded more critical than I meant there. She genuinely put huge care into the setup.",
  chains: [
    {
      label: "Behind-the-back praise, then warm intro",
      sequence: "TC157 Behind-the-back praise, then TC154 Warm introductions",
      example: [
        '"You would like working with Priya. She keeps her head when things get noisy."',
        '"Priya, this is Marcus. I was just telling him about how you steadied that call."',
      ],
    },
    {
      label: "Credit absent effort, then direct appreciation",
      sequence:
        "TC157 Behind-the-back praise, then TC018 Specific appreciation",
      example: [
        '"A lot of why this looks tidy today is Owen\'s cleanup on the early numbers."',
        '"Owen, thanks again for sorting those numbers early. It saved us an hour."',
      ],
    },
    {
      label: "Pass praise forward, then savour",
      sequence:
        "TC157 Behind-the-back praise, then TC096 Capitalisation extension",
      example: [
        '"By the way, Tom told me earlier how helpful your notes were last week."',
        '"What part took the longest to pull together?"',
      ],
    },
    {
      label: "Fair balance, then constructive read",
      sequence:
        "TC157 Behind-the-back praise, then TC060 Generous interpretation",
      example: [
        '"Maybe that email came out blunt, though in person she is always generous with her time."',
        '"She might have just sent it between two messy tasks."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC018",
      reason:
        "TC018 gives specific appreciation directly to the person. TC157 names specific strengths when they are absent or relays kind feedback from others.",
    },
    {
      id: "TC022",
      reason:
        "TC022 lifts someone's standing while they are in the room. TC157 shapes fair reputation norms behind closed doors.",
    },
    {
      id: "TC154",
      reason:
        "Mentioning one true strength before people meet makes a warm introduction land much faster.",
    },
    {
      id: "TC060",
      reason:
        "A generous interpretation pairs naturally with behind-the-back praise when someone absent is getting blamed hastily.",
    },
    {
      id: "TC142",
      reason:
        "Notice how clean, genuine compliments feel when someone passes behind-the-back praise onto you.",
    },
  ],
};
