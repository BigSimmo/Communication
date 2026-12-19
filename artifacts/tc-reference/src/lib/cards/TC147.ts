import type { CardData } from "../card-types";

export const TC147: CardData = {
  id: "TC147",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC147/TC147_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC147/TC147_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC147/TC147_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC147/TC147_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC147/TC147_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Green & Brock (2000), Role of transportation in persuasiveness of public narratives (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.79.5.701",
    },
    {
      label:
        "Braddock & Dillard (2016), Meta-analytic evidence for narrative persuasion (Commun Monogr)",
      url: "https://doi.org/10.1080/03637751.2015.1128555",
    },
  ],
  whyItWorks:
    "When people warm up a point with abstract throat-clearing, listeners tune out before the takeaway arrives. Dropping straight into one concrete 10-second scene with a time, place, and sensory detail triggers narrative transportation (Green & Brock 2000): the listener pictures the moment as if they were standing there, which lowers counter-arguing and makes the point that follows stick. Braddock and Dillard's (2016) meta-analysis found consistent persuasive shifts across story formats when the narrative is genuinely relevant, though a brief scene still has to earn its keep by connecting cleanly to a true point rather than replacing evidence.",
  whatItIsNot: [
    "Not a five-minute rambling backstory before you finally get to why you're talking.",
    "Not an invented or exaggerated anecdote dressed up as hard data.",
    "Not a full STAR interview answer with task, action, and result metrics.",
    "Not a way to hijack someone else's story with a bigger one of your own.",
    "Not theatrics or voice-actor drama: an ordinary, specific moment works best.",
  ],
  overview: {
    coreFormula: [
      "Cut the throat-clearing ('So, I was thinking about why this matters...').",
      "Drop straight into one moment: time, place, and one concrete detail.",
      "Deliver the turn in ten seconds, then land the single point it proves.",
    ],
    minimumViableMove:
      "Drop straight into a 10-second real scene with zero preamble, then land your point.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Using a flashy one-off anecdote to override base rates or hide a weak argument, or letting the opening scene sprawl past twenty seconds until listeners lose track of why you started.",
    bestFor: [
      "Opening a team update, talk, or birthday toast without stiff preamble",
      "Making an abstract safety or budget concern concrete in seconds",
      "Dinner-table and coffee stories that grab attention right away",
      "Explaining why a small habit or rule actually matters",
      "Replacing 'Let me give you some background' at the start of a point",
    ],
  },
  notFor: [
    "Someone asked a direct yes-or-no question and just needs the answer first.",
    "An urgent safety or time-critical moment where a story slows down action.",
    "They are distressed and need empathy or listening before your story.",
    "Your anecdote is an outlier that contradicts the real numbers.",
    "A group where the last story is still fresh, so another one would feel repetitive.",
    "A farewell or celebration where someone else should be the centre of attention.",
  ],
  phraseBank: [
    {
      id: "everyday-scenes",
      label: "Everyday dinner & coffee hooks",
      tag: "Short real scenes that grab the room",
      tone: "Quick",
      phrases: [
        "Picture this: pouring rain, flat battery in the Bunnings car park, and my phone on two percent.",
        "Two minutes before the guests arrived, the oven tripped the power.",
        "Halfway through the school run, the dog jumped out at the traffic lights.",
        "I learned this the hard way during a ten-minute lift ride with the wrong folder.",
        "Sunday morning, six am, and the smoke alarm went off over burnt toast.",
        "Friday night, the footy on, and the dog had just eaten the last of the pavlova.",
        "The tram doors closed on my bag and the driver waved cheerfully as it pulled out.",
      ],
    },
    {
      id: "warm-toasts",
      label: "Warm moments & toasts",
      tag: "Connecting people fast",
      tone: "Warm",
      phrases: [
        "The first time I met Sam, she was trying to fit a six-foot bookcase into a tiny hatchback.",
        "Ten years ago at this exact table, neither of us knew how to boil rice properly.",
        "Last Friday at closing time, Dad stayed an extra hour just to help a stranger jump-start a ute.",
        "On my first morning in Perth, a neighbour I'd never met handed me two cold waters over the fence.",
        "Every Saturday rain or shine, you'd see her at the oval before anyone else had unlocked the shed.",
        "At the school fete, Nan outsold everyone with a single tray of lamingtons.",
        "When I rang to say I'd missed my flight, Mum had already made up the spare room.",
      ],
    },
    {
      id: "work-updates",
      label: "Meetings & work updates",
      tag: "Replacing abstract preamble",
      tone: "Professional",
      phrases: [
        "Last Tuesday at five to five, three of us were staring at a blank whiteboard wondering who'd booked the hall.",
        "On my first day in the job, someone handed me a sticky note with three words on it.",
        "Yesterday afternoon, a customer rang three times before anyone noticed her order was sitting in drafts.",
        "Two weeks back, our cleanest build still broke because nobody checked the power plug.",
        "Before we added that one-line checklist, I spent twenty minutes hunting for keys every Monday.",
        "On Monday morning the printer jammed, and four of us stood around it for twenty minutes before anyone checked the paper tray.",
        "Last month a client waited an hour in reception because the visitor sign-in was blank.",
      ],
    },
    {
      id: "direct-landing",
      label: "Landing the point straight after",
      tag: "Bridging from scene to takeaway",
      tone: "Direct",
      phrases: [
        "That ten seconds is the exact reason we lock the roster on Thursdays now.",
        "That's when it clicked for me that clear beats clever every time.",
        "Once you see that happen twice, you stop trusting memory and write it down.",
        "That's the whole trap I want us to avoid next week.",
        "Same thing applies here: one check upfront saves an hour later.",
        "That's why I'm asking for one extra check before we send anything out.",
        "So that's what a missing label costs us: half a morning.",
      ],
    },
    {
      id: "repair-trim",
      label: "Trimming if you drifted",
      tag: "Recovering from a slow start",
      tone: "Repair",
      phrases: [
        "Let me skip the setup. Here's the actual moment.",
        "Wait, I'm giving you the long version. Picture Tuesday morning at the front counter.",
        "Hold on, the quick version is what happened at the gate yesterday.",
        "Let me jump straight to the part that actually matters.",
        "Skip my warm-up, the main bit is what happened at the counter.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes stakes framing",
      tag: "Making risk concrete without drama",
      tone: "High-stakes",
      phrases: [
        "Three nights ago, the back gate was left unlatched and the dog ended up on the main road.",
        "At four pm on Friday, the whole team was still waiting on one unconfirmed address.",
        "Last winter, one missed gutter check turned into water coming through the bedroom ceiling.",
        "In that ten-minute delay, three families drove across town for an appointment that had moved.",
        "Two weeks ago, a deadline moved by a day and nobody told the night crew until nine pm.",
      ],
    },
    {
      id: "messages-voice",
      label: "Messages and voice notes",
      tag: "Hooks that work without a face",
      tone: "Quick",
      phrases: [
        "Picture this: I'm standing in the hardware aisle holding the wrong size screws. Anyway, can you check the measurements?",
        "Short story: the lift stopped between floors with my lunch in the other hand. So I'm working from the ground floor today.",
        "Quick scene for context: Thursday, five to nine, and the van was still in the driveway. That's why I need the key tonight.",
        "Tuesday arvo, the venue rang to say our booking had vanished. Can we confirm the hall in writing?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They just asked a quick logistical question",
      action: "Skip the story and give the direct answer first.",
      phrase: "Tuesday at ten works, I'll bring the keys.",
    },
    {
      condition: "You're explaining why a habit, risk, or rule matters",
      action: "Drop straight into one 10-second scene, then state the point.",
      phrase:
        "Last winter, one missed gutter check turned into water through the ceiling. That's why I'm booking it now.",
    },
    {
      condition: "You're opening a toast, pitch, or group update",
      action:
        "Pick one sharp visual detail from a real moment and start there.",
      phrase:
        "The first time I met Sam, she was trying to fit a six-foot bookcase into a tiny hatchback.",
    },
    {
      condition:
        "You notice yourself starting with 'So basically, for background...'",
      action: "Cut the preamble mid-breath and jump into the scene.",
      phrase: "Let me skip the setup. Picture Tuesday morning at the gate.",
    },
    {
      condition: "The scene is running past 15 seconds",
      action: "Land the point immediately and leave extra detail for later.",
      phrase:
        "Anyway, the point is one quick text upfront saves everyone waiting.",
    },
    {
      condition: "The other person is short on time and wants the answer",
      action:
        "Give the answer first and offer the scene afterwards if they want it.",
      phrase: "Short answer is Thursday. I'll tell you why over a coffee.",
    },
  ],
  ladder: [
    {
      weak: '"So I think communication is really important in teams, because a lot of things can go wrong when people assume things..."',
      better:
        '"Last week we had a mix-up with the delivery because nobody checked who was receiving it."',
      best: '"Last Tuesday at five to five, three of us were staring at a locked roller door with sixty boxes in the ute. That ten minutes is why we name one person on the roster now."',
    },
    {
      weak: '"I want to say a few words about how generous and hardworking Pat has always been over the years..."',
      better:
        '"Pat has always been the first person to show up when someone needs a hand."',
      best: '"Two winters ago in pouring rain, Pat drove forty minutes across town at six am just to help me shift a soggy couch. That sums up how Pat shows up for people."',
    },
    {
      weak: '"You really need to back up your photos because losing data is awful when technology fails."',
      better:
        '"I lost all my holiday photos once when my phone died, so now I back them up."',
      best: '"Two minutes after we landed in Bali, my phone slid off the café table into a bucket of mop water. Everything from the last three years vanished in one splash."',
    },
    {
      weak: '"I think it\'s important to double-check things because mistakes can easily happen when people are busy."',
      better:
        '"We once sent the wrong file to a client because we didn\'t check."',
      best: "\"Friday at ten past five, the client opened a quote with last year's prices in it. That's why one of us reads every quote before it goes out now.\"",
    },
  ],
  scenarios: [
    {
      situation: "Dinner party or coffee catch-up",
      move: "Start right at the turning point instead of listing the whole week.",
      phrase:
        "Picture this: pouring rain, flat battery in the Bunnings car park, and my phone on two percent.",
    },
    {
      situation: "Team meeting or club briefing",
      move: "Use one specific moment to show why a new check is worth five seconds.",
      phrase:
        "Last Tuesday at five to five, three of us were staring at a blank whiteboard wondering who'd booked the hall. That's why we're adding one line to Thursday's checklist.",
    },
    {
      situation: "Birthday toast or farewell speech",
      move: "Anchor warmth in one real visual memory rather than generic adjectives.",
      phrase:
        "The first time I met Sam, she was trying to fit a six-foot bookcase into a tiny hatchback.",
    },
    {
      situation: "Explaining a household safety habit",
      move: "Show the concrete moment the habit prevents without lecturing.",
      phrase:
        "Sunday morning, six am, and the smoke alarm went off over burnt toast. That's why the grill tray gets wiped straight away now.",
    },
    {
      situation: "Short pitch or suggestion",
      move: "Give a 10-second snapshot of the snag before offering your fix.",
      phrase:
        "Yesterday afternoon, a customer rang three times before anyone noticed her order was sitting in drafts. Here's a two-minute fix.",
    },
    {
      situation: "Persuading a housemate to pay a bill on time",
      move: "Open with the one moment the late payment caused a problem, then make the ask.",
      phrase:
        "Last month the power company sent a disconnection notice on a Friday evening. Can we set the bill up to pay automatically?",
    },
  ],
  calibration: {
    working: [
      "People look up from their phones or coffee as soon as you start.",
      "You see small nods or smiles at the visual detail.",
      "When you land the point right after, nobody argues the obvious lesson.",
      "The whole hook plus point takes under twenty seconds.",
      "Listeners ask a follow-up about the moment or run with the takeaway.",
      "Your listener repeats the point back in their own words.",
    ],
    adjust: [
      "Their eyes glaze over: your setup ran too long before the concrete detail.",
      "They look confused about why you told the story: state the point in one plain line.",
      "They push back with 'yeah, well that was one weird day': pair your scene with the broader pattern.",
      "They look impatient: drop the story and switch straight to BLUF.",
      "Someone was hurt in the moment you described: check tone and keep focus on fixing the snag, not mocking anyone.",
      "The scene is vivid but the point is missing: finish with one plain sentence that ties them together.",
      "You've told the same story to three different people: swap in a fresh one for each setting.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Catch your throat-clearing",
      task: "Notice three times today you start a story or point with 'So basically', 'Anyway, back in', or 'I just think that'. Write down what the actual first scene was.",
    },
    {
      day: "Day 2",
      title: "Find three concrete details",
      task: "Pick one ordinary thing that went sideways this week and note three specifics: the time of day, the place, and one object or sound.",
    },
    {
      day: "Day 3",
      title: "Ten-second trim",
      task: "Say yesterday's scene out loud in two sentences max, starting directly in the moment with zero lead-in.",
    },
    {
      day: "Day 4",
      title: "Scene plus point",
      task: "Attach a single plain takeaway sentence straight after the scene, e.g. 'That's why we check the latch before bed.'",
    },
    {
      day: "Day 5",
      title: "Toast test",
      task: "Write a two-sentence drop-in hook about someone you care about using one real visual memory instead of praise adjectives.",
    },
    {
      day: "Day 6",
      title: "Use one at coffee or dinner",
      task: "Tell one short story today starting straight inside the scene. Watch whether people lean in faster.",
    },
    {
      day: "Day 7",
      title: "Use one at work or home",
      task: "Open one practical point with a 10-second real scene and immediately land the ask or lesson.",
    },
  ],
  checklist: [
    "Did I start inside the moment instead of warming up with background?",
    "Is there at least one specific detail (time, place, or object) a camera would see?",
    "Did the hook stay around ten to fifteen seconds?",
    "Did the point right after match the real evidence, not exaggerate an outlier?",
    "Did I leave room for the other person to respond instead of launching into a monologue?",
    "Did I stop talking after the point instead of adding a second story?",
  ],
  example: {
    without: [
      "A: Why do we need to confirm the hall booking in writing?",
      "B: Well, I just think in general people forget verbal agreements and it's good practice to have accountability when organising community events.",
      "A: Sure, it just feels like extra admin.",
    ],
    with: [
      "A: Why do we need to confirm the hall booking in writing?",
      "B: Last Tuesday at five to five, forty people were standing on the footpath in the rain because two of us thought the other had locked in the key.",
      "A: Fair enough. That's a pretty clear reason.",
      "B: Takes one text on Thursday to stop it happening again.",
    ],
    note: "Zero lecture, zero jargon. One vivid ten-second scene answers the objection faster than three sentences about good practice.",
  },
  influencePayoff: {
    feeling: '"I can picture that right away, and I see why it matters."',
    principle:
      "Concrete scenes create mental imagery and shared attention before listeners put up abstract defences, making the single takeaway right after easy to grasp and remember.",
    gains: [
      "Instant attention without raising your voice",
      "Points that stick hours after the chat ends",
      "Far less abstract arguing about general principles",
      "Warmer, more human toasts, updates, and explanations",
    ],
    whyMostFail: [
      "They spend thirty seconds explaining why they are about to tell a story.",
      "They keep the scene vague ('recently someone had an issue') instead of specific.",
      "They forget to connect the scene cleanly to the point at the end.",
      "They cherry-pick a dramatic freak event and pretend it proves a rule.",
    ],
  },
  fieldTip: {
    headline: "Start at the doorway, not the car ride over.",
    body: "Most stories drag because we narrate how we got to the moment instead of starting inside it. Cut the first two sentences of setup and begin with the exact second something happened, then land your point in one breath.",
    example:
      '"Two minutes before the guests arrived, the oven tripped the power. That\'s why I prep cold starters now."',
    dont: '"So last week I was thinking about cooking, and I decided to have friends over, and then..."',
    do: '"Two minutes before everyone arrived, the oven tripped the power."',
  },
  method: [
    {
      step: "1",
      title: "Pick one true moment",
      body: "Choose a real scene that honestly illustrates your point, not a rare outlier pretending to be a pattern.",
    },
    {
      step: "2",
      title: "Delete the warm-up",
      body: "Cut phrases like 'Let me give you some context' or 'This reminds me of why'. Start straight with when and where.",
      examples: [
        {
          label: "Cut",
          text: '"I\'ve been thinking a lot about preparation lately..."',
        },
        {
          label: "Start",
          text: '"Sunday morning, six am, and the smoke alarm went off over burnt toast."',
        },
      ],
    },
    {
      step: "3",
      title: "Give one sensory anchor",
      body: "Add one detail people can picture or hear: pouring rain, a blank whiteboard, a sticky note, a locked door.",
    },
    {
      step: "4",
      title: "Land the point in one breath",
      body: "Right after the turn, state what it means in plain words and stop talking.",
      examples: [
        {
          label: "Land",
          text: '"That ten seconds is why we lock the roster on Thursdays now."',
        },
      ],
    },
    {
      step: "5",
      title: "Check the room",
      body: "Watch whether they lean in or glance at the clock. If they need numbers or next steps after the hook, give them straight away.",
    },
  ],
  liveThreadClues: [
    "You hear yourself saying 'Let me give you a bit of background first'",
    "Listeners' eyes drift while you explain an abstract principle",
    "You're about to give a toast or intro and only have generic adjectives",
    "Someone dismisses a practical safeguard as 'extra admin'",
    "You want a coffee story to land in twenty seconds instead of two minutes",
    "The group looks sceptical about a new rule and you can think of one real moment that proves it",
  ],
  depthDial: [
    {
      depth: "One-liner",
      useWhen: "a quick point inside a fast-moving chat",
      phrase:
        "I learned that the hard way during a ten-minute lift ride with the wrong folder.",
    },
    {
      depth: "Standard 10-second hook",
      useWhen: "opening a meeting point, toast, or explanation",
      phrase:
        "Last Tuesday at five to five, three of us were staring at a blank whiteboard wondering who'd booked the hall. That's why we name one person on Thursdays now.",
    },
    {
      depth: "Story plus fix",
      useWhen: "convincing a group to adopt a small habit or rule",
      phrase:
        "Yesterday afternoon, a customer rang three times before anyone noticed her order was sitting in drafts. Adding one morning check fixes that in two minutes.",
    },
    {
      depth: "Longer toast",
      useWhen: "you have a minute or two at a farewell or celebration",
      phrase:
        "The first week I started here, Sam walked me to the kitchen and made me a coffee before I'd asked. That's the person we're thanking today.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Warming up for thirty seconds first",
      soundsLike: '"Before I get to the point, let me set the scene a bit..."',
      better:
        '"Picture Tuesday morning, pouring rain, and a locked front gate."',
    },
    {
      mistake: "Leaving the scene abstract",
      soundsLike:
        '"Once a friend had trouble with a booking and it was messy."',
      better:
        '"Last week Sam showed up at the oval and the lights were off because nobody had the code."',
    },
    {
      mistake: "Forgetting the landing",
      soundsLike: "Telling a funny scene, pausing awkwardly, and moving on.",
      better: '"That\'s the exact trap I want us to dodge before Saturday."',
    },
    {
      mistake: "Overclaiming from one anecdote",
      soundsLike: '"This proves nobody ever reads emails."',
      better:
        '"That happened twice this month, so putting the date in the subject line helps."',
    },
    {
      mistake: "Stealing someone else's spotlight",
      soundsLike: "Dropping your big story straight on top of theirs.",
      better:
        "Stay with their story first (TC002); save your hook for your own turn.",
    },
    {
      mistake: "Making yourself the hero",
      soundsLike:
        "Telling a scene where you were the only one who spotted the problem.",
      better: '"We all missed it, and that\'s why we check now."',
    },
    {
      mistake: "Picking a scene that doesn't match the point",
      soundsLike:
        '"I once got lost on holiday, so we need a new filing system."',
      better:
        "\"Last Tuesday we couldn't find the form for forty minutes, so I'd like one shared folder.\"",
    },
  ],
  recoveryPhrases: [
    "Let me skip the setup. Here's the actual moment.",
    "Wait, I'm giving you the long version. Picture Tuesday morning at the front counter.",
    "Hold on, the quick version is what happened at the gate yesterday.",
    "Let me jump straight to the part that actually matters.",
    "Anyway, the point is one quick check upfront saves everyone waiting.",
    "Sorry, that took too long. Here's the point in one line.",
    "Let me tighten that up. The scene is the short version, the point is the checklist.",
  ],
  bestRecoveryLine: "Let me skip the setup. Here's the actual moment.",
  chains: [
    {
      label: "Hook, then BLUF",
      sequence: "TC147 Drop-in story hook, then TC044 BLUF",
      example: [
        '"Last Tuesday at five to five, forty people stood in the rain outside a locked hall."',
        '"So from this week, we confirm the key holder on Thursday at four."',
      ],
    },
    {
      label: "Hook, then plain-English bridge",
      sequence:
        "TC147 Drop-in story hook, then TC148 Plain-English translation",
      example: [
        '"Yesterday a customer rang three times because her order sat in drafts."',
        '"In plain terms, clicking save doesn\'t actually send it to dispatch."',
      ],
    },
    {
      label: "Hook, then clean contrast",
      sequence: "TC147 Drop-in story hook, then TC115 Vocal pace and contrast",
      example: [
        '"Two minutes before the guests arrived, the oven tripped the power."',
        '"Slow down on the last line: that\'s why cold starters save your night."',
      ],
    },
    {
      label: "Hook, then specific appreciation",
      sequence: "TC147 Drop-in story hook, then TC018 Specific appreciation",
      example: [
        '"The first time I met Sam, she was trying to fit a bookcase into a hatchback."',
        '"Thanks for always turning up with a spare pair of hands."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC126",
      reason:
        "Micro-story framing builds a full 20-second persuasive mini-arc with a turn. Drop-in story hook focuses strictly on the first one or two sentences to grab attention cleanly.",
    },
    {
      id: "TC047",
      reason:
        "STAR structures a complete behavioural example for interviews. Drop-in story hook is a fast everyday opening scene.",
    },
    {
      id: "TC087",
      reason:
        "Story invitation draws out someone else's story. Drop-in story hook opens your own point with a vivid moment.",
    },
    {
      id: "TC044",
      reason:
        "BLUF leads with the conclusion when people want pure speed. Pair a 10-second hook before BLUF when people need to feel why it matters first.",
    },
    {
      id: "TC115",
      reason:
        "Vocal pace and contrast helps the scene move briskly and the landing sentence hit clearly.",
    },
    {
      id: "TC018",
      reason:
        "Specific appreciation: after your scene, name exactly what the person did well.",
    },
  ],
};
