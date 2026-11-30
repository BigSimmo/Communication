import type { CardData } from "../card-types";

export const TC065: CardData = {
  pdfUrl: "cards/TC065/TC065_TwoCard_Combined.pdf",
  resources: [
    {
      label: "Two-card (combined)",
      description:
        "Front and back study cards on one sheet: the designed visual card.",
      href: "cards/TC065/TC065_TwoCard_Combined.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "One-card summary",
      description: "The whole technique on a single designed card.",
      href: "cards/TC065/TC065_OneCard.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC065/TC065_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC065/TC065_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC065/TC065_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC065/TC065_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC065/TC065_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  id: "TC065",
  sources: [
    {
      label: "Schegloff & Sacks (1973), Opening up closings (Semiotica)",
      url: "https://doi.org/10.1515/semi.1973.8.4.289",
    },
    {
      label:
        "Yeomans, Schweitzer & Brooks (2022), The Conversational Circumplex (Curr Opin Psychol)",
      url: "https://doi.org/10.1016/j.copsyc.2021.10.001",
    },
  ],
  whyItWorks:
    "Conversation bookmarking is the habit of explicitly marking an important point so you can return to it later without forcing the conversation to stay on it right now. When a useful thread appears, you name it, say why it matters, and tell the other person when or how you will come back to it. It works because it keeps a promising topic visible while stopping the conversation from becoming scattered: the speaker feels heard because their point is named, and the exchange stays coherent because you are not chasing every side-thread the moment it appears.",
  whatItIsNot: [
    "It is not ignoring the point. A real bookmark contains a credible return path.",
    "It is not postponement as avoidance. If the point is urgent, safety-related, or needed for a decision, stay with it instead of saving it.",
    "It is not a control tactic for steering people away from inconvenient concerns.",
    "It is not the same as summarising. A summary condenses what has been said. A bookmark protects a thread for later use.",
  ],
  overview: {
    coreFormula: [
      "Marker + Value + Return path + Continue.",
      '"Hold that thought on the budget, it could change the whole call."',
      '"Let\'s finish this example first, then come straight back to it."',
      '"Keep going with what happened next."',
      '"Hold that thought on the budget because it may change what we pick. Let\'s finish this story first and come straight back to it."',
    ],
    minimumViableMove:
      'Name the side-point, say why it matters and when you will come back to it, then let the current thread finish: "Hold that thought on the roster, let\'s finish this bit and come right back to it."',
    impact: "Low",
    difficulty: "Easy-Medium",
    misuse:
      "A bookmark becomes manipulative when it is used to bury a concern while pretending it has been honoured: parking a point with no real intention of returning.",
    bestFor: [
      "Lively conversations with several promising threads at once",
      "Meetings where useful side issues arise mid-agenda",
      "Emotionally nuanced talks where you must follow one thread without losing another",
      "Interviews, coaching, negotiation and conflict repair",
      "Chat or email threads where a point could get buried in the scroll",
      "Collaborative planning that needs light agenda discipline",
    ],
  },
  notFor: [
    "The point is urgent, vulnerable, or safety-related",
    "The point is clearly the main issue, not a side-thread",
    "The other person is asking for your direct attention now",
    "You have a history of not coming back to saved points",
    "The bookmark would land as a polite brush-off",
    "An emotion has just been named and needs acknowledgement first",
    "Physical safety or an immediate emergency takes priority",
  ],
  phraseBank: [
    {
      id: "quick-markers",
      label: "Quick markers",
      tag: "Short one-line saves",
      tone: "Quick",
      phrases: [
        "Can I put a pin in that?",
        "Hold that thought, I want to come back to it.",
        "Let's park that for a minute so we don't lose it.",
        "Good point, I'll come right back to it.",
        "Noting that. Back to it shortly.",
        "One to save for a minute, not to drop.",
      ],
    },
    {
      id: "warm-social",
      label: "Warm / social",
      tag: "Gentle, personal saves",
      tone: "Warm",
      phrases: [
        "Can I put a little pin in that? I want to come back when we have space.",
        "Hold that thought about your sister, it sounds like there's a lot there. Finish this part first.",
        "That matters to me. Let me hold it so it doesn't get lost, and come back once you've finished.",
        "I don't want to rush past that. Can we finish this bit, then I want to hear the rest?",
        "Keep going, I'm parking that gently, and I promise to come back to it.",
        "There's more in that than we have time for now. I really do want to return to it.",
      ],
    },
    {
      id: "professional-meetings",
      label: "Professional / meetings",
      tag: "Work and facilitation",
      tone: "Professional",
      phrases: [
        "Let's park the budget question for five minutes and come back to it before we close the agenda.",
        "I'm jotting down customer training so we definitely return to it after this decision.",
        "Hold that testing risk, it may affect launch confidence. Let's finish scope, then return before we decide.",
        "Good point. I'm writing it under a separate heading so it gets a proper slot, not a rushed one.",
        "Two threads here, timeline and staffing. Let's finish timeline, then return to staffing as the decision check.",
        "I've put customer training up on the notes so it's visible to everyone, not just held in my head.",
      ],
    },
    {
      id: "naming-the-return",
      label: "Naming the return",
      tag: "Clear, four-part saves",
      tone: "Direct",
      phrases: [
        "Hold that thought on the staffing concern, it may affect the whole plan. After the timeline, let's return to it before we decide.",
        "Let's hold that point because it matters. Let's come back right after this part.",
        "Let's park the budget concern for a moment because it may change the call. For now, keep going with what happened next.",
        "I'm parking this deliberately: we finish scope first, then come back to it before any decision.",
        "Let's name it now and answer it properly later, rather than half-answer it now.",
        "Two threads came up there. Can we finish this one, then take that one as the next item?",
      ],
    },
    {
      id: "digital-threads",
      label: "Digital / text",
      tag: "Findable written saves",
      tone: "Quick",
      phrases: [
        "Parking this point separately: the rollout timing is distinct from the design question, so I'll answer it below.",
        "Quick note: vendor approval is a separate blocker. I'll answer the design question first, then cover it under a new heading.",
        "Flagging your workload point here so it doesn't get buried. Timeline first, then workload in a separate paragraph.",
        "Saving this for the next message: the onboarding snag is separate from the launch-date call.",
        "Noted and flagged: a separate reply is coming on this one so it doesn't vanish in the scroll.",
        "Pinning this above so we can find it later: the pricing question needs its own thread.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-pressure / conflict",
      tag: "Protecting a loaded point",
      tone: "High-stakes",
      phrases: [
        "I don't want to lose the safety concern. Let's hold it clearly and address it before any decision.",
        "I want to hold onto that older pattern because it matters. Can we finish what happened today first, then come back to it?",
        "I'm not moving away from it. I want it to get a proper answer rather than a rushed one. Let's come back to it before we close.",
        "This is important enough that I don't want to squeeze it in now. Let's give it a real slot before we decide.",
        "I hear the frustration. I'm holding that deliberately so we handle it fully, not in passing.",
        "That's too important to answer half-way. Can we hold it and give it the time it needs?",
      ],
    },
    {
      id: "repair-return",
      label: "Repair / return",
      tag: "Coming back and mending",
      tone: "Repair",
      phrases: [
        "I realise I parked that and didn't come back. Let me return to it now.",
        "I held your point earlier and missed the return. Let me pick it up now.",
        "That may have sounded like I was pushing it aside. I do think it matters.",
        "I tried to save that for later, but I can see it's actually the central issue. Let's address it now.",
        "We have three parked threads. Let's choose which one matters most before we add any more.",
        "Earlier I asked to hold the staffing risk. Can we return to it now?",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "A valuable side point appears while another thread is still live",
      action:
        "If it is not urgent and following it now would scatter the conversation, prepare to save it.",
      phrase: "That's worth its own moment. Let me hold it.",
    },
    {
      condition: "The point is urgent, safety-related, or emotionally central",
      action: "Do not bookmark. Address it now.",
      phrase: "This can't wait. Let's stay with it.",
    },
    {
      condition:
        "Following it now would not cost the conversation its coherence",
      action: "Skip the bookmark and use a live-thread follow-up instead.",
      phrase: "Say more about that. What happened?",
    },
    {
      condition: "You cannot offer a real return path",
      action:
        "Do not fake a bookmark. Either handle it now or say honestly you cannot cover it.",
      phrase: "I can't do that justice today. Can we take it next time?",
    },
    {
      condition: "You can name it and give a genuine return condition",
      action: "Park it with Marker + Value + Return path + Continue.",
      phrase:
        "Hold that thought, it matters. Let's come right back to it after this part.",
    },
    {
      condition: "The moment to return arrives, or you notice you missed it",
      action:
        "Reopen the saved thread explicitly, or repair if you let it slip.",
      phrase:
        "Earlier I asked to hold the staffing risk. Can we return to it now?",
    },
  ],
  ladder: [
    {
      weak: '"Anyway, we\'ll get back to that." Vague, dismissive, and easy to forget.',
      better:
        "\"Let's come back to that after this.\" Promises a return, but doesn't show why the point matters.",
      best: '"Hold that thought on the staffing concern, it may affect the whole plan. After the timeline, let\'s return to it before we decide."',
    },
    {
      weak: '"Will circle back." No anchor, disappears in the scroll.',
      better:
        '"Noting your overload point for later." Saved, but not findable or timed.',
      best: '"Flagging your workload point here so it doesn\'t get buried. Timeline first, then workload in its own paragraph."',
    },
    {
      weak: "Park it, then never mention it again.",
      better: "Return only if the other person raises it first.",
      best: 'Return within the window you promised, unprompted: "Earlier we parked staffing. Let\'s take it now."',
    },
  ],
  scenarios: [
    {
      situation: "Social catch-up",
      move: "A friend mentions a serious family issue mid-way through a travel story. Save the heavier thread, let them finish the lighter one, then return.",
      phrase:
        "Hold that thought on the family part because it sounds important. Finish the travel story, then I want to ask about it.",
    },
    {
      situation: "Team meeting",
      move: "A developer raises a testing risk during a roadmap discussion. Name the risk, tie it to the decision, and set a return point after the current item.",
      phrase:
        "Let's hold that testing risk because it affects launch confidence. Finish scope first, then return before we decide.",
    },
    {
      situation: "Conflict repair",
      move: "Someone brings up an old resentment while you are discussing today's incident. Protect the older pattern without letting it swallow the current issue.",
      phrase:
        "I want to hold onto that older pattern because it matters. Can we finish what happened today first, then come back to it?",
    },
    {
      situation: "Coaching",
      move: "A client mentions a career value while explaining a tactical problem. Save the deeper theme and stay with the concrete example for now.",
      phrase:
        "Let's pin that autonomy piece because it sounds like the deeper theme. Keep going with the current example first.",
    },
    {
      situation: "Digital work thread",
      move: "A message mixes a design question with a separate blocker. Split the threads and answer them in order under clear headings.",
      phrase:
        "Quick note: vendor approval is a separate blocker. I'll answer the design question first, then cover it under a new heading.",
    },
    {
      situation: "Group facilitation",
      move: "Several useful side issues pile up while the group needs one decision. Capture each point visibly so contributors feel saved, not shut down.",
      phrase:
        "I've put customer training up on the notes so we come back to it right after this decision.",
    },
  ],
  calibration: {
    working: [
      "They nod, relax, and keep speaking on the current thread.",
      "They add helpful detail instead of circling back to the saved point.",
      "Their tone eases: they trust the point is held, not lost.",
      "The group keeps moving without the side issue derailing it.",
      "When you reopen the bookmark later, they recognise it and pick it straight up.",
      "No one has to re-raise the saved point to keep it alive.",
    ],
    adjust: [
      "They repeat the bookmarked point or look doubtful. It may need attention now.",
      'They say "but that\'s the main issue": stop and address it.',
      "The point is urgent, safety-related, or emotionally loaded. Do not save it, handle it.",
      'In groups no one can see the bookmark. Make it visible: "I\'ve captured that under customer training."',
      "In digital threads it is vanishing in the scroll: pin it with a label, quote, or bullet.",
      "You are collecting more bookmarks than you can honour: choose which matters most before adding more.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the side-threads",
      task: "Read or recall one conversation and mark every moment a valuable side-thread appeared. Just notice them. Do not act yet.",
    },
    {
      day: "Day 2",
      title: "Sort them",
      task: "Take three side-threads and sort each one: follow now, bookmark, or let go. Notice which genuinely deserve saving and which do not.",
    },
    {
      day: "Day 3",
      title: "Learn the formula",
      task: "Say the four-part bookmark (Marker + Value + Return path + Continue) aloud five times, each with a different return path: after this example, before we decide, in the next message, at the end, tomorrow morning.",
    },
    {
      day: "Day 4",
      title: "Add the value line",
      task: 'Rewrite five vague "we\'ll get back to it" lines into bookmarks that name the thread and say why it matters.',
    },
    {
      day: "Day 5",
      title: "Use one live",
      task: "In a real conversation, place one genuine bookmark, then set a visible note or agenda marker so you cannot forget it.",
    },
    {
      day: "Day 6",
      title: "Return reliably",
      task: "Return to yesterday's bookmark within the window you promised, unprompted, and reopen it explicitly.",
    },
    {
      day: "Day 7",
      title: "Practise the repair",
      task: 'Practise the recovery line "I bookmarked that and didn\'t come back. Let me return now" without over-apologising, then use it for real if a bookmark slipped.',
    },
  ],
  checklist: [
    "Did I name the saved thread clearly?",
    "Did I show why it mattered?",
    "Did I give a believable return path?",
    "Did the other person seem reassured rather than dismissed?",
    "Did I actually return to the bookmark?",
    "Was there a moment I should have addressed the point straight away instead of saving it?",
  ],
  example: {
    without: [
      'Alex: "The timeline worries me, but the bigger issue might be that the team is already overloaded."',
      'Sam: "Sure, but back to the timeline."',
      "Why it's weak:",
      "the overload concern sounds dismissed",
      "Alex has no signal it will ever be revisited",
      "the fastest way to make someone repeat themselves is to look past their real point",
    ],
    with: [
      'Alex: "The timeline worries me, but the bigger issue might be that the team is already overloaded."',
      'Sam: "Hold that thought on overload, it may change what timeline is realistic. Can we finish the timeline facts first, then come straight back to overload before we choose a date?"',
      'Alex: "Yes, as long as we actually come back to it."',
      'Sam: "We will. It\'s the decision check, not a footnote."',
      "Why this works:",
      "names the thread so it's not lost",
      "gives a reason it matters. It may change the decision",
      'sets a concrete return condition, not a vague "later"',
      "protects flow while keeping Alex's point alive",
    ],
    note: "Digital version: \"Flagging your overload point here so it doesn't get buried. I'll answer timeline first, then cover overload in a separate paragraph.\"",
  },
  influencePayoff: {
    feeling:
      '"My point wasn\'t lost. They held it on purpose and came back to it."',
    principle:
      "People feel heard when their point is named and protected, and a conversation stays coherent when you refuse to chase every side-thread the moment it appears. Signal memory, protect flow, return reliably.",
    gains: [
      "Conversational trust",
      "Cleaner navigation with less sprawl",
      "Lower interruption cost: the speaker keeps going without fearing their detail vanished",
      "Visible agenda discipline that does not shut contributors down",
      "Lower defensiveness in hard conversations, because the issue is saved rather than dismissed",
      "A reputation for following through on what you say you will revisit",
    ],
    whyMostFail: [
      "They park a point to bury a concern rather than protect it.",
      "They never return, so future saves start to sound false.",
      "They save too many threads and the agenda turns to clutter.",
      "They say 'bookmarking' out loud mechanically, so it lands like a script instead of care.",
    ],
  },
  fieldTip: {
    headline: "A parked thread is only as trustworthy as your return.",
    body: 'Save fewer points and honour them quickly. The field cue: the moment you say "Hold that thought," add why it matters and when you\'ll return. The why shows respect. The when proves it is not a brush-off.',
    example:
      '"Hold that thought on the budget because it matters. Let\'s come back right after this part."',
    dont: '"Good point, we\'ll park it." No reason, no return, so it lands as a brush-off in disguise.',
    do: '"Hold that thought on the roster, let\'s finish this bit and come right back to it."',
  },
  method: [
    {
      step: "1",
      title: "Spot the thread worth saving",
      body: "Notice the moment a valuable thread appears but does not need handling right now. The cue is a useful detail dropped mid-story, mid-agenda, or under time pressure: worth exploring, but wrong timing.",
      examples: [
        {
          label: "Cue",
          text: '"...but the bigger issue might be that the team is already overloaded."',
        },
      ],
    },
    {
      step: "2",
      title: "Mark it without derailing",
      body: "Pause briefly and mark the point without making it the new centre of the conversation. You are placing a flag, not switching topics.",
    },
    {
      step: "3",
      title: "Name it and set the return",
      body: "Say a short marker (Marker, then Value, then Return path) and hand the floor back so the current thread continues.",
      examples: [
        { label: "Marker", text: '"Hold that thought on the budget..."' },
        { label: "Value", text: '"...because it may change the call..."' },
        {
          label: "Return path",
          text: '"...let\'s come back to it before we wrap up."',
        },
      ],
    },
    {
      step: "4",
      title: "Watch how it lands",
      body: "Watch whether they relax and continue, or look worried the point was dismissed. Relief means the hold landed. Doubt means the point may need attention now.",
    },
    {
      step: "5",
      title: "Strengthen the return path",
      body: "If they look concerned, strengthen the return path rather than defend yourself.",
      examples: [
        {
          label: "Strengthen",
          text: '"I\'m not dropping it. I want to come back to it right after this part."',
        },
      ],
    },
    {
      step: "6",
      title: "Come back to it later",
      body: "Later, reopen the saved point explicitly with a thread return (TC062) or callback bridge (TC078), so saving the point actually leads to answering it.",
    },
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Casual chat where a good story or detail pops up mid-flow",
      phrase:
        "Put a pin in that, I want to hear it right after you finish this bit.",
    },
    {
      depth: "Medium",
      useWhen: "Work or planning chat where a side-point affects the decision",
      phrase:
        "Hold that thought on the roster, it matters. Let's finish this bit and come right back to it.",
    },
    {
      depth: "Deep",
      useWhen:
        "A tense or emotionally weighted point arises while another thread is open",
      phrase:
        "I don't want to rush past that because it matters. Can we finish today's piece first, then give that proper time before we wrap?",
    },
  ],
  liveThreadClues: [
    '"...but the bigger issue might be..."',
    '"honestly, the real problem is..."',
    '"that reminds me of something..."',
    '"we should talk about that at some point"',
    '"this is a bit off-topic, but..."',
    '"there\'s also the question of..."',
  ],
  commonMistakes: [
    {
      mistake: "Bookmarking as polite deflection",
      soundsLike: '"Good point, we\'ll park it." (no return path)',
      better:
        '"Hold that thought, it may change the call. Let\'s come right back to it before we wrap."',
    },
    {
      mistake: "Saving too many things",
      soundsLike: "Five saved threads and a cluttered agenda",
      better:
        '"We have three parked threads. Let\'s choose which matters most before we add more."',
    },
    {
      mistake: "Forgetting to return",
      soundsLike: "The saved point is never mentioned again",
      better:
        'Return within the promised window, unprompted: "Earlier we parked staffing. Let\'s take it now."',
    },
    {
      mistake: "Overformal language in intimate moments",
      soundsLike:
        '"I\'ll add that to the agenda" when someone is sharing feelings',
      better:
        '"Can I put a pin in that? I want to come back when we have space."',
    },
    {
      mistake: "Interrupting to park too early",
      soundsLike:
        "Inserting a marker while they're about to finish the thread anyway",
      better:
        "Let them finish, then save what's left: \"There's more there. I want to come back to it.\"",
    },
    {
      mistake: "Parking an emotion that needs acknowledging",
      soundsLike:
        '"Let\'s park the betrayal point" right after "I felt betrayed"',
      better:
        'Acknowledge first, then save the factual subtopic: "That sounds painful. Can we come back to the timeline of it after this?"',
    },
  ],
  recoveryPhrases: [
    "I realise that may have sounded like I was pushing it aside. I do think it matters.",
    "I parked your point earlier and missed the return. Let me pick it up now.",
    "I tried to save that for later, but I can see it's actually the central issue. Let's address it now.",
    "We have three saved threads now. Let's choose which one matters most before we add more.",
    "I'm not trying to move away from it. I want it to get a proper answer rather than a rushed one.",
    "I parked that and didn't come back. Let me return to it now.",
    "That came out more procedural than I meant. Your point isn't a footnote to me.",
  ],
  bestRecoveryLine:
    "I parked your point earlier and missed the return. Let me pick it up now.",
  chains: [
    {
      label: "Bookmark, then thread return",
      sequence: "Save the thread, then reopen it explicitly later.",
      example: [
        '"Hold that thought on the staffing risk, it may affect the plan."',
        "Later, once the current topic wraps up:",
        '"Earlier we held the staffing risk. Can we return to it now?"',
      ],
    },
    {
      label: "Bookmark, then summary check",
      sequence:
        "After several points, list the saved points and ask which comes next.",
      example: [
        '"We\'ve parked staffing, budget, and testing."',
        '"Which of those should we take first before we decide?"',
      ],
    },
    {
      label: "Bookmark, then topic energy tracking",
      sequence:
        "Save a useful thread, then follow the topic with more energy right now.",
      example: [
        '"Let\'s put a pin in the pricing question for a moment."',
        '"You lit up on the onboarding idea. Let\'s stay there for a moment."',
      ],
    },
    {
      label: "Bookmark, then validation without agreement",
      sequence:
        "When the saved point is a concern, acknowledge it before you evaluate it.",
      example: [
        '"Earlier you flagged the overload risk. That\'s a fair worry."',
        '"Let\'s look at whether the timeline actually causes it."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC001",
      reason:
        "Bookmarking saves a valuable side point for later. A live-thread follow-up stays with the current thread now. If returning later is the goal, bookmark. If the point deserves immediate attention, follow up.",
    },
    {
      id: "TC038",
      reason:
        "Bookmarking puts a visible marker on one saved point. Conversation threading manages several active threads at once. Saving one thread, bookmark. Weaving several, thread.",
    },
    {
      id: "TC071",
      reason:
        "Conversation re-entry rescues someone else after an external interruption breaks the exchange. Bookmarking holds a side point deliberately before moving on.",
    },
    {
      id: "TC062",
      reason:
        "Bookmarking is the act of saving a thread before you leave it. Thread return is the act of coming back to it. Bookmark before leaving. Return when reopening.",
    },
    {
      id: "TC078",
      reason:
        "Callback bridge brings back an earlier detail when timing fits later in the chat. Bookmarking announces the hold upfront so nothing feels dropped.",
    },
  ],
};
