import type { CardData } from "../card-types";

export const TC135: CardData = {
  id: "TC135",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC135/TC135_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC135/TC135_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC135/TC135_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC135/TC135_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC135/TC135_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label: "Tversky & Kahneman (1981), The framing of decisions (Science)",
      url: "https://doi.org/10.1126/science.7455683",
    },
    {
      label:
        "Gallagher & Updegraff (2012), Health message framing meta-analysis (Ann Behav Med)",
      url: "https://doi.org/10.1007/s12160-011-9308-7",
    },
    {
      label:
        "O'Keefe & Jensen (2007), Gain-framed vs loss-framed messages (J Health Commun)",
      url: "https://doi.org/10.1080/10810730701615198",
    },
  ],
  whyItWorks:
    "Prospect theory (Tversky & Kahneman, 1981) showed that presenting a choice in terms of gains versus losses changes how people weigh risk and status-quo comfort. However, large persuasion meta-analyses (O'Keefe & Jensen, 2007; Gallagher & Updegraff, 2012) show gain-vs-loss framing effects are modest and context-dependent—rejecting the pop-psychology claim that 'losses always outweigh gains 2:1'. In everyday conversation, pure fear framing feels pushy and triggers reactance, while pure rosy upside makes staying put feel risk-free. Laying out both the realistic upside of acting and the honest quiet cost of leaving things as-is lets the other person weigh the trade-off clearly.",
  whatItIsNot: [
    "Not scare tactics, manufactured urgency, or 'do it now or lose everything' sales pressure.",
    "Not hiding the risks of acting while hyping the risks of waiting.",
    "Not lecturing someone on what they 'obviously' should fear.",
    "Not pretending doing nothing has zero cost when it quietly leaks time, money or goodwill.",
    "Not a list of pros and cons dumped on someone who just wanted an opinion.",
  ],
  overview: {
    coreFormula: [
      "Name the realistic upside (and any real cost) of acting.",
      "Name the honest cost or quiet drift of staying put.",
      "Leave the weighing-up cleanly with them.",
    ],
    minimumViableMove:
      "Lay out both the upside of acting and the real cost of staying put.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Exaggerating the downside of waiting into fake crisis drama, or hiding the real hassle of making a change.",
    bestFor: [
      "Helping someone compare 'change now' vs 'leave it as-is' fairly",
      "Calling out the hidden cost of putting off an awkward chat or maintenance job",
      "Making balanced decisions at work without hype or doom",
      "De-escalating dramatic pitches back to realistic trade-offs",
      "Avoiding status-quo drift when 'doing nothing' still makes a choice",
      "Helping a friend decide whether to book the repair or live with it a bit longer",
    ],
  },
  notFor: [
    "The decision is minor and doesn't need two-column weighing.",
    "You're trying to scare someone into an impulse decision.",
    "They haven't asked for input and are just venting.",
    "There is an actual immediate safety issue—act directly instead of weighing columns.",
    "Someone has already decided and just wants support following through.",
    "You don't actually know the cost of either side and would be guessing.",
  ],
  phraseBank: [
    {
      id: "even-handed",
      label: "Quick comparisons",
      tag: "Acting vs staying put",
      tone: "Quick",
      phrases: [
        "Waiting feels safer today, though it usually costs twice as much to fix next month.",
        "The upside of sorting it now is peace of mind, the cost of waiting is keeping this hanging over us.",
        "Doing nothing isn't neutral here, it just picks the slow option by default.",
        "Worth weighing what we gain by moving versus what leaks while we wait.",
        "Fixing it today takes twenty minutes, leaving it costs us every week.",
        "There's a hassle in changing, and a quiet cost in staying as we are.",
        "Moving earlier saves a rush later, waiting just pushes the pile into next week.",
        "Neither choice is free, so let's look at what each one actually costs.",
        "Leaving it costs a little each week, while fixing it costs a bit once.",
      ],
    },
    {
      id: "mates-family",
      label: "Mates and family",
      tag: "Awkward chats and life admin",
      tone: "Warm",
      phrases: [
        "Having that chat feels awkward for ten minutes, though leaving it unsaid costs months of tension.",
        "Sorting the car service now is an annoying bill, though breaking down on the highway is way worse.",
        "Saying no feels uncomfortable right now, saying yes means hating your whole Sunday.",
        "Moving earlier costs a busy Saturday, waiting means paying another month's rent.",
        "Book the check-up now for half an hour's hassle, rather than guessing all month.",
        "Sorting the spare key today saves getting locked out in the rain later.",
        "Cleaning the gutters before winter takes an hour now, versus a leaked ceiling in July.",
        "Booking early costs a bit more now, though the good rooms go fast.",
        "Having the talk now is awkward, and not having it keeps the awkwardness going.",
      ],
    },
    {
      id: "work-decisions",
      label: "At work",
      tag: "Clear-eyed business trade-offs",
      tone: "Professional",
      phrases: [
        "The gain from switching is cleaner handoffs. The hidden cost of staying as-is is two hours of rework every week.",
        "Waiting for perfect data lowers risk now, at the cost of missing the September window.",
        "This option takes upfront effort. Keeping the current setup keeps bleeding time quietly.",
        "Hiring temp help costs more this fortnight, though missing the delivery costs more by month-end.",
        "Running a tiny trial costs two days, while staying stuck in debate costs another quarter.",
        "Simplifying the form takes an afternoon, while keeping it messy loses half our replies.",
        "Switching suppliers is a headache this month, though the current delays cost us on every order.",
        "Training the new person takes a week, and doing it ourselves keeps eating our Fridays.",
      ],
    },
    {
      id: "clarity-on-inaction",
      label: "Direct side-by-side",
      tag: "Putting both columns out plainly",
      tone: "Direct",
      phrases: [
        "Let's put both columns side by side: cost of acting, and cost of leaving it.",
        "If we push this out another month, what does that delay actually cost us?",
        "There's risk in changing, and there's a quiet cost in staying put.",
        "Compare one awkward week of switching against twelve more weeks of the same bottleneck.",
        "What's the real price of leaving this untouched till next year?",
        "Both choices have a price tag, which one would you rather pay?",
        "What does it cost us if nothing changes by June?",
        "Staying put is a choice too, so what are we choosing?",
      ],
    },
    {
      id: "drop-drama",
      label: "Repair if too dramatic",
      tag: "Dialing back exaggeration",
      tone: "Repair",
      phrases: [
        "I made that sound dramatic. Realistically, waiting just means a busier October, not a disaster.",
        "I only talked up the downside there. Let's look fairly at the upside too.",
        "I overstated the downside there. Realistically it's a bit of extra hassle if we wait, not the end of the world.",
        "Fair point, I skipped the hassle of switching. Let's put that in the column too.",
        "Let me tone that down. It's a minor leak if we wait, not an emergency.",
        "That was more worry than the facts support, so let me put it plainly.",
      ],
    },
    {
      id: "measured",
      label: "High-stakes measured",
      tag: "Calm realism under pressure",
      tone: "High-stakes",
      phrases: [
        "Acting now takes real upfront hassle. Staying as-is guarantees the bottleneck keeps growing. Which trade-off sits better?",
        "Neither path is free: changing takes work this month, staying put locks in the same friction all year.",
        "I don't want to rush you, and I want us clear-eyed that waiting three months changes what options are left.",
        "We can absorb a predictable cost this week, or gamble on a bigger cleanup later.",
        "Let's weigh the real disruption of acting against the steady drag of leaving it alone.",
        "Both paths have a cost, so which one is easier to live with?",
      ],
    },
    {
      id: "around-the-house",
      label: "Around the house",
      tag: "Everyday upkeep and money decisions",
      tone: "Warm",
      phrases: [
        "Getting the roof checked costs a few hundred now, while ignoring it can cost thousands later.",
        "Switching power providers takes an hour of paperwork, and staying put means paying more every month.",
        "Starting the garden clean-up now means one sore Saturday, while leaving it means a whole season of weeds.",
        "Booking the plumber costs a morning off, and waiting means the drip gets worse.",
        "Cooking in bulk on Sunday takes two hours, and skipping it costs us every weeknight.",
        "Having the budget chat is awkward for an hour, and avoiding it keeps us guessing all year.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Someone treats 'doing nothing' as free and safe",
      action:
        "Name the quiet ongoing cost of staying put alongside the hassle of acting.",
      phrase:
        "Doing nothing isn't neutral here, it just keeps the two-hour weekly rework running.",
    },
    {
      condition: "You realise you scared or exaggerated the cost of waiting",
      action: "De-dramatise immediately to keep credibility intact.",
      phrase:
        "I overstated the downside there. Realistically it's a bit of extra hassle if we wait, not the end of the world.",
    },
    {
      condition: "Someone is frozen by fear of making a change",
      action: "Put both columns on the table and leave the call with them.",
      phrase:
        "There's risk in changing, and there's a quiet cost in staying put. Which trade-off sits better?",
    },
    {
      condition: "They point out a cost of acting you missed",
      action: "Add it openly to the table.",
      phrase:
        "Fair point, that upfront setup takes real time. Let's weigh that fairly against staying as-is.",
    },
    {
      condition: "A friend keeps saying 'I'll sort it later' about a small job",
      action: "Name what waiting quietly costs, in plain terms.",
      phrase: "Later is fine, it just adds a bit more each week it sits there.",
    },
    {
      condition: "You're pitching a change and only listing the benefits",
      action: "Add the real effort or cost of switching.",
      phrase:
        "To be fair, the switch takes a week of effort before it pays off.",
    },
  ],
  ladder: [
    {
      weak: "If we don't switch right now everything is going to blow up!",
      better: "We really need to switch soon or it'll get worse.",
      best: "Acting now takes real upfront hassle. Staying as-is guarantees the bottleneck keeps growing. Which trade-off sits better?",
    },
    {
      weak: "Stop avoiding that awkward conversation, just do it.",
      better: "It'll be better once you talk to them.",
      best: "Having that chat feels awkward for ten minutes, though leaving it unsaid costs months of tension.",
    },
    {
      weak: "You're just lazy if you don't service the car.",
      better: "You should get the car serviced.",
      best: "Sorting the car service now is an annoying bill, though breaking down on the highway is way worse.",
    },
    {
      weak: "If we don't fix this now, it's going to be a disaster.",
      better: "We should fix this now before it gets worse.",
      best: "Fixing it now takes an afternoon, and leaving it costs a few bookings every month.",
    },
  ],
  scenarios: [
    {
      situation: "Putting off a mildly awkward ten-minute chat",
      move: "Compare ten minutes of awkwardness to months of simmering tension.",
      phrase:
        "Having that chat feels awkward for ten minutes, though leaving it unsaid costs months of tension.",
    },
    {
      situation: "Weighing a messy software or process switch at work",
      move: "Own the upfront effort honestly alongside the weekly drag of doing nothing.",
      phrase:
        "Acting now takes real upfront hassle. Staying as-is guarantees the rework keeps running every Friday. Which trade-off sits better?",
    },
    {
      situation: "Debating whether to wait for perfect data",
      move: "Name what waiting buys and what waiting costs.",
      phrase:
        "Waiting for perfect data lowers risk now, at the cost of missing the September window.",
    },
    {
      situation: "A friend struggling to say no to a Sunday favour",
      move: "Contrast one uncomfortable moment with a whole spoiled day.",
      phrase:
        "Saying no feels uncomfortable right now, saying yes means hating your whole Sunday.",
    },
    {
      situation: "Stepping back after overselling urgency",
      move: "Scale the risk back to honest reality.",
      phrase:
        "I made that sound dramatic. Realistically, waiting just means a busier October, not a disaster.",
    },
    {
      situation: "Deciding whether to replace an ageing appliance",
      move: "Compare the cost now with the repair bills that keep coming.",
      phrase:
        "Replacing it costs a chunk today, though keeping it means another repair bill every few months.",
    },
  ],
  calibration: {
    working: [
      "They pause and say 'Yeah, true, doing nothing still costs us.'",
      "The debate shifts from fear to weighing real numbers or time.",
      "People trust your judgement because you didn't hide the cost of changing.",
      "Someone decides calmly rather than feeling pushed.",
      "They ask a practical question like 'How long would the switch take?'",
      "They name a cost on their side that you missed.",
    ],
    adjust: [
      "They accuse you of fearmongering: dial back the downside immediately and state it plainly.",
      "They shut down: you stacked too much risk at once; let them breathe and ask what worries them.",
      "You hid a real cost of your proposal: put it on the table with TC125.",
      "They go quiet after the cost of waiting: you may have laid it on too heavy, so check how it's landing.",
      "They say 'you always do this': you've used the same urgency too often, so stick to facts and vary your examples.",
      "The two columns are wildly uneven: add real numbers or drop the weaker point.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot hidden inaction costs",
      task: "Notice two areas in your week where 'leaving it for now' quietly leaks time, money or goodwill.",
    },
    {
      day: "Day 2",
      title: "Build two-column lines",
      task: "Write one honest sentence for each comparing the real cost of acting against the real cost of staying put.",
    },
    {
      day: "Day 3",
      title: "Check for drama",
      task: "Strip any exaggerated words ('disaster', 'catastrophe') out of yesterday's lines so they sound level-headed.",
    },
    {
      day: "Day 4",
      title: "Practise the de-dramatise line",
      task: "Say 'I overstated the downside there, realistically it's extra hassle, not the end of the world' aloud once.",
    },
    {
      day: "Day 5",
      title: "Use on a personal delay",
      task: "Use a calm comparison on something you or a friend has been putting off (a repair, booking, or quick chat).",
    },
    {
      day: "Day 6",
      title: "Use at work",
      task: "Lay out both columns evenly on one decision without leaning on hype.",
    },
    {
      day: "Day 7",
      title: "Review",
      task: "Check whether people felt freer to decide clearly once both trade-offs sat side by side.",
    },
  ],
  checklist: [
    "Did I name both the realistic upside/cost of acting AND the real cost of staying put?",
    "Did I avoid scare tactics and fake urgency?",
    "Did I leave the final weighing-up with them?",
    "If I overstated a risk, did I dial it back honestly?",
    "Did I put roughly equal care into describing both columns?",
    "Did I use real numbers or times where I had them?",
  ],
  example: {
    without: [
      "You: We have to fix the booking form this week or we'll lose half our clients!",
      "Colleague: Come on, it's been fine for two years, don't exaggerate.",
    ],
    with: [
      "You: Fixing the form takes one afternoon this week. Leaving it as-is isn't a disaster, though it quietly costs us about five dropped bookings a month plus extra phone follow-ups. Worth knocking over on Thursday?",
      "Colleague: Oh, five a month adds up. Yeah, let's put two hours aside on Thursday.",
    ],
    note: "Replacing drama with realistic numbers on both sides got immediate agreement.",
  },
  influencePayoff: {
    feeling:
      '"They laid out both sides fairly so I can make a clear-eyed call."',
    principle:
      "Naming both the upside of moving and the quiet cost of inaction breaks status-quo inertia without manipulative fear tactics.",
    gains: [
      "Surfaces hidden costs of 'doing nothing' calmly.",
      "Builds trust because you don't pretend change is effortless.",
      "Prevents knee-jerk pushback against dramatic scare pitches.",
      "Leads to durable decisions people don't regret.",
    ],
    whyMostFail: [
      "They lean on pop-psych fear framing ('losses always beat gains 2:1') and sound pushy.",
      "They hype the upside of acting while hiding the upfront hassle.",
      "They lecture people instead of leaving the trade-off with them.",
      "They never mention the quiet cost of staying put.",
    ],
  },
  fieldTip: {
    headline: "Skip the doom, put both columns on the table.",
    body: "Research shows gain vs loss framing effects are modest, and pure scare tactics trigger pushback. Show what acting gives—and honestly takes—alongside the quiet cost of leaving things as-is, then let them choose.",
    example:
      '"Having that chat feels awkward for ten minutes, though leaving it unsaid costs months of tension."',
    dont: '"If you don\'t act today everything falls apart!"',
    do: "\"There's risk in changing, and there's a quiet cost in staying put. Which trade-off sits better?\"",
  },
  method: [
    {
      step: "1",
      title: "Name the honest upside and effort of acting",
      body: "Don't pretend change is free—own the short-term effort alongside the payoff.",
    },
    {
      step: "2",
      title: "Name the quiet cost of staying put",
      body: "Show what leaks in time, money, or tension while waiting.",
      examples: [
        {
          label: "Quiet cost",
          text: '"Staying as-is keeps two hours of rework running every week."',
        },
      ],
    },
    {
      step: "3",
      title: "Hand the choice back",
      body: "Ask which trade-off sits better with them, and scale back immediately if anything sounded overstated.",
    },
    {
      step: "4",
      title: "Use real numbers or time",
      body: "Say 'one afternoon' or 'about five bookings a month' where you can. Vague costs sound like scare tactics.",
    },
    {
      step: "5",
      title: "Check it sounds fair",
      body: "Ask if you've missed a cost on either side. If they add one, put it straight into the column.",
    },
  ],
  liveThreadClues: [
    "Someone is procrastinating on a ten-minute task that's dragging out for months.",
    "A group treats 'waiting for more info' as having zero cost.",
    "You hear yourself tempting to exaggerate a risk to force action.",
    "Two valid options sit deadlocked between comfort now and payoff later.",
    "A job has been 'next week's problem' for a month.",
    "Someone says 'it's not that bad' about a cost that keeps repeating.",
  ],
  depthDial: [
    {
      depth: "Gentle reminder",
      useWhen: "everyday inertia on a small task",
      phrase:
        "Doing nothing isn't neutral here, it just picks the slow option by default.",
    },
    {
      depth: "Two-column spoken comparison",
      useWhen: "weighing an awkward chat or minor cost",
      phrase:
        "Having that chat feels awkward for ten minutes, though leaving it unsaid costs months of tension.",
    },
    {
      depth: "Trade-off with time or numbers",
      useWhen: "work decisions and project switches",
      phrase:
        "The gain from switching is cleaner handoffs. The hidden cost of staying as-is is two hours of rework every week.",
    },
    {
      depth: "De-dramatise repair",
      useWhen: "you overstated the cost of waiting",
      phrase:
        "I overstated the downside there. Realistically it's a bit of extra hassle if we wait, not the end of the world.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Fearmongering",
      soundsLike: '"Everything collapses if we don\'t act by Friday!"',
      better: "State the realistic delay or extra cost calmly.",
    },
    {
      mistake: "Hiding the cost of acting",
      soundsLike: '"Switching is completely painless and free!"',
      better: "Name the upfront effort honestly alongside the gain.",
    },
    {
      mistake: "Letting status-quo pass as neutral",
      soundsLike: "Only arguing about whether the new plan is perfect.",
      better:
        "Ask 'What does leaving it as-is cost over the next three months?'",
    },
    {
      mistake: "Pushing the final call",
      soundsLike: '"Obviously only an idiot would wait."',
      better: '"Which trade-off sits better from your side?"',
    },
    {
      mistake: "Lopsided columns",
      soundsLike:
        "A whole paragraph on the cost of waiting and half a line on the cost of acting.",
      better: "Give each side about the same attention.",
    },
    {
      mistake: "Vague costs",
      soundsLike: '"It\'ll cost us big time."',
      better: '"It\'ll cost us about two hours every week."',
    },
    {
      mistake: "Turning it into a verdict",
      soundsLike: '"So obviously you have to do it now."',
      better: '"Which one sits better with you?"',
    },
  ],
  recoveryPhrases: [
    "I overstated the downside there. Realistically it's a bit of extra hassle if we wait, not the end of the world.",
    "I made that sound dramatic. Waiting just means a busier October, not a disaster.",
    "I only talked up the downside there. Let's look fairly at the upside too.",
    "Fair point, I skipped the hassle of switching. Let's put that in the column as well.",
    "Ignore the urgency, let's look calmly at both sides.",
    "Let me put that more fairly. Both options cost us something.",
    "I only gave you half the picture, so here's what switching costs as well.",
  ],
  bestRecoveryLine:
    "I overstated the downside there. Realistically it's a bit of extra hassle if we wait, not the end of the world.",
  chains: [
    {
      label: "Future pace then balanced stakes",
      sequence:
        "TC128 Future pacing, TC135 Balanced stakes framing, then TC021 Autonomy release",
      example: [
        '"Fast-forward a month. How does Friday feel if we keep putting it off?"',
        '"Sorting it takes an hour this week, while leaving it leaks two hours every Friday."',
        '"Totally your call which trade-off suits you."',
      ],
    },
    {
      label: "Self-critique then balanced stakes",
      sequence:
        "TC125 Pre-emptive self-critique, then TC135 Balanced stakes framing",
      example: [
        '"The upfront effort in week one is real."',
        '"Compared to keeping the same bottleneck running all quarter, it still stacks up."',
      ],
    },
    {
      label: "Criteria then stakes",
      sequence:
        "TC134 Discover their criteria first, then TC135 Balanced stakes framing",
      example: [
        '"Sounds like protecting Fridays matters most to you."',
        '"One busy afternoon now gives you Fridays back, versus staying stuck as-is."',
      ],
    },
    {
      label: "Balanced stakes then small ask",
      sequence: "TC135 Balanced stakes framing, then TC019 Small ask",
      example: [
        '"The switch costs an afternoon, and staying put costs us a little every week."',
        '"Could we just block out Thursday morning and see how it goes?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC128",
      reason:
        "Future pacing walks chronologically through how next week feels; TC135 compares acting vs staying put side by side.",
    },
    {
      id: "TC125",
      reason:
        "Pre-emptive self-critique flags the honest catch in your own proposal; TC135 balances that against the cost of inaction.",
    },
    {
      id: "TC021",
      reason:
        "Autonomy release keeps balanced stakes from feeling like pushy urgency.",
    },
    {
      id: "TC134",
      reason:
        "Discover their criteria first reveals which gains and costs actually matter to the listener.",
    },
    {
      id: "TC083",
      reason:
        "Ask what would make it workable helps them find a way to cut the cost of acting.",
    },
    {
      id: "TC094",
      reason:
        "Bounded request turns the weighing-up into one small, time-limited step.",
    },
  ],
};
