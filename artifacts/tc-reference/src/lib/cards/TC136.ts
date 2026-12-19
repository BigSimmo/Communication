import type { CardData } from "../card-types";

export const TC136: CardData = {
  id: "TC136",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC136/TC136_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC136/TC136_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC136/TC136_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC136/TC136_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC136/TC136_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Cialdini, Reno & Kallgren (1990), Focus theory of normative conduct (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.58.6.1015",
    },
    {
      label:
        "Goldstein, Cialdini & Griskevicius (2008), Provincial social norms (JCR)",
      url: "https://doi.org/10.1086/586910",
    },
    {
      label:
        "Schultz et al. (2007), Constructive, destructive, and reconstructive power of social norms (Psychol Sci)",
      url: "https://doi.org/10.1111/j.1467-9280.2007.01917.x",
    },
  ],
  whyItWorks:
    "Social norms research (Cialdini et al., 1990) shows that people take their cue far more from specific, relatable peers in the exact same boat than from vague crowd claims. Goldstein, Cialdini and Griskevicius (2008) famously demonstrated that hotel guests reused towels significantly more when told 'the majority of guests in this room' did so rather than 'most hotel guests'. Critical caveat (Schultz et al., 2007): citing a negative norm ('everyone is always late on this' or 'everyone hates doing it') produces a boomerang effect that accidentally normalises the bad habit! Never exaggerate fake consensus or pressure someone with 'everyone else does it'. Share one true, concrete peer example and leave them free to decide if it fits.",
  whatItIsNot: [
    "Not 'Everyone else is doing it, why aren't you?' bandwagon pressure.",
    "Not inventing fake testimonials or exaggerating 'loads of people'.",
    "Not highlighting bad behaviour norms ('everyone hates doing this')—that normalises the bad habit (Schultz et al., 2007).",
    "Not dismissing genuine differences in their setup.",
    "Not name-dropping impressive people to win the point.",
  ],
  overview: {
    coreFormula: [
      "Pick one real, similar peer or group in the same situation.",
      "Share concretely what they tried and what actually happened.",
      "Leave it completely optional—zero herd pressure.",
    ],
    minimumViableMove:
      "Share one real, specific peer example without faking crowd pressure.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Making up fake 'lots of people' claims, comparing someone unfairly to unrelated groups, or normalising a bad habit by saying 'nobody follows that rule anyway'.",
    bestFor: [
      "Reducing hesitation around trying a small unfamiliar habit or format",
      "Reassuring someone who feels odd asking a reasonable question",
      "Sharing a practical proof point from a similar team, neighbour or mate",
      "Recommending a tradesperson, doctor, or method you know worked in the same spot",
      "Helping a cautious group start with a low-risk trial",
      "Making a new routine feel ordinary for a family or flatmates",
    ],
  },
  notFor: [
    "You don't have a real, accurate example—never make one up.",
    "The peer's situation is genuinely too different from theirs.",
    "They already feel compared unfavourably to other people.",
    "You're tempted to cite how common a bad habit is ('everyone slacks off').",
    "You'd need to stretch the facts to make the example fit.",
    "It's a personal call where other people's choices shouldn't count, like how someone raises their kids.",
  ],
  phraseBank: [
    {
      id: "everyday-au",
      label: "Quick everyday",
      tag: "Real mates, neighbours and crews",
      tone: "Quick",
      phrases: [
        "A couple of mates in the same spot tried splitting it weekly and said it worked well.",
        "The Perth team ran a two-week trial like this and kept it simple.",
        "My neighbour used a local sparky for that exact job and didn't get stung on extras.",
        "Two other groups kept it to a single page and saved half a day.",
        "A friend with two young kids tried Sunday prep and got their evenings back.",
        "A few crews switched to a five-minute morning check and cut callbacks straight away.",
        "Two of our neighbours booked the bulk green-waste skip together and halved the cost.",
        "Another family on our street tried a bin roster and it stopped the arguments.",
        "A couple of the other dads started carpooling to training and it saved everyone a trip.",
      ],
    },
    {
      id: "social-reassuring",
      label: "Warm and reassuring",
      tag: "Taking the weirdness off",
      tone: "Warm",
      phrases: [
        "My sister tried going for one walk before checking messages and swore by it.",
        "A few people in our group asked for a quiet catch-up instead and everyone was actually relieved.",
        "Don't feel weird asking, two of the other parents already checked the same thing.",
        "A mate of mine felt awkward saying no at first too, and the group was completely fine with it.",
        "Couple of friends in the same boat swapped to fortnightly calls and stayed way closer.",
        "A few neighbours started sharing the big ladder instead of everyone buying one.",
        "Two friends of ours started setting a hard finish time for midweek dinners and still catch up twice as often.",
        "Two of my friends felt shy about asking too, and the host was happy to help.",
        "A mate of mine tried the same thing and said the first week was the hardest.",
      ],
    },
    {
      id: "work-precedent",
      label: "At work",
      tag: "Local teams and real trials",
      tone: "Professional",
      phrases: [
        "The team upstairs started putting a three-line summary at the top of weekly updates, and their follow-up questions dropped straight away.",
        "Another small clinic in town switched to Friday batching and got their afternoons back.",
        "When our Tuesday group capped meetings at twenty-five minutes, nobody missed the extra half hour.",
        "The Adelaide office piloted a single-page checklist for two weeks and stuck with it.",
        "Two project leads with similar deadlines switched to a shared Tuesday doc and halved email clutter.",
        "Another small team tried sending a rough dot-point outline first and got faster sign-off.",
        "The accounts team tried a short stand-up on Mondays and said it cut the emails.",
        "Another team our size moved to a shared calendar and stopped double-booking.",
      ],
    },
    {
      id: "practical-proof",
      label: "Direct practical proof",
      tag: "Showing it works in real life",
      tone: "Direct",
      phrases: [
        "It's not untested, three crews on site already use this checklist without slowing down.",
        "People in a similar spot usually start with a small trial rather than switching everything at once.",
        "Two other teams with the exact same budget cap made the lighter version work cleanly.",
        "This isn't theory, the depot down the road ran it all winter without a single miss.",
        "Our last three events used that exact timeline and finished right on ten.",
        "Two households on our street split the bulk delivery and cut the fee in half.",
        "Two other offices with the same setup ran it for a month without a hitch.",
        "The café next door switched to this and their queue got shorter.",
      ],
    },
    {
      id: "no-bandwagon",
      label: "Repair if pushy",
      tag: "Dropping any pressure to copy",
      tone: "Repair",
      phrases: [
        "I don't mean you have to copy them, just wanted you to see how it worked for someone in the same boat.",
        "Fair call, your setup's different from theirs. Ignore that if it doesn't fit.",
        "I didn't mean you have to copy what they did, just sharing it in case a real example helps.",
        "Don't take that as 'everyone else does it' pressure, it's only useful if your setup matches.",
        "That might sound like I'm comparing you to them, sorry. Purely an optional idea.",
        "Take it or leave it, it's just something that worked for a team like ours.",
      ],
    },
    {
      id: "grounded-evidence",
      label: "High-stakes measured",
      tag: "Honest scope and caveats",
      tone: "High-stakes",
      phrases: [
        "I'm not saying everyone agrees on this, though the two teams with the same constraint found the smaller rollout much steadier.",
        "Results varied a bit across teams, yet the ones with tight Fridays saw the clearest drop in rework.",
        "Only two peer groups have tried it so far, and both kept it running after the first month.",
        "I don't want to overstate how common it is, just share that two similar setups saw fewer errors with it.",
        "It won't suit every group, though the teams facing this exact bottleneck got good mileage from a short pilot.",
        "I've only seen it work in two places, so I wouldn't promise it'll fit yours.",
      ],
    },
    {
      id: "neighbours-clubs",
      label: "Neighbours and clubs",
      tag: "Local examples that ring true",
      tone: "Warm",
      phrases: [
        "The footy club down the road started a rotating canteen roster and the same three people stopped doing it all.",
        "Our street's group chat started a tool library and nobody's bought a drill since.",
        "Another school group tried a shared pick-up roster and halved the driving.",
        "The bowls club switched to online sign-ups and stopped chasing people by phone.",
        "A couple of houses nearby went halves on a skip bin and it cost each of them far less.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They worry an idea is untested or risky",
      action: "Share one concrete local example in the same situation.",
      phrase:
        "The team upstairs ran a two-week trial like this and their follow-up questions dropped straight away.",
    },
    {
      condition: "They feel awkward asking a reasonable question or boundary",
      action: "Normalise positively by naming real peers who did the same.",
      phrase:
        "Don't feel weird asking, two of the other parents already checked the same thing.",
    },
    {
      condition: "They push back saying 'We're different from them'",
      action: "Agree immediately and drop any comparison pressure.",
      phrase:
        "Fair call, your setup's different from theirs. Ignore that if it doesn't fit.",
    },
    {
      condition: "You're tempted to say 'Everyone is doing X badly'",
      action:
        "Stop—flip to the positive peer habit instead so you avoid a boomerang.",
      phrase:
        "Most of the crew have started confirming by three, which makes the morning smoother.",
    },
    {
      condition: "Someone is nervous about being the first to try something",
      action: "Share one similar person who went first and how it went.",
      phrase:
        "A mate of mine went first on this and said it was easier than he expected.",
    },
    {
      condition: "They ask 'Does it actually work?'",
      action: "Give one specific, true example with the result.",
      phrase: "The team upstairs ran it for a month and kept it.",
    },
  ],
  ladder: [
    {
      weak: "Literally everyone does this now, why are you so behind?",
      better: "Other teams find this helpful.",
      best: "The team upstairs started putting three lines at the top of weekly updates, and their follow-up questions dropped straight away.",
    },
    {
      weak: "Nobody ever reads the rules anyway, everyone ignores them.",
      better: "Some people skip the guidelines.",
      best: "Two other groups kept the guidelines to a single page, and everyone actually started reading them.",
    },
    {
      weak: "Don't be silly, heaps of people ask that.",
      better: "It's a normal question.",
      best: "Don't feel weird asking, two of the other parents already checked the same thing.",
    },
    {
      weak: "Everybody switches to this eventually, so you'll have to as well.",
      better: "Lots of people have switched to this.",
      best: "Two other teams our size switched last year, and both said the first fortnight was the bumpy bit.",
    },
  ],
  scenarios: [
    {
      situation: "Recommending a simpler weekly format at work",
      move: "Cite a real local team and the concrete outcome they got.",
      phrase:
        "The team upstairs started putting a three-line summary at the top of weekly updates, and their follow-up questions dropped straight away.",
    },
    {
      situation: "Reassuring another parent or guest about asking a detail",
      move: "Share a real peer who asked the same thing cleanly.",
      phrase:
        "Don't feel weird asking, two of the other parents already checked the same thing.",
    },
    {
      situation: "Recommending a tradie or practical fix to a neighbour",
      move: "Stick to the exact comparable job and real outcome.",
      phrase:
        "My neighbour used a local sparky for that exact job and didn't get stung on extras.",
    },
    {
      situation: "Backing a smaller pilot before a big change",
      move: "Use a similar crew's experience without claiming universal consensus.",
      phrase:
        "The Perth team ran a two-week trial like this and kept it simple.",
    },
    {
      situation: "Stepping back when their setup truly differs",
      move: "Release the comparison gracefully.",
      phrase:
        "Fair call, your setup's different from theirs. Ignore that if it doesn't fit.",
    },
    {
      situation: "Encouraging a mate to ask for a refund or exchange",
      move: "Share a real example of someone similar doing the same.",
      phrase:
        "My sister asked for an exchange last month and the shop didn't blink, so it's worth a go.",
    },
  ],
  calibration: {
    working: [
      "They ask practical follow-up questions about how the peer set it up.",
      "Embarrassment or hesitation visibly eases.",
      "They agree to test a small trial version.",
      "They ask for the peer's contact or how they set it up.",
      "They say 'That's like us'.",
      "They stop justifying why they haven't tried it.",
    ],
    adjust: [
      "They say 'Well we aren't the Perth team!': drop the example at once and listen to what's unique about theirs.",
      "It sounded like herd pressure: add 'Totally optional if your setup differs.'",
      "You cited a bad-behaviour norm ('nobody replies on time'): reframe around the people doing what works.",
      "They say they don't know those people: pick someone closer to their situation or drop the example.",
      "They answer 'That wouldn't work here': ask what's different about their setup before you push.",
      "You're reaching for a number you can't back up: describe what you actually saw.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot vague crowd claims",
      task: "Catch yourself if you ever think 'everyone says' or 'people usually'. Replace with a real specific example or drop it.",
    },
    {
      day: "Day 2",
      title: "Check for boomerang traps",
      task: "Notice if you ever complain 'everyone's always late / nobody reads these'. Rewrite to spotlight the peers who do it well.",
    },
    {
      day: "Day 3",
      title: "Collect three real peer wins",
      task: "Write down three honest examples of how a friend, neighbour or similar team solved a snag simply.",
    },
    {
      day: "Day 4",
      title: "Add the no-pressure release",
      task: "Practise pairing a peer example with 'Ignore it if your setup's different.'",
    },
    {
      day: "Day 5",
      title: "Use to reassure someone",
      task: "Reassure one hesitant friend or coworker by sharing one relatable peer who tried it.",
    },
    {
      day: "Day 6",
      title: "Use at work",
      task: "Share one specific local precedent to support a smaller or cleaner trial.",
    },
    {
      day: "Day 7",
      title: "Audit accuracy",
      task: "Confirm every example you shared this week was 100% factual and unexaggerated.",
    },
  ],
  checklist: [
    "Was the peer example 100% real and unexaggerated?",
    "Was the peer genuinely similar to the person I'm talking to?",
    "Did I avoid highlighting negative behaviour norms (no boomerang)?",
    "Did I leave them genuinely free to decide it doesn't fit their setup?",
    "Could I name the peer and say roughly when it happened?",
    "Did the example match their situation, not just mine?",
  ],
  example: {
    without: [
      "You: Everyone knows long meetings are a waste, nobody likes them. Let's cut ours.",
      "Colleague: Well, we've always done an hour, people expect it.",
    ],
    with: [
      "You: When our Tuesday group capped catch-ups at twenty-five minutes, nobody missed the extra half hour and we finished on time. Worth trying for two weeks? Ignore it if our agenda's too different.",
      "Colleague: Twenty-five minutes sounds great actually, let's trial it on Tuesday.",
    ],
    note: "A real comparable group plus an easy two-week trial beat complaining about 'everyone'.",
  },
  influencePayoff: {
    feeling:
      '"If someone in my exact spot made that work simply, maybe it\'s worth a shot."',
    principle:
      "Specific, relatable peer examples reduce uncertainty far better than vague claims about 'everybody'—as long as they stay honest and pressure-free.",
    gains: [
      "Lowers fear of trying something unfamiliar.",
      "Takes awkwardness out of asking sensible questions.",
      "Replaces pushy persuasion with grounded real-world proof.",
      "Prevents negative-norm boomerangs when framed constructively.",
    ],
    whyMostFail: [
      "They fake or inflate consensus ('everyone's doing it').",
      "They accidentally normalise bad behaviour ('everyone ignores that').",
      "They compare apples to oranges, making the listener feel dismissed.",
      "They turn a helpful precedent into peer pressure.",
    ],
  },
  fieldTip: {
    headline: "One real similar peer, zero herd pressure.",
    body: "What worked for a giant overseas firm rarely persuades an Aussie small team—and saying 'everyone skips the checklist' actually increases skipping (Schultz et al., 2007). Share one concrete, similar peer who tried a positive fix, and leave them free to pass.",
    example:
      '"The Perth team ran a two-week trial like this and kept it simple."',
    dont: '"Everyone hates doing handoffs properly anyway."',
    do: '"I didn\'t mean you have to copy what they did, just sharing it in case a real example helps."',
  },
  method: [
    {
      step: "1",
      title: "Pick a genuinely comparable peer",
      body: "Same town, same size team, same family stage, or same constraint.",
    },
    {
      step: "2",
      title: "State what they tried and what changed",
      body: "Keep to verifiable facts without inflating numbers.",
      examples: [
        {
          label: "Specific",
          text: '"Capped meetings at twenty-five minutes and finished on time."',
        },
      ],
    },
    {
      step: "3",
      title: "Leave room if their setup differs",
      body: "Make clear it's an option, not a rule to copy.",
    },
    {
      step: "4",
      title: "Invite their own read",
      body: "Ask whether it sounds like it would suit their setup and let them name any differences.",
    },
    {
      step: "5",
      title: "Offer a way to try it",
      body: "Suggest a short trial or one small step so they're not being asked to copy anyone wholesale.",
    },
  ],
  liveThreadClues: [
    "Someone hesitates because an approach sounds unfamiliar or risky.",
    "A friend feels embarrassed about a completely normal question.",
    "You know a similar mate, neighbour or team who solved this exact snag.",
    "You catch yourself about to complain that 'everyone does it wrong'.",
    "Someone says 'I don't want to be the first.'",
    "You catch yourself saying 'everyone knows' about something nobody has checked.",
  ],
  depthDial: [
    {
      depth: "Single similar peer",
      useWhen: "everyday chat or reassuring a mate",
      phrase:
        "My sister tried going for one walk before checking messages and swore by it.",
    },
    {
      depth: "Named local precedent + outcome",
      useWhen: "sharing practical workplace proof",
      phrase:
        "The team upstairs started putting a three-line summary at the top of weekly updates, and their follow-up questions dropped straight away.",
    },
    {
      depth: "Trial precedent",
      useWhen: "proposing a low-risk pilot",
      phrase:
        "The Perth team ran a two-week trial like this and kept it simple.",
    },
    {
      depth: "Autonomy release if setups differ",
      useWhen: "removing any comparison pressure",
      phrase:
        "I didn't mean you have to copy what they did, just sharing it in case a real example helps.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Negative-norm boomerang",
      soundsLike: '"Everyone hates filling these out and leaves them blank."',
      better:
        '"Two crews kept it to three lines and actually finished it on time."',
    },
    {
      mistake: "Vague crowd exaggeration",
      soundsLike: '"Literally everyone is doing this."',
      better: "Name one or two concrete peers accurately.",
    },
    {
      mistake: "Unfair comparison",
      soundsLike: '"Your cousin did it in half the time, why can\'t you?"',
      better: "Share as an optional tip without shaming.",
    },
    {
      mistake: "Skipping differences",
      soundsLike:
        "Insisting it'll work identically when their constraints differ.",
      better: "Acknowledge where their setup is unique.",
    },
    {
      mistake: "Stretching one example into a trend",
      soundsLike: '"People are switching all over town."',
      better: '"Two places I know of switched, and both stuck with it."',
    },
    {
      mistake: "Picking a peer they envy",
      soundsLike: '"The top performer in your office does it this way."',
      better:
        "Pick someone in a similar spot, not someone they compare themselves to.",
    },
    {
      mistake: "Using it to shut down their concerns",
      soundsLike: '"Nobody else has a problem with it."',
      better:
        '"Fair concern. What would need to be different for it to work for you?"',
    },
  ],
  recoveryPhrases: [
    "I didn't mean you have to copy what they did, just sharing it in case a real example helps.",
    "Fair call, your setup's different from theirs. Ignore that if it doesn't fit.",
    "Don't take that as 'everyone else does it' pressure, it's only useful if it fits your week.",
    "That sounded like I was comparing you to them, sorry. Purely an optional thought.",
    "Forget what they did, let's design around what actually works for you.",
    "Sorry, that came out like everyone's doing it. It's really just one example.",
    "Ignore the comparison, what matters is whether it suits you.",
  ],
  bestRecoveryLine:
    "I didn't mean you have to copy what they did, just sharing it in case a real example helps.",
  chains: [
    {
      label: "Micro-story then peer precedent",
      sequence: "TC126 Micro-story framing, then TC136 Grounded peer precedent",
      example: [
        '"Last quarter our long update got zero replies."',
        '"The team upstairs put three lines at the top and their follow-up questions dropped straight away."',
      ],
    },
    {
      label: "Peer precedent then autonomy release",
      sequence: "TC136 Grounded peer precedent, then TC021 Autonomy release",
      example: [
        '"Another clinic in town switched to Friday batching and got their afternoons back."',
        "\"Obviously your setup's your own, totally fine if that doesn't fit.\"",
      ],
    },
    {
      label: "Normalise then precedent",
      sequence: "TC070 Careful normalising, then TC136 Grounded peer precedent",
      example: [
        '"Totally makes sense to double-check before signing."',
        '"Two of the other parents already asked the exact same thing."',
      ],
    },
    {
      label: "Peer precedent then small ask",
      sequence: "TC136 Grounded peer precedent, then TC019 Small ask",
      example: [
        '"Another small team tried it for two weeks and kept it."',
        '"Would you be up for trialling it just on Tuesday?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC126",
      reason:
        "Micro-story framing shares a narrative turn from an incident; TC136 shows how a relatable peer handles the same decision.",
    },
    {
      id: "TC070",
      reason:
        "Careful normalising reassures someone's reaction; TC136 shows concrete peers who made a positive choice.",
    },
    {
      id: "TC021",
      reason:
        "Autonomy release keeps a peer example from feeling like bandwagon pressure.",
    },
    {
      id: "TC125",
      reason:
        "Pre-emptive self-critique pairs well when sharing a peer trial—honest about limits and realistic results.",
    },
    {
      id: "TC019",
      reason:
        "Small ask follows naturally once a similar peer has made the idea feel ordinary.",
    },
    {
      id: "TC094",
      reason:
        "Bounded request keeps the trial small enough that trying it feels easy.",
    },
  ],
};
