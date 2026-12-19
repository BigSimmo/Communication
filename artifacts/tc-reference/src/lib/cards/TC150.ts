import type { CardData } from "../card-types";

export const TC150: CardData = {
  id: "TC150",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC150/TC150_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC150/TC150_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC150/TC150_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC150/TC150_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC150/TC150_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Nembhard & Edmondson (2006), Making it safe: Leader inclusiveness (J Organ Behav)",
      url: "https://doi.org/10.1002/job.413",
    },
    {
      label:
        "Cooney et al. (2020), The many minds problem: disclosure in groups (Curr Opin Psychol)",
      url: "https://doi.org/10.1016/j.copsyc.2019.06.032",
    },
  ],
  whyItWorks:
    "In group chats, meetings, and family dinners, two or three fast talkers easily take over while thoughtful or quieter people wait for a gap that never comes. Research by Nembhard and Edmondson (2006) shows that explicit invitations from someone holding space in the room raise psychological safety and draw out sharper ideas, especially across status differences. Cooney et al. (2020) highlight why group dynamics raise self-censorship compared with one-on-one chats. The key is opening a warm, low-pressure doorway with an easy opt-out rather than putting someone on the spot like a schoolteacher.",
  whatItIsNot: [
    "Not cold-calling someone with a surprise quiz ('Sam, what do you think right now?').",
    "Not forcing an introvert to perform when they genuinely just want to listen.",
    "Not asking 'Any thoughts?' while already closing your notebook to move on.",
    "Not rescuing someone who was already mid-sentence and interrupted (that's TC071).",
    "Not putting someone on display at a family event so everyone turns to look at them.",
  ],
  overview: {
    coreFormula: [
      "Notice who hasn't had a turn or tried to jump in earlier.",
      "Pause the louder speakers warmly and invite the quiet person with a specific angle.",
      "Always build in an easy pass ('no pressure if you're happy listening') and protect the floor when they answer.",
    ],
    minimumViableMove:
      "Invite a quiet person in with a warm, specific question and an easy opt-out.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Ambushing someone who is taking notes or staying quiet on purpose, turning the spotlight into pressure, or letting the loud speaker talk straight over them again two seconds later.",
    bestFor: [
      "Dinner tables, family gatherings, and group catch-ups where loud voices dominate",
      "Meetings, sports clubs, and community committees before locking in a call",
      "Welcoming a new person or junior member into an established group",
      "Noticing someone who started to speak earlier and got steamrolled",
      "Group chats where half the group hasn't weighed in yet",
      "Mixed-age family catch-ups where grandparents or teenagers rarely get a gap",
    ],
  },
  notFor: [
    "Someone is visibly tired, upset, or quietly opting out on purpose.",
    "A confidential or sensitive personal topic that belongs one-on-one later.",
    "You already have ten seconds left and just want to look polite without actually listening.",
    "A person who has said they'd rather just listen today. Respect that and check in privately later.",
    "A very short chat where inviting more voices would only drag things out.",
    "Someone who is mid-task or reading something. Wait for a natural pause first.",
  ],
  phraseBank: [
    {
      id: "everyday-dinners",
      label: "Dinners, friends & social circles",
      tag: "Warm, casual ways in",
      tone: "Warm",
      phrases: [
        "We've heard a lot from this end of the table. Jess, how does it look from your side?",
        "Before we pick a spot, anyone who hasn't jumped in yet want to throw in a vote?",
        "Sam, you've been quiet on this. Any thoughts, or happy just to listen?",
        "I haven't heard your take yet, Alex. Keen to weigh in, or happy to pass?",
        "No pressure to have a take, just wanted to make sure there was space if you did.",
        "Mum, you've been busy plating up. Want to weigh in on where we go for the birthday?",
        "Any votes from the other end of the table before we book?",
      ],
    },
    {
      id: "quick-openers",
      label: "Quick room checks",
      tag: "Short, zero-fuss invitations",
      tone: "Quick",
      phrases: [
        "Keen to hear from folks who haven't spoken yet before we wrap.",
        "Any quiet objections before we lock this in?",
        "Priya, you leaned in a sec ago. Did you want to jump in?",
        "Happy for anyone to pass, just checking if we missed a voice.",
        "Let's pause for five seconds in case someone else wants a turn.",
        "Anyone else got a view before we pick?",
        "Room for one more opinion here if anyone's got one.",
      ],
    },
    {
      id: "work-committees",
      label: "Meetings & clubs",
      tag: "Balancing airtime across roles",
      tone: "Professional",
      phrases: [
        "Before we lock that in, anyone who hasn't jumped in yet want to weigh in?",
        "We've heard the sales side. Priya, how does that look from support? No stress if it's fine.",
        "Priya, you started saying something a minute ago before we got sidetracked. Still want to throw that in?",
        "For those who joined recently, does any of this feel clunky from the outside?",
        "Happy to give folks ten seconds to read, or drop thoughts in the chat if you'd rather not jump on mic.",
        "Before we move to the next item, has everyone had a chance to say their piece?",
        "Tom, you know the supplier side. Anything we should watch for, or all good from your end?",
      ],
    },
    {
      id: "direct-pass",
      label: "Clean question + safe pass",
      tag: "Specific ask with a real opt-out",
      tone: "Direct",
      phrases: [
        "Jordan, you know the Saturday crowd best. Does eight am sound too early, or all good?",
        "Pat, did you see any snags on the draft, or happy with how it sits?",
        "Sam, want to jump in on the timing bit, or good for us to move on?",
        "Alex, anything from your side before we call it, or happy to pass?",
        "Mel, would a Friday arvo suit you for the working bee, or is it tight?",
        "Chris, one thing from your side on the budget, or happy for us to go ahead?",
      ],
    },
    {
      id: "repair-ambush",
      label: "Taking pressure off if they freeze",
      tag: "If an invite feels like a spotlight",
      tone: "Repair",
      phrases: [
        "Zero pressure to answer on the spot. Happy to come back to you or move on.",
        "Sorry, didn't mean to put you on the spot. Totally fine to pass.",
        "No rush at all. Feel free to flick me a message after if anything pops up.",
        "All good, let's keep rolling and sing out if anything changes.",
        "That was a bit sudden of me. Take your time, or we can chat after.",
        "No worries if you'd rather think about it first. I'll check back with you tomorrow.",
      ],
    },
    {
      id: "high-stakes",
      label: "Protecting the quiet voice",
      tag: "When fast talkers start talking over them",
      tone: "High-stakes",
      phrases: [
        "Hold on a sec, let's hear the end of Jess's point first.",
        "Give Sam ten seconds to finish that thought, then we'll come straight back to you.",
        "Before we move on, I want to make sure we actually heard Priya's concern.",
        "Let's slow down for one beat so everyone who wants a say gets one.",
        "Let's hold the vote for a minute so Alex can finish what they were saying.",
        "I'd hate to lock this in before we've heard from everyone, so let's give it another minute.",
      ],
    },
    {
      id: "messages-chats",
      label: "Group chats & messages",
      tag: "Opening the door in writing",
      tone: "Quick",
      phrases: [
        "We've had a few votes on the date already. Anyone who hasn't weighed in, no stress, just shout if Saturday doesn't work.",
        "Jo, I think you had a view on the venue earlier. Keen to hear it if you're up for sharing.",
        "Happy to hear from anyone who's been reading along but hasn't replied yet.",
        "Before I book, a quick thumbs up or down from everyone would be great. A short reply is fine.",
        "Sam, no pressure to reply in here. Feel free to message me directly if that's easier.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Someone tried to speak earlier and got talked over",
      action: "Invite them back by name and refer to their moment.",
      phrase:
        "Priya, you started saying something a minute ago before we got sidetracked. Still want to throw that in?",
    },
    {
      condition: "Two or three people have held the floor for ten minutes",
      action: "Open a general door to the quiet half of the room first.",
      phrase:
        "Before we lock that in, anyone who hasn't jumped in yet want to weigh in?",
    },
    {
      condition: "A specific person has useful context you haven't heard yet",
      action: "Ask one concrete, easy question with an explicit pass option.",
      phrase:
        "Jordan, you know the Saturday crowd best. Does eight am sound too early, or happy to pass?",
    },
    {
      condition: "They look caught off guard or tense when invited",
      action: "Release the spotlight immediately with warmth.",
      phrase:
        "Sorry, didn't mean to put you on the spot. Totally fine to pass.",
    },
    {
      condition:
        "A group chat has gone quiet from half the members while a few keep replying",
      action:
        "Ask for a quick reply from everyone, with short answers welcome.",
      phrase:
        "Before I book, a quick thumbs up or down from everyone would be great. A short reply is fine.",
    },
    {
      condition:
        "Someone you've invited keeps saying they're fine but looks like they have more to say",
      action: "Offer a later, more private way in rather than pushing now.",
      phrase:
        "No worries if you'd rather think about it first. I'll check back with you tomorrow.",
    },
  ],
  ladder: [
    {
      weak: '"Sam! You haven\'t said a single word all meeting. What do you think?"',
      better: '"Sam, anything to add?"',
      best: '"Sam, you\'ve been quiet on the Saturday plan. Any thoughts from your end, or happy just to roll with it?"',
    },
    {
      weak: '"Anyone? No? Great, moving on." (keeps talking without pausing)',
      better: '"Does anyone else want to say anything before we finish?"',
      best: "\"Before we lock this in, anyone who hasn't jumped in yet want to weigh in? I'll pause for a second.\"",
    },
    {
      weak: '"New person, tell the whole group what we\'re doing wrong!"',
      better: '"You\'re new here, what do you think?"',
      best: '"Since you joined last month, does any of this sound confusing from the outside? Totally fine if it\'s all clear."',
    },
    {
      weak: '"Hello? Is anyone else even awake in this chat?"',
      better: '"Does anyone else have a view on the date?"',
      best: "\"We've had a few votes on the date already. Anyone who hasn't weighed in, no stress, just shout if Saturday doesn't work.\"",
    },
  ],
  scenarios: [
    {
      situation: "Family dinner or group table",
      move: "Pivot gently from the loud end of the table with a warm opt-out.",
      phrase:
        "We've heard a lot from this end of the table. Jess, how does it look from your side?",
    },
    {
      situation: "Club or work meeting before a decision",
      move: "Pause the dominant loop and invite unheard voices before locking in.",
      phrase:
        "Before we lock that in, anyone who hasn't jumped in yet want to weigh in?",
    },
    {
      situation: "Someone got drowned out earlier",
      move: "Hold the door open specifically for their unfinished thought.",
      phrase:
        "Priya, you started saying something a minute ago before we got sidetracked. Still want to throw that in?",
    },
    {
      situation: "Online video call with silent squares",
      move: "Offer a low-friction chat option alongside mic space.",
      phrase:
        "Happy to give folks ten seconds, or drop a note in the chat if you'd rather not jump on mic.",
    },
    {
      situation: "Quiet person gets interrupted straight away",
      move: "Hold the floor calmly for them without scolding the interrupter.",
      phrase: "Hold on a sec, let's hear the end of Jess's point first.",
    },
    {
      situation: "A group chat where only three people are replying",
      move: "Invite the silent members with a short, easy reply option.",
      phrase:
        "Happy to hear from anyone who's been reading along but hasn't replied yet.",
    },
  ],
  calibration: {
    working: [
      "They smile, exhale, and offer a sharper point the loud group missed.",
      "Other quieter members start speaking up without needing a direct prompt.",
      "If they pass, they still look relaxed and included rather than singled out.",
      "Group decisions improve because hidden snags come out before you commit.",
      "A quiet person gives a short, relaxed answer, even if it's only a thumbs up.",
      "The louder members visibly slow down and leave a gap without being told to.",
    ],
    adjust: [
      "They freeze or shrink back: drop the spotlight immediately ('totally fine to pass') and check in one-on-one later if needed.",
      "The fast talkers jump straight back in: hold the floor calmly ('Hold on, let Jess finish') so the invite stays real.",
      "You're calling on the same quiet person every ten minutes: rotate or use the open group check.",
      "They clearly prefer writing or one-on-one chats: let them weigh in by text after.",
      "Nobody replies after you open the door: try a narrower, easier question next time (TC013).",
      "The group chat stays silent: message one person directly with a specific question instead.",
      "They answer but sound flat: ask a short follow-up later (TC001) so it doesn't feel like a test.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Count the airtime",
      task: "In one group chat, dinner, or meeting today, quietly notice who talks 80% of the time and who hasn't had a turn.",
    },
    {
      day: "Day 2",
      title: "Spot the missed leans",
      task: "Watch for quiet cues that someone tried to enter: leaning forward, unmuting, starting half a word before getting drowned out.",
    },
    {
      day: "Day 3",
      title: "Write three opt-outs",
      task: "Practise attaching an easy pass to your invitations: '...or happy to pass', '...no stress if it looks good', '...or drop it in chat.'",
    },
    {
      day: "Day 4",
      title: "Count to three",
      task: "After asking 'Anyone who hasn't weighed in yet?', close your mouth and count three silent seconds so quiet thinkers have room.",
    },
    {
      day: "Day 5",
      title: "Specific angle",
      task: "Practise asking one concrete question ('Does 8 am feel too early?') instead of a huge blank ('What are your thoughts on everything?').",
    },
    {
      day: "Day 6",
      title: "Open one door live",
      task: "Use one warm invitation in a group conversation today, then watch what happens when you protect those ten seconds.",
    },
    {
      day: "Day 7",
      title: "Review the room",
      task: "Note whether the invitation brought out a real point or a calm pass, and tweak your opt-out phrasing if it felt heavy.",
    },
  ],
  checklist: [
    "Did I notice someone who hadn't spoken or got talked over earlier?",
    "Did I give a specific, easy question instead of a vague test?",
    "Did I include a genuine, guilt-free pass option?",
    "Did I actually pause long enough for a quiet person to jump in?",
    "Did I protect their turn if fast talkers tried to cut across?",
    "Did I leave the pass genuinely easy, with no follow-up pressure afterwards?",
  ],
  example: {
    without: [
      "A: So we'll book the 7 am bus and split into two cars. Everyone good?",
      "B: Yep, works for me.",
      "C: Great, locked in.",
      "(D starts to unmute, gets talked over, and stays silent until Friday when the clash surfaces.)",
    ],
    with: [
      "A: So 7 am bus looks good to us. Before we lock that in, Priya, you started saying something a sec ago. Still want to throw that in, or all good?",
      "D: Oh, thanks. Just that the gate doesn't unlock till 7:30 on Saturdays.",
      "A: Huge catch. Glad we paused. Let's make it 7:30 then.",
    ],
    note: "A four-second warm invite plus a real pass saved the whole group from standing at a locked gate.",
  },
  influencePayoff: {
    feeling: '"My voice actually counts here, and I wasn\'t ambushed for it."',
    principle:
      "Quiet people rarely lack ideas; they simply refuse to elbow through rapid interruptions. Adding a warm doorway with a safe exit lifts both psychological safety and decision quality.",
    gains: [
      "Earlier catches on practical snags before plans lock in",
      "Higher trust and belonging for quieter or newer people",
      "Better balanced group energy without scolding fast talkers",
      "Fewer side-complaints after the meeting or dinner ends",
    ],
    whyMostFail: [
      "They cold-call like a stern teacher ('Why are you so quiet?').",
      "They ask 'Any thoughts?' and move on in half a second before anyone can speak.",
      "They ask a huge vague question instead of one easy angle.",
      "They invite someone in and then let the loudest person interrupt them anyway.",
    ],
  },
  fieldTip: {
    headline: "Open a doorway with a handle on both sides.",
    body: "Cold-calling puts someone on trial; an open doorway lets them step in or wave you past with zero awkwardness. Pair a specific topic with an explicit pass ('or happy just to listen') and pause three real seconds.",
    example:
      '"Jess, how does it look from your side? No pressure if you\'re happy listening."',
    dont: '"Why haven\'t you said anything yet? Give us your take."',
    do: '"Before we lock that in, anyone who hasn\'t jumped in yet want to weigh in?"',
  },
  method: [
    {
      step: "1",
      title: "Scan the circle",
      body: "Notice who hasn't spoken, who is looking down at notes, or who leaned in and missed the gap.",
    },
    {
      step: "2",
      title: "Pause the dominant loop gently",
      body: "Wait for a breath, then briefly widen the circle without scolding the fast talkers.",
    },
    {
      step: "3",
      title: "Offer a specific angle plus an easy pass",
      body: "Give them an easy hook and make passing completely safe.",
      examples: [
        {
          label: "Specific + pass",
          text: '"Sam, you\'ve been quiet on this. Any thoughts on Saturday, or happy to pass?"',
        },
      ],
    },
    {
      step: "4",
      title: "Wait three full seconds",
      body: "Hold a relaxed, warm silence so they don't have to fight for the floor.",
    },
    {
      step: "5",
      title: "Guard the floor if needed",
      body: "If someone interrupts them mid-thought, hold the space calmly until they finish.",
      examples: [
        {
          label: "Guard",
          text: "\"Hold on a sec, let's hear the end of Jess's point first.\"",
        },
      ],
    },
  ],
  liveThreadClues: [
    "Two people have done almost all the talking for ten minutes",
    "Someone leaned forward, opened their mouth, and pulled back when another speaker jumped in",
    "You're about to lock in a group plan and half the table hasn't spoken",
    "A new or junior person keeps glancing up without finding an entry gap",
    "A video call has silent boxes while two people debate",
    "Someone keeps nodding along but hasn't said a word in the last fifteen minutes",
  ],
  depthDial: [
    {
      depth: "Open room check",
      useWhen: "before locking in a group plan",
      phrase:
        "Before we lock that in, anyone who hasn't jumped in yet want to weigh in?",
    },
    {
      depth: "Gentle direct invite",
      useWhen: "a quiet person has helpful context or started to speak earlier",
      phrase:
        "We've heard a lot from this end of the table. Jess, how does it look from your side? Happy to pass too.",
    },
    {
      depth: "Floor guard",
      useWhen: "a fast talker cuts straight across a quiet voice",
      phrase:
        "Hold on a sec, let's hear the end of Sam's point first, then we'll come straight back to you.",
    },
    {
      depth: "Group-chat nudge",
      useWhen: "a message thread has only a few active voices",
      phrase:
        "Happy to hear from anyone who's been reading along but hasn't replied yet.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Cold-call ambush",
      soundsLike: '"Alex, you\'re awfully quiet. Tell us what you think!"',
      better:
        '"Alex, keen to hear your take on Saturday if you have one, or totally fine to pass."',
    },
    {
      mistake: "Drive-by 'any thoughts?'",
      soundsLike: '"Any other views? Great, moving to item four."',
      better:
        '"Before we move on, anyone who hasn\'t spoken want a turn?" (Pause three seconds.)',
    },
    {
      mistake: "Inviting, then abandoning the floor",
      soundsLike: "Prompting Priya, then letting Dave talk straight over her.",
      better: '"Give Priya ten seconds to finish that thought first."',
    },
    {
      mistake: "Forcing an answer on the spot",
      soundsLike: '"No really, everyone has to share one idea."',
      better:
        '"Feel free to pass now and flick me a text after if something comes up."',
    },
    {
      mistake: "Naming and shaming the silence",
      soundsLike: '"Half of you haven\'t answered. Come on, people."',
      better:
        '"No stress if you\'re still thinking. A thumbs up is plenty for now."',
    },
    {
      mistake: "Inviting with a big open question",
      soundsLike: '"Anyone got thoughts on the whole year?"',
      better: '"Does the Saturday start time work for you, or is it tight?"',
    },
    {
      mistake: "Always asking the same person",
      soundsLike: '"Sam, what do you reckon?" (for the fifth time tonight)',
      better: '"Anyone who hasn\'t weighed in yet, keen to hear from you."',
    },
  ],
  recoveryPhrases: [
    "Zero pressure to answer on the spot. Happy to come back to you or move on.",
    "Sorry, didn't mean to put you on the spot. Totally fine to pass.",
    "No rush at all. Feel free to flick me a message after if anything pops up.",
    "All good, let's keep rolling and sing out if anything changes.",
    "Hold on a sec, let's hear the end of that point before we move on.",
    "That was a bit sudden of me. Take your time, or we can chat after.",
    "No worries if you'd rather think about it first. I'll check back with you tomorrow.",
  ],
  bestRecoveryLine:
    "Sorry, didn't mean to put you on the spot. Totally fine to pass.",
  chains: [
    {
      label: "Bring in, then pause",
      sequence: "TC150 Bringing quiet voices in, then TC029 Strategic silence",
      example: [
        '"Before we lock that in, anyone who hasn\'t jumped in yet want to weigh in?"',
        "Hold three relaxed seconds of silence so someone can step in.",
      ],
    },
    {
      label: "Bring in, then follow up",
      sequence:
        "TC150 Bringing quiet voices in, then TC001 Live thread follow-ups",
      example: [
        '"Jess, how does Saturday look from your side?"',
        '"Oh, what makes the early gate tricky?"',
      ],
    },
    {
      label: "Bring in, then land the plane",
      sequence: "TC150 Bringing quiet voices in, then TC151 Landing the plane",
      example: [
        '"Anyone else before we call it? Happy to pass."',
        "\"Great, so we're going with 7:30 and Sam's bringing the key.\"",
      ],
    },
    {
      label: "Bring in, then thank",
      sequence: "TC150 Bringing quiet voices in, then TC152 Warm digital tone",
      example: [
        '"Jo, I think you had a view on the venue earlier. Keen to hear it if you\'re up for sharing."',
        "\"Thanks Jo, that's really helpful. I hadn't thought about parking.\"",
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC071",
      reason:
        "Conversation re-entry rescues someone who was already speaking and got interrupted. Bringing quiet voices in invites people who haven't entered yet.",
    },
    {
      id: "TC139",
      reason:
        "Graceful floor reclaim holds your own turn when talked over. Use TC150 to give room for someone else.",
    },
    {
      id: "TC063",
      reason:
        "Make them the expert invites deep insight one-on-one. TC150 balances group airtime safely with an explicit opt-out.",
    },
    {
      id: "TC029",
      reason:
        "Strategic silence gives the quiet person three unhurried seconds to step through the door you opened.",
    },
    {
      id: "TC151",
      reason:
        "Landing the plane closes the group decision cleanly once quiet voices have had a fair chance to weigh in.",
    },
    {
      id: "TC001",
      reason:
        "Live thread follow-ups let you pick up the thing a quiet person says once they do step in.",
    },
  ],
};
