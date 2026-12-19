import type { CardData } from "../card-types";

export const TC127: CardData = {
  id: "TC127",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC127/TC127_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC127/TC127_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC127/TC127_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC127/TC127_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC127/TC127_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Sopory & Dillard (2002), Persuasive effects of metaphor meta-analysis (Hum Commun Res)",
      url: "https://doi.org/10.1111/j.1468-2958.2002.tb00813.x",
    },
    {
      label: "Gentner (1983), Structure-Mapping framework (Cogn Sci)",
      url: "https://doi.org/10.1207/s15516709cog0702_3",
    },
    {
      label:
        "Thibodeau & Boroditsky (2011), Metaphors we think with (PLOS ONE)",
      url: "https://doi.org/10.1371/journal.pone.0016782",
    },
    {
      label:
        "Steen, Reijnierse & Burgers (2014), When do natural language metaphors influence reasoning? (PLOS ONE)",
      url: "https://doi.org/10.1371/journal.pone.0113536",
    },
  ],
  whyItWorks:
    "Gentner's (1983) structure-mapping theory explains why a good analogy clicks: it lifts a familiar relationship—like checking a smoke alarm or icing a cake too early—and maps that same logic onto an unfamiliar snag. Sopory and Dillard's (2002) meta-analysis found a single, well-chosen metaphor beats literal wording for clarity and persuasion when introduced cleanly and kept coherent. Caveat: later replication work (Steen et al., 2014) showed covert metaphor-framing effects (Thibodeau & Boroditsky, 2011) are subtle and mixed, not mind control. Use an analogy to clarify structure honestly, then drop it as soon as the point lands.",
  whatItIsNot: [
    "Not clever clichés or corporate sports metaphors ('slam dunk', 'move the needle').",
    "Not stretching one comparison across ten minutes until it breaks.",
    "Not using a loaded metaphor to smuggle in an unfair assumption.",
    "Not mixing three unrelated images in the same breath.",
    "Not a comparison so far-fetched that the listener has to work out the link first.",
  ],
  overview: {
    coreFormula: [
      "Pick one everyday picture they already know.",
      "Map the single matching relationship in one sentence.",
      "Drop the analogy as soon as the point lands.",
    ],
    minimumViableMove:
      "Compare an unfamiliar idea to an ordinary thing they already picture easily.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Forcing a comparison that hides important differences, mixing metaphors, or lecturing through cute slogans instead of explaining plainly.",
    bestFor: [
      "Explaining an invisible risk or sequence quickly",
      "Translating technical or specialist detail for a mate, partner or client",
      "Showing why rushing order or skipping prep backfires",
      "Diffusing blame by comparing a snag to a physical system",
      "Making trade-offs concrete without getting bogged down in jargon",
      "Helping a mate or relative picture how a bill, a loan or a schedule really adds up.",
    ],
  },
  notFor: [
    "Plain literal words already make the point in half a sentence.",
    "The comparison oversimplifies a nuance that actually matters.",
    "They are already annoyed and a cute comparison will feel flippant.",
    "You have to explain the analogy itself for it to make sense.",
    "A technical or legal precision requirement means literal language is safer.",
    "The other person has already said they understand and just wants to move on.",
  ],
  phraseBank: [
    {
      id: "one-liners",
      label: "Quick comparisons",
      tag: "Instant everyday pictures",
      tone: "Quick",
      phrases: [
        "It's like packing the car before checking where we're staying.",
        "Think of it like a smoke alarm, annoying when you test it, great when you need it.",
        "It's basically painting over damp plaster if we don't fix the cause first.",
        "More like a dimmer switch than an on-off switch.",
        "Right now we're arguing about the furniture before measuring the room.",
        "It's like buying tyres before checking if the car starts.",
        "Think of it like a spare tyre, you hope you don't need it, though you're rapt when you do.",
        "It's a bit like reversing into a tight spot, you go slow and check the mirrors.",
      ],
    },
    {
      id: "everyday-life",
      label: "Warm everyday",
      tag: "Energy, friends and home",
      tone: "Warm",
      phrases: [
        "Think of energy like a phone battery, you can't run maps all day on ten percent.",
        "Having a calm boundary is just a good fence between neighbours, everyone relaxes.",
        "It's like cooking for friends, better two good dishes on time than five stressed ones.",
        "It's like letting dough rise, poking it every two minutes doesn't make it faster.",
        "Saving a bit of buffer in the week is like leaving a spare twenty in your wallet.",
        "Think of sleep like paying down a tab before interest kicks in.",
        "Trying to rush a friendship is like pulling on a plant to make it grow faster.",
        "Rest is like topping up the car with fuel, you can't skip it and expect the trip to work.",
        "A good routine is like a well-stocked pantry, dinner's easy when it's sorted.",
      ],
    },
    {
      id: "work-clarity",
      label: "At work",
      tag: "Order, prep and clarity",
      tone: "Professional",
      phrases: [
        "It's like servicing the van before a long trip instead of waiting for a breakdown on the highway.",
        "Right now we've got three people steering the same trolley.",
        "Think of this step as a spellcheck before printing a thousand flyers.",
        "It's a rough pencil sketch first, not the final concrete pour.",
        "Skipping the dry run is like opening the doors before testing the lights.",
        "It's like labelling boxes before the move so you're not opening twenty to find the kettle.",
        "Handing over without notes is like leaving a recipe off a casserole you made for someone else.",
      ],
    },
    {
      id: "tradeoffs",
      label: "Direct trade-offs",
      tag: "Showing cost and sequence",
      tone: "Direct",
      phrases: [
        "Asking for polish now is like icing a cake that's still in the oven.",
        "Adding another meeting without dropping one is just cramming more gear into an already full boot.",
        "That's putting a bigger bucket under a leak instead of fixing the tap.",
        "Speeding up the middle step while the start is broken is just driving faster down the wrong road.",
        "Fixing the wording before agreeing the decision is rearranging chairs on a wet deck.",
        "Splitting attention five ways is like watering five lawns with one short hose.",
        "Saying yes to everything is like trying to fit three people into a two-seater.",
      ],
    },
    {
      id: "drop-when-flat",
      label: "Repair if it misses",
      tag: "Dropping the image fast",
      tone: "Repair",
      phrases: [
        "That comparison didn't really land. Let me just say it plainly.",
        "Okay, bad analogy. What I actually mean is we need to agree the budget first.",
        "Don't get stuck on my car comparison, the real point is timing.",
        "Fair point, the two aren't quite the same. Here's the plain version.",
        "Forget the kitchen example, basically we just need to check the dates first.",
        "That image was more confusing than helpful, so here's the straight version.",
      ],
    },
    {
      id: "fair-comparison",
      label: "High-stakes / calm",
      tag: "Removing blame from snags",
      tone: "High-stakes",
      phrases: [
        "Look at it like a home inspection before settlement, catching a snag now isn't bad news, it's cheap insurance.",
        "It's less about blame and more like two drivers checking a blind spot.",
        "Think of this review like a pre-flight check, we're not doubting the pilot, we're keeping the trip safe.",
        "It's not personal criticism, it's just checking the brakes before a steep hill.",
        "Even a great builder gets a second pair of eyes on the measurements before cutting timber.",
        "It's like an extra pair of eyes when you reverse the trailer, it keeps everyone's job easier.",
      ],
    },
    {
      id: "money-home",
      label: "Money and home",
      tag: "Bills, budgets and household jobs",
      tone: "Warm",
      phrases: [
        "A budget is like a map, it doesn't stop you taking a detour, it just shows you where you are.",
        "Letting the bills pile up is like letting the washing go, it gets harder to face every day.",
        "Saving a little each week is like filling a rain tank, you barely notice it until the dry season.",
        "Doing the dishes as you go is like mowing a bit each weekend instead of tackling a jungle.",
        "A rainy-day fund is like a spare key under the pot plant, you're glad it's there when you're locked out.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They look confused by an abstract idea",
      action: "Offer one simple everyday image that matches the structure.",
      phrase:
        "Think of it like a rough pencil sketch first, not the final concrete pour.",
    },
    {
      condition: "They start arguing with the details of the analogy",
      action: "Drop the image immediately and state the literal point.",
      phrase:
        "Don't get stuck on my comparison, the real point is we need the budget agreed first.",
    },
    {
      condition: "Their eyes light up and they say 'Oh, right'",
      action: "Leave the analogy there and move back to the decision.",
      phrase: "Exactly. So with that in mind, which step comes first?",
    },
    {
      condition: "The room is already heated or emotional",
      action: "Skip clever comparisons and speak plainly.",
      phrase: "Plainly put, I'm worried we're rushing past the main catch.",
    },
    {
      condition:
        "You are explaining something to a person who has no background in it",
      action:
        "Ask what they already know well, then choose a picture from their world, not yours.",
      phrase:
        "You cook a lot, so think of it like prepping the ingredients before you turn the stove on.",
    },
    {
      condition: "They repeat your analogy back slightly wrong",
      action: "Correct the detail gently in plain words and move on.",
      phrase:
        "Close, the tricky bit is more that the second step can't start until the first is done.",
    },
  ],
  ladder: [
    {
      weak: "We need better upstream root-cause remediation before downstream scaling.",
      better: "Fixing the symptom won't solve the real cause.",
      best: "That's putting a bigger bucket under a leak instead of fixing the tap.",
    },
    {
      weak: "Let's not prematurely optimise aesthetics prior to architectural lock.",
      better: "Let's not polish the wording before we agree the plan.",
      best: "Asking for polish now is like icing a cake that's still in the oven.",
    },
    {
      weak: "You're taking on way too much without recharging.",
      better: "You need to rest or you'll burn out.",
      best: "Think of energy like a phone battery, you can't run maps all day on ten percent.",
    },
    {
      weak: "We need to leverage synergies across the value chain before we scale the offering.",
      better: "We should get the basics right before we grow.",
      best: "\"It's like learning to walk before you run, so let's get the first step solid.\"",
    },
  ],
  scenarios: [
    {
      situation: "Explaining why a draft shouldn't be polished yet",
      move: "Compare premature polish to baking or building.",
      phrase:
        "Asking for polish now is like icing a cake that's still in the oven.",
    },
    {
      situation: "Showing a friend why they're burning out",
      move: "Use a relatable everyday gauge instead of lecturing.",
      phrase:
        "Think of energy like a phone battery, you can't run maps all day on ten percent.",
    },
    {
      situation: "Explaining why checking early isn't distrust",
      move: "Use a normal safety-check comparison to remove personal sting.",
      phrase:
        "Look at it like a building inspection before settlement, catching a snag now is cheap insurance.",
    },
    {
      situation: "Pointing out too many people changing the same plan",
      move: "Paint the physical clutter in one line.",
      phrase: "Right now we've got three people steering the same trolley.",
    },
    {
      situation: "Pushing back on adding one more meeting to a packed week",
      move: "Show the physical capacity limit cleanly.",
      phrase:
        "Adding another meeting without dropping one is just cramming more gear into an already full boot.",
    },
    {
      situation: "Telling a mate why you can't keep saying yes to extra shifts",
      move: "Use a simple everyday picture for capacity, then stop.",
      phrase:
        "It's like a cup that's already full, topping it up just spills over the sides.",
    },
  ],
  calibration: {
    working: [
      "They nod or say 'Oh, yeah, fair enough.'",
      "They reuse your image to explain their own side.",
      "A defensive debate softens because the picture feels neutral.",
      "They grasp the order of steps without needing a second explanation.",
      "They ask a sharper question afterwards because the picture gave them something to build on.",
      "You get a laugh of recognition, and the tension in the conversation eases.",
    ],
    adjust: [
      "They nitpick why the analogy isn't exact: drop it at once and go literal.",
      "They look blank: your comparison was too niche, switch to plain words.",
      "They look irritated: drop the playful image and acknowledge their concern directly.",
      "You're explaining the analogy longer than the point itself: stop and say it straight.",
      "They ask what the image has to do with it: skip it and give the plain version in one sentence.",
      "They add their own image that points the other way: agree it's a fair picture and compare the details.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot abstract fog",
      task: "Notice one explanation you struggled to make clear recently, and write down the core relationship (order, limit, leak, or overload).",
    },
    {
      day: "Day 2",
      title: "Match an everyday picture",
      task: "Find one ordinary household, cooking, driving or sport example that shares that exact structure.",
    },
    {
      day: "Day 3",
      title: "Cut to one sentence",
      task: "Trim your comparison down to a single speakable sentence with zero corporate clichés.",
    },
    {
      day: "Day 4",
      title: "Practise the bail-out",
      task: "Say 'Okay, bad analogy, what I actually mean is...' aloud so you never defend a metaphor that misses.",
    },
    {
      day: "Day 5",
      title: "Use one casually",
      task: "Drop one simple everyday comparison in a chat with a friend or family member, then move on.",
    },
    {
      day: "Day 6",
      title: "Use one at work",
      task: "Use a brief sequence or capacity analogy to explain a trade-off without sounding preachy.",
    },
    {
      day: "Day 7",
      title: "Check honesty",
      task: "Review whether your comparisons clarified the real mechanism rather than oversimplifying a real disagreement.",
    },
  ],
  checklist: [
    "Was the comparison something the listener immediately pictures?",
    "Did it match the actual relationship (cause, timing, capacity) fairly?",
    "Did I keep it to one sentence and one image?",
    "Did I drop it fast instead of arguing over the metaphor itself?",
    "Did I avoid tired corporate or sports clichés?",
    "Did I choose something from their world, not just mine?",
  ],
  example: {
    without: [
      "Colleague: Can we tweak the colours and fonts on page four this morning?",
      "You: We haven't finalised the underlying logic yet so cosmetic edits are premature.",
      "Colleague: It only takes ten minutes though.",
    ],
    with: [
      "Colleague: Can we tweak the colours and fonts on page four this morning?",
      "You: Tweak away if it's easy, though honestly right now it's like icing a cake that's still in the oven because half those sections might move.",
      "Colleague: Oh, good point. Tell me when the layout's locked and I'll do the polish then.",
    ],
    note: "One five-second kitchen picture made the sequence obvious without sounding bureaucratic.",
  },
  influencePayoff: {
    feeling: '"Oh, now I see how the pieces fit together."',
    principle:
      "Mapping an unfamiliar snag onto an ordinary everyday picture clears confusion in one sentence.",
    gains: [
      "Turns abstract sequencing or risk into something instantly visible.",
      "Replaces dense jargon with plain human imagery.",
      "Takes personal blame out of process checks.",
      "Helps people remember the logic after the conversation ends.",
    ],
    whyMostFail: [
      "They drag one metaphor out for five minutes until it falls apart.",
      "They use stale corporate clichés like 'move the needle' or 'herd cats'.",
      "They fight to defend a bad analogy instead of saying it plainly.",
      "They pick a comparison that hides an important difference.",
    ],
  },
  fieldTip: {
    headline: "One picture, one sentence, then drop it.",
    body: "An analogy is a shortcut to help someone see the shape of a problem, not an argument in itself. Pick something ordinary (cooking, packing a car, a leaky tap), land the single point, and move straight back to the real topic.",
    example:
      '"Asking for polish now is like icing a cake that\'s still in the oven."',
    dont: "Keep extending the metaphor into ingredients, ovens and timers.",
    do: "Say the one line, pause, and return to the real decision.",
  },
  method: [
    {
      step: "1",
      title: "Spot the underlying shape",
      body: "Ask yourself: is the real issue wrong order, full capacity, patching symptoms, or uneven pacing?",
    },
    {
      step: "2",
      title: "Pick a familiar everyday match",
      body: "Choose something ordinary the person knows well: driving, cooking, home repairs, sport, phones.",
      examples: [
        {
          label: "Wrong order",
          text: '"Icing a cake still in the oven."',
        },
        {
          label: "Symptom patch",
          text: '"Putting a bigger bucket under a leak instead of fixing the tap."',
        },
      ],
    },
    {
      step: "3",
      title: "Say it in one line, then go literal",
      body: "Land the image, state the real point in plain words if needed, and drop the metaphor immediately if they nitpick it.",
    },
    {
      step: "4",
      title: "Check it fits",
      body: "Ask a quick question to see if the picture clarified things, and be ready to swap it for a plain explanation if it didn't.",
      examples: [
        {
          label: "Check",
          text: '"Does that make sense, or should I say it more simply?"',
        },
      ],
    },
    {
      step: "5",
      title: "Tie it back to the decision",
      body: "After the image lands, link it straight back to what you need to decide or do, so the picture earns its place.",
      examples: [
        {
          label: "Tie back",
          text: '"So, can we agree the dates before anyone starts the slides?"',
        },
      ],
    },
  ],
  liveThreadClues: [
    "People look blank at a technical or abstract explanation.",
    "You hear yourself repeating the same logic in slightly different words.",
    "Someone wants to polish details before the basic plan is agreed.",
    "Someone feels blamed by a normal checking step.",
    'They say "I just don\'t get why it matters" about a step or a rule.',
    "You are on your second or third explanation and the same blank look is still there.",
  ],
  depthDial: [
    {
      depth: "Throwaway image",
      useWhen: "a fast everyday nudge",
      phrase: "More like a dimmer switch than an on-off switch.",
    },
    {
      depth: "One-sentence structural match",
      useWhen: "explaining sequence or wasted effort",
      phrase:
        "That's putting a bigger bucket under a leak instead of fixing the tap.",
    },
    {
      depth: "Shared decision frame",
      useWhen: "taking blame out of a review or check",
      phrase:
        "Look at it like a home inspection before settlement, catching a snag now isn't bad news, it's cheap insurance.",
    },
    {
      depth: "Drop and go plain",
      useWhen: "the image doesn't click or distracts them",
      phrase:
        "Don't get stuck on my comparison, the real point is agreeing the order first.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Over-extending the metaphor",
      soundsLike:
        "Building an elaborate story about engines, fuel and tyres for two minutes.",
      better: "One sentence, then back to the real topic.",
    },
    {
      mistake: "Mixed metaphors",
      soundsLike:
        '"We\'re steering the trolley while icing the cake in deep water."',
      better: "Stick to one clean image or speak literally.",
    },
    {
      mistake: "Fighting to defend a weak analogy",
      soundsLike:
        '"No, wait, listen, in my car example the clutch represents..."',
      better: '"Fair point, bad analogy. Plainly put, here\'s what I mean."',
    },
    {
      mistake: "Using loaded metaphors as mind tricks",
      soundsLike:
        "Calling an ordinary delay a 'virus' or 'cancer' to scare people.",
      better: "Pick neutral, honest comparisons that clarify real mechanics.",
    },
    {
      mistake: "Reaching for corporate sports clichés",
      soundsLike: '"Let\'s hit a home run and move the needle."',
      better: "Use concrete everyday images people actually say out loud.",
    },
    {
      mistake: "Using an image from your own hobby",
      soundsLike:
        "Explaining a spreadsheet using offside rules in a sport they don't follow.",
      better:
        "Pick something most people do, like cooking, driving, shopping or packing a bag.",
    },
    {
      mistake: "Using an analogy to win",
      soundsLike:
        "\"Well, it's like you wouldn't leave the house without shoes, would you?\"",
      better:
        "Use a picture to explain, not to trap, and let them draw their own conclusion.",
    },
  ],
  recoveryPhrases: [
    "Fair point, that comparison doesn't quite fit. Plainly put, I think we should agree the order first.",
    "Okay, bad analogy. What I actually mean is we're rushing the finish before locking the plan.",
    "Forget my car example, here's the literal version.",
    "That sounded a bit glib, sorry. Let me say it straight.",
    "Skip the metaphor, the real issue is just timing.",
    "That picture isn't helping, let me just say it directly.",
    "Never mind the comparison, the point is we need to do the first step first.",
  ],
  bestRecoveryLine:
    "Fair point, that comparison doesn't quite fit. Plainly put, I think we should agree the order first.",
  chains: [
    {
      label: "Plain English then analogy",
      sequence:
        "TC148 Plain-English translation, TC127 Everyday analogy, then TC151 Landing the plane",
      example: [
        '"Plainly, we haven\'t locked the dates yet."',
        '"Polishing the slides now is like icing a cake still in the oven."',
        '"Let\'s agree the dates by noon, then polish tomorrow."',
      ],
    },
    {
      label: "Analogy then side-by-side",
      sequence:
        "TC127 Everyday analogy, then TC129 Side-by-side problem framing",
      example: [
        '"Right now we\'re two drivers checking the same blind spot."',
        '"Let\'s put the schedule on the table together and see where it clashes."',
      ],
    },
    {
      label: "Micro-story or analogy",
      sequence: "TC127 Everyday analogy, then TC021 Autonomy release",
      example: [
        '"Adding another meeting is just cramming more gear into a full boot."',
        '"Happy to swap one out if you prefer, your call."',
      ],
    },
    {
      label: "Picture then check",
      sequence: "Everyday analogy, then summary check",
      example: [
        '"It\'s like checking the oven is on before you put the tray in."',
        '"So we confirm the booking first, then send the invites. Does that sound right?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC126",
      reason:
        "Micro-story framing tells a specific true incident from experience; TC127 borrows an ordinary external picture to clarify structure.",
    },
    {
      id: "TC148",
      reason:
        "Plain-English translation strips jargon into direct literal words; pair with TC127 when a familiar picture helps the plain words click.",
    },
    {
      id: "TC132",
      reason:
        "High-road reframing steps up to a shared bigger aim; TC127 keeps the same level of detail and illuminates how it works.",
    },
    {
      id: "TC129",
      reason:
        "Side-by-side problem framing turns blame into a shared puzzle, often helped by a neutral physical analogy.",
    },
    {
      id: "TC011",
      reason:
        "TC011 Summary check confirms the picture landed the way you meant it.",
    },
    {
      id: "TC149",
      reason:
        "TC149 Light signposting tells the listener where the comparison is heading, so the image is easy to follow.",
    },
  ],
};
