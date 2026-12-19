import type { CardData } from "../card-types";

export const TC132: CardData = {
  id: "TC132",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC132/TC132_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC132/TC132_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC132/TC132_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC132/TC132_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC132/TC132_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label: "Trope & Liberman (2010), Construal-Level Theory (Psychol Rev)",
      url: "https://doi.org/10.1037/a0018963",
    },
    {
      label:
        "Gaertner et al. (1993), Common Ingroup Identity Model (Eur Rev Soc Psychol)",
      url: "https://doi.org/10.1080/14792779343000004",
    },
    {
      label: "Harvard PON, Away from the Podium and Off to the Balcony (Ury)",
      url: "https://www.pon.harvard.edu/daily/conflict-resolution/away-from-the-podium-and-off-to-the-balcony-william-ury-discusses-the-debt-ceiling-negotiations-facing-obama-and-us-congressional-republicans/",
    },
  ],
  whyItWorks:
    "Construal-Level Theory (Trope & Liberman, 2010) shows that stepping up from narrow, heated details ('how / right now') to higher-level purpose ('why / what matters over the next six months') cuts tunnel vision and helps people see room for compromise. Superordinate goal cues (Gaertner et al., 1993; Ury's 'balcony' perspective) reduce point-scoring by reminding both sides of the bigger outcome they actually share. Caveat: zooming out too quickly can land as smug, preachy, or dismissive if the other person hasn't felt heard on what stung right now. Acknowledge the immediate friction briefly first, then lift the gaze.",
  whatItIsNot: [
    "Not acting smug, saintly, or 'above' the other person.",
    "Not bypassing legitimate hurt with hollow big-picture positivity.",
    "Not dodging concrete accountability with grand talk.",
    "Not pretending a major unfairness is 'just a ten-dollar detail'.",
    "Not a way of ending a conversation before the other person has had their say.",
  ],
  overview: {
    coreFormula: [
      "Acknowledge the immediate friction briefly so it doesn't feel brushed off.",
      "Name the bigger shared aim or relationship that matters more.",
      "Invite the next move from that higher view.",
    ],
    minimumViableMove:
      "Step up one level from petty friction to the bigger goal you both want.",
    impact: "Medium",
    difficulty: "Hard",
    misuse:
      "Jumping to the 'big picture' to silence someone's valid grievance, or sounding condescending like the only calm adult in the room.",
    bestFor: [
      "Breaking a petty point-scoring loop with a partner, friend or coworker",
      "Getting a group unstuck from nitpicking tiny wording or minor costs",
      "Protecting a long-term relationship when both people are tired and prickly",
      "Moving past 'who sent which email' to getting the job out cleanly",
      "Resetting perspective before a sunk-cost argument escalates",
      "Neighbours or flatmates bickering over small rules and shared spaces",
    ],
  },
  notFor: [
    "They are genuinely hurt and haven't been heard yet (meet the feeling first with TC098).",
    "Real harm or a serious boundary breach occurred—accountability comes before big-picture harmony.",
    "It truly IS an important detail (like safety, contract terms, or clear fairness) that shouldn't be glossed over.",
    "You're tired and about to sound preachy or superior.",
    "You made the mistake and they're waiting for an apology (TC101).",
    "A decision has a firm deadline and the detail genuinely decides the outcome.",
  ],
  phraseBank: [
    {
      id: "zoom-out",
      label: "Quick zoom-outs",
      tag: "Short perspective resets",
      tone: "Quick",
      phrases: [
        "Hold on, we're getting bogged down in a ten-dollar detail.",
        "Zooming out for ten seconds, what actually matters most here?",
        "Big picture, we're on the same side on ninety percent of this.",
        "Will any of this matter next Friday?",
        "Step back a second, what's the main thing we're trying to protect?",
        "Are we arguing over the paint colour while the fence isn't built yet?",
        "Let's lift our eyes off the weeds for ten seconds and check the main aim.",
        "Does this still matter once the weekend's over?",
        "Which part of this will we remember in a month?",
      ],
    },
    {
      id: "close-relationships",
      label: "Close relationships",
      tag: "Relationship over point-scoring",
      tone: "Warm",
      phrases: [
        "I care way more about having a good night together than who took the wrong turn.",
        "Honestly, we're both tired and snapping over dishes. Let's leave them till morning.",
        "I'd rather keep our friendship easy than win a point about last week.",
        "Look, we both want Mum to have a good birthday. Let's start from there.",
        "This isn't worth wrecking our Saturday over, let's reset.",
        "I care way more about us being okay than winning this bit.",
        "We're on the same side here, let's not spend our evening nitpicking.",
        "I'd rather us be fine than me be right about the fridge.",
        "We've got a long weekend ahead, so let's not spend it cross about the booking.",
      ],
    },
    {
      id: "work-perspective",
      label: "At work",
      tag: "Shared mission over nitpicking",
      tone: "Professional",
      phrases: [
        "Stepping back from the wording for a sec, we both want the client to trust the plan.",
        "We're spending an hour polishing a detail nobody outside this room will notice.",
        "Rather than relitigating who sent which email, what gets the build out clean?",
        "If we protect the relationship with the partner team, the rest is easy to tweak.",
        "What keeps the whole week moving instead of getting stuck on Tuesday's draft?",
        "Stepping up a level, both teams want a smooth launch on Monday.",
        "Can we agree what good looks like on Friday before we sort the wording?",
        "We're all after the same thing here, a launch that doesn't need a rewrite.",
      ],
    },
    {
      id: "cut-ego-loop",
      label: "Direct resets",
      tag: "Stopping ego and sunk-cost fights",
      tone: "Direct",
      phrases: [
        "We can keep scoring points, or we can solve the bit that actually affects customers.",
        "Let's drop the pride piece for two minutes and pick the cleanest option.",
        "Does winning this small argument actually help the real goal?",
        "Let's stop defending our first drafts and pick what works best now.",
        "If we were starting fresh today with zero history, which call would we make?",
        "Is this really about the outcome, or just neither of us wanting to back down?",
        "Whoever wrote the first draft, the question is which one suits the customer best.",
      ],
    },
    {
      id: "if-condescending",
      label: "Repair if preachy",
      tag: "Coming back to what stung",
      tone: "Repair",
      phrases: [
        "Sorry, I didn't mean to brush past why that annoyed you. Tell me the part that stung, then we'll look at the bigger picture.",
        "That sounded a bit preachy, my bad. What's the immediate thing you need sorted?",
        "Sorry, I jumped to the big picture too fast. Tell me what's frustrating right now first.",
        "I didn't mean to talk down to you there. Let's sort the immediate snag first.",
        "Fair call, that felt dismissive. Let me hear the detail that's bothering you.",
        "I came across a bit lofty there, sorry. Say more about what's bugging you.",
      ],
    },
    {
      id: "de-escalation",
      label: "High-stakes de-escalation",
      tag: "Tension and long-term trust",
      tone: "High-stakes",
      phrases: [
        "I get why that felt unfair. Looking at the next six months, what outcome would leave us both able to work well together?",
        "Even though this week's been rough, neither of us wants to burn a two-year partnership over one invoice.",
        "I hear how frustrating today's miss was. Before we go further, we both want this safe and sustainable long term.",
        "We can stay locked on today's clash, or zoom out to how we want things running by Christmas.",
        "Let's protect the trust we've built over the last year while we sort this single snag.",
        "We've got a lot of good work behind us, so let's find a way through this one.",
      ],
    },
    {
      id: "mates-neighbours",
      label: "Mates and neighbours",
      tag: "Small spats, long friendships",
      tone: "Quick",
      phrases: [
        "Mate, it's a few fence palings, and we've got years of good chats ahead.",
        "Let's not let a parking spot turn into a feud.",
        "We both want the street to feel friendly, so let's find something that suits us both.",
        "Does the group trip still sound fun if we stop arguing about who books what?",
        "We'll be laughing about this by next week, so let's sort it nicely now.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Two people are arguing over minor wording or petty details",
      action: "Zoom out one level to the real shared goal.",
      phrase:
        "Stepping back from the wording for a sec, we both want the client to trust the plan.",
    },
    {
      condition: "They look annoyed that you zoomed out too early",
      action:
        "Stop, apologise for rushing past the sting, and hear them first.",
      phrase:
        "Sorry, I jumped to the big picture too fast. Tell me what's frustrating right now first.",
    },
    {
      condition: "You're both stuck in tiredness and bickering",
      action: "Name the relationship priority plainly.",
      phrase:
        "I care way more about having a good night together than who took the wrong turn.",
    },
    {
      condition: "A meeting is locked on sunk costs or past emails",
      action: "Reset around what works starting today.",
      phrase:
        "If we were starting fresh today with zero history, which call would we make?",
    },
    {
      condition: "A group chat is arguing over who said what",
      action: "Name the shared goal and suggest a fresh start.",
      phrase: "Forget who said what, we all want a trip that actually happens.",
    },
    {
      condition: "One person keeps replaying an old slight",
      action:
        "Acknowledge it once, then ask what would make the next stretch work.",
      phrase:
        "I hear that it still bugs you. What would make the next few months easier for both of us?",
    },
  ],
  ladder: [
    {
      weak: "You're being way too petty about this, grow up and see the big picture.",
      better: "This detail doesn't really matter.",
      best: "I'd rather keep our friendship easy than win a point about last week.",
    },
    {
      weak: "Can we please stop wasting time on pointless formatting?",
      better: "Let's wrap up this detail and move on.",
      best: "We're spending an hour polishing a detail nobody outside this room will notice. What gets the main piece out clean?",
    },
    {
      weak: "You're only mad because you don't want to admit you were wrong.",
      better: "Let's forget who was right.",
      best: "Let's drop the pride piece for two minutes and pick the cleanest option.",
    },
    {
      weak: "Honestly, who cares who bought the wrong thing, it's just a dumb mistake.",
      better: "It's only a small mistake, so let's move on.",
      best: "It was an easy mix-up, and I'd rather spend the arvo enjoying the barbie than counting receipts.",
    },
  ],
  scenarios: [
    {
      situation: "Snapping with a partner over a wrong turn or chores",
      move: "Put the evening together above being right.",
      phrase:
        "I care way more about having a good night together than who took the wrong turn.",
    },
    {
      situation: "Team stuck editing one sentence for forty minutes",
      move: "Point kindly to what actually matters outside the room.",
      phrase:
        "We're spending an hour polishing a detail nobody outside this room will notice.",
    },
    {
      situation: "Family bickering over arrangements for a celebration",
      move: "Re-anchor on the person you're celebrating.",
      phrase:
        "Look, we both want Mum to have a good birthday. Let's start from there.",
    },
    {
      situation: "Sunk-cost debate over an old choice",
      move: "Invite a fresh-start test.",
      phrase:
        "If we were starting fresh today with zero history, which call would we make?",
    },
    {
      situation: "Tense clash threatening a long-term working relationship",
      move: "Acknowledge the sting first, then lift to a six-month horizon.",
      phrase:
        "I get why that felt unfair. Looking at the next six months, what outcome leaves us both able to work well together?",
    },
    {
      situation: "Flatmates arguing over whose turn it is to clean",
      move: "Name the shared aim of a home you both like living in.",
      phrase:
        "We both want a place that's pleasant to come back to, so what split would feel fair this week?",
    },
  ],
  calibration: {
    working: [
      "The other person exhales, drops their shoulders, or chuckles at how small the detail was.",
      "Both sides agree easily on the larger goal and compromise quickly on the small stuff.",
      "Voices drop from sharp point-scoring back to conversational warmth.",
      "They offer their own fix once the pressure comes off.",
      "The shared goal gets repeated back to you in their words.",
      "You both laugh a little and the tension drops.",
    ],
    adjust: [
      "They bristle ('Easy for you to say, it's not a small detail to me'): immediately drop the zoom-out and listen to why it stung.",
      "It sounded sanctimonious: drop the lofty tone and admit you were getting prickly too.",
      "There IS a real principle or safety catch inside the detail: zoom back in and respect it.",
      "They go quiet and short with you: you lifted too fast, so ask what's bugging them right now.",
      "You catch yourself using 'big picture' to win the point: drop it and ask a real question.",
      "The bigger goal isn't actually shared: check what each of you wants before you name one.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot petty loops",
      task: "Notice two moments today (yours or someone else's) where ego or tiredness turned a tiny snag into a tug-of-war.",
    },
    {
      day: "Day 2",
      title: "Name the bigger aim",
      task: "Write down what actually mattered in each case (a good evening, trust, getting home on time).",
    },
    {
      day: "Day 3",
      title: "Practise the acknowledge-first step",
      task: "Say 'I get why that annoyed you, and...' aloud so you never use big-picture talk to skip empathy.",
    },
    {
      day: "Day 4",
      title: "Check your tone",
      task: "Say 'I care way more about our night than who took the wrong turn' aloud—make sure it sounds warm, never saintly.",
    },
    {
      day: "Day 5",
      title: "Use on a small snag",
      task: "Use one light zoom-out line when a minor plan or errand starts dragging.",
    },
    {
      day: "Day 6",
      title: "Use the fresh-start check",
      task: "Ask 'If we were starting fresh today, what would we pick?' in one stuck decision.",
    },
    {
      day: "Day 7",
      title: "Audit fairness",
      task: "Check whether your zoom-outs respected real concerns first instead of sweeping legitimate issues under the rug.",
    },
  ],
  checklist: [
    "Did I acknowledge the immediate sting briefly before zooming out?",
    "Did my voice sound grounded and warm rather than smug or superior?",
    "Was the detail genuinely minor compared to the shared goal?",
    "Did I avoid hiding real accountability behind big-picture talk?",
    "Did I name a concrete shared goal instead of a vague ideal?",
    "Did I include myself in the 'we' rather than pointing at them?",
  ],
  example: {
    without: [
      "Friend: You said 6:30 at the south entrance, not the main gate.",
      "You: No, I clearly texted 'main gate', look at the message.",
      "Friend: Well you changed it after!",
      "You: Whatever, you never read texts properly.",
    ],
    with: [
      "Friend: You said 6:30 at the south entrance, not the main gate.",
      "You: Fair enough, my message wasn't super clear and standing out in the wind is annoying. Look, we've got an hour left before the band starts, let's grab a drink and enjoy the night.",
      "Friend: Yeah, sorry, I'm just cranky from the drive. Let's go.",
    ],
    note: "Owning the unclear text briefly and lifting to enjoying the night ended a pointless argument in five seconds.",
  },
  influencePayoff: {
    feeling:
      '"Right, we\'re fighting over something tiny when we actually want the same thing."',
    principle:
      "Stepping up one level of abstraction breaks tunnel vision and lets both people let go of point-scoring without losing face.",
    gains: [
      "Stops petty ego loops before they sour a night or a relationship.",
      "Saves hours wasted polishing trivial details.",
      "Creates natural room for compromise once both people remember the bigger aim.",
      "Models calm perspective under pressure.",
    ],
    whyMostFail: [
      "They zoom out before acknowledging why the other person is annoyed, which feels dismissive.",
      "They sound preachy or superior, like they're lecturing a child.",
      "They call a genuinely serious unfairness 'petty stuff'.",
      "They use big-picture clichés instead of naming the real shared goal.",
    ],
  },
  fieldTip: {
    headline: "Hear the sting briefly, then lift the gaze.",
    body: "Zooming out works when people are stuck in tunnel vision—and fails the moment they feel brushed off. Give one quick nod to why right now is annoying, then name the bigger goal you both actually care about.",
    example:
      '"I get why that felt unfair. Looking at the next six months, what outcome leaves us both able to work well together?"',
    dont: '"Who cares, it\'s just a tiny detail, move on."',
    do: '"I\'d rather keep our friendship easy than win a point about last week."',
  },
  method: [
    {
      step: "1",
      title: "Give a brief nod to the immediate friction",
      body: "Show you're not dodging why they're annoyed right now.",
    },
    {
      step: "2",
      title: "Step up one level",
      body: "Name the shared aim, relationship, or six-month horizon that matters more than today's small point.",
      examples: [
        {
          label: "Personal",
          text: '"We both want Mum to have a good birthday."',
        },
        {
          label: "Work",
          text: '"We both want the client to trust the plan."',
        },
      ],
    },
    {
      step: "3",
      title: "Invite a practical move from there",
      body: "Ask what makes sense given that bigger goal, and let the small point go gracefully.",
    },
    {
      step: "4",
      title: "Check they're with you",
      body: "Watch for loosened shoulders or a smile. If they stay tight, go back to step 1 and let them finish the detail.",
    },
    {
      step: "5",
      title: "Back up the aim with action",
      body: "Later in the week, do something that matches the goal you named, like sending the draft early or booking the dinner. It shows the bigger picture wasn't just words.",
    },
  ],
  liveThreadClues: [
    "Two people are defending pride over a tiny detail nobody else cares about.",
    "Everyone is tired and snapping over minor logistics.",
    "A conversation keeps replaying old emails instead of looking forward.",
    "A small misunderstanding is about to spoil a good evening or partnership.",
    "Someone says 'it's the principle' about something small.",
    "The same disagreement has come up three times this month.",
  ],
  depthDial: [
    {
      depth: "Light perspective check",
      useWhen: "minor nitpicking or perfectionism",
      phrase: "Will any of this matter next Friday?",
    },
    {
      depth: "Relationship over point-scoring",
      useWhen: "snapping with a partner or close friend",
      phrase:
        "I'd rather keep our friendship easy than win a point about last week.",
    },
    {
      depth: "Shared mission reset",
      useWhen: "a work team is stuck in process or wording fights",
      phrase:
        "Stepping back from the wording for a sec, we both want the client to trust the plan.",
    },
    {
      depth: "Acknowledge sting first, then lift",
      useWhen: "emotions are real and stakes are high",
      phrase:
        "I get why that felt unfair. Looking at the next six months, what outcome would leave us both able to work well together?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Skipping the sting",
      soundsLike: "\"Never mind who's upset, let's look at the vision!\"",
      better: "Acknowledge why today stung first, then lift to the bigger aim.",
    },
    {
      mistake: "Moral superiority",
      soundsLike:
        '"Some of us care about the bigger picture instead of petty drama."',
      better:
        "Include yourself plainly: 'We're both getting bogged down here.'",
    },
    {
      mistake: "Calling real harm 'small stuff'",
      soundsLike: "Telling someone to 'zoom out' after you broke their trust.",
      better: "Own real harm with TC101 instead.",
    },
    {
      mistake: "Vague altitude",
      soundsLike: '"Let\'s focus on excellence."',
      better:
        "Name a concrete shared outcome like Friday's launch or Mum's birthday.",
    },
    {
      mistake: "Zooming out mid-sentence",
      soundsLike:
        '"Yeah, but in the grand scheme of things..." said over the top of them.',
      better: "Let them finish the sentence, then lift.",
    },
    {
      mistake: "Naming a goal they don't share",
      soundsLike: '"We both just want this over with, right?"',
      better: '"What would you like the end result to be?"',
    },
    {
      mistake: "Using the future as a lecture",
      soundsLike: '"You\'ll thank me in six months."',
      better: '"I\'d like us to still be working well together in six months."',
    },
  ],
  recoveryPhrases: [
    "Sorry, I jumped to the big picture too fast. Tell me what's frustrating right now first.",
    "That sounded a bit preachy, my bad. What's the immediate thing you need sorted?",
    "I didn't mean to brush past why that annoyed you. Let's look at that bit first.",
    "Fair call, that felt dismissive. Tell me what I missed.",
    "Let's not gloss over the real catch here, tell me what needs fixing first.",
    "I'm not saying it doesn't matter, I just got ahead of myself. What's the bit that's bugging you most?",
    "You're right, I skipped over the part that mattered to you. Say it again and I'll listen properly.",
  ],
  bestRecoveryLine:
    "Sorry, I jumped to the big picture too fast. Tell me what's frustrating right now first.",
  chains: [
    {
      label: "Emotion first then high road",
      sequence: "TC098 Emotion before facts, then TC132 High-road reframing",
      example: [
        '"I get why that landed badly and felt frustrating."',
        '"Looking at the next six months, what outcome keeps us working well together?"',
      ],
    },
    {
      label: "High road then side-by-side",
      sequence:
        "TC132 High-road reframing, then TC129 Side-by-side problem framing",
      example: [
        '"We both want Mum to have a great birthday."',
        '"Let\'s put the weekend times on one list and see what fits."',
      ],
    },
    {
      label: "High road then values",
      sequence: "TC132 High-road reframing, then TC017 Values-based framing",
      example: [
        '"Big picture, neither of us wants to burn trust over one detail."',
        '"Since you\'ve said keeping things transparent matters most, how should we share this?"',
      ],
    },
    {
      label: "Apology then high road",
      sequence: "TC101 Effective apology, then TC132 High-road reframing",
      example: [
        '"I\'m sorry I sent it without checking with you first."',
        '"Let\'s focus on getting the client what they need by Friday."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC098",
      reason:
        "Emotion before facts meets the immediate sting first so high-road reframing never feels dismissive.",
    },
    {
      id: "TC017",
      reason:
        "Values-based framing ties a choice to a specific personal value they hold; TC132 lifts to a shared larger goal above petty friction.",
    },
    {
      id: "TC129",
      reason:
        "Side-by-side problem framing puts a concrete snag between both of you once you've stepped above blame.",
    },
    {
      id: "TC105",
      reason:
        "Take a break, then repair cools down a hot clash first when neither person is ready to zoom out yet.",
    },
    {
      id: "TC090",
      reason:
        "Do-not-fix-yet discipline holds back the big-picture lift until they've finished with the detail.",
    },
    {
      id: "TC083",
      reason:
        "Ask what would make it workable turns the shared goal into a practical next step.",
    },
  ],
};
