import type { CardData } from "../card-types";

export const TC126: CardData = {
  id: "TC126",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC126/TC126_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC126/TC126_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC126/TC126_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC126/TC126_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC126/TC126_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Green & Brock (2000), Role of transportation in persuasiveness of narratives (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.79.5.701",
    },
    {
      label:
        "van Laer et al. (2014), Extended Transportation-Imagery Model (JCR)",
      url: "https://doi.org/10.1086/673383",
    },
    {
      label:
        "Braddock & Dillard (2016), Narrative persuasion meta-analysis (Commun Monogr)",
      url: "https://doi.org/10.1080/03637751.2015.1128555",
    },
  ],
  whyItWorks:
    "Narrative transportation research (Green & Brock, 2000; van Laer et al., 2014; Braddock & Dillard, 2016) shows that a concrete, vivid story lowers counterarguing and holds attention far better than abstract assertions. Instead of repeating 'communication matters', a 20-second real scene lets the listener see the exact turn and draw the conclusion themselves. Caveat: one vivid anecdote can mislead if it overrides real base rates or exaggerates an outlier. Keep your micro-story true, representative of the real pattern, and under 20 seconds.",
  whatItIsNot: [
    "Not a five-minute rambling yarn that hijacks the conversation.",
    "Not making up a 'friend of a friend' story to win an argument.",
    "Not cherry-picking one wild outlier to hide real odds.",
    "Not turning someone else's tough moment into your own story.",
    "Not a story that makes you the hero and everyone else the sidekick.",
  ],
  overview: {
    coreFormula: [
      "Set the scene in one phrase (who and when).",
      "Give the specific snag or turning point.",
      "Land the single point it proves in one clean line.",
    ],
    minimumViableMove:
      "Swap an abstract claim for a true, 20-second example with a real turn.",
    impact: "High",
    difficulty: "Medium",
    misuse:
      "Cherry-picking a dramatic outlier to replace real evidence, stretching a 20-second beat into a monologue, or telling a story that shames someone in the room.",
    bestFor: [
      "Making an abstract point land fast without sounding preachy",
      "Explaining why a small check or habit actually matters",
      "Breaking through glazed eyes in a meeting or family chat",
      "Turning dry advice into a picture people remember",
      "Showing a risk concretely without lecturing",
      "Persuading a mate to try something new by sharing how it went for someone you know.",
    ],
  },
  notFor: [
    "Someone needs a quick yes, no, or number right now.",
    "Your story is an unrepresentative outlier that distorts the real odds.",
    "You're about to share someone else's private detail without permission.",
    "They are already upset and need listening rather than a story from you.",
    "You can't keep it under three or four sentences.",
    "You are in a hurry and the other person only wants the decision.",
  ],
  phraseBank: [
    {
      id: "quick-bridges",
      label: "Quick bridges",
      tag: "Short real examples",
      tone: "Quick",
      phrases: [
        "Same thing happened to us last month, and one two-line check saved the whole weekend.",
        "I saw that play out on Tuesday when nobody confirmed the room.",
        "Funny example of that, a mate tried the short version and got a reply in ten minutes.",
        "Last time we skipped the quick check-in, we spent Thursday redoing half of it.",
        "We learned that the hard way in May when two cars turned up at different gates.",
        "Ten minutes on the phone last week saved three days of back-and-forth texts.",
        "One quick photo of the meter last month saved an hour arguing with the agent.",
        "Case in point, last week the bus ran late and nobody had the address.",
      ],
    },
    {
      id: "mates-family",
      label: "Mates and family",
      tag: "Warm everyday turns",
      tone: "Warm",
      phrases: [
        "When my sister moved houses last year, the only thing that kept everyone sane was calling a finish time.",
        "I remember bombing my first talk by reading slides, and the second one went fine the moment I ditched them.",
        "A mate of mine held off replying for two days out of guilt, and when he finally texted, the other bloke didn't even mind.",
        "Mum and Dad tried splitting Christmas across two houses once, and we were all cooked by three o'clock.",
        "I used to guess the roast time every Sunday until one cheap thermometer saved every dinner since.",
        "My brother started putting his keys in the same bowl by the door and hasn't lost them in a year.",
        "Two friends of ours swapped weekend chores to Friday night and got their whole Sunday back.",
        "My cousin tried batch cooking on Sundays and hasn't bought takeaway midweek since.",
      ],
    },
    {
      id: "work-examples",
      label: "At work",
      tag: "Concrete workplace turns",
      tone: "Professional",
      phrases: [
        "Last quarter we sent a three-page summary and got zero replies. When we cut it to four dot points, we had sign-off by lunch.",
        "We had a mix-up two weeks back because two people each thought the other had booked it.",
        "On the Fremantle job, ten minutes upfront saved two hours of chasing later.",
        "In April we skipped the dry run and spent the first twenty minutes fixing sound on a live call.",
        "When the Geelong crew started naming one person per task at the end, missed follow-ups halved in a fortnight.",
        "One short note at the top of Friday's update stopped five separate email threads the very next week.",
        "When we started sharing the agenda the night before, meetings finished fifteen minutes early.",
      ],
    },
    {
      id: "land-the-point",
      label: "Direct point-makers",
      tag: "Crisp scene plus takeaway",
      tone: "Direct",
      phrases: [
        "Here's why I'm fussy about it. Last time we guessed, the whole order arrived a day late.",
        "A quick example makes it clearer than ten minutes of theory.",
        "That's literally what happened in October before we put the checklist in.",
        "We tried winging it once, and it cost us the whole Saturday arvo.",
        "The moment we put a cap on the guest list, people actually talked to each other.",
        "Once we moved the catch-up to mornings, nobody cancelled at the last minute.",
        "Honestly, the quickest way to show you is what happened to us in March.",
      ],
    },
    {
      id: "cut-short",
      label: "Repair if it drags",
      tag: "Cutting yourself short cleanly",
      tone: "Repair",
      phrases: [
        "Sorry, I'm dragging that story out. The short point is just double-check the time.",
        "Actually, that example isn't quite fair on them. Here's what I really mean.",
        "You're right, one case doesn't prove the rule. Looking at the last three months, though, the same snag keeps popping up.",
        "Let me skip the backstory, the takeaway is just get the address in writing.",
        "Never mind the yarn, the real point is simpler than that.",
        "That story's longer than it needs to be, so here's the one line that matters.",
      ],
    },
    {
      id: "cautious-room",
      label: "High-stakes / cautious",
      tag: "Representative and fair",
      tone: "High-stakes",
      phrases: [
        "Without naming anyone, we ran into this exact snag last winter, and keeping it brief is what kept trust intact.",
        "I don't want to rely on one story, though Tuesday's call showed how fast wires cross without a summary.",
        "It's only one data point, yet every time we've rushed this step, the same cost has turned up a week later.",
        "To put a concrete face on the numbers, that's what happened to two customers on Monday alone.",
        "This isn't a rare fluke, it's the third week in a row the same bottleneck hit at four o'clock.",
        "It only happened once, but it showed how quickly a small slip can snowball.",
      ],
    },
    {
      id: "neighbourhood-shops",
      label: "Neighbours and local life",
      tag: "Street, club and community examples",
      tone: "Warm",
      phrases: [
        "When the street swapped keys with one neighbour each, nobody got locked out last summer.",
        "Down at the club, putting the roster on the wall instead of in an email got us volunteers in two days.",
        "The bakery near us started a pre-order list and the queue dropped to a handful of people.",
        "Our school group tried a shared photo folder and the endless texts stopped overnight.",
        "A bloke on our street labelled his bins with his house number, and the mix-ups stopped.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "People look glazed during an abstract explanation",
      action: "Drop the theory and tell one 20-second real scene.",
      phrase:
        "Put it this way: last month we skipped the check-in and spent Thursday redoing half of it.",
    },
    {
      condition: "You notice yourself adding unnecessary detail",
      action: "Cut straight to the turn and the takeaway.",
      phrase:
        "Anyway, the short point is one two-line text upfront saved the whole day.",
    },
    {
      condition: "They say 'That's just one example'",
      action: "Agree fairly and connect to the broader pattern.",
      phrase:
        "You're right, one case doesn't prove the rule. Looking at the last three months, though, the same snag keeps popping up.",
    },
    {
      condition: "They respond with their own story",
      action: "Let them have the floor and follow their thread.",
      phrase: "Oh yeah? How did that turn out for you?",
    },
    {
      condition:
        "You want to persuade someone but they have heard the rule a hundred times",
      action:
        "Skip the rule and tell one small real example that shows what happens without it.",
      phrase: "Last time we skipped that step, it cost us a whole Saturday.",
    },
    {
      condition: "You can't think of a true story that fits",
      action: "Don't invent one. Use a plain fact or a question instead.",
      phrase: "What happened last time you tried it without a plan?",
    },
  ],
  ladder: [
    {
      weak: "Communication and early confirmation are really vital so everyone stays on the same page.",
      better: "If we don't confirm early, things usually go wrong.",
      best: "Two weeks back two people each thought the other booked the room, so ten people waited in the hall.",
    },
    {
      weak: "You should always write shorter emails.",
      better: "Nobody reads long summaries anymore.",
      best: "Last quarter a three-page summary got zero replies. Four dot points got sign-off by lunch.",
    },
    {
      weak: "Don't leave texts unanswered out of guilt.",
      better: "People usually forgive late replies.",
      best: "A mate held off replying for two days out of guilt, and when he finally texted, the other bloke didn't even mind.",
    },
    {
      weak: "Telling a long tale about your cousin's holiday to make a point about booking early.",
      better:
        'Mentioning "I knew someone it went wrong for" without any detail.',
      best: '"We left the booking till July once and ended up in a caravan park an hour inland, so now we book in March."',
    },
  ],
  scenarios: [
    {
      situation: "Convincing a team to shorten a weekly update",
      move: "Use a real before-and-after contrast from recent work.",
      phrase:
        "Last quarter our three-page update got zero replies. When we cut it to four dot points, we had sign-off by lunch.",
    },
    {
      situation: "Reminding family to lock in a finish time",
      move: "Share a light personal example instead of lecturing.",
      phrase:
        "When my sister moved houses last year, the only thing that kept everyone sane was calling a finish time.",
    },
    {
      situation: "Explaining why you double-check bookings",
      move: "Drop a 10-second true moment that shows the stake.",
      phrase:
        "Last time we assumed it was sorted, the whole order turned up a day late.",
    },
    {
      situation: "Helping a mate stop spiralling over a late text",
      move: "Offer a relatable micro-story with an easy turn.",
      phrase:
        "A mate of mine waited two days out of guilt, and when he finally texted, the other bloke didn't even notice.",
    },
    {
      situation: "Illustrating a pattern without shaming anyone",
      move: "Keep names out and stick to the turning point.",
      phrase:
        "Without naming anyone, we hit this exact snag last winter, and keeping it brief is what kept trust intact.",
    },
    {
      situation:
        "Explaining to a new colleague why you confirm the meeting room every time",
      move: "Share one short, true example with the cost, and finish on the habit it created.",
      phrase:
        "Once we turned up to a full room with the client waiting, so now I always send a quick confirmation.",
    },
  ],
  calibration: {
    working: [
      "People look up from their phones or laptops as the scene starts.",
      "Someone nods or laughs at the turning point.",
      "They reply directly to the point your story proved without arguing theory.",
      "They say 'Oh, right, I see what you mean now.'",
      "The conversation speeds up towards a practical fix.",
      "They repeat your point back in their own words, often with a smile.",
    ],
    adjust: [
      "Eyes drift away halfway through: cut straight to the punchline.",
      "Someone says 'Yeah, that was a one-off': own that and point to the wider pattern or data.",
      "You've been talking for more than 30 seconds: wrap it in one line and ask what they think.",
      "It accidentally embarrassed someone in the room: repair immediately and move back to the general point.",
      'They ask "So what happened in the end?" because you left out the result: finish the story with what changed.',
      "They seem to doubt the details: keep the story smaller and stick to what you actually saw.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Collect three real turns",
      task: "Write down three true moments from the last year where a tiny action changed an outcome, with one scene, one turn, and one point.",
    },
    {
      day: "Day 2",
      title: "Trim to 20 seconds",
      task: "Say each of yesterday's three stories aloud with a timer. Cut every background detail that isn't needed for the turn.",
    },
    {
      day: "Day 3",
      title: "Swap one abstraction",
      task: "Take a general rule you say often ('check early', 'keep it brief') and pair it with one of your 20-second examples.",
    },
    {
      day: "Day 4",
      title: "Practise the cut-short line",
      task: "Say 'Sorry, I'm dragging that out, the short point is...' aloud twice so you can rescue yourself smoothly if you ramble.",
    },
    {
      day: "Day 5",
      title: "Use one live",
      task: "Tell one 20-second example in a normal conversation instead of giving abstract advice.",
    },
    {
      day: "Day 6",
      title: "Check representativeness",
      task: "Before using an example today, ask yourself: is this a true pattern, or just a dramatic fluke?",
    },
    {
      day: "Day 7",
      title: "Review what landed",
      task: "Note which story held attention best and what happened right after you landed the final sentence.",
    },
  ],
  checklist: [
    "Was the story true and fair, not exaggerated or cherry-picked?",
    "Did it take around 20 seconds instead of hijacking the room?",
    "Did it have a clear turn (before -> change -> result)?",
    "Did I protect everyone's privacy?",
    "Did I land the single point cleanly and stop talking?",
    "Did I leave out names or details that were not mine to share?",
  ],
  example: {
    without: [
      "You: We really need to send shorter notes to the client, because cognitive load matters and people skim.",
      "Colleague: Sure, I guess, though they need the full context.",
      "You: Yeah, it's just important to be concise.",
    ],
    with: [
      "You: Quick example from last quarter. We sent a three-page summary and got zero replies all week. When we cut it to four dot points, we had sign-off by lunch.",
      "Colleague: Oh, seriously? Fair point, let's put the four bullets at the top and stick the rest in an attachment.",
    ],
    note: "A 15-second true example showed the payoff immediately, without arguing over abstract writing rules.",
  },
  influencePayoff: {
    feeling: '"Oh, I can actually picture why that matters."',
    principle:
      "A true 20-second scene lowers defensiveness and makes an abstract point concrete without sounding like a lecture.",
    gains: [
      "Cuts through abstract debate with something everyone can picture.",
      "Lowers counterarguing compared with repeating general rules.",
      "Sticks in memory long after the meeting or dinner ends.",
      "Feels warm and human rather than textbook.",
    ],
    whyMostFail: [
      "They give five minutes of backstory before reaching the turning point.",
      "They use an extreme outlier to claim something is common.",
      "They tell a story to look clever instead of serving the point.",
      "They forget to land the one-line takeaway at the end.",
    ],
  },
  fieldTip: {
    headline: "Scene, turn, point, stop.",
    body: "You don't need a dramatic yarn. Just one true moment in three beats: where you were, what turned, and what it proved. Keep it representative of real odds, and wrap in twenty seconds.",
    example:
      '"Last quarter a three-page summary got zero replies. Four dot points got sign-off by lunch."',
    dont: "Spend three minutes setting up everyone's job title and the weather before the point.",
    do: "Jump straight to the moment, name the turn, and land the point in one line.",
  },
  method: [
    {
      step: "1",
      title: "Set the scene in five words",
      body: "Just enough who and when to anchor the listener.",
      examples: [
        {
          label: "Scene",
          text: '"On the Fremantle job last month..."',
        },
      ],
    },
    {
      step: "2",
      title: "Name the snag and turn",
      body: "Show what happened when things went one way versus the other.",
      examples: [
        {
          label: "Turn",
          text: '"Two people each thought the other booked the room."',
        },
      ],
    },
    {
      step: "3",
      title: "Land one clean point",
      body: "Tie the scene back to the live choice in one line, then hand the floor back.",
    },
    {
      step: "4",
      title: "Hand it back",
      body: "After your one-line takeaway, ask for their view or hand the decision back, so the story supports the conversation instead of replacing it.",
      examples: [
        {
          label: "Hand back",
          text: '"So what do you reckon, is it worth the extra five minutes?"',
        },
      ],
    },
    {
      step: "5",
      title: "Pick the right size for the moment",
      body: "Match the story to the setting. A one-line example fits a quick chat, while a full twenty-second beat suits a point someone is struggling to see.",
      examples: [
        {
          label: "Short",
          text: '"Same thing happened to us last month."',
        },
      ],
    },
  ],
  liveThreadClues: [
    "People look glazed over during an abstract explanation.",
    "You catch yourself repeating 'It's really important that...'",
    "Someone says 'Give me an example'.",
    "You have a true 20-second moment that makes the stake obvious.",
    'They say "I never thought of it that way" after hearing a similar story from someone else.',
    "They have objected twice with a general rule and you know a real example that answers it.",
  ],
  depthDial: [
    {
      depth: "One-liner",
      useWhen: "fast reminder in passing",
      phrase:
        "Last time we skipped the quick check-in, we spent Thursday redoing half of it.",
    },
    {
      depth: "20-second beat",
      useWhen: "making a case in a chat or meeting",
      phrase:
        "Last quarter we sent a three-page summary and got zero replies. When we cut it to four dot points, we had sign-off by lunch.",
    },
    {
      depth: "Shared-memory callback",
      useWhen: "you and the listener were both there",
      phrase:
        "Remember October before we added the checklist, when the whole order landed a day late?",
    },
    {
      depth: "Zoom back out",
      useWhen: "someone pushes back on relying on one story",
      phrase:
        "You're right, one case doesn't prove the rule. Looking at the last three months, though, the same snag keeps popping up.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Too much backstory",
      soundsLike: "Giving a five-minute timeline before the point arrives.",
      better: "Start right before the turning point.",
    },
    {
      mistake: "Cherry-picking an extreme outlier",
      soundsLike: "Treating one freak disaster as normal.",
      better: "Use a story that matches the real pattern.",
    },
    {
      mistake: "Hijacking someone else's moment",
      soundsLike: "Telling your story while they're trying to tell theirs.",
      better: "Support their story first (TC002), save yours for later.",
    },
    {
      mistake: "No clear point at the end",
      soundsLike:
        "Finishing the anecdote and leaving everyone wondering why you told it.",
      better: "Add one sentence linking the turn to today's choice.",
    },
    {
      mistake: "Leaking private details",
      soundsLike: "Naming a friend's mistake in front of others.",
      better: "Keep stories anonymised unless it's yours to tell.",
    },
    {
      mistake: "Telling a story only you were part of",
      soundsLike: '"You had to be there, it was hilarious."',
      better:
        "Choose a story where the point is clear to someone who wasn't there.",
    },
    {
      mistake: "Making the other person the punchline",
      soundsLike:
        "Telling a story about how a colleague got it wrong, with them in the room.",
      better:
        "Leave out names and tell it as something that happened to the team.",
    },
    {
      mistake: "Dressing it up",
      soundsLike: "Adding extra drama to make the example more convincing.",
      better: "Keep it true and small. A plain story is more believable.",
    },
  ],
  recoveryPhrases: [
    "Sorry, I dragged that out. The short version is one quick check early saves a headache later.",
    "You're right, one example isn't the whole picture. Here's the wider pattern I mean.",
    "Let me cut straight to the point instead of telling the whole story.",
    "Actually, forget that example, it's a bit apples and oranges here.",
    "I got caught up in the yarn there. What do you reckon about the main call?",
    "That story's gone on, the point is simply to double-check first.",
    "I got carried away with the detail, so here's the main thing again.",
  ],
  bestRecoveryLine:
    "Sorry, I dragged that out. The short version is one quick check early saves a headache later.",
  chains: [
    {
      label: "Micro-story then grounded precedent",
      sequence: "TC126 Micro-story framing, then TC136 Grounded peer precedent",
      example: [
        '"On the Fremantle job, ten minutes upfront saved two hours later."',
        '"Two other crews started doing the same quick check on Mondays and loved it."',
      ],
    },
    {
      label: "Micro-story then balanced stakes",
      sequence: "TC126 Micro-story framing, then TC135 Balanced stakes framing",
      example: [
        '"Last time we guessed, the order turned up a day late."',
        '"Takes five minutes to double-check now, versus scrambling all Friday if it misses."',
      ],
    },
    {
      label: "Analogy or story, then landing",
      sequence: "TC126 Micro-story framing, then TC151 Landing the plane",
      example: [
        '"Last quarter four dot points got sign-off by lunch."',
        '"So let\'s keep this update to four bullets and send by three. Sound good?"',
      ],
    },
    {
      label: "Story then a clean request",
      sequence: "Micro-story framing, then clean request",
      example: [
        '"Last month a late reply held up the whole job for two days."',
        '"Could you reply by Wednesday so we don\'t get stuck again?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC127",
      reason:
        "Everyday analogy compares an unfamiliar idea to a familiar picture; TC126 uses a true past incident with a turning point.",
    },
    {
      id: "TC136",
      reason:
        "Grounded peer precedent shows how similar peers handled the same spot; pair with TC126 when a real example makes the option feel safe.",
    },
    {
      id: "TC147",
      reason:
        "Drop-in story hook opens a social yarn smoothly without preamble; TC126 uses a 20-second example specifically to illustrate a point or risk.",
    },
    {
      id: "TC047",
      reason:
        "STAR structures formal interview or review answers; TC126 keeps everyday stories to three quick conversational beats.",
    },
    {
      id: "TC087",
      reason:
        "Story invitation draws out the other person's story rather than sharing your own.",
    },
    {
      id: "TC148",
      reason:
        "TC148 Plain-English translation keeps the story simple when you are explaining something technical.",
    },
  ],
};
