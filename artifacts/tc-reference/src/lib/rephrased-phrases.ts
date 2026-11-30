// Saved phrases are stored as (cardId, exact text). When a saveable line on a
// card is reworded, map the old text to the new text here so saved copies
// follow it. src/test/saved-phrase-guard.test.ts fails until every reworded or
// removed phrase is accounted for.
//
// Keys are the OLD text after the generic normalisation in
// ./favourites-state.ts has run (one full wrap of quotes stripped, Unicode
// ellipsis converted). The map is large, so the app loads it lazily (see
// ./favourites-context.tsx) only when someone has saved phrases.

import type { RephrasedMap } from "./favourites-state";

export const REPHRASED: RephrasedMap = {
  TC001: {
    '"Weird how?" Then listens and follows their answer.':
      '"It was fine, just weird? Weird how?"',
    '"Technically fine, but weird? Weird how?" (picks up their exact word)':
      '"Technically fine, but weird? Weird how?"',
    "That sounded like a job interview question. What I meant was...":
      "That sounded like a job interview question. What I meant was, did that catch you off guard?",
  },
  TC002: {
    "I've got a related story, but yours sounds like the important bit. What was the turning point? (Names the reciprocity while protecting their moment.)":
      "I've got a related story, but yours sounds like the important bit. What was the turning point?",
    "That's brilliant. What was the best part for you? I've done something similar, but I want to hear yours first. (Support, invite, then reciprocity.)":
      "That's brilliant. What was the best part for you? I've done something similar, but I want to hear yours first.",
    "That sounds genuinely hard. Talk me through it. I won't turn it into my own saga. (Support with a light, honest reassurance.)":
      "That sounds genuinely hard. Talk me through it. I won't turn it into my own saga.",
  },
  TC003: {
    "That's a big choice. What made it feel like the right move? (Warmer and easier to answer.)":
      "That's a big choice. What made it feel like the right move?",
    "Budget's usually the hard part of these. Where does it need to land for this to work? (Invites the real answer.)":
      "Budget's usually the hard part of these. Where does it need to land for this to work?",
    "You've gone quiet since that meeting. What's sitting with you? (Specific, and opens a door.)":
      "You've gone quiet since that meeting. What's sitting with you?",
    "In one sentence: ...": "Up front: ...",
  },
  TC004: {
    "So the main thing is...":
      "So the main thing is the plan changed without notice.",
    "Sounds like the hard part was...":
      "Sounds like the hard part was having no say in it.",
    "So you wanted X, and got Y.":
      "So you were hoping for a quiet weekend, and got a last-minute shift instead.",
    "So the real issue is...":
      "So the real issue is not knowing where things stand.",
    "It sounds like what mattered most was...":
      "It sounds like what mattered most was getting a heads-up.",
    "So, underneath it, this is about...":
      "So, underneath it, this is about being able to rely on them.",
    "The bit that stung was...": "The bit that stung was finding out last.",
    "So what you need before you commit is a clear owner.":
      "So what you need before you commit is knowing who is running it.",
    "It sounds like we're aligned on the timeline, but you want to revisit the budget.":
      "It sounds like we agree on the timeline, though you want to revisit the budget.",
    "So, short version: you needed a heads-up you didn't get.":
      "Basically, you needed a heads-up you didn't get.",
    "It sounds like the frustrating part was the plan changing after you'd already committed. (Specific, tentative and grounded.)":
      "It sounds like the frustrating part was the plan changing after you'd already committed.",
    "So the real worry isn't the deadline itself. It's the scope changing under you. (Names the point beneath the words.)":
      "So the real worry isn't the deadline itself. It's the scope changing under you.",
    "It sounds like the hard part wasn't just the let-down, but feeling you couldn't rely on them. (Tentative and specific.)":
      "It sounds like the hard part wasn't just the let-down, but feeling you couldn't rely on them.",
    "Maybe the better way to say it is...":
      "Maybe the better way to say it is that the timing felt unfair.",
  },
  TC005: {
    "I hear the frustration.": "I can see why that's frustrating.",
    "I hear you, and I'm not going to change the decision. Let me explain it, though.":
      "I get why you're frustrated, and I'm not changing the decision. Let me explain it, though.",
    "I'm hearing that you feel ignored. I don't accept that I ignored you. Let's look at it together.":
      "I can see you felt ignored. I don't think I ignored you, so let's look at it together.",
    "Makes sense you'd flag it. Short version: I don't think it was ignored, and here's why.":
      "Makes sense you'd flag it. From my end, I don't think it was ignored, and here's why.",
    '"I can see why that felt dismissive. I don\'t think that was the intent, but the impact is worth talking through." Validates the impact while keeping the distinction.':
      '"I can see why that felt dismissive. I don\'t think that was the intent, but the impact is worth talking through."',
    "\"I can see why you'd want this, and it's reasonable to ask. My answer is still no. Here's the reason.\" Understanding and boundary, kept apart.":
      "\"I can see why you'd want this, and it's reasonable to ask. My answer is still no. Here's the reason.\"",
    '"That\'s a reasonable thing to raise, and I can see the impact on you. Let me walk you through the decision." Names the concern, then explains without denying it.':
      '"That\'s a reasonable thing to raise, and I can see the impact on you. Let me walk you through the decision."',
  },
  TC006: {
    "I might be reading this wrong, but it sounds like...":
      "I might be reading this wrong, but it sounds like that stung.",
    "Part of this seems to be...":
      "Part of this seems to be feeling left out of the call.",
    "It sounds like there's some...":
      "It sounds like there's some hesitation there.",
    "I may be off, but that seems...":
      "I may be off, but that seems pretty disappointing.",
    "I can hear how strongly this landed. Let's slow it down and work out the real issue.":
      "That clearly landed hard. Let's slow it down and work out the real issue.",
  },
  TC007: {
    "I jumped in too fast. What I should have asked is...":
      "I jumped in too fast. What I should have asked is how that landed for you.",
  },
  TC008: {
    "My view is X, mainly because Y.":
      "I'd go with Thursday, mainly so we're not rushing the setup.",
    "I'd choose X. The reason is pretty simple: Y.":
      "I'd pick option B. The reason is pretty simple: it cuts out double handling.",
    "The headline is X. The detail is Y.":
      "The headline is we wait a week. The detail is the lease isn't signed yet.",
    "I think X is the better move.":
      "I think waiting till Monday is the better move.",
    "I'm leaning X because it solves the main issue.":
      "I'm leaning towards the smaller place because the commute is half as long.",
    "Honestly, X. That's the whole answer.":
      "Honestly, Friday works best. That's the whole answer.",
    "I can't do that, but I can do this.":
      "I can't do Friday, though I can do Monday morning.",
    "Bottom line: I recommend X.": "Bottom line: I'd hold off until Friday.",
    "The decision I'd make is X.":
      "The decision I'd make is staying with the current supplier.",
    "The main risk is Y.": "The main risk is the delivery window.",
    "The next step is X by Friday.":
      "The next step is getting the quote signed by Friday.",
    "My recommendation is X. The trade-off is Y.":
      "My recommendation is a two-week trial. The trade-off is a slower start.",
    "Short version: I had a good time.": "Honestly, I had a great time.",
    "I could overanalyse it, but the honest answer is X.":
      "I could overthink it, though the real answer is I'd love to go.",
    "The part I disagree with is X.":
      "The part I disagree with is skipping the final check.",
    "My concern is Y.": "My concern is the weekend timing.",
    "I see it differently, mainly because X.":
      "I see it differently, mainly because we haven't tested the backup.",
    "I don't want to over-argue it. My view is X.":
      "I don't want to over-argue it. My view is we should wait a day.",
    "I'll say the key point and stop: X.":
      "Here's my key point: we need one more pair of eyes on it.",
    "Short version: I can do Thursday.": "I can do Thursday arvo.",
    "I'm overexplaining. Short version: X.":
      "I'm rambling a bit. Simple version: let's hold off until next week.",
    "I'm giving too much detail. The point is X.":
      "I'm giving too much detail. The main point is Thursday works better.",
    "I'll stop there before I turn this into a TED Talk.":
      "I'll stop there before I turn this into a speech.",
    "Simple version: X. Happy to expand if useful.":
      "Basically, I'd rather wait till Monday. Happy to expand if useful.",
    "Ignore the ramble: the point is X.":
      "Ignore the ramble, the short answer is yes.",
    '"Yes. It\'s cheaper." Then stops and waits.': "Yes, it's cheaper.",
    "Says just enough that the point lands, and lets the pause do the rest.":
      "I'd go with option B, mainly because it avoids rework.",
    "Makes brevity feel like ordinary, confident conversation.":
      "I can't make Friday, though Monday morning works.",
    "My recommendation is X. The main reason is Y.":
      "My recommendation is option B. The main reason is it avoids rework.",
    "My one concern is X. What's your read?":
      "My one concern is the Friday deadline. What's your read?",
    "Short answer is X. Want the full reasoning?":
      "Short answer is Thursday suits best. Want the full reasoning?",
    "That sounded colder than I meant. What I mean is...":
      "That sounded colder than I meant. What I meant is I'd love to come, just not this week.",
    "I think I repeated myself there. The useful bit is X.":
      "I think I repeated myself there. The useful bit is we need one more day.",
    "Simple answer: X.": "Simple answer: yes, I'm in.",
  },
  TC009: {
    '"Have you been to Japan?" Then one follow-up about their answer before sharing anything.':
      '"Have you been to Japan? What part stood out most?"',
    '"How was your weekend?" Then "What was the best bit?" before mentioning yours.':
      '"How was your weekend? What was the best bit?"',
  },
  TC010: {
    "The short version is...":
      "The short version is we need a call before Friday.",
    "I want to be respectful of your time. The short version is...":
      '"I want to be respectful of your time. Here\'s the quick question."',
  },
  TC011: {
    "So the main thing is...":
      "So the main thing is Tuesday at ten, got that right?",
    "The key issue sounds like...":
      "The key issue sounds like the timing rather than the cost.",
    "Let me see if I'm hearing the real issue.":
      "Let me see if I've caught the real issue.",
    "So it's not just X. It's also Y.":
      "So it's not just the extra work. It's that nobody asked first.",
    "The thing underneath this seems to be...":
      "The thing underneath this seems to be feeling left out of the call.",
    "The part I'm hearing is...":
      "From what you said, the notice came too late.",
    "You're not just objecting to X. You're worried about Y.":
      "You're not just objecting to the cost. You're worried about whether it'll actually get used.",
    "I think you're trying to protect...":
      "I think you're trying to protect your weekend time.",
    "What I don't want to miss is...":
      "What I don't want to miss is how much effort you've already put in.",
    "There seem to be three issues here: X, Y and Z.":
      "There seem to be three issues here: the date, the budget, and who's hosting.",
    "The trade-off appears to be...":
      "The trade-off appears to be speed versus getting it right first time.",
    "The risk you're flagging is...":
      "The risk you're flagging is that nobody owns the follow-up.",
    "So the next step is...":
      "So the next step is sorting the guest list before Friday.",
    "Can we check we're aligned before moving on?":
      "Can we check we're on the same page before moving on?",
    "If I have understood your priority, it is...":
      "If I've understood your priority, it's keeping Friday free.",
    "Given that the main concern is X, my suggestion would be...":
      "Given the main concern is cost, my suggestion would be starting smaller.",
    "Before I offer a view, the goal seems to be...":
      "Before I offer a view, the goal seems to be getting home on time.",
    "So any option needs to protect...":
      "So any option needs to protect your Saturday morning.",
    "If that's right, the simplest next step may be...":
      "If that's right, the simplest next step may be holding off a week.",
    "Quick recap so I know I have understood:":
      "Quick recap so I know I've got it right: Tuesday at ten at the cafe, sorted?",
    "My read: X is the issue, Y is the concern, Z is the next step. Correct me if I missed anything.":
      "My read: the date is the snag, timing is the worry, and a quick call is the next step. Correct me if I missed anything.",
    "I think the main point is...":
      "I think the main point is we need a firm date by Thursday.",
    "Before I reply properly, am I right that the core issue is...?":
      "Before I reply properly, am I right that the main issue is the pickup time?",
    "My short version of what you said is...":
      "My short version of what you said is that the trip feels too rushed.",
    "Let me back up. What I should have checked is...":
      "Let me back up. What I should have checked is what bothered you most.",
    "Names what it represented to them, in their own words, and invites correction.":
      '"It sounds like being left out of the call mattered more than the roster swap itself. Have I got that right?"',
    "Quick recap so I'm sure I read this right: X is the issue, Y is the ask. Correct me if not.":
      "Quick recap so I'm sure I read this right: the date is the snag, and a quick call is the ask. Correct me if not.",
    "I might be off, but it sounds like the main thing is X?":
      "I might be off, but it sounds like the main thing is the timing?",
    "So the decision is X versus Y. Which do you want me to run with?":
      "So the choice is Tuesday's quote or Thursday's. Which do you want me to run with?",
  },
  TC013: {
    "Could you do X by Y?": "Could you send the quotes by four on Thursday?",
    "The specific thing I need is...":
      "What would be realistic from your side?",
    "The decision I need from you is A or B.":
      "Could you pick between Thursday morning and Friday afternoon?",
    "Could you confirm the owner and deadline?":
      "Could you send the final version by four today?",
    "Could you send the final version by close of business?":
      "Could you send the final version by four today?",
    "Quick ask: could you reply yes/no by Friday?":
      "Quick ask: could you reply yes or no by Friday?",
    "If easier, just pick 1, 2, or 3.":
      "If easier, just pick option 1, 2, or 3.",
    "Could you send the file name and deadline in one message?":
      "Could you send the file name and your preferred date in one message?",
    "To make this easy to respond to, the ask is...":
      "To make this easy to answer, could you confirm whether Friday works?",
    "The only decision I need from you is...":
      "The only decision I need from you is whether to go ahead on Thursday.",
    "Would you be up for...?":
      "Would you be up for grabbing coffee on Thursday morning?",
    "The outcome I need is...":
      "The outcome I need by Friday is a one-page summary ready to send.",
    "The first step is...":
      "The first step is locking in the Thursday booking.",
    "Let's define done: X, Y and Z.":
      "Let's agree what done looks like: clean slides, checked numbers, and sent by three.",
    "Would you rather do X or Y?":
      "Would you rather handle the groceries or pick up the kids?",
    "I made that too vague. The actual ask is...":
      "I made that too vague. Could you check the invoice before three today?",
    "The only decision I need is A or B.":
      "Could you pick between Thursday morning and Friday afternoon?",
    "I realise I buried the ask: the specific thing is...":
      "I realise I buried the ask. Could you send the updated numbers by three today?",
    "I think I made this sound bigger than it is. The only thing I need is...":
      "I think I made this sound bigger than it is. The only thing I need is the Tuesday quote.",
    "Sorry, that was a lot. Short version: could you do X by Friday?":
      "Sorry, that was a lot. Could you send the file by Friday?",
  },
  TC014: {
    "The concern I'm hearing is reliability, not the principle.":
      "Sounds like the concern is reliability, not the principle.",
    "The concern is valid. My answer is...":
      "That's a fair concern. My answer is we can cap the trial at two weeks.",
    "Fair concern. I think the key issue is...":
      "Fair concern. I think the key issue is keeping the weekly hours reasonable.",
    "I get the hesitation. The way I'd reduce the risk is...":
      "I get the hesitation. The way I'd reduce the risk is starting with a two-week trial.",
    "That's a reasonable pushback. I'd solve it by...":
      "That's a reasonable pushback. I'd solve it by keeping the first step reversible.",
    "Agree that follow-through is the risk. My suggestion is...":
      "Agree that follow-through is the risk. My suggestion is we test it on Friday first.",
    "Validates, clarifies, and turns the objection into a smaller, workable step.":
      '"That makes sense. What part feels most risky right now, and could we test it on Friday first?"',
    "That's the right risk to test. Is your concern the workload, the owner, or whether people will actually use it?":
      "That's the right risk to test. Is your concern the workload, who's running it, or whether people will actually use it?",
  },
  TC015: {
    "What are you optimising for here?": "What matters most to you here?",
    "That came out like a lecture. The part I meant to ask is...":
      "That came out like a lecture. What I meant to ask is what feels hardest here.",
    "The next step is X, and [name] owns it by [date].":
      "The next step is X, and [Name] owns it by [date].",
    "The next step is X, [name] owns it, deadline is Y. Sound right?":
      "The next step is X, [Name] owns it, deadline is Y. Sound right?",
  },
  TC017: {
    "The thing I keep hearing you value is fairness, am I reading that right?":
      "Sounds like fairness matters a lot to you, am I reading that right?",
    "You've framed reliability as the priority. Option B looks more consistent with that.":
      "You've said reliability comes first. Option B holds up better on that.",
    "Given the team values transparency, showing the reasoning may matter as much as the decision.":
      "Because the team hates being kept in the dark, sharing how we got there probably matters as much as the call itself.",
    "If protecting trust is the goal, the next step probably needs to be visible.":
      "If protecting trust is the goal, people probably need to see the next step clearly.",
    "Since fairness is the standard we have set, the process should probably match it.":
      "If we want this to feel fair to everyone, how we run it matters just as much.",
    "You've been clear that developing people matters. This call could reflect that.":
      "You've said backing people to grow matters to you. This call could show that.",
    "Because autonomy matters to you, I'd put this as a choice, not an instruction.":
      "I know you like having a say in how things run, so I'm putting this as an option, not a rule.",
    "Given how much fairness matters to you, would you be open to hearing both sides first?":
      "Because fairness matters to you, would you be up for hearing both sides first?",
    "You've said clarity matters. Can I check I have understood before I ask?":
      "You've said clarity matters. Can I check I've understood before I ask?",
    "Since you value people's time, shall we keep this to one decision?":
      "Since you hate wasting people's time, shall we keep this to one call?",
    "I'm not telling you what to value. I'm checking whether this fits what you already do.":
      "I'm not lecturing you on what should matter. I'm checking if this fits what you already care about.",
    "Useful if I name what I think matters to you, or would that overstep?":
      "Want me to say what I think matters most here, or is it better if you lay it out?",
    "Given that trust has been your stated priority, the strongest move may be the one that shows the team how the decision was made, not just what it is.":
      "Because trust is the big thing for you here, showing the team how we made the call probably matters as much as the call itself.",
    "Since fairness is something you hold to, would it feel right to hear both sides before you decide?":
      "Since fairness matters a lot to you, would it feel right to hear both sides before you decide?",
    "You've said reliability comes first. Option B is the more consistent one with that.":
      "You've said reliability comes first. Option B holds up better on that.",
  },
  TC018: {
    "Thanks for the tidy handover notes. I picked it up in minutes.":
      "Thanks for dropping off the spare keys earlier. Saved me a whole trip.",
    "Sorry, that was a lot for a small thing. Short version: thank you.":
      "Sorry, I overdid that. Really, I just wanted to say thank you.",
  },
  TC019: {
    "Short version: yes or no on the first option?":
      "Yes or no on the first option?",
    "Just checking the one point before I reply properly: is X right?":
      "Just checking the one point before I reply properly: is Thursday still the cut-off?",
  },
  TC021: {
    "My recommendation would be X, but I'm open to being challenged.":
      "I'd lean towards pushing it to next week, though tell me if I'm missing something.",
    "A yes/no is fine. No need for a long reply.":
      "A quick yes or no is fine. No need for a long reply.",
    "I think X is the cleaner option, but you own the final call.":
      "I think keeping the smaller version is cleaner, though it's your call.",
    "I'm offering this as a suggestion, not a mandate.":
      "I'm offering this as a suggestion, not a rule.",
    "I'd enjoy it, but I don't want it to feel like an obligation.":
      "I'd enjoy it, though I don't want it to feel like a chore.",
    "I'd like to see you again, but no pressure if you're not feeling it.":
      "I'd like to see you again, and no pressure if you're not feeling it.",
    "I'm interested, but I'm not trying to corner you.":
      "I'm interested, and I'm not trying to corner you.",
    "You can be direct with me. I'd rather know.":
      "You can be straight with me. I'd rather know.",
    "Would you be open to X? Totally fine if not.":
      "Would you be up for a quick coffee on Thursday? Totally fine if not.",
    "A yes/no reply is enough.": "A quick yes or no reply is plenty.",
    "No need to respond today if you're busy.":
      "No need to reply today if you're flat out.",
    "If this isn't your area, feel free to ignore or redirect me.":
      "If this isn't your area, feel free to skip it or point me to who is.",
    "You don't have to agree with me for me to hear you.":
      "You don't have to agree with me for me to hear you out.",
    "My suggestion is X, but I can see why you might not be there yet.":
      "I'd suggest we pause the change for a week, though I get why you might not be sold on that.",
    "I know your time is tight, so a one-line answer is completely fine.":
      "I know your week is packed, so a one-line reply is completely fine.",
    "If this isn't worth your attention, no issue.":
      "If this isn't a priority right now, no stress at all.",
    "I'd value your quick read, but only if it's easy.":
      "I'd value your quick read, only if it's easy.",
    "That sounded more pushy than I meant.":
      "That sounded pushier than I meant.",
    "I realise I said 'no pressure' but kept pushing. That's on me.":
      "I realise I said 'no pressure' and then kept pushing. That's on me.",
    "My suggestion is X because Y. If that doesn't fit, no issue. We can choose another path.":
      "I'd go with the shorter plan because it saves everyone a weekend. If that doesn't suit, all good, we can try another way.",
    "Could you give me a five-minute read on the first page by Thursday? A one-line answer is enough, and no issue if you're too full.":
      "Could you give me a five-minute read on the first page by Thursday? A one-line answer is enough, and no stress if your week is packed.",
    "I want to explain why I see it this way, but you don't need to agree for me to hear your side.":
      "I want to explain why I see it this way, and you don't need to agree for me to hear your side.",
    "If this isn't worth your attention, no issue. A quick yes/no would still help if easy.":
      "If this isn't a priority right now, no stress. A quick yes or no would still help if easy.",
    "Just circling back once. No pressure if now isn't a good time.":
      "Just checking in once. No pressure if now isn't a good time.",
    "I said no pressure, but I realise I kept selling it. I'll step back.":
      "I said no pressure, then realised I kept selling it. I'll step back.",
    "Let me reset. My view is X, but I'm not trying to corner you.":
      "Let me reset. I'd prefer we wait a week, though I'm not trying to corner you.",
  },
  TC022: {
    "The part I think you're right about is X.":
      "The part I think you're right about is the timing.",
    "Even though I see the decision differently, I think your concern about X is fair.":
      "Even though I see the decision differently, I think your concern about the budget is fair.",
    "That sounded more flattering than I meant. I meant the specific point about X.":
      "That sounded more flattering than I meant. I just meant your point about the roster.",
    "Let me say that less dramatically: your call on X helped.":
      "Let me say that less dramatically: your call on waiting a week helped.",
    "I don't want that to sound transactional. I genuinely appreciated X.":
      "I don't want that to sound transactional. I genuinely appreciated you stepping in there.",
    "I thought your point about X was the deciding factor.":
      "I thought your point about the permit delay was the deciding factor.",
    "Your distinction between X and Y was the useful part for me.":
      "Your distinction between urgent fixes and longer-term ones was the useful part for me.",
    "That sounded more over-the-top than I meant. I just meant your point about X was helpful.":
      "That sounded more over-the-top than I meant. I just meant your point about the timing was helpful.",
    "I may have made that sound bigger than intended. The practical thing is: your read on X was useful.":
      "I may have made that sound bigger than intended. The practical thing is: your read on the budget was useful.",
  },
  TC023: {
    "When you say 'not aligned', where exactly is the mismatch?":
      "When you say 'off track', where exactly is the mismatch?",
    '"Draining how?" (picks up the loaded word)': '"Draining how?"',
    '"Draining how?" Then a pause, then a reflection of what they say.':
      '"Draining how? Sounds like that took a lot out of you."',
  },
  TC024: {
    "Good to see you. Quick one...":
      "Good to see you. Quick question before we start.",
    "Thanks for making time. The thing I wanted to cover is...":
      "Thanks for making time. The thing I wanted to cover is Friday's timeline.",
    "Thanks for making time. The main thing I want to settle is...":
      "Thanks for making time. The main thing I want to settle is Friday's plan.",
    "No pressure if not, but I wanted to check...":
      "No pressure if not, though I wanted to check if Thursday still suits.",
    "I know your time is tight. One specific question...":
      "I know your time is tight. One specific question about the quote.",
    "Thought of you because of your point about X.":
      "Thought of you because of your point about keeping it simple.",
    "Hope your week is going okay. One specific question...":
      "Hope your week is going okay. Could I get your read on Thursday's plan?",
    "Short version: I'm trying to decide between X and Y.":
      "I'm tossing up between starting small next week or waiting until next month.",
    "Picking this back up from the other day...":
      "Picking this back up from the other day, I had one more thought.",
    "Picking this back up from our last chat. Your point about X stuck with me.":
      "Picking this back up from our last chat. Your point about timing stuck with me.",
    "Good to see you. I'll keep this simple. I wanted your read on...":
      "Good to see you. I'll keep this simple. I wanted your read on the roster.",
    "I'm giving too much preamble. Quick version is...":
      "I'm giving too much preamble. Quick version is we need a decision today.",
    "That sounded more apologetic than I meant. The simple ask is...":
      "That sounded more apologetic than I meant. The simple ask is whether Thursday suits.",
    "I realise that came across a bit formal. What I mean is...":
      "I realise that came across a bit formal. What I mean is let's keep this simple.",
  },
  TC025: {
    "'Unfair' is the key word I'm hearing. What part felt unfair?":
      "'Unfair' keeps coming up. What part felt unfair?",
  },
  TC026: {
    "A resourcing issue?": "Short on hands?",
    "The decision criteria?": "Not enough time?",
    "The implementation risk?": "Worried it'll stall?",
    "The dependency?": "Waiting on sign-off?",
    "The constraint?": "The real catch?",
    "Decision rights?": "Not sure who decides?",
    '"Workable?" (curious tone, then a full pause while they explain)':
      "Workable?",
    "Echoes with genuine curiosity, so it invites rather than challenges.":
      "Feels risky?",
    'One mirror, then a reflection of what it revealed: "So the real worry is who owns it."':
      "So the real worry is who owns it.",
    "The decision owner is [name]. We are here to inform it, not to make it.":
      "The decision owner is [Name]. We are here to inform it, not to make it.",
  },
  TC027: {
    "Happy to just listen, but I can also suggest a next step.":
      "Happy to just listen, or I can also suggest a next step.",
    "I have a thought, but I don't want to steamroll what you need right now.":
      "I have a thought, and I don't want to steamroll what you need right now.",
    "Do you want comfort, thinking-it-through, or practical next steps?":
      "Do you just want me on your side, to talk it out, or actual ideas?",
    "I can stay in listening mode, or we can problem-solve together. What would help?":
      "I can just listen, or we can problem-solve together. What would help?",
    "I have a possible path, but I want to check whether you want that now.":
      "I have a possible path, and I want to check whether you want that now.",
    "One possible lens, if welcome, is the cost of doing nothing.":
      "One angle, if useful, is what happens if you leave it as is.",
    "No pressure, but would it help to hear one possible option?":
      "No pressure, would it help to hear one possible option?",
    "Do you want my sensible answer or my supportive-friend answer?":
      "Do you want my honest take or my backup-mate take?",
    "I have a thought, but I don't want to ruin a good vent.":
      "I have a thought, and I don't want to ruin a good vent.",
    "Would a suggestion help, or are we in emotional-support mode?":
      "Want a practical idea, or are we purely having a whinge right now?",
    "One gentle take, if you're open to it...":
      "One quick thought, if you're open to hearing it.",
    "One option, if useful, is to define the single boundary you most want before the conversation.":
      "One option, if useful, is deciding the single line you want to hold before the chat.",
    "The part that seems most actionable is the timing. But you know the dynamics better than I do.":
      "The part that seems easiest to shift is the timing. Though you know the dynamics better than I do.",
    "I can give a concise read if you want it, but I don't want to push advice if you're still processing.":
      "I can give a quick read if you want it, and I don't want to push advice if you're still sorting through it.",
    "Do you want coaching, a recommendation, or just a sounding board first?":
      "Do you want to bounce ideas around, hear a recommendation, or just talk it out first?",
    "No pressure, but would one possible option help?":
      "No pressure, would one possible option help?",
  },
  TC028: {
    "Tell me the bit you keep thinking about.":
      "What's the main bit sticking with you?",
    "No issue if not, but would you be willing to...":
      "No stress if not, though would you be up for looking at this by Friday?",
    "Bottom line first...": "Bottom line first: I'd hold off until Friday.",
    "One decision, then I'll let you go.":
      "Just need one quick call on this, then I'll leave you to it.",
    "The part I see differently is...":
      "The bit I read differently is the timing.",
    "Keeping this short...": "Keeping this quick so I don't clog your inbox.",
    "My short version is...": "Short version from me: I'm happy with plan B.",
    "I mean this warmly, not as pressure.":
      "No rush on this at all, just wanted to flag it.",
    "I'm trying not to overdo the tone: the simple version is...":
      "Sorry, that came out brisker than I meant. Here's the simple version.",
    '"Hey, good to see you." (small pause, relaxed tone)':
      '"Hey, good to see you. How\'s your week been?"',
    '"Yeah, of course. What\'s up?" (full attention, no rush)':
      '"Yeah, of course. What\'s up?"',
    "I see why that's the concern. The part I see differently is...":
      '"I see why that\'s the concern. The bit I read differently is the timing."',
    "Let me think for a second.": "Let me take a second with that.",
    "The honest answer is...": "My honest take is...",
  },
  TC029: {
    "I'll pause there because that's the key trade-off.":
      "That's the main trade-off as I see it. How does it look from your side?",
    "I don't want to over-talk the recommendation.":
      "I'll stop there so you can tell me where the gaps are.",
    "Bottom line: I recommend X.":
      "Bottom line: I'd go with the second option.",
    "I'll keep it brief and pause there.":
      "That's the short version. What's your read?",
    "I'll stop there rather than over-explain.":
      "I'll leave it there for your take.",
    "Sorry, I went quiet because I was thinking, not judging.":
      "Sorry, I went quiet there, just thinking it through.",
    "That pause probably felt more intense than I meant.":
      "Didn't mean to make that quiet feel heavy. Just taking it in.",
    "I was giving that space, but I may have overdone it.":
      "Sorry, I left a big gap there. Didn't mean to put you on the spot.",
    '"My recommendation is option B." [pause] "What concerns would you have?" (then wait for the answer)':
      '"My recommendation is option B. What concerns would you have?"',
    '"That sounds hard." [pause, soft face] Let them keep going before you say anything else.':
      '"That sounds hard. What part hit hardest?"',
    "Treats silence as a normal, comfortable part of the exchange.":
      "That makes sense. Take your time.",
    "That sounds like it stayed with you. [pause] What part is still sitting with you?":
      "That sounds like it stayed with you. What part is still sitting with you?",
    "My recommendation is option B because it reduces risk. I'll pause there. What concerns would you have?":
      "My recommendation is option B because it reduces risk. What concerns would you have?",
    "I can see why that felt unfair. [pause] What part felt most unfair?":
      "I can see why that felt unfair. What part felt most unfair?",
    "Bottom line: I'd choose X. Happy to be challenged.":
      "Bottom line: I'd back the Friday deadline. Happy to hear pushback.",
  },
  TC030: {
    "You mentioned 'alignment'. Alignment around what?":
      "You mentioned 'getting on the same page'. Around which bit?",
    "Echoing the useful phrase and adding one small question":
      "\"You said 'under the pump'. What's driving that?\"",
    "By priority, what should we optimise for?":
      "When you say priority, what matters most: speed, cost, or keeping it simple?",
  },
  TC031: {
    "The main point is...":
      "The main point is we're short on time, not effort.",
    "The simple version is...":
      "The short version is the supplier slipped a week.",
    "One point, then I'll stop.": "Here's the main thing.",
    "Let me slow us both down for a second.": "Let's take these one at a time.",
    "Replying properly rather than quickly. The main point is...":
      "Taking a minute to reply properly. The main issue is the Thursday cut-off.",
    "One beat, the simplest true sentence, then stop and watch how they take it.":
      '"Give me one beat. The main reason was the supplier delay."',
    '"I might be reading this wrong, but the simple version is..." (slow, one point, leaves them room)':
      '"I might be reading this wrong, but the short version is the timeline slipped a week."',
    "Slowing your first sentence, then pausing so the other person can catch up too.":
      '"Let\'s take these one at a time. First thing is the budget."',
  },
  TC033: {
    "So...?": "So what happened?",
    "I hear you.": "I'm with you.",
    "Go on...": "Go on.",
    "One continuer, then stop and watch how they respond before adding another.":
      "I'll stop making the noises and just listen.",
    '"Yeah." Then silence, so the floor stays theirs.':
      "We can stay with this or move on. Your call.",
  },
  TC034: {
    "Is it more X, or more Y?": "Is it more the timing, or the cost?",
    "Is the blocker mainly clarity, or capacity?":
      "Is the hold-up knowing what to do, or finding the hours this week?",
    "Should we ship the smaller version now, or hold for the full one?":
      "Should we launch the simpler version now, or hold for the full one?",
    "Are we aligned on the what, and just sorting the when?":
      "Are we agreed on the plan, and just sorting the timing?",
    "Mainly clarity or capacity?":
      "Mainly knowing what's needed, or finding the time?",
    "Is it more X, or more Y, or something else? Then stop and watch the response.":
      "Is it more the timing, the cost, or something else?",
    "Is it more timing or workload? (only if that framing fits)":
      "Is it more timing or workload, or something different?",
  },
  TC035: {
    "This is a boundary for me.": "I'm not able to take that on this week.",
    "That's the decision I'm making.": "So that's the call I'm going with.",
    "Is the blocker more capacity or unclear priorities?":
      "Is the blocker more workload or unclear priorities?",
    "I don't want to defend that before I understand the impact.":
      "I don't want to make excuses before I hear how it landed.",
    "My concern isn't effort. It's prioritisation.":
      "My concern isn't effort. It's how much we're piling on at once.",
    "That's the constraint.": "That's the real limit we're working with.",
    "Take your time.": "Let me take that in for a sec.",
    "I'm going to sit with that for a moment.": "That sounds rough.",
    "That sounds like an important part.": "I'm not rushing past that.",
    "You don't have to rush this.": "Give me a second before I jump in.",
    "What was that like for you?": "No wonder that knocked you around.",
    "Let's slow this part down.": "Let me hear the rest before I react.",
    "Let me sit with this and come back with a cleaner answer.":
      "Let me think this through and come back with a cleaner answer.",
    "Let me take a second so I answer properly. [pause]":
      "Let me take a second so I answer properly.",
    "I'm sorry. I should have handled that better. [pause] I interrupted before I understood.":
      "I'm sorry. I should have handled that better. I interrupted before I understood.",
    "The concern is capacity. [pause] We can't keep adding work without removing work.":
      "The concern is workload. We can't keep adding work without removing work.",
    "Say the point, soften your gaze, breathe once, then continue only if needed.":
      "The budget stays capped at four thousand.",
    "Let me take a second with that. [pause] My concern is the risk in week two.":
      "Let me take a second with that. My concern is the risk in week two.",
    "I'm sorry. I shouldn't have spoken over you. [pause]":
      "I'm sorry. I shouldn't have spoken over you.",
    "What would need to change for this to feel workable? [pause]":
      "What would need to change for this to feel workable?",
    "I can't take this on tonight. [pause]": "I can't take this on tonight.",
    "That sounds like the lonely part. [pause]":
      "That sounds like the lonely part.",
    "I can move on timeline, but not on scope. [pause]":
      "I can move on timing, but not on scope.",
    "I shouldn't make you guess what I mean. What I mean is...":
      "I shouldn't make you guess what I mean. The short version is we need another week.",
  },
  TC036: {
    "It sounds like the handover is the shared pressure point.":
      "It sounds like the Friday pickup timing is the shared pressure point.",
    "Before we start, I know there can be a lot of admin around this. I'll keep the opening brief.":
      "Before we start, I know there's a bit of paperwork around this. I'll keep the start brief.",
    "I've read the referral, but I'd rather hear what feels most important from your side.":
      "I've read the notes you sent, though I'd rather hear what feels most important from your side.",
    "Before I ask questions, I want to orient to what today is meant to help with.":
      "Before I ask questions, I want to make sure today actually helps with what you need.",
    "Let's start with what made today feel worth booking.":
      "Let's start with what made today worth booking in.",
    "The paperwork gives one version. I want to understand the lived version.":
      "The brief gives one version. I want to hear how it's actually feeling on your end.",
    "We can go at a practical pace. Where would it be easiest to start?":
      "We can keep this practical. Where would it be easiest to start?",
    "Last time we were mainly talking about capacity. Is that still the right starting point?":
      "Last time we were mainly talking about how stretched the week was. Is that still the right starting point?",
    "Context first: I'm writing with the deadline in mind.":
      "Writing with Friday's deadline in mind so you have time to weigh in.",
    "Coming back to the part about scope...":
      "Coming back to what we talked about on the guest list.",
    "I've read the referral, but I'd rather start with what feels most important from your side.":
      "I've read the notes you sent, though I'd rather start with what feels most important from your side.",
    "I want to pick up yesterday while it's still fresh, especially the point where the handover broke down.":
      "I want to pick up yesterday while it's still fresh, especially where the timing went sideways.",
  },
  TC037: {
    "It sounds like we're aligned on the goal, and still working out the how.":
      "It sounds like we agree on the goal, and are still working out the how.",
  },
  TC038: {
    "One thing from earlier...": "Can I jump back to one thing from earlier?",
    "There were two threads there: scope and resourcing. Which matters most?":
      "There were two threads there: the scope and how stretched the week is. Which matters most?",
    "One item got skipped: the handover. Can we return to it?":
      "One item got skipped: who is handling Friday. Can we return to it?",
    "Before we close, can we return to the resourcing point?":
      "Before we close, can we return to the staffing point?",
  },
  TC039: {
    "It sounds like we're aligned on the timeline, even if the budget still needs a look.":
      "It sounds like we agree on the timeline, even if the budget still needs a look.",
    "Think we both want the same thing here: a clean handover.":
      "Think we both want the same thing here: a smooth weekend.",
  },
  TC040: {
    "So the real issue may be trust in the handover, not the deadline.":
      "So the real issue may be feeling left out of the loop, not the deadline.",
  },
  TC041: {
    '"You had more to say about that part. Want to stay with it, or go another direction?" Observation, invitation, and an easy exit.':
      '"You had more to say about that part. Want to stay with it, or go another direction?"',
    'One follow-up about the livelier topic, with room to decline: "...or we can leave it there."':
      "You had more to say about the new team. Want to stay with it, or we can leave it there.",
    'Offer the choice openly: "Stay with this, or is there somewhere more useful to go?"':
      '"Stay with this, or is there somewhere more useful to go?"',
  },
  TC042: {
    "The headline is X.": "The headline is we should wait a week.",
    "Quick answer: X. Want the reasoning?":
      "Quick answer: move it to Friday. Want the reasoning?",
    "My recommendation is X. The reason is Y. For example, Z. So my vote is X.":
      "I'd push the booking a week. The builder isn't free until Monday, and last time we rushed a start we lost three days fixing tiles. So next week is safer.",
    "In short, I'd go with option B: it's cheaper to run, and the March trial proved that out.":
      "In short, I'd go with the second quote: it's cheaper to run, and their March job came in on budget.",
    "My read is we're aligned on scope, just not on timing.":
      "My read is we agree on the plan, just not on timing.",
    "One point for the record: the risk sits in the handover, not the build.":
      "One point for the record: the risk sits in the transition, not the build.",
    "The main point is X. Everything else is just support for it.":
      "The main point is holding off till Friday. Everything else is just support for it.",
    "That was a speech. Short version: I'd go with X.":
      "That was a speech. Short version: I'd go with the second quote.",
    "That came out like a mini-speech. The real point is just X.":
      "That came out like a mini-speech. The real point is keeping Thursday free.",
    "Sorry, I over-explained. Short version: X.":
      "Sorry, I over-explained. Short version: let's wait until Friday.",
    "Uses PREP flexibly, then checks whether the listener is clearer, more heard, or better able to respond.":
      "\"I'd hold the launch a week. Testing is two days behind, and payments failed twice on staging yesterday. Let's move to next Thursday.\"",
    "Structure is invisible. It sounds like a clear person thinking well.":
      '"We should go with the local supplier. They cost five percent more, though last month they delivered in two days when the cheap one took three weeks. Let\'s book them today."',
    "Picks the single example that makes the point land, then returns to it.":
      '"The main snag is onboarding. Half of new sign-ups dropped off on step two last week before seeing the dashboard. Fixing that step comes first."',
    "That came out like a mini-speech: the real point is just X.":
      "That came out like a mini-speech. The real point is pushing the date a week.",
  },
  TC043: {
    "Where we've landed is X. Does that match how you see it?":
      "Where we've landed is pushing the trip to Sunday. Does that match how you see it?",
    "To sum up before we move on...":
      "To sum up before we move on, cost and timing are the two things to settle.",
    "So the real question underneath all this is...":
      "So the real question underneath all this is whether you actually want the extra shift.",
    "So...?": "So what happened next?",
    "Using OARS flexibly, then checking whether the person is clearer, more heard and better able to respond.":
      '"It sounds like the late swap knocked your week sideways, and you\'ve worked hard to keep the team steady. What would help most before Friday?"',
    "Letting reflections carry most of the weight, with questions used sparingly.":
      '"So it wasn\'t just the extra hours, it was feeling left out of the decision. What matters most to you from here?"',
    'Affirming the value behind it: "You clearly care about getting this right for them."':
      '"You clearly care about getting this right for them. What part feels most urgent right now?"',
    "What's pulling you each way? ... So it's the risk, not the role, that's the snag.":
      "What's pulling you each way? Sounds like it's the risk, not the role, that's the snag.",
  },
  TC044: {
    "Bottom line: we should go with X.":
      "Bottom line: we should go with the second quote.",
    "Short version: yes, with one condition.":
      "In short, yes, with one condition.",
    "In a sentence: option B is the safer bet.":
      "In a sentence: Tuesday's option is the safer bet.",
    "My recommendation is X. The main reason is Y. The next step would be Z.":
      "My recommendation is moving the date a week. The main reason is testing isn't ready. The next step is letting the client know today.",
    "The main point is X. Everything else is just support.":
      "The main point is holding the launch till Friday. Everything else is just support.",
    "Uses BLUF flexibly, then checks whether the listener is clearer and better able to respond.":
      '"Short version: we should hold the launch until Thursday because the payment check is still failing. Happy to walk through the details."',
    "Leads with the recommendation and reads whether more or less detail is wanted.":
      '"I\'d pick option B. It saves four hours a week straight away, and we can review it in a fortnight. Want the numbers?"',
    "Stays brief and human. Clear without sounding clipped.":
      "\"I'm sorry to share this plainly: we can't fund the extra shift this month because the roster budget is capped. Let's look at swaps for next week.\"",
    "Status: on track. Risk: the API key expires Tuesday. Next: renew it.":
      "Dinner's booked for seven. Snag: parking's tight on that street. Next: take the train?",
    "Let me lead with the answer: it's X.":
      "Let me lead with the answer: it's a no for this Friday.",
  },
  TC045: {
    "The headline is X. The detail is only there if you want it.":
      "The headline is the deadline moved to Friday. The detail is only there if you want it.",
    "The main thing is X. The rest is only support.":
      "The main thing is the payment screen broke. The rest is only support.",
    "Here's the one thing I'd change. How does that sit with you?":
      "Here's the one thing I'd change. How does that sound to you?",
    "I'll tell you the main point plainly, then we can sit with it.":
      "I'll tell you the main point plainly, then give you a moment.",
    "Using it flexibly, then checking whether the listener is clearer, more heard, or better able to respond.":
      "\"Where's everyone up to on the Friday event? Quick update: the caterer cancelled, so we'll need a backup by tomorrow. How does that affect your group?\"",
    "Telling the one point, then genuinely asking what they make of it.":
      '"Before I weigh in, what have you tried so far? The main catch is our booking window closes Friday. What do you make of that?"',
    "Asking, then letting their answer change your next sentence.":
      '"How much background would help? Main takeaway: costs jumped ten percent. Which bit would you change first?"',
    "How much of this have you used before? The bit that trips people up is X. Want to try it?":
      "How much of this have you used before? The bit that trips people up is the export filter. Want to try it?",
    "What have you been told so far? The main thing is X. What questions does that bring up?":
      "What have you been told so far? The main catch is the upfront fee. What questions does that bring up?",
  },
  TC046: {
    "In short: X. I'll keep the detail for if you want it.":
      "In short, splitting the cost down the middle is cleanest. I'll keep the detail for if you want it.",
    "Here's the one thing worth knowing: X.":
      "Here's the one thing worth knowing: the early train avoids the rush.",
    "The headline is X. Happy to go deeper wherever it's useful.":
      "The headline is starting with a two-week trial. Happy to go deeper wherever it's useful.",
    "If it helps, the approach I'd suggest is X.":
      "If it helps, the approach I'd suggest is pushing the booking to Sunday.",
    "Here's the risk as I see it. How does that sit with you?":
      "Here's the risk as I see it. How does that sound to you?",
    "Uses it flexibly, drops it the moment it stops helping, and checks whether the listener is clearer, more heard, and better able to respond.":
      '"Would one quick tip help? Keep the slide under twenty words so people actually read it. How does that fit your talk?"',
    "Asks, adapts, and lets the closing question genuinely change what happens next.":
      '"What part feels trickiest right now? One option is splitting the booking across two days. Would that work on your end?"',
    "Do we want options or a recommendation? Mine is X. How does that sit?":
      "Do we want options or a recommendation? Mine is holding the launch a week. How does that sit?",
    "Do you want the headline or the detail? ... Here's the one thing. What's your take?":
      "Do you want the headline or the detail? My main note is pacing. What's your take?",
    "Can I offer one thought? ... It's X. ... What do you make of that?":
      "Can I offer one thought? Splitting the lease ends the friction. What do you make of that?",
    "What have you already ruled out? ... Then the option left is X. Worth a try?":
      "What have you already ruled out? Then the option left is asking for Friday off. Worth a try?",
    "What's your understanding so far? ... The key thing is X. ... Does that clear it up?":
      "What's your understanding so far? The key thing is turning off auto-sync first. Does that clear it up?",
    "That came out like a lecture, sorry. The one thing that matters is X.":
      "That came out like a lecture, sorry. The one thing that matters is holding off until Friday.",
  },
  TC047: {
    "Short version: here's what happened and how it turned out.":
      "In short, here's what happened and how it turned out.",
    "The situation was...":
      "The situation was our main supplier pulled out two weeks before launch.",
    "What I had to do was...": "What I had to do was hold the launch date.",
    "So what I did was...":
      "So what I did was call three backup vendors that afternoon.",
    "And the result was...":
      "And the result was we shipped on time and kept the client.",
    "Where this started...":
      "Where this started was a last-minute delivery gap.",
    "The upshot was...":
      "The upshot was the whole run finished ahead of Friday.",
    "In my last role I owned a problem end to end.":
      "In my last role I handled a tricky delivery problem end to end.",
    "The measurable result was...":
      "The measurable result was cutting turnaround by two days.",
    "What I took from that was...":
      "What I took from that was keeping a backup vendor on file.",
    "It mattered to me because...":
      "It mattered to me because the team had worked for months on it.",
    "Uses STAR flexibly, then checks the listener is clearer, more heard and better able to respond.":
      '"Two weeks before launch, our supplier pulled out. I rang three backups that morning, locked one in by noon, and we delivered on Friday."',
    "Spends most of the airtime on action and result, where the value is.":
      '"Once the supplier dropped out, I split the order across two local teams, checked every box myself, and saved the client deadline."',
    "Validates first, then offers structure only if it still helps.":
      '"That sounds stressful. Before I walk through what worked for us last time, how are you feeling about Friday?"',
  },
  TC048: {
    "Short version: the setup, the catch, then my answer.":
      "Here's the setup, the catch, and my recommendation.",
    "Where we are: [situation]. What's changed: [complication]. The question this raises: [question]. My recommendation: [answer].":
      "The site is ready, though the plumber pushed to Monday. So do we hold paint? I'd hold paint till Tuesday.",
    "So the decision in front of us is whether we [do X].":
      "So the decision in front of us is whether we push the trip to Sunday.",
    "My answer is [X]. Happy to walk back through the reasoning if it helps.":
      "My answer is pushing to Sunday. Happy to walk back through the reasoning if it helps.",
    "The one thing I need from you is a yes or no on [X].":
      "The one thing I need from you is a yes or no on starting at six.",
    "Let me skip the background. The question is X, and my answer is Y.":
      "Let me skip the background. The question is whether we hold the date, and my answer is yes.",
    "Let me get to the point: we need to decide X.":
      "Let me get to the point: we need to decide whether to pause new work.",
    "Using SCQA flexibly, then checking whether the listener is clearer, more heard, or better able to respond.":
      '"Our bookings grew fast this year, though double-ups jumped twenty percent last month. How do we cut errors without hiring? Put one person on final sign-off."',
    "Here's where we are, here's the snag, here's the call, here's what I'd do.":
      "Here's where we are, here's the snag, here's the call, here's what I'd do.",
    "Background: ... / What's changed: ... / Decision needed: ... / My recommendation: ...":
      "Background: venue booked. What changed: hours cut. Decision: start at six. Recommendation: move start to six.",
  },
  TC049: {
    "Context: where we were. Action: what we changed. Result: what shifted. Learning: what we'll carry forward.":
      "Here's where we started, what we changed, what shifted, and what we'll carry forward.",
    "The main point is X. The rest is only support.":
      "The main point is agreeing scope up front. The rest is only support.",
    "The result was Y, and here's why.":
      "The result was shipping on time, and here's why.",
    "Short version: I did X, it worked, and next time I'd do Y.":
      "I trimmed the list, it worked, and next time I'd trim earlier.",
    "Moves through it so lightly it just sounds like clear thinking.":
      '"Our Friday rush fell behind when two orders clashed. I paused intake for ten minutes and paired new staff with seniors. Since then, I check overlaps at noon."',
    "Names the learning and what it changes next time.":
      '"We missed the Tuesday handover because nobody owned the checklist. Now one person signs it at four, which keeps the whole crew clear."',
    "Drops the frame and checks what the listener actually needs.":
      '"Actually, skip the background for a sec. What\'s the bit you need answered first?"',
    "Context: ... Action: ... Result: ... Learning: ...":
      "The launch slipped, so I cut two extras, we shipped Friday, and now we lock must-haves early.",
  },
  TC050: {
    'No rush on the "now what". We can sit with the meaning first.':
      'No rush on the "now what". We can stay with what it means first.',
    "The finding is X. The implication is Y. The recommendation is Z.":
      "The finding is setup drops off. The implication is losing half our sign-ups. The recommendation is fixing onboarding first.",
    "So the next small step is...":
      "So the next small step is testing the new form today.",
    "One concrete action from this: ...":
      "One concrete action from this: I'll call the supplier before noon.",
    "The main point is X. The rest is only support.":
      "The main point is fixing onboarding first. The rest is only support.",
    "What happened: ... Why it matters: ... Next step: ...":
      "What happened: sign-ups held steady. Why it matters: onboarding is leaking half. Next step: fix step one this week.",
    "Uses it flexibly, then checks whether the listener is clearer, more heard, or better able to respond.":
      "\"We lost half our sign-ups on step two this week. At this rate we'll miss our monthly target, so let's simplify that screen tomorrow. Does that match what you're seeing?\"",
    "Lets the meaning lead, so the next step feels obvious rather than imposed.":
      "\"Three calls came back with the same complaint about late invoices. That means clients think we're disorganised, so I'll reset the Thursday reminder today.\"",
    "Sounds like a clear-thinking person, not someone running a template.":
      '"Our delivery time slipped by two days, which puts Friday\'s job at risk. Can we book the backup van now?"',
  },
  TC051: {
    "So the main thing is X. Have I got that right?":
      "So the main thing is timing. Have I got that right?",
    "Let me make sure I've got it: the key point is X.":
      "Let me make sure I've got it: the key point is getting Friday sorted.",
    "So, if I heard you right...":
      "So if I heard you right, the cost is the main snag.",
    "The heart of it seems to be X. What's the next question?":
      "The heart of it seems to be feeling left out. What's the next question?",
    "Quick check: is X the bit that really counts?":
      "Quick check: is Friday's deadline the bit that really counts?",
    "Let me summarise where we've landed: we're aligned on the timeline, and you want to revisit the budget.":
      "Let me summarise where we've landed: we're agreed on the timeline, and you want to revisit the budget.",
    "So the decision on the table is X. Have I framed that fairly?":
      "So the decision on the table is whether to move the date. Have I framed that fairly?",
    "Here's what I'm hearing as the priority. Tell me if I've missed anything.":
      "Sounds like this is the main priority. Tell me if I've missed anything.",
    "To keep this useful: the core issue is X, and the rest is context.":
      "To keep this useful: the core issue is the handover gap, and the rest is context.",
    "Summarising for the notes: X is agreed, Y is still open.":
      "Summarising for the notes: Thursday is locked in, and catering is still open.",
    "The main point is X. Everything else is support.":
      "The main point is holding Friday's deadline. Everything else is support.",
    "The key point seems to be X. What would be useful to explore next?":
      "The key point seems to be reliability. What would be useful to explore next?",
    "So what I'm taking from that is X. Is that the crux?":
      "So what I'm taking from that is timing is the sticking point. Is that the crux?",
    "If I'm honest, the real question underneath this is X.":
      "If I'm honest, the real question underneath this is whether you still want the role.",
    "Let me name it plainly: X. What do you want to do about it?":
      "Let me name it plainly: the workload is too heavy. What do you want to do about it?",
    "So the choice is between X and Y. Which one pulls at you more?":
      "So the choice is between staying put and taking the new shift. Which one pulls at you more?",
    "Let me sit with what you said before I say anything back.":
      "Let me take a beat with what you said before I say anything back.",
    "Using RASA flexibly, then checking whether the person is clearer, more heard, or better able to respond.":
      '"Thanks for flagging that so early. From what you said, the main snag is the roster swap at short notice. How should we handle late shifts from here?"',
    "Noticing when a different move is needed and adapting without defending the structure.":
      '"I get why that landed badly. The core worry sounds like fairness on weekends. What would feel balanced next month?"',
    'Receiving, appreciating and summarising so accurately that they say "exactly".':
      '"Appreciate you being straight with me. So it\'s less about the cost and more about getting a heads-up before things move. Have I got that right?"',
    "So we're aligned on the timeline. The open question is budget. What do we want to decide today?":
      "So we're agreed on the timeline. The open question is budget. What do we want to decide today?",
    "I hear you. I get why it matters. The core seems to be X. What would help now?":
      "I hear you. I get why it matters. The core seems to be trust. What would help now?",
    "So the sticking point is X. What options have you already considered?":
      "So the sticking point is the roster change. What options have you already considered?",
  },
  TC052: {
    "In situation X, I noticed behaviour Y. The impact was Z.":
      "In yesterday's review, the numbers came in late, and we missed the print slot.",
    "Short version: the timing was the issue, not the idea.":
      "In short, the timing was the issue, not the idea.",
    "Using SBI flexibly, then checking whether the listener is clearer, more heard, and better able to respond.":
      "\"In this morning's handover, the invoice total wasn't checked, so we sent the client the wrong figure. What got in the way?\"",
    'Naming behaviour and impact together: "the figures weren\'t checked, so we sent the wrong total".':
      "\"At Tuesday's catch-up, the figures weren't checked, so we had to rerun the invoice before noon.\"",
    "Naming the impact, then pausing to let them respond before you fill the silence.":
      '"When yesterday\'s draft went out without a read-through, the client spotted three errors and questioned our numbers."',
  },
  TC053: {
    "When the meeting ran twenty minutes over...":
      "When the meeting ran twenty minutes over, I couldn't get back for school pickup on time.",
    "The last three replies came back after midnight...":
      "The last three replies came back after midnight, so I went into the morning guessing.",
    "I noticed the report went out without my name on it...":
      "I noticed the report went out without my name on it.",
    "Twice this week the plan changed after we'd agreed it...":
      "Twice this week the plan changed after we'd agreed it.",
    "When you said \"we'll see\" and then it didn't happen...":
      "When we left it at maybe and Tuesday passed, I wasn't sure where we stood.",
    "Not urgent, but I'd like ten minutes to talk through how the handover went.":
      "Not urgent, but I'd like ten minutes to talk through how the shift change went.",
    "Short version: I felt out of the loop on the change. Can we reset how we flag these?":
      "I felt out of the loop on the change. Can we reset how we flag these?",
    "Moves through the steps invisibly, then checks whether the other person feels clearer and more heard.":
      '"Twice this week the roster changed after five, and I felt stretched trying to cover pickup. Could you let me know by three if it shifts?"',
    "Names the fact so cleanly the other person nods before you've even reached the feeling.":
      "\"Monday's delivery arrived three hours after the window we agreed, and I'd like a quick text if traffic runs late.\"",
    "Makes a request the other person can genuinely say no to, and means it.":
      '"Could you look at the first page before four today, or let me know if your plate is full?"',
    "What happened / how it left me / what I need / the ask: one line each.":
      "Monday's roster shifted late, which threw my planning. I need a day's notice. Could you text by five next time?",
    "That landed badly and I get why. Here's what I actually meant...":
      "That landed badly and I get why. Here's what I actually meant: I wanted us both clear before Friday.",
    "That sounded scripted. Plainly: I was upset, and I'd like X.":
      "That sounded scripted. Plainly, I was upset, and I'd like a heads-up by five.",
    "Let me back up. What actually happened was...":
      "Let me back up. What actually happened was the roster moved after we agreed it.",
  },
  TC054: {
    "I've had a version of that new-city recalibration. What has been the easiest part so far?":
      "Oh, I've been through that same new-city fog. What's been the easiest part so far?",
    "We're probably facing the same constraint: unclear priorities.":
      "We're probably facing the same snag: too many competing jobs at once.",
    "I think we're aligned on the underlying goal: reduce rework.":
      "I think we want the same thing here: not doing the work twice.",
    "Same concern on my side. I want the output clear without slowing the team down.":
      "Same worry on my side. I want this clear without slowing everyone down.",
    "We may have different roles, but the pressure point looks similar.":
      "We may have different roles, though the pinch point looks similar.",
    "Same constraint here: too many priority labels. What would make the next step clearer for you?":
      "Same issue here: everything marked urgent at once. What would make the next step clearer for you?",
    "Same concern here: unclear ownership.":
      "Same concern here: nobody knows who's picking this up.",
    "I'm aligned on keeping this simple and visible.":
      "I'm with you on keeping this simple and easy to check.",
    "Same preference here: clear, simple, no hidden steps. I suggest we list the owner and the deadline.":
      "Same preference here: clear, simple, no hidden steps. Let's list who's doing what and by when.",
    "I'm aligned on the goal. The open question for me is the timing.":
      "I'm on the same page about the goal. The open question for me is the timing.",
    "We disagree on the route, but I think we share the concern about avoiding rework.":
      "We disagree on the route, though I think we both want to avoid redoing this twice.",
    "Let me not overclaim it: the part I recognise is the moving brief.":
      "Let me not overclaim it: the part I recognise is the goalposts shifting.",
    "We don't agree on the method, but I think we share the concern about avoiding rework. Can we anchor there?":
      "We don't agree on the method, though I think we both want to avoid redoing this twice. Can we start there?",
  },
  TC056: {
    "More energy on [topic]?": "More energy on the move?",
    "Is [topic] the more interesting thread here?":
      "Is the new place the more interesting thread here?",
    "Stay with [topic], or keep moving?":
      "Stay with the weekend plan, or keep moving?",
    "More detail showed up around [topic]. Stay there, or move on?":
      "More detail showed up around the renovation. Stay there, or move on?",
    "You seemed more animated when you mentioned [topic]. Want to stay there for a bit?":
      "You seemed more animated when you mentioned the road trip. Want to stay there for a bit?",
    "You sounded a little brighter on the [topic] part. Want to talk about that, or is work the main thing?":
      "You sounded a little brighter on the pottery class part. Want to talk about that, or is work the main thing?",
    "I noticed you smiled when [topic] came up. Is that a better thread?":
      "I noticed you smiled when your sister's visit came up. Is that a better thread?",
    "We can keep going here, or go back to [topic] if that's more interesting.":
      "We can keep going here, or go back to the garden project if that's more fun.",
    "The [topic] part seems to have more substance. Should we focus there?":
      "The training part seems to have more substance. Should we focus there?",
    "You gave more detail on [topic]. Is that where the real issue is?":
      "You gave more detail on the roster. Is that where the real issue is?",
    "I'm hearing more energy around [topic] than [topic B]. Which should we prioritise?":
      "You lit up more around client support than the rollout date. Which should we prioritise?",
    "Would it be useful to pause on [topic], or keep the agenda moving?":
      "Would it be useful to pause on the budget, or keep the agenda moving?",
    "The [topic] thread seems to have more signal than the timeline. Should we spend five minutes there?":
      "The onboarding thread seems to have more signal than the timeline. Should we spend five minutes there?",
    "Implementation risk seems to be the more important thread. Should we cover that before budget?":
      "The rollout snag seems to be the more important thread. Should we cover that before budget?",
    "We can stay with [topic], or I can answer the original question directly. Which is more useful?":
      "We can stay with the venue choice, or I can answer the original question directly. Which is more useful?",
    "Should we spend two minutes on [topic], or keep moving?":
      "Should we spend two minutes on the staffing plan, or keep moving?",
    "Is [topic] the part that needs attention, or is it just context?":
      "Is the timing gap the part that needs attention, or is it just context?",
    "We can park [topic] and follow [topic B] for five minutes. Your call.":
      "We can park the catering and follow the guest list for five minutes. Your call.",
    "Your last reply had a lot more detail around [topic]. Want to say more about that?":
      "Your last reply had a lot more detail around the new house. Want to say more about that?",
    "Seems like [topic] may be the more useful thread. I can follow that if you want.":
      "Seems like the trip dates may be the more useful thread. I can follow that if you want.",
    "You came back to [topic] twice. Worth a proper thread?":
      "You came back to the cafe idea twice. Worth a proper chat?",
    "Happy to stay on [topic] or answer the original question. Whichever helps.":
      "Happy to stay on the weekend plan or answer the original question. Whichever helps.",
    "I don't want to overread this. Is [topic] the key issue, or should I stay with the original point?":
      "I don't want to overread this. Is the job change the key issue, or should I stay with the original point?",
    "Only if useful: should we spend two minutes on [topic]?":
      "Only if useful: should we spend two minutes on the team shift?",
    "No need to go into it if it's private. I noticed [topic] might matter, so I wanted to check.":
      "No need to go into it if it's private. I noticed your mum's move might matter, so I wanted to check.",
    "Only if useful. We can skip this. Is [topic] worth a couple of minutes?":
      "Only if useful, we can skip this. Is the training side worth a couple of minutes?",
  },
  TC057: {
    "We're on the same side of wanting a clean handoff.":
      "We're on the same side of wanting this change to go smoothly.",
    "Our shared standard is a decision people can actually execute.":
      "Our shared standard is a decision people can actually follow through on.",
    "We both want a version that survives contact with real users.":
      "We both want a version that holds up in the real world.",
    "Same brief on my end: something the team can ship without rework.":
      "Same brief on my end: something the team can ship without double-handling.",
    "Same goal on my end: clear next steps and no surprise rework.":
      "Same goal on my end: clear next steps and no avoidable double-up.",
    "I read us as aligned on the problem, split on the fix.":
      "I read us as seeing the same problem, split on the fix.",
    "We both want this to land well with your stakeholders. My concern is the handoff risk.":
      "We both want this to land well with the wider group. My concern is the timing gap.",
    "I think we're aligned on the problem and split on the fix.":
      "I think we agree on the problem and are split on the fix.",
    "That label might not fit for you. The concrete point is [X].":
      "That label might not fit for you. The concrete point is keeping Friday's launch steady.",
    'I used "we" too broadly. I\'ll speak for myself: I care about [X].':
      'I used "we" too broadly. I\'ll speak for myself: I care about keeping the timeline realistic.',
  },
  TC058: {
    "I hear a need for a cleaner handoff. Is that close?":
      "I hear a need for a clearer heads-up. Is that close?",
  },
  TC061: {
    "I might be hearing something underneath the words there.":
      "Sounds like there might be something underneath the words there.",
    "I'm hearing this as more one thing than another. Can I check?":
      "Sounds like this is more one thing than another. Can I check?",
    "I'm hearing some guarded hope there.": "You sound quietly hopeful there.",
    "I'm hearing some caution around the timeline.":
      "You sound a bit cautious around the timeline.",
    "I'm hearing some fatigue behind the update.":
      "You sound pretty worn out behind that update.",
    "I'm hearing a reluctant yes. I don't want to treat that as full agreement if there's a concern underneath.":
      "That sounded like a reluctant yes. I don't want to treat that as full agreement if there's a concern underneath.",
    "The tone I'm hearing in your message is tense. Am I reading it right?":
      "Your message came across a bit tense. Am I reading it right?",
    "Short version: are we frustrated, or just clarifying?":
      "Are we frustrated here, or just trying to sort out the details?",
    "I'm hearing urgency, but not panic. Is that the right read?":
      "Sounds like urgency, not panic. Is that the right read?",
    "I might be hearing that this landed as dismissive. If that's right, I want to understand it before I respond.":
      "It sounded like that landed as dismissive. If that's right, I want to understand it before I respond.",
    "I'm hearing frustration around how it was handled, not just the decision itself.":
      "Sounds like you're frustrated around how it was handled, not just the decision itself.",
    "I might be hearing some frustration around how the decision was handled, not just the decision itself. Is that close?":
      "It sounds like there's some frustration around how the decision was handled, not just the decision itself. Is that close?",
    "I'm hearing that this may have landed as dismissive. If that's right, I want to understand it before I respond.":
      "It sounded like that landed as dismissive. If that's right, I want to understand it before I respond.",
  },
  TC063: {
    "You're closest to the handoff. What's the practical snag I may miss?":
      "You're closest to the daily work. What's the practical snag I might miss?",
  },
  TC064: {
    "Before I assume, is the issue the system itself, the handoff, or the decision rights around it?":
      '"Before I assume, is the issue the booking tool itself, how tasks get passed on, or who signs off?"',
  },
  TC065: {
    "Let me bookmark that.": "Hold that thought, I want to come back to it.",
    "Bookmarking that so we don't lose it.":
      "Let's park that for a minute so we don't lose it.",
    "Hold that thought. I want to come back to it.":
      "Good point, I'll come right back to it.",
    "One to save for later, not to drop.":
      "One to save for a minute, not to drop.",
    "I want to bookmark that story about your sister. It sounds like there's a lot there. Finish this part first.":
      "Hold that thought about your sister, it sounds like there's a lot there. Finish this part first.",
    "Let's bookmark the resourcing issue and return to it before we close the agenda.":
      "Let's park the budget question for five minutes and come back to it before we close the agenda.",
    "I'm capturing that as a bookmark: customer training. We'll return after the current decision.":
      "I'm jotting down customer training so we definitely return to it after this decision.",
    "Bookmarking the testing risk. It may affect launch confidence. Let's finish scope, then return before we decide.":
      "Hold that testing risk, it may affect launch confidence. Let's finish scope, then return before we decide.",
    "Good point. I'm noting it under a separate heading so it gets a proper slot, not a rushed one.":
      "Good point. I'm writing it under a separate heading so it gets a proper slot, not a rushed one.",
    "Two threads here. Timeline and staffing. Let's finish timeline, then return to staffing as the decision check.":
      "Two threads here, timeline and staffing. Let's finish timeline, then return to staffing as the decision check.",
    "I've captured that under customer training so it's visible to everyone, not just held in my head.":
      "I've put customer training up on the notes so it's visible to everyone, not just held in my head.",
    "I want to bookmark the staffing concern because it may affect the whole plan. After the timeline, let's return to it before we decide.":
      '"Hold that thought on the staffing concern, it may affect the whole plan. After the timeline, let\'s return to it before we decide."',
    "I want to bookmark that because it matters. Let's come back after this part.":
      "Let's hold that point because it matters. Let's come back right after this part.",
    "Bookmarking the budget concern because it may change the decision. For now, keep going with what happened next.":
      "Let's park the budget concern for a moment because it may change the call. For now, keep going with what happened next.",
    "I'm hearing two threads. Can we finish this one, then take that one as the next item?":
      "Two threads came up there. Can we finish this one, then take that one as the next item?",
    "Bookmarking this thread: the handoff risk is separate from the design question. I'll respond to it below.":
      "Parking this point separately: the rollout timing is distinct from the design question, so I'll answer it below.",
    "Bookmark: vendor approval is a separate blocker. I'll answer the design question first, then address it under a new heading.":
      "Quick note: vendor approval is a separate blocker. I'll answer the design question first, then cover it under a new heading.",
    "Bookmarking your overload point here so it doesn't get buried. Timeline first, then overload in a separate paragraph.":
      "Flagging your workload point here so it doesn't get buried. Timeline first, then workload in a separate paragraph.",
    "Parking this for the next pass: the onboarding risk is separate from the launch-date decision.":
      "Saving this for the next message: the onboarding snag is separate from the launch-date call.",
    "I don't want to lose the safety concern. I'm bookmarking it now, and I want us to address it before any decision.":
      "I don't want to lose the safety concern. Let's hold it clearly and address it before any decision.",
    "I want to bookmark the older pattern. It matters. Can we finish what happened today first, then come back to it?":
      "I want to hold onto that older pattern because it matters. Can we finish what happened today first, then come back to it?",
    "I hear the resentment. I'm saving it deliberately so we handle it fully, not in passing.":
      "I hear the frustration. I'm holding that deliberately so we handle it fully, not in passing.",
    "I realise I bookmarked that and didn't come back. Let me return to it now.":
      "I realise I parked that and didn't come back. Let me return to it now.",
    "I bookmarked your point earlier and missed the return. Let me pick it up now.":
      "I parked your point earlier and missed the return. Let me pick it up now.",
    "We have three saved threads. Let's choose which one matters most before we add any more.":
      "We have three parked threads. Let's choose which one matters most before we add any more.",
    "Earlier I bookmarked the staffing risk. Can we return to it now?":
      "Earlier I asked to hold the staffing risk. Can we return to it now?",
    "Bookmarking your overload point here so it doesn't get buried. Timeline first, then overload in its own paragraph.":
      '"Flagging your workload point here so it doesn\'t get buried. Timeline first, then workload in its own paragraph."',
    'Return within the window you promised, unprompted: "Earlier I bookmarked staffing. Let\'s take it now."':
      'Return within the window you promised, unprompted: "Earlier we parked staffing. Let\'s take it now."',
    "I want to bookmark the family part because it sounds important. Finish the travel story, then I want to ask about it.":
      "Hold that thought on the family part because it sounds important. Finish the travel story, then I want to ask about it.",
    "Bookmarking testing risk. It may affect launch confidence. Let's finish scope, then return before we decide.":
      "Let's hold that testing risk because it affects launch confidence. Finish scope first, then return before we decide.",
    "I want to bookmark the autonomy piece. It may be the deeper theme. Keep going with the current example first.":
      "Let's pin that autonomy piece because it sounds like the deeper theme. Keep going with the current example first.",
    "I'm capturing that as a bookmark under customer training. We'll return after this decision.":
      "I've put customer training up on the notes so we come back to it right after this decision.",
    "I bookmarked that and didn't come back. Let me return to it now.":
      "I parked that and didn't come back. Let me return to it now.",
  },
  TC066: {
    "Brief, informative, friendly, and firm: one civil line, one fact, one clear next step.":
      "Thanks for flagging that. The invoice went out on Tuesday at 2 pm, and I'll resend the receipt now so it's handy.",
    "I added more detail than was needed. The practical point is ___, and I'll keep this thread focused there.":
      "I added more detail than was needed. The practical point is Friday's pickup time, and I'll keep this thread focused there.",
    "Let me restate that more calmly: ___.":
      "Let me restate that more calmly: the handover stays at 5 pm on Friday.",
    "My aim is clarity, not criticism. The agreed action is ___.":
      "My aim is clarity, not criticism. The agreed action is to send the final numbers by Thursday.",
    "I'm going to step back from the personal claims and return to the practical issue: ___.":
      "I'm going to step back from the personal claims and return to the practical issue: the revised date is Thursday at 4 pm.",
    "I won't debate motives by message. The next logistical step is ___.":
      "I won't debate motives by message. The next logistical step is confirming the pickup time by noon.",
  },
  TC067: {
    '"Could I ask your advice on the opening line of this client email? You know this client well, and a quick instinct is enough." Specific scope, real relevance, low effort and an easy out.':
      '"Could I ask your advice on the opening line of this client email? You know this client well, and a quick instinct is enough."',
    "\"What's one factor you'd weigh before deciding?\" Asks for judgement without outsourcing the decision.":
      "\"What's one factor you'd weigh before deciding?\"",
    '"You have a good read on this audience. What tone would you avoid in the first paragraph?" Specific, respectful and answerable.':
      '"You have a good read on this audience. What tone would you avoid in the first paragraph?"',
    "I asked for your view and I appreciate it. I'll sit with it before reacting.":
      "I asked for your view and I appreciate it. I'll think it over before reacting.",
  },
  TC068: {
    "Could you point me to the right owner?":
      "Could you point me to the person handling this?",
    "Could we spend ten minutes deciding the next owner and the due date?":
      "Could we spend ten minutes deciding who is doing what and by when?",
    "Could you send me the three blockers by noon, with an owner for each?":
      "Could you send me the three blockers by noon, with who's handling each?",
    "Only if you have the capacity. Otherwise ignore this.":
      "Only if you've got room this week. Otherwise ignore this.",
    "Could you send me the three blockers by noon, with an owner for each? If noon is unrealistic, tell me the earliest time.":
      "Could you send me the three blockers by noon, with who's handling each? If noon is unrealistic, tell me the earliest time.",
  },
  TC069: {
    "Is this a scope worry, a resourcing worry, or confidence in delivery?":
      "Is this a scope worry, a workload worry, or confidence in delivery?",
    "When you say this isn't workable, is the blocker scope, timing, or resourcing?":
      "When you say this isn't workable, is the blocker scope, timing, or workload?",
    '"What part of that\'s the main concern?" This focuses on the issue rather than the person.':
      "What part of that's the main concern?",
    '"Is the concern the risk itself, or the confidence that we can manage it?" This separates concern types before solving.':
      "Is the concern the risk itself, or the confidence that we can manage it?",
    '"Fair question. What would you need to know before this felt safe enough to consider?" This clarifies their decision criteria.':
      "Fair question. What would you need to know before this felt safe enough to consider?",
    '"Is your concern the evidence, the rollout risk, or trust in the source?" This diagnoses before proving.':
      "Is your concern the evidence, the rollout risk, or trust in the source?",
  },
  TC070: {
    "Given the unclear handoff, it makes sense the team felt exposed.":
      "With how messy that changeover was, no wonder the team felt exposed.",
    "That concern is understandable in a process where expectations kept changing.":
      "That concern makes complete sense when expectations kept shifting.",
    "A strong reaction here is not automatically overreaction. The conditions created real pressure.":
      "A strong reaction here isn't overreacting. The conditions created real pressure.",
    "It makes sense that trust would be dented after repeated scope changes.":
      "No wonder trust took a hit after three scope changes in a week.",
    "Given the repeated changes, it makes sense people are frustrated.":
      "With the constant changes, it makes sense people are frustrated.",
    "A strong reaction is understandable under that much ambiguity.":
      "Anyone would be frustrated under that much ambiguity.",
    '"Given how sudden the change was, it makes sense you feel thrown. That doesn\'t make the change okay. It just means your reaction has a reason." Specific, respectful, and careful not to normalise the problem.':
      '"Given how sudden the change was, it makes sense you feel thrown. That doesn\'t make the change okay. It just means your reaction has a reason."',
    '"Given the repeated scope changes, it makes sense trust took a hit. That doesn\'t make the churn acceptable. It means the reaction has a reason." Anchored, and it keeps the problem in view.':
      '"Given the repeated scope changes, it makes sense trust took a hit. That doesn\'t make the churn acceptable. It means the reaction has a reason."',
  },
  TC071: {
    "Coming back to your earlier point about the handover. What was the main concern?":
      "Coming back to your earlier point about the quote delay. What was the main concern?",
    "The open question before the tangent was whether the handover owner is clear.":
      "The open question before the tangent was whether Friday's deadline still holds.",
    "We lost audio after 'the main blocker is...'. What was the blocker?":
      "We lost audio right after you started naming the main blocker. What was the blocker?",
    "I want to make sure we don't lose Priya's point. Priya, you were on the dependency issue.":
      "I want to make sure we don't lose Priya's point. Priya, you were on the roster issue.",
  },
  TC072: {
    "If you have capacity, one quick reaction by tomorrow would help. If your week's full, no need. I can move with what I have.":
      "If you've got the energy, one quick reaction by tomorrow would help. If your week's full, no need. I can move with what I have.",
  },
  TC073: {
    "I'm hearing some hesitation. What's the main thing that doesn't work for you?":
      "Sounds like there's some hesitation. What's the main thing that doesn't work for you?",
    "That resistance is useful information. What's it pointing to?":
      "That pushback is useful. What's it pointing to?",
    "What's the resistance telling us?": "What's the hesitation telling us?",
    "I'm hearing resistance, which usually means we're missing a constraint. What constraint should we put on the table?":
      "Sounds like something doesn't quite sit right, which usually means we're missing a constraint. What should we put on the table?",
    "The action isn't moving, which may be useful information. What's making it hard to commit?":
      "The action isn't moving, which may be useful. What's making it hard to commit?",
    "Useful signal. Is the concern budget, value, timing, or internal approval?":
      "Fair enough. Is the concern budget, value, timing, or getting sign-off?",
    "I'm hearing some hesitation, and I don't want to push past it. What's the resistance telling us about the plan?":
      "\"Sounds like there's some hesitation, and I don't want to push past it. What's the snag with the plan?\"",
    "I'm hearing timing resistance. What's the blocker?":
      "Sounds like the timing feels tight. What's the main blocker?",
    "I think this may be landing as blame. What are you hearing me say?":
      "I think this may be landing as blame. What did you hear me say?",
  },
  TC074: {
    "Two-line version: this happens, I need that, or I'll do this.":
      "In short, when the brief shifts mid-week, I need it in writing, or I'll pause the build.",
    "That was too much at once. One-line version: when this happens, I need that, or I'll do this.":
      "That was a mouthful. Plainly, when plans change last-minute, I need a quick text, or I'll make other plans.",
    '"I want to keep helping, and I also need the scope stable. When it changes after I start, I lose time and quality drops. Please confirm the scope before I begin. If it changes, I\'ll pause and send a new estimate before continuing." Warmth, specificity, request and boundary held together.':
      '"I want to keep helping, and I also need the scope stable. When it changes after I start, I lose time and quality drops. Please confirm the scope before I begin. If it changes, I\'ll pause and send a new estimate before continuing."',
    "Naming one pattern, one impact, one request and one respectful next step, then pausing for their response.":
      '"Twice this week the brief shifted on Thursday afternoon, which left me working till ten. Please lock changes by Wednesday, or I\'ll move delivery to Tuesday."',
    "When I get multiple urgent messages without context, I can't triage. Please include the deadline and decision needed. If not, I'll respond in the normal queue.":
      "When I get multiple urgent messages without context, I can't tell what's actually urgent. Please include the deadline and decision needed. If not, I'll respond in the normal queue.",
    "That was too much at once. One-sentence version: when this happens, I need that, or I'll do this.":
      "That was a mouthful. Plainly, when plans change last-minute, I need a quick text, or I'll make other plans.",
  },
  TC075: {
    "You kept showing up for it, even when it wasn't giving much back.":
      "You kept turning up for it, even when it wasn't giving much back.",
    "You've kept showing up for this even when it has been draining. I don't want to skip over that.":
      "You've kept turning up for this even when it has been draining. I don't want to skip over that.",
    "You've kept showing up for this even though it has been draining.":
      "You've kept turning up for this even though it has been draining.",
  },
  TC076: {
    "It sounds like we're aligned on the timeline. Can I check one thing on scope?":
      "It sounds like we're on the same page on the timeline. Can I check one thing on scope?",
    "You don't have to answer all that. The only thing I really need to understand is...":
      "You don't have to answer all that. The only thing I really need to know is whether Thursday still works.",
  },
  TC077: {
    "I want to separate those: I agree with X, not with Y.":
      "I want to separate those: I agree the deadline matters, not that we skip the check.",
    "Let me restart: I agree that X matters. I just don't think Y follows from it.":
      "Let me restart: I agree that getting this out fast matters. I just don't think cutting the check is the safest way.",
  },
  TC078: {
    "Quick callback to X. What did you mean by that?":
      "Quick jump back to the house move. What's making it feel rushed?",
    "Can I come back to X for a second?":
      "Can I come back to the timing point for a second?",
    "Small thing, you mentioned X earlier.":
      "Small thing, you mentioned the lease renewal earlier.",
    "Before I forget, can we loop back to X?":
      "Before I forget, can we loop back to the Friday deadline?",
    "Looping back to X. What was behind it?":
      "Jumping back to that quote. What was behind it?",
    "Going back to X for a moment.":
      "Going back to the venue idea for a moment.",
    "One quick return: you said X.":
      "One quick return: you said the group felt flat.",
    "You flagged X a few messages ago. Still worth a proper answer?":
      "You flagged the catering cost a few messages ago. Still worth a proper answer?",
    "Only if you want to. Can we return to X for a moment?":
      "Only if you want to. Can we return to the weekend clash for a moment?",
    "We can leave this alone, but I noticed X came up earlier. Is that still part of the picture?":
      "We can leave this alone, though I noticed the commute came up earlier. Is that still part of the picture?",
    "Let me put that more lightly: is X still relevant, or should we leave it?":
      "Let me put that more lightly: is that point still relevant, or should we leave it?",
    "Tell me if this isn't useful, but I didn't want to ignore what you said about X.":
      "Tell me if this isn't useful, though I didn't want to ignore what you said about feeling sidelined.",
    "I want to be careful here. You mentioned X earlier. Is it useful to return to that, or should we stay with the current issue?":
      "I want to be careful here. You mentioned feeling rushed earlier. Is it useful to return to that, or should we stay with the current issue?",
    "There was one thread I don't want to ignore, but only if it's okay to revisit. You said X.":
      "There was one thread I don't want to ignore, only if it's okay to revisit. You said the wrap-up felt messy.",
    "Quick callback to X. Does that change the next step, or should we stay with the plan?":
      "Quick jump back to the budget cap. Does that change the next step, or should we stay with the plan?",
    '"Can I go back to what you said about being angry? I don\'t want to overdo it, but it sounded important. What part is still live for you?" Marker, thread, reason, invitation, and an easy exit.':
      '"Can I go back to what you said about being angry? I don\'t want to overdo it, but it sounded important. What part is still live for you?"',
    "\"Before we close, can I loop back to the risk you named? I didn't want it to vanish under the timeline. What's the cleanest next step?\" Acknowledges the present, returns with a reason, stays practical.":
      "\"Before we close, can I loop back to the risk you named? I didn't want it to vanish under the timeline. What's the cleanest next step?\"",
  },
  TC080: {
    "I'm hearing a lot of worry in this.":
      "You sound really worried about how this will pan out.",
    "It sounds scary not to have a clear answer yet.":
      "It's tough not having a clear answer yet.",
    "That came out too formulaic. Plainly: I can see this matters.":
      "That sounded a bit stiff. Honestly, I can see how much this matters to you.",
    '"It sounds like this has been frustrating, especially after you tried to handle it carefully. Tell me what part matters most now." Names, respects the effort and explores the current need.':
      '"It sounds like this has been frustrating, especially after you tried to handle it carefully. Tell me what part matters most now."',
    '"You kept chasing this for a week and kept notes on every call. That took real effort." Respect anchored to something specific and real.':
      '"You kept chasing this for a week and kept notes on every call. That took real effort."',
    '"That sounds hard. Before I suggest anything, what part is weighing on you most?" Acknowledges, then explores the real concern first.':
      '"That sounds hard. Before I suggest anything, what part is weighing on you most?"',
    "That sounds stressful, especially after the work you've already put in. Tell me what part needs attention first.":
      "You sound knackered after today, especially after sorting all those calls. What part is still weighing on you?",
    "It sounds scary not to have a clear answer yet. I can explain what we know and what we're still checking.":
      "It's stressful sitting in limbo without a clear answer yet. I can tell you what I know so far and what I'm still waiting to hear.",
  },
  TC081: {
    "Can I share one specific behaviour-impact note?":
      "Can I share one quick note about what happened earlier?",
    "Mind if I flag one thing from the handoff?":
      "Mind if I flag one thing from this morning?",
    "In [context], I noticed [behaviour]. The impact was [effect]. Next time, can we [next step]?":
      "At pickup yesterday, there was no text until twenty past three, so I was waiting outside guessing. Next time, could you message me before three?",
    "In [moment], I noticed [observable behaviour]. The impact was [specific effect]. Could we [workable next step]?":
      "On Sunday night, the bin stayed full on the porch and animals got into it. Could we wheel it out right after dinner next week?",
    "The behaviour I noticed was [X], and the effect was [Y].":
      "When we booked the weekend away, the rate jumped before I saw the extra fees. Next time, could we check the final total before hitting pay?",
    "Next time, could we [specific next step]?":
      "In the kitchen this morning, the coffee pot was left empty on the burner. Next time, could you flick it off if it's the last cup?",
    "Can we agree [next step] for next time?":
      "Before training tonight, the venue changed without a group text and two of us went to the old oval. Could we ping the chat if it shifts?",
    "In this morning's review, I noticed we moved past the risk question before Alex had finished. The impact was that we lost the thread and had to reopen it later. Next time, can we let the owner finish before moving on?":
      "In this morning's catch-up, we moved past the budget question before Alex finished. That meant we lost the thread and had to reopen it later. Next time, can we let each person finish before moving on?",
    "In today's planning meeting, the task owner changed before the risk was discussed. The impact was that two people left with different assumptions. Next time, can we confirm the risk before assigning the owner?":
      "In today's planning chat, the deadline shifted before we checked who was free. Two people left with different plans. Next time, can we check who's covering what before locking the date?",
    "In the planning chat, I noticed my estimate was changed before I'd explained the constraint. The impact was that the plan looked cleaner than it was. Next time, can we check the constraint before changing the number?":
      "In yesterday's chat, my estimate changed before I'd explained the catch, so the timeline looked tighter than it is. Next time, can we check the catch before changing the number?",
    "In the last client update, the risk caveat was missing. The impact was that support had to answer the same question repeatedly. Next time, please include the caveat before the update goes out.":
      "In Friday's client update, the delivery note was missing, so reception got the same question three times. Next time, could we add that note before sending it out?",
    "In the planning thread, the owner changed before the dependency was confirmed. The impact was rework. Next time, can we confirm dependencies before assigning the owner?":
      "In the planning chat, the finish date changed before we checked who was free. Two of us left with different plans. Next time, can we check clashes before locking the date?",
    "In the retro, we skipped the action review. The impact was that the same issue came back this sprint. Next time, can we hold five minutes for actions?":
      "In the catch-up, we skipped checking who was doing what, so the same snag popped up this week. Next time, can we save five minutes at the end for next steps?",
    "In the review, the numbers changed after sign-off. The impact was that I briefed the wrong figure. Next time, can we lock the version before it goes out?":
      "In the review, the numbers changed after we signed off, so I shared the old figure. Next time, can we freeze the file before anyone sends it?",
    "In yesterday's stand-up, the deadline changed while the blockers were still open. The impact is that I'm not sure which priority to protect. Could we confirm the priority before I re-plan?":
      "Yesterday, the deadline moved while three jobs were still stuck, so I wasn't sure what to put first. Could we agree what drops before I re-plan?",
    "In yesterday's prioritisation meeting, the deadline changed before blockers were reviewed. The impact is that I'm not sure what to drop. Could we confirm the trade-off before I re-plan?":
      "On Monday's call, the finish time changed without checking what was already booked. That left me double-booked on Thursday. Can we check clashes before locking times?",
    "One COIN note: in the handoff the blocker was absent. It delayed triage. Next time, flag blockers in the first line.":
      "On the last two quotes, the call-out fee was left off the summary, so the customer queried the bill. Please include it on line one before sending.",
    "This one isn't optional: the caveat needs to be in before the release goes live.":
      "This one isn't optional: the safety check has to happen before we open the doors.",
    "In the last two handoffs, the status field was blank. That meant the next person had to chase context. From tomorrow, please fill the status line before you close the task.":
      "In the last two shift swaps, the board wasn't updated, so two of us turned up for the same morning. From tomorrow, please write your name on the board as soon as you swap.",
    "I value how we work together, so I want to flag one small thing.":
      "I value how we get along, so I want to flag one small thing.",
    "Context: the last release note. Observation: the migration caveat was missing. Impact: support fielded the same question repeatedly. Next step: add caveats before release notes go live.":
      "Quick note from yesterday: the spare keys didn't go back on the hook, so I nearly missed the early train. Could we drop them on the hook straight after use?",
    "Quick note on the handoff: status field was blank, so the next person had to chase context. Could we fill it before closing next time?":
      "Quick flag on the club roster: the Saturday slot was still blank, so nobody brought the kit bag. Can we fill in names by Thursday night next week?",
    "One thing from the doc: the owner wasn't set, so two of us started the same task. Can we assign it before sharing?":
      "One thing from the doc: nobody's name was next to the intro, so two of us wrote one. Can we put names beside each part before we start?",
    "Small flag: the deadline moved but the blockers didn't get updated. Can we sync those so the plan matches?":
      "Small flag: the dinner time moved to seven, though the calendar invite still says six. Mind updating the invite so nobody waits an hour?",
    "Noticed the caveat dropped off this version, support got the same question three times. Add it back before the next send?":
      "Noticed the parking note dropped off the party invite, so three people got stuck at the gate. Can we pop it back in before Friday's reminder?",
    "Behaviour: numbers changed after sign-off. Impact: the wrong figure went out. Next step: lock the version first?":
      "Quick check on the spreadsheet: the figures changed after we checked them, so the wrong total went out. Can we lock the tab once it's ready?",
    "In yesterday's handoff, the status and owner fields were blank. The impact was that triage took an extra ten minutes and the next owner was unclear. Next time, can you fill both fields before closing the handoff?":
      '"On yesterday\'s shift swap, the board stayed blank, so two of us came in at seven. Next time, could you write your name on the board as soon as you swap?"',
    "In the risk discussion, I got spoken over before I finished, so the risk didn't get logged. Next time, can we let each point land before responding?":
      '"In the budget chat, I got spoken over before I finished, so the extra cost didn\'t get noted. Next time, can we let each point land before responding?"',
    "In Friday's call, the decision was reopened after we'd closed it. The impact was an extra hour for six people. Next time, can we confirm everyone's a yes before we move on?":
      "\"In Friday's call, the plan was reopened after we'd locked it in. The impact was an extra hour for six people. Next time, can we confirm everyone's a yes before we move on?\"",
    "In the last client update, the risk caveat was missing. The impact was that support answered the same question repeatedly. Next time, please include the caveat before it goes out.":
      "In the kitchen this morning, the wet towels stayed on the couch, so the cushions got damp. Next time, could you hang them on the rail before heading out?",
    "In yesterday's meeting, the deadline changed before blockers were reviewed. The impact is that I'm not sure what to drop. Could we confirm the trade-off before I re-plan?":
      "At pickup yesterday, there was no text until twenty past three, so I waited outside guessing. Next time, could you flick me a quick text before three?",
    "Context: last release note. Observation: caveat missing. Impact: repeated support questions. Next step: add caveats before release.":
      "Quick note from yesterday: the spare keys didn't go back on the hook, so I nearly missed the early train. Could we drop them on the hook straight after use?",
    "In the retro, we skipped the action review, and the same issue returned. Next time, can we hold five minutes for actions?":
      "On Saturday's club roster, the kit-bag slot was still blank, so nobody brought the bibs. Can we lock in names by Thursday night next week?",
  },
  TC082: {
    "I want to answer that, and I'm at capacity. Can I respond after dinner?":
      "I want to answer that, though my head's full right now. Can I reply after dinner?",
    "I want to turn toward this, but not while I finish this task. Can I come back in ten minutes?":
      "I want to hear this properly, give me ten minutes to finish dinner dishes?",
  },
  TC084: {
    "The thread I'm hearing is reliability. Correct me if that's off.":
      "The main thread sounds like reliability. Correct me if that's off.",
  },
  TC086: {
    "It sounds like we're aligned on the timeline. Can we work through the budget?":
      "It sounds like we're agreed on the timeline. Can we work through the budget?",
    "I agree you should have a say. Could we choose one low-pressure next step together?":
      "I agree you should stay in charge of your own place. Could we pick one small thing that just takes the heavy lifting off your back?",
    "I think I missed your main concern. What I'm hearing is... Is that right?":
      "I think I missed your main concern. It sounds like you're worried the cost will blow out once we start. Is that right?",
    "I want your choice involved as much as possible, and I can't ignore immediate safety. Let's pick the least intrusive safe step.":
      "I want your call on the car repairs, and I can't ignore bald tyres before a long drive. Let's pick the simplest garage option together.",
  },
  TC087: {
    '"That sounds like it had a bit of a path behind it. What led up to it?" Marks the cue, lowers pressure, invites a sequence.':
      '"That sounds like it had a bit of a path behind it. What led up to it?"',
    '"Only if you want to go into it, what\'s the backstory there?" Preserves choice and offers a clean exit.':
      '"Only if you want to go into it, what\'s the backstory there?"',
    '"What was the first thing that shifted?" Narrows gently to the beginning without interrogating.':
      '"What was the first thing that shifted?"',
  },
  TC088: {
    "Bottom line up top: we're on track. One approval needed.":
      "Quick check: still good for Saturday dinner at 7? A thumbs up is enough.",
    "One screen: what changed, what I need, and by when.":
      "Everything you need in one text: what changed, what I need, and by when.",
    "Short version first, detail below if it's useful.":
      "Two slots for the plumber: Tuesday 9 am or Thursday 1 pm. Which suits?",
    "Quick ask: can you confirm whether option A is acceptable? It keeps the launch date unchanged. A yes/no by 2 pm is enough.":
      "Quick ask: can you confirm whether option A works for you? It keeps our Friday departure unchanged. A yes or no by 2 pm is enough.",
    "Update in one screen: the vendor confirmed Friday delivery. No action needed from you unless the timing creates a problem.":
      "Update with no action needed: the mechanic confirmed the car will be ready Friday at four.",
    "Status: on track. Action needed: approve the supplier change by Friday 2 pm.":
      "House update: roof quote is in and within budget. Need your yes or no on booking Tuesday by 5 pm.",
    "Bottom line: we're on track, but the budget change needs your call. Approve the extra $900, or reduce scope.":
      "Good news on the house quote, though the deck extras add $900. Happy to pay the extra, or trim the extras?",
    "Following up on the proposal: is the budget range still right? I'll adjust from your reply.":
      "Following up on the quote: is the $8k to $10k range still right? I'll adjust from your reply.",
    "Two workable options, one decision: choose A or B and I'll run with it.":
      "Two workable options for the trip: cabin A near the beach or cabin B near town. Reply A or B and I'll book.",
    "Handover in one screen: here's the state, the open item, and who owns it next.":
      "Quick summary for Saturday's stall: tables arrive at eight, float is in the green tin, and Sam's locking up at two.",
    "I made that too dense: the actual ask is this...":
      "I made that too dense. What I actually need is a yes or no on Saturday.",
    "I compressed that too much. The missing context is...":
      "I cut too much context there. The catch is the hall closes at 8 pm.",
    '"Decision by 3 pm: A keep Friday launch with reduced scope, or B move to Tuesday with full scope. Reply A or B. I\'ll update the plan." The reader can act from one screen.':
      '"Decision by 3 pm: A keep Friday launch with reduced scope, or B move to Tuesday with full scope. Reply A or B. I\'ll update the plan."',
    '"Quick check: is the $8k-$10k range still right? A yes/no is enough. I\'ll adjust the proposal." One screen, one easy reply.':
      '"Quick check: is the $8k-$10k range still right? A yes/no is enough. I\'ll adjust the proposal."',
    "Short answer: yes, we can hit Friday. Detail below if useful.":
      "Quick check on the bathroom quote: can we still start Tuesday the 14th? A quick yes or new date is plenty.",
    "Good to meet you. Sending the article I mentioned. No reply needed.":
      "Good to meet you yesterday. Sending the article I mentioned. No reply needed.",
    "Can the draft ship today? Reply yes, hold, or edit.":
      "Can the roster go out today? Reply yes, hold, or edit.",
    "Tuesday 10 or Thursday 2? If neither works, I can send notes instead.":
      "Tuesday 10 or Thursday 2? If neither works, we can try next week instead.",
    "I know this is sensitive, so I'll keep the ask clear: pause, or proceed with known risk. My recommendation is pause.":
      "I know this is a big call, so I'll keep the ask clear: pause the move until spring, or lock in the lease this week? Happy to talk it through tonight.",
    "I made that too dense. The short version is...":
      "I made that too dense. What I actually need is a yes or no on Saturday.",
  },
  TC089: {
    "This can be a 15-minute triage, not a new workstream. If there's no value, we stop there.":
      "This can be a quick 15-minute chat, not a new project. If there's no value, we stop there.",
    "The lowest-risk version would be...":
      "The lowest-risk version is testing it on one page first.",
    'I don\'t want "no pressure" to become pressure. A no is completely acceptable.':
      'I don\'t want "no pressure" to become pressure. A no is completely fine.',
  },
  TC090: {
    "I won't try to fix this yet. I can just stay with you in it for a minute.":
      "I won't jump in with fixes yet. Just tell me what happened.",
    "I'm hearing you. I don't want to turn this into me managing you.":
      "I follow you. I don't want to turn this into me managing you.",
    "That's a lot. I can read and stay with you first.":
      "That's a lot. I'm listening properly before any ideas.",
  },
  TC091: {
    "Starting again. What I should have said is...":
      "Starting again. What I should have said is that sounds genuinely tough.",
    '"I was about to deflect with humour. Let me not. That sounds like it put you in a hard position. Do you want me to listen, help think it through, or just sit with you for a minute?" Protects dignity, names the moment, and offers autonomy.':
      "I was about to deflect with humour. Let me not. That sounds like it put you in a hard position. Do you want me to listen, help think it through, or just keep you company for a minute?",
    "\"I can see that felt dismissive. I'm sorry. I'll drop the joke and take the point seriously.\" Repairs without asking the other person to comfort you.":
      "I can see that felt dismissive. I'm sorry. I'll drop the joke and take the point seriously.",
  },
  TC092: {
    "I agree with the objective. I differ on the risk assessment.":
      "I agree with the objective. I see the risk side differently.",
    "I think we're aligned on the outcome and misaligned on the method.":
      "I think we agree on the goal, just not on the route.",
  },
  TC093: {
    "How is it showing up?": "How is that playing out?",
    "How does that show up?": "What does that look like?",
    "What makes it feel that way? How is it showing up?":
      "What makes it feel that way? Where are you noticing it?",
    "How does that pain show up day to day?":
      "Where does that pain hit day to day?",
    "How has that been showing up?": "What's been the hardest part of it?",
    "Help me understand the shape of it. How is it showing up?":
      "Help me understand the shape of it. What's it looking like from your side?",
    "That sounds important. How is it showing up?":
      "That sounds important. How is it affecting things?",
    "No pressure to go into everything. How is that showing up?":
      "No pressure to go into everything. What part stands out most?",
    "That came out sharper than I meant. How is it showing up from your side?":
      "That came out sharper than I meant. How is it looking from your side?",
  },
  TC094: {
    "Could I ask for one kind of help: just sit with me for a bit, no advice needed?":
      "Could I ask for one kind of help: just keep me company for a bit, no advice needed?",
    '"Could you review only the two-page summary by Friday and flag factual errors? No wording edit needed." Action, scope, deadline and effort are all explicit.':
      '"Could you review only the two-page summary by Friday and flag factual errors? No wording edit needed."',
    '"Could I have ten minutes tonight to talk through one decision? I\'m not asking you to solve it." Bounded by time, topic and role.':
      '"Could I have ten minutes tonight to talk through one decision? I\'m not asking you to solve it."',
    '"Could you update slides four to six with the new numbers only? I can handle design and wording." Separates requested from non-requested effort.':
      '"Could you update slides four to six with the new numbers only? I can handle design and wording."',
  },
  TC095: {
    "Short version: I need it by noon tomorrow.":
      "I need the roster sorted by noon tomorrow.",
    "The agreement was that I'd handle the slides and you'd send the figures.":
      "We agreed I'd cover Tuesday school pickup and you'd take Thursday.",
    "I got the change request after the final version had already gone out.":
      "The guest list changed the morning of the dinner after I'd already shopped.",
    "I want to help, but I'm already at capacity.":
      "I want to help, though my week's already full.",
    "I need us to agree the handoff before we leave this meeting.":
      "I need us to agree who's doing what before we finish up.",
    "Please raise changes before final approval, not after.":
      "Please flag guest changes by Thursday night rather than on the morning.",
    "I can discuss options, but I can't take on the whole task.":
      "I can discuss options, though I can't take on the whole job.",
    "That keeps the workload predictable for both of us.":
      "That keeps the week predictable for both of us.",
    "That helps us avoid a rushed correction later.":
      "That helps us avoid a rushed fix later.",
    "That gives us both time to catch problems before the client sees it.":
      "That gives us both time to catch snags before Saturday.",
    "I hear there are other issues. I'm happy to discuss those after this. Right now I need to settle the deadline.":
      "I hear there are other issues. I'm happy to discuss those after this. Right now I need to settle the weekend plan.",
    "I'm not debating intent. I'm asking for the handoff to happen by 2 pm.":
      "I'm not debating intent. I'm asking for your part by 2 pm.",
    "I can't do Saturday, but I can help find someone else today.":
      "I can't do Saturday, though I can help find someone else today.",
    "I can't say yes to that scope, but I can do a smaller version by Friday.":
      "I can't say yes to all of that, though I can do a smaller piece by Friday.",
    "Core figures by noon works. The appendix by 4 pm is fine if you flag what's unfinished.":
      "Main figures by noon works. The extras by 4 pm are fine if you flag what's unfinished.",
    "I can review one section by 4 pm, or help find who else has capacity.":
      "I can review one section by 4 pm, or help find someone else who's free.",
    "Let me put this in writing: here's what happened, here's the effect, and here's what I need by when. If that timing doesn't work, propose an alternative first.":
      "Let me put this in writing: here's what happened, here's the effect, and here's what I need by when. If that timing doesn't work, suggest another slot.",
    "When changes come in after final approval, the published version can end up inconsistent. Please route changes through the review thread from now on. That keeps us all working from the same version.":
      "When changes come in after we lock the plan, half of us end up double-booked. Please drop any swaps in the group chat by Thursday night. That keeps everyone on the same page.",
    "The last two inputs arrived under a day before deadline, which leaves me rushing. I need them by noon the day before. If the appendix is late, send the core figures first.":
      "The last two inputs arrived under a day before deadline, which leaves me rushing. I need them by noon the day before. If the extra notes are late, send the core figures first.",
    "To keep this clear: the file was changed after approval, so the published version may be inconsistent. Please route any further changes through the review thread. That keeps everyone on the same version.":
      "To keep this clear: the file was changed after approval, so the shared version is out of date. Please drop any further edits in the document comments. That keeps everyone on the same page.",
    "I know this is urgent. I'm already committed to two things today, so I can't take the whole task. I can review one section by 4 pm or help find who else has capacity.":
      "I know this is urgent. I'm already committed to two things today, so I can't take the whole job. I can check one section by 4 pm or help find someone else who's free.",
    "I'm not trying to accuse you. I'm trying to make the handoff workable.":
      "I'm not trying to accuse you. I'm trying to make our Saturday plan workable.",
    "I made that sound like a demand. The core request is the noon handoff, and I'm open on the rest.":
      "I made that sound like a demand. The core request is Thursday's deadline, and I'm open on the rest.",
  },
  TC096: {
    "Strong result, especially given the messy handoffs. What made it finally move?":
      "Strong result, especially given the messy lead-up. What made it finally move?",
  },
  TC098: {
    "That sounds rough. The fact piece is...":
      "That sounds rough. Here's what actually happened on our side.",
    "I get why that would land badly. The factual piece I should add is...":
      "I get why that would land badly. The factual detail I should add is when the message went out.",
    "That's a poor experience to have. I won't minimise it. The next practical step is...":
      "That's a poor experience to have. I won't minimise it. The next practical step is checking the log together.",
    "The feeling makes sense from what you saw. The fact I need to correct is...":
      "The feeling makes sense from what you saw. The fact I need to correct is the send time.",
    "I want to stay with the feeling and also get the facts right.":
      "I want to acknowledge the feeling and also get the facts right.",
    "One detail that may change the picture is...":
      "One detail that may change the picture is when the change was logged.",
    "The detail I want to check is...":
      "The detail I want to check is when the message arrived.",
    "I can see why that felt alarming. The fact I need to correct is...":
      "I can see why that felt alarming. The fact I need to correct is that nothing was deleted.",
    "It sounds like you felt unheard, and I want to take that seriously before defending myself. Can I reflect what I'm hearing, then talk about the specific moments?":
      '"It sounds like you felt unheard, and I want to take that seriously before defending myself. Can I check I\'ve got your side first, then talk about the specific moments?"',
  },
  TC101: {
    "I didn't pass that on at handover. That's on me, and I've updated the notes now.":
      "I didn't pass that on in the team update. That's on me, and I've updated the notes now.",
    "I didn't mention the change at handover. That's on me. I've updated the notes, and I'll work from the checklist from now on.":
      "\"I didn't mention the change in the update. That's on me. I've updated the notes, and I'll work from the checklist from now on.\"",
  },
  TC102: {
    "I'm at capacity. Can we look at priorities together?":
      "My week is already full. Can we look at priorities together?",
    "I can't take another referral this week without dropping something. Which one should wait?":
      "I can't take on another job this week without dropping something. Which one should wait?",
    "I can't change the appointment time myself, but I can ask the front desk to look at other times with you.":
      "I can't change the booking myself, though I can ask the front desk to look at other times with you.",
    "I'm not able to give out my personal number. You can reach the team on the main line any time we're open.":
      "I'm not able to give out my personal number, though you can reach the club inbox any time.",
    "I can't stay longer right now because someone else is waiting for me. I'll come back at three.":
      "I can't stay longer right now because I've promised to pick up the kids. I can drop by at three.",
    "That's not something I'm able to do, but I'll find out who can and let you know today.":
      "That's not something I'm able to take on, though I'll find out who can and let you know today.",
    "I can't stay right now, because someone else is waiting for me. I'll be back to see you at three.":
      "\"I can't stay right now, because I've promised to get home for dinner. I'll drop back tomorrow at three.\"",
  },
  TC103: {
    "Let me sit with that and come back to you.":
      "Let me mull that over and come back to you.",
    "Thanks again for raising it. It's made the handover better.":
      "Thanks again for raising it. It's made the team updates cleaner.",
    "Thanks for telling me. Which part of the handover was missing, so I can fix it next time?":
      '"Thanks for telling me. Which part of the notes was missing, so I can fix it next time?"',
  },
  TC104: {
    "The handover notes were missing on Tuesday and Thursday.":
      "The front door was left unlocked on Tuesday and Thursday.",
    "I'm feeling stretched with the extra referrals. Could we look at how they're shared?":
      "I'm feeling stretched with the extra workload. Could we look at how jobs are shared?",
    "I'm concerned the handovers are getting rushed. Could we try a quick checklist?":
      "I'm concerned the weekly updates are getting rushed. Could we try a quick checklist?",
    "I'm a bit concerned about the handover notes. The last two were missing the plan. Could we use the checklist each time?":
      '"I\'m a bit concerned about the shared notes. The last two were missing the next steps. Could we use the checklist each time?"',
    "I'm feeling stretched since the new referrals came in. Could we look at priorities together on Monday?":
      '"I\'m feeling stretched since the extra jobs came in. Could we look at priorities together on Monday?"',
  },
  TC106: {
    "This isn't about who dropped it. I want the handover to work for everyone.":
      "This isn't about who dropped it. I want the switch-over to work smoothly for everyone.",
    "I don't want you to hear this as criticism, because you've carried a lot this week. I do want to talk about the handover notes.":
      "I don't want you to hear this as criticism, because you've carried a lot this week. I do want to talk about the roster notes.",
    "I'm not saying your concern isn't real. I want to explain what happens next.":
      "I'm not saying your worry isn't real. I just want to explain what happens next.",
    "I'm not trying to rush you. I want to make sure we cover what matters most to you today.":
      "I'm not trying to rush you out the door. I want to make sure we sort the main thing today.",
    "This isn't me brushing you off. I want to find the right person to answer that.":
      "I'm not brushing you off. I want to find the person who can actually fix this for you.",
    "I'm not saying you did anything wrong. I want to understand what happened.":
      "I'm not blaming you at all. I just want to piece together what happened.",
    "This isn't about your ability. I want the handover to be smoother.":
      '"This isn\'t about your ability. I want the switch-over to be smoother."',
    "I'm not saying your worry isn't real. I want to explain what happens next, and then answer your questions.":
      '"I\'m not brushing you off. I want to explain what happens next and hear your questions."',
    "This isn't about who dropped it. I want the handover to work for everyone. Could we use the checklist?":
      '"This isn\'t about who dropped it. I want our shared list to work for everyone. Could we use the checklist?"',
    "That came out wrong. What I meant was...":
      "That came out wrong. I'm not having a go at you, I just want to sort the timing.",
  },
  TC109: {
    "So you're saying... Is that right?":
      "So you're saying the date matters more than the price. Is that right?",
    "So for you the main risk is the handover, not the roster. Is that right?":
      "So for you the main risk is the timing, not the price. Is that right?",
  },
};
