import type { CardData } from "../card-types";

export const TC159: CardData = {
  id: "TC159",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC159/TC159_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC159/TC159_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC159/TC159_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC159/TC159_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC159/TC159_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Boothby et al. (2018), The Liking Gap in Conversations (Psychol Sci)",
      url: "https://doi.org/10.1177/0956797618783714",
    },
    {
      label:
        "Sandstrom & Dunn (2014), Minimal social interactions lead to belonging (SPPS)",
      url: "https://doi.org/10.1177/1948550613502990",
    },
  ],
  whyItWorks:
    "The effortless next-day follow-up is a two-line message sent within twenty-four hours of meeting or catching up. It names one concrete detail from your chat and takes all reply pressure off. Boothby and colleagues (2018) demonstrated the liking gap: people systematically underestimate how much a conversation partner enjoyed talking to them and worry that reaching out might feel keen or awkward. Sandstrom and Dunn (2014) likewise found that brief everyday interactions build real belonging. A crisp next-day note turns a pleasant moment into a lasting connection before both calendars move on.",
  whatItIsNot: [
    "Not a sales pitch, networking funnel, or sneaky ask wrapped in 'lovely meeting you'.",
    "Not writing a five-paragraph essay recapping your whole life story.",
    "Not expecting an instant deep reply or fishing for plans on the spot.",
    "Not sending a generic copy-paste 'Great to connect!' message with zero specific detail.",
    "Not double-texting anxiously if they simply react with a thumbs-up or reply days later.",
  ],
  overview: {
    coreFormula: [
      "Send it within twenty-four hours while the chat is still warm.",
      "Name one specific detail, laugh, or recommendation from yesterday.",
      "Keep it to two or three light sentences.",
      "Add a low-pressure close like 'no need to reply' so they feel zero obligation.",
    ],
    minimumViableMove:
      "Send a brief, zero-pressure note the next day naming one real moment you enjoyed.",
    impact: "High",
    difficulty: "Easy",
    misuse:
      "Using a warm follow-up as a Trojan horse for a sales ask, sending a stiff automated template with zero memory of the chat, or pushing straight into urgent scheduling when you barely know each other.",
    bestFor: [
      "Turning a great party, dinner, or coffee-shop chat into an ongoing friendship",
      "Following up with someone after swapping contacts at a club, workshop, or hobby group",
      "Delivering the book, recipe, or cafe name you promised to send the next morning",
      "Locking in goodwill after a warm, long-overdue catch-up with an old mate",
      "Closing the liking gap when you leave wondering if the chat actually went well",
    ],
  },
  notFor: [
    "Someone clearly kept things polite and brief and never offered to stay in touch",
    "Following up cold with a work favour you never mentioned in person",
    "Sending messages at midnight when a morning text lands much warmer",
    "Chasing someone three times after they gave a polite short reply",
    "Replacing an honest apology when yesterday's catch-up actually went sideways",
    "Someone who told you they prefer to keep things brief. Respect that and leave it there.",
  ],
  phraseBank: [
    {
      id: "quick-texts",
      label: "Quick zero-pressure texts",
      tag: "Two lines next morning",
      tone: "Quick",
      phrases: [
        "Great meeting you last night. Hope the early flight wasn't brutal. Here's that podcast I mentioned, no need to reply.",
        "Really good catching up yesterday. Loved hearing how the new place is coming together. Chat soon.",
        "Thanks for last night, it was great to finally meet. No reply needed, hope the weekend is restful.",
        "Hey, nice running into you at the workshop. Here's the cafe name I couldn't remember: Little Sisto in Doubleview.",
        "Still laughing about the dog story from yesterday. Let's grab a coffee properly next month.",
        "Lovely meeting you at Sam's dinner. Enjoy the rest of your week.",
        "Good to meet you at the market this morning. I'll flick you that stall name once I find it.",
      ],
    },
    {
      id: "warm-friends",
      label: "Warm social & new mates",
      tag: "Keep the spark alive",
      tone: "Warm",
      phrases: [
        "Was so good finally having a proper catch-up yesterday. Hope the kids survive Sunday sport in the rain.",
        "Still thinking about that sourdough tip you gave me, definitely trying it this weekend. Good seeing you!",
        "Thanks again for introducing me around last night. Made walking in solo so much easier.",
        "Here's the link to that trail near Pemberton we talked about. Zero rush, just wanted to drop it while I remembered.",
        "You made that whole table much more fun last night. Next coffee is on me.",
        "Good luck with the house inspection today. No need to text back, just sending good vibes.",
        "Thanks for having us over last night. The kids are still talking about your dog.",
      ],
    },
    {
      id: "work-peers",
      label: "Colleagues & workshops",
      tag: "Warm, crisp, professional",
      tone: "Professional",
      phrases: [
        "Great chatting after the session yesterday. Thanks for sharing how your team handles intake, really helpful perspective.",
        "As promised, here's the article we spoke about after the meeting. No reply needed, hope the Friday goes smoothly.",
        "Really appreciated our coffee catch-up yesterday. Good luck with Monday's rollout.",
        "Nice meeting you in person at last after months on video calls. Let's grab another lunch next quarter.",
        "Dropped the checklist link here while it was fresh. Thanks again for the honest chat yesterday.",
        "Thanks for the chat at the end of the meeting. I'll send through that template this arvo, no need to reply.",
      ],
    },
    {
      id: "direct-promise",
      label: "Deliver a promised detail",
      tag: "Simple and thoughtful",
      tone: "Direct",
      phrases: [
        "Here's that playlist from last night. Hope the drive back goes fast.",
        "Found the book author I blanked on yesterday: Tim Winton, Cloudstreet. Good chatting with you!",
        "Here's the plumber's number I mentioned at dinner. Hope it saves you a headache.",
        "Sending the photo from the walk as promised. Thanks for a great morning.",
        "Tracked down that dumpling spot name: Juicy Bao on William Street. Speak soon.",
        "Here's the recipe I promised from last night. Let me know how it turns out.",
      ],
    },
    {
      id: "reconnect-easy",
      label: "Leave a warm open door",
      tag: "Zero guilt for busy people",
      tone: "Warm",
      phrases: [
        "Just wanted to say I really enjoyed chatting last night. Whenever life calms down in May, let's grab a walk.",
        "No need to reply to this at all, just wanted to say how good it was seeing you yesterday.",
        "Good luck with the big move this week. Ping me once the boxes are unpacked and I'll bring coffee.",
        "Thank you for yesterday's lunch, I left feeling way lighter. Speak soon.",
        "Hope the Sunday recovery went well. Good meeting you properly.",
        "It was great to see you yesterday. Let's do it again when things calm down, no rush.",
      ],
    },
    {
      id: "repair-timing",
      label: "If you forgot or slipped late",
      tag: "Late is still fine, keep it light",
      tone: "Repair",
      phrases: [
        "Meant to message this a few days ago! Here's that recipe from Saturday, hope the week has been kind.",
        "A few days late with this, though really loved catching up at the barbecue.",
        "Realised I never sent that link I promised last week. Better late than never, no reply needed.",
        "Sorry, completely flat out since Thursday, just wanted to say thanks again for a great chat.",
        "I know it's been a week, but I wanted to say I really enjoyed our chat. Hope you're going well.",
      ],
    },
    {
      id: "neighbours-clubs",
      label: "Neighbours, clubs & school gates",
      tag: "Light follow-ups for people you'll keep seeing",
      tone: "Warm",
      phrases: [
        "Nice to meet you at the working bee yesterday. I'll bring the spare shovel on Saturday.",
        "Good chat at pickup today. I'll text you the name of that tutor I mentioned.",
        "Thanks for showing me around the club yesterday. Hope to see you at training on Thursday.",
        "Lovely talking to you at the street barbecue. If you're ever short of tomatoes, we've got far too many.",
        "It was nice chatting at the fete. Here's the number of the electrician I mentioned, no need to reply.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "You promised a podcast, cafe name, or link during yesterday's chat",
      action: "Send it within 24 hours with one warm line and no reply demand.",
      phrase:
        "Hey, nice running into you at the workshop. Here's the cafe name I couldn't remember: Little Sisto in Doubleview.",
    },
    {
      condition: "You had a lovely chat with someone new and exchanged numbers",
      action:
        "Name one real moment from last night and explicitly lift reply pressure.",
      phrase:
        "Thanks for last night, it was great to finally meet. No reply needed, hope the weekend is restful.",
    },
    {
      condition:
        "You left worrying whether you talked too much or seemed awkward",
      action: "Send a crisp warm line rather than overthinking the liking gap.",
      phrase:
        "Really good catching up yesterday. Loved hearing how the new place is coming together. Chat soon.",
    },
    {
      condition:
        "You want to invite a future catch-up without boxing their calendar in",
      action: "Keep the horizon gentle and broad.",
      phrase:
        "Still laughing about the dog story from yesterday. Let's grab a coffee properly next month.",
    },
    {
      condition: "A few days slipped past before you remembered to send it",
      action: "Acknowledge it in four light words with zero heavy apology.",
      phrase:
        "Meant to message this a few days ago! Here's that recipe from Saturday, hope the week has been kind.",
    },
    {
      condition:
        "You met someone at a club, school gate or street event and will see them again",
      action: "Send a light note that keeps the next meeting easy.",
      phrase:
        "Thanks for showing me around the club yesterday. Hope to see you at training on Thursday.",
    },
  ],
  ladder: [
    {
      weak: "Never messaging, assuming they would reach out if they actually liked you.",
      better: '"Hey, nice meeting you yesterday."',
      best: "\"Great meeting you last night. Hope the early flight wasn't brutal. Here's that podcast I mentioned, no need to reply.\"",
    },
    {
      weak: '"Great to connect! Let us definitely find synergy soon!" (Zero memory of the chat.)',
      better: '"Thanks for chatting after the talk, let us keep in touch."',
      best: '"Great chatting after the session yesterday. Thanks for sharing how your team handles intake, really helpful perspective."',
    },
    {
      weak: "Writing three long paragraphs analysing the conversation and asking for five coffee dates.",
      better: '"Want to get coffee Tuesday at 10?"',
      best: '"Still laughing about the dog story from yesterday. Let\'s grab a coffee properly next month."',
    },
    {
      weak: "(Sees them at pickup three weeks later and says nothing about the earlier chat.)",
      better: '"Hey, nice chatting at the fete the other day."',
      best: '"It was nice chatting at the fete. Here\'s the number of the electrician I mentioned, no need to reply."',
    },
  ],
  scenarios: [
    {
      situation:
        "Next morning after meeting someone great at a friend's dinner",
      move: "Mention one shared laugh and remove all obligation to reply.",
      phrase:
        "Thanks for last night, it was great to finally meet. No reply needed, hope the weekend is restful.",
    },
    {
      situation: "Dropping the podcast or cafe name you promised yesterday",
      move: "Deliver the exact detail plus one light personal nod.",
      phrase:
        "Hey, nice running into you at the workshop. Here's the cafe name I couldn't remember: Little Sisto in Doubleview.",
    },
    {
      situation: "After a long-overdue catch-up with an old mate",
      move: "Affirm the bond warmly and signal easy continuity.",
      phrase:
        "Really good catching up yesterday. Loved hearing how the new place is coming together. Chat soon.",
    },
    {
      situation: "Following up after an interesting peer chat at an event",
      move: "Name the specific insight they shared without pitching anything.",
      phrase:
        "Great chatting after the session yesterday. Thanks for sharing how your team handles intake, really helpful perspective.",
    },
    {
      situation:
        "Remembering someone mentioned a tough flight or inspection today",
      move: "Wish them well lightly with an explicit 'no reply needed'.",
      phrase:
        "Good luck with the house inspection today. No need to text back, just sending good vibes.",
    },
    {
      situation: "Four days passed and you forgot to text that recipe",
      move: "Send it casually without turning lateness into a big confession.",
      phrase:
        "Meant to message this a few days ago! Here's that recipe from Saturday, hope the week has been kind.",
    },
  ],
  calibration: {
    working: [
      "They reply warmly, often saying they thought about messaging too.",
      "Or they drop a heart reaction and pick the thread back up next week with zero weirdness.",
      "Setting up the next coffee or catch-up later feels natural, not cold.",
      "You stop second-guessing whether people enjoyed talking to you.",
      "The next time you see them, there's an easy opening line already waiting.",
      "They send back something small, like a photo, a link or a joke, and the chat starts rolling again.",
    ],
    adjust: [
      "You catch yourself adding a hidden favour ask: strip the ask out and keep this pure warmth.",
      "Your message hits four sentences or more: cut it down to two short lines.",
      "They give a brief 'Thanks!' with no question: accept it gracefully and do not double-text.",
      "You forgot yesterday's promise until Tuesday: send it lightly anyway without over-apologising.",
      "No reply comes and you feel uneasy: leave it, since the follow-up was already a gift (TC152).",
      "You're drafting for ages: send a two-line version now and skip the polish.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the missed follow-ups",
      task: "Look back over the last month for two good conversations that simply faded because nobody texted the next day.",
    },
    {
      day: "Day 2",
      title: "Build the three-part template",
      task: "Write your short pattern: specific moment + warm wish + zero reply pressure. Keep it under thirty words.",
    },
    {
      day: "Day 3",
      title: "Deliver a promised detail",
      task: "When someone mentions a book, place, or contact in conversation today, make one note to send it cleanly tomorrow.",
    },
    {
      day: "Day 4",
      title: "Send one next-day text",
      task: "After any pleasant catch-up or meeting, send a two-line next-day message before noon.",
    },
    {
      day: "Day 5",
      title: "Notice the liking gap voice",
      task: "When your brain whispers 'Don't bother them, they're busy', test sending a clear 'no reply needed' note anyway.",
    },
    {
      day: "Day 6",
      title: "Check length and ask-freedom",
      task: "Re-read your sent note: verify there is no hidden agenda, no long essay, and at least one real detail from the chat.",
    },
    {
      day: "Day 7",
      title: "Let a thumbs-up be enough",
      task: "Practice feeling completely relaxed if someone only sends a brief reply or emoji reaction, knowing the warm note still landed.",
    },
  ],
  checklist: [
    "Did I send it within roughly twenty-four hours (or casually soon after)?",
    "Did I include one genuine, specific detail from our actual conversation?",
    "Is it brief, two or three sentences at most?",
    "Did I remove reply pressure and hidden favours?",
    "Did I leave it cleanly at one message without chasing?",
    "Is the detail I mentioned something they'd be glad I remembered?",
  ],
  example: {
    without: [
      "(Friday night: wonderful two-hour chat with Priya at a friend's birthday.)",
      "(Saturday morning: you wonder if messaging feels keen, so you say nothing. Six months pass.)",
    ],
    with: [
      "Saturday 10am, You: \"Great meeting you last night. Hope the early flight wasn't brutal. Here's that podcast I mentioned, no need to reply.\"",
      "Saturday 2pm, Priya: \"Thank you!! Already queued it for the cab home. Let's grab a coffee once I'm back next week.\"",
    ],
    note: "Thirty seconds of warmth plus a 'no need to reply' gives the other person an effortless bridge back to you.",
  },
  influencePayoff: {
    feeling:
      '"They remembered our chat and asked for nothing back. That felt genuinely nice."',
    principle:
      "Most warm connections fade from inertia and the liking gap, not lack of interest. One small next-day note turns a good moment into a real tie.",
    gains: [
      "Breaks through the liking gap before momentum cools.",
      "Shows reliable attentiveness when you deliver a promised link or name.",
      "Leaves zero social debt because 'no reply needed' protects their time.",
      "Makes future invitations feel natural months later.",
    ],
    whyMostFail: [
      "They talk themselves out of messaging out of mild awkwardness.",
      "They send bland templates with zero memory of the chat.",
      "They attach a work favour or sales pitch to the follow-up.",
      "They write too much and make replying feel like a chore.",
    ],
  },
  fieldTip: {
    headline: "Two lines, one real detail, zero reply pressure.",
    body: "Send it before lunch the next day while yesterday's chat still feels easy. Name one thing you genuinely liked or remembered, and add 'no need to reply' so reading it feels like a gift, not another inbox chore.",
    example:
      "Thanks for last night, it was great to finally meet. No reply needed, hope the weekend is restful.",
    dont: "Wait weeks, send a generic 'Great to connect!', or tack on a favour ask.",
    do: "Send two warm sentences naming one real moment and explicitly release them from replying.",
  },
  method: [
    {
      step: "1",
      title: "Hold one small detail while chatting",
      body: "Notice one joke, cafe name, upcoming trip, or story they cared about so your follow-up is genuinely personal.",
    },
    {
      step: "2",
      title: "Ignore the liking-gap doubt",
      body: "Expect them to appreciate hearing from you more than your inner critic predicts.",
    },
    {
      step: "3",
      title: "Send next morning, short and clear",
      body: "Keep the note to two or three light lines while the warmth is still fresh.",
    },
    {
      step: "4",
      title: "Release the reply obligation",
      body: "Add 'no reply needed' or 'chat soon' so busy people enjoy reading it immediately.",
    },
    {
      step: "5",
      title: "Leave it to breathe",
      body: "Let one warm note stand on its own without double-texting if they are flat out that week.",
    },
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Quick next-morning nod after a fun party or group dinner",
      phrase:
        "Thanks for last night, it was great to finally meet. No reply needed, hope the weekend is restful.",
    },
    {
      depth: "Medium",
      useWhen:
        "Sending a promised recommendation or naming a real moment from yesterday",
      phrase:
        "Hey, nice running into you at the workshop. Here's the cafe name I couldn't remember: Little Sisto in Doubleview.",
    },
    {
      depth: "Deep",
      useWhen: "Warmly setting up an ongoing friendship or meaningful catch-up",
      phrase:
        "Really good catching up yesterday. Loved hearing how the new place is coming together. Chat soon.",
    },
    {
      depth: "Neighbourly note",
      useWhen:
        "you'll keep running into them at a club, school or on the street",
      phrase:
        "Nice to meet you at the working bee yesterday. I'll bring the spare shovel on Saturday.",
    },
  ],
  liveThreadClues: [
    "You say 'I will text you that place tomorrow' while wrapping up.",
    "You leave a dinner thinking 'I really liked talking to them'.",
    "You swap numbers with someone new and usually forget what to say first.",
    "Someone mentioned a nerve-wracking trip or event happening the next morning.",
    "You have a half-written message sitting in your drafts from yesterday's catch-up",
    "You promised to find the name of a place, a tradie or a book, and the thought is still with you",
  ],
  commonMistakes: [
    {
      mistake: "Generic template spam",
      soundsLike:
        '"Great connecting with you! Looking forward to staying in touch."',
      better:
        '"Great chatting after the session yesterday. Thanks for sharing how your team handles intake, really helpful perspective."',
    },
    {
      mistake: "Sneaking in a sales ask",
      soundsLike:
        '"Loved meeting you! Anyway, want to jump on a 30-minute demo call?"',
      better:
        "\"Great meeting you last night. Hope the early flight wasn't brutal. Here's that podcast I mentioned, no need to reply.\"",
    },
    {
      mistake: "Writing an essay",
      soundsLike:
        "Four dense paragraphs recapping the evening and asking five questions.",
      better:
        '"Still laughing about the dog story from yesterday. Let\'s grab a coffee properly next month."',
    },
    {
      mistake: "Waiting three weeks until it feels odd",
      soundsLike:
        "Drafting a text, hesitating, and eventually never sending anything.",
      better:
        '"Meant to message this a few days ago! Here\'s that recipe from Saturday, hope the week has been kind."',
    },
    {
      mistake: "Pressuring for an instant calendar lock-in",
      soundsLike: '"When are you free? Monday? Wednesday? Friday?"',
      better: '"Whenever life calms down in May, let\'s grab a walk."',
    },
    {
      mistake: "Following up with something that creates work for them",
      soundsLike: '"Great chat. Could you send me a list of those contacts?"',
      better:
        '"Great chat. Here\'s the contact I mentioned, no need to reply."',
    },
    {
      mistake: "Sending the same text to everyone you met",
      soundsLike: '"Great to meet you all!" to five people in one message.',
      better:
        "A separate two-line note to each person that names something from their chat.",
    },
  ],
  recoveryPhrases: [
    "Meant to message this a few days ago! Here's that recipe from Saturday, hope the week has been kind.",
    "A few days late with this, though really loved catching up at the barbecue.",
    "Realised I never sent that link I promised last week. Better late than never, no reply needed.",
    "Sorry, completely flat out since Thursday, just wanted to say thanks again for a great chat.",
    "No pressure at all to reply to my earlier message, just saw this and thought of your dog story.",
    "I know it's been a week, but I wanted to say I really enjoyed our chat. Hope you're going well.",
    "Better late than never, I enjoyed yesterday's catch-up and wanted you to know.",
  ],
  bestRecoveryLine:
    "Realised I never sent that link I promised last week. Better late than never, no reply needed.",
  chains: [
    {
      label: "Graceful exit, then next-day follow-up",
      sequence:
        "TC108 Graceful exit, then TC159 The effortless next-day follow-up",
      example: [
        "\"I'm going to head off, though send me a wave tomorrow and I'll flick you that podcast.\"",
        '"Great meeting you last night. Here\'s that podcast I mentioned, no need to reply."',
      ],
    },
    {
      label: "Remember detail, then follow up",
      sequence:
        "TC032 Remember small details, then TC159 The effortless next-day follow-up",
      example: [
        '"Good luck with the house inspection today."',
        '"No need to text back, just sending good vibes."',
      ],
    },
    {
      label: "Inside callback, then coffee later",
      sequence:
        "TC156 Light inside-joke callbacks, then TC159 The effortless next-day follow-up",
      example: [
        '"Still laughing about the dog story from yesterday."',
        '"Let\'s grab a coffee properly next month."',
      ],
    },
    {
      label: "Lively opener, then easy next-day bridge",
      sequence:
        "TC158 Lively everyday openers, then TC159 The effortless next-day follow-up",
      example: [
        '"Have you read or watched anything decent lately? I\'m out of ideas."',
        '"Found the book author I blanked on yesterday: Tim Winton, Cloudstreet. Good chatting with you!"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC108",
      reason:
        "A graceful exit (TC108) often leaves one natural thread to pick up smoothly with a next-day note (TC159).",
    },
    {
      id: "TC032",
      reason:
        "TC032 remembers personal details across future live catch-ups, while TC159 locks in one real detail within twenty-four hours.",
    },
    {
      id: "TC072",
      reason:
        "TC072 extends a low-pressure invitation to meet up. TC159 sends pure next-day warmth first so later invites feel easy.",
    },
    {
      id: "TC146",
      reason:
        "TC146 repairs distance after months or awkwardness, whereas TC159 prevents drift right after a good chat.",
    },
    {
      id: "TC156",
      reason:
        "A light callback (TC156) from yesterday's laughs gives your next-day follow-up text instant warmth.",
    },
    {
      id: "TC158",
      reason:
        "Lively everyday openers start the chat that a next-day follow-up then keeps alive.",
    },
  ],
};
