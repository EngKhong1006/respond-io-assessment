# Respond.io Product Designer Assessment

- **Prototype:** [New Inbox](https://engkhong1006.github.io/respond-io-assessment/) · [Explore Widgets](https://engkhong1006.github.io/respond-io-assessment/#widgets)
- **Storybook:** [All 5 components](https://engkhong1006.github.io/respond-io-assessment/storybook/)

## What's in this repo

| Folder | What's inside |
|---|---|
| [`tokens`](tokens) | Colours, spacing, corners and text |
| [`components`](components) | The 5 reusable parts, built with the tokens |
| [`stories`](stories) | Every state of each component, shown in Storybook |
| [`screens`](screens) | The prototype, built with the components |
| [`docs`](docs) | The [component guide](docs/components.md), the [AI prompt](docs/prompt.md) and all pictures |

The other files are only setup.

---

# Task 1 · Find the problem

I used the free trial as a new small-business owner, from sign-up to my first reply.

**My journey:** Tried WhatsApp and left → connected Facebook Messenger → waited in the Inbox → got a message → [replied](docs/evidence/5d-first-reply-sent.jpg) → wanted automatic replies

---

## 1. The issues

### Issue 1 · The empty Inbox does not tell you what to do next

**Where:** Channel connected → Inbox with no messages

**What goes wrong**
- Connecting a channel works, but it leads to a dead end. The success page sends you to the Inbox, which only says "You can respond here once new messages arrive". There is no button or next step.
- I still had to reply to everything myself, and nothing showed me a better way to work.
- AI Agents and Workflows can reply for you, even when you are offline, but the empty Inbox does not explain this. It only has a small "Create AI Agent" link in the side menu.
- The onboarding checklist does include AI Agents. As a new user, I did not know I could go back to it and continue.

**Who it affects:** New users with no experience, especially small teams who cannot watch the Inbox all day.

**Why it matters**
- **For the user:** the Inbox is the page they will open most often, because that is where their messages are. If it does not guide them, they may never find a better way to work.
- **For respond.io:** new users may not see the value and leave before they find the features that would help them most.

**Evidence:** I stopped here and waited for someone to message me. I did not know what else I could do, and nothing on the page told me. When a message came, I still had to open the chat and send the reply myself, and I did not know how to make this easier.

![The empty Inbox with no button or next step](docs/evidence/5a-inbox-looks-empty.jpg)

<br>

### Issue 2 · WhatsApp setup tells you to delete your account

**Where:** Channel Catalog → WhatsApp Business Platform (API) → Valid phone number

**What goes wrong**
- Personal WhatsApp and the WhatsApp Business app share one answer, so both groups land on the same page. Only personal users need to delete their account, but that warning comes first.
- The warning says to delete your personal account first, or lose your chats if they are not backed up.
- Meta's free number would avoid this, but it only shows if you say you have no number.

**Who it affects:** Small-business owners who use one number for everything.

**Why it matters:** They may fear losing their chats and leave. Respond.io then loses them on a channel it marks as "Popular".

**Evidence:** The word "delete" scared me, so I left and tried another channel.

![The warning to delete a personal WhatsApp account](docs/evidence/1c-delete-warning.jpg)

<br>

### Issue 3 · The same channel appears twice

**Where:** Channel Catalog → All

**What goes wrong**
- WhatsApp and Facebook Messenger each appear twice, once for messages and again under Calls.
- The cards look the same, and nothing says how they are different.
- Both WhatsApp cards open the same setup page. It is not clear that one connection covers messages and calls.

**Who it affects:** New users choosing their first channel.

**Why it matters**
- **For the user:** it adds cognitive load. They see the same channel in two categories, so they have to work out if the cards are different, or may think they need to connect twice.
- **For respond.io:** connecting a channel is one of the first things a new user does. Comparing two cards that do the same thing makes it feel harder than it is.

**Evidence:** I was not sure if I was connecting a channel for calls, messages or both.

![Channel Catalog with the repeated WhatsApp and Messenger cards marked in red](docs/evidence/3c-duplicate-channels-marked.jpg)

_Red marks are mine. Names and photos are blurred in all screenshots._

---

## 2. Ranking and what I will solve

| Rank | Issue | Impact on me | Why this rank |
|:---:|---|---|---|
| **1** | **The empty Inbox does not tell you what to do next** | **I got stuck and waited** | Any new user can land here after connecting, whichever channel they choose |
| 2 | WhatsApp setup tells you to delete your account | I left WhatsApp | Serious, but only for people who pick WhatsApp, and I could use another channel |
| 3 | The same channel appears twice | Small confusion | It made me pause, but I could still connect |

### I will solve Issue 1

- **Why this one:** new users who have just connected a channel land on the empty Inbox. There is no next step, so their journey stops there until a message comes in.
- **Why not the other two:** Issue 2 only affects people who pick WhatsApp. Issue 3 adds cognitive load, but users can still connect.
- **How:** use this quiet moment to introduce AI Agent and show its main benefit: users do not have to keep checking the Inbox themselves.

---

## 3. How I will measure it in Hotjar

I chose Hotjar because I use it in my work. It shows both the numbers and what people actually do.

### How to set up the funnel

**Step 1 · Ask a developer to add these 5 events**

| Add it when | Code to add |
|---|---|
| The channel page opens | `hj('event', 'channel_page_viewed')` |
| The channel is connected | `hj('event', 'channel_connect_success')` |
| The Inbox opens and it is empty | `hj('event', 'empty_inbox_viewed')` |
| The user picks an AI Agent and clicks "Set Up Now" | `hj('event', 'ai_agent_selected')` |
| AI Agent is turned on | `hj('event', 'ai_agent_setup_success')` |

**Step 2 · Build the funnel in Hotjar**

Open **Funnels**, click **Add step**, choose **Event**, then pick the event. Do this 5 times, in this order:

1. `channel_page_viewed`
2. `channel_connect_success`
3. `empty_inbox_viewed`
4. `ai_agent_selected`
5. `ai_agent_setup_success`

**Step 3 · Add filters**

Under **Filter by**, choose **new users** and set the dates.

**Step 4 · Save it**

Click **Add to Dashboard** and name it "New user: connect to AI Agent".

**Step 5 · Build a second funnel for time to connect**

Use only `channel_page_viewed` and `channel_connect_success`, then choose the **Metric only** view. It shows the average time to connect.

### Benchmark: what other products get

| What I looked for | What the report found | Who was measured |
|---|---|---|
| How many users **click** a message inside an app | [27.4%](https://info.moengage.com/hubfs/Customer%20Engagement%20Benchmarks%20Report%202025%20%282026%20and%20Beyond%29/Resilience%20Redefined%20-%202026%20Customer%20Engagement%20Benchmarks%20%28US%20Edition%29.pdf#page=9), about 3 in 10, when it is based on what the user just did | North America, Nov 2024 to Nov 2025 (MoEngage 2026, page 9) |
| How many users **complete setup** | [19.2%](https://userpilot.com/blog/user-onboarding-metrics/) finish a full setup checklist and [37.5%](https://userpilot.com/blog/user-activation-for-saas/) reach their first useful result, about 2 to 4 in 10 | 188 software companies in 2024, 62 in 2025 (Userpilot) |

### My goal

Out of every 10 new users who reach the empty Inbox:

| Result | Choose an AI Agent | Complete setup | What it tells me |
|---|:---:|:---:|---|
| **Success** | 5 or more | 3 or more | The new Inbox works |
| **Not really** | 3 to 4 | 2 | It helps, but I need to improve it |
| **Fail** | 2 or fewer | 0 to 1 | It did not solve the problem |

**The weaker number shows me what to fix:**
- **Few clicks:** people do not notice AI Agent, or do not want it.
- **Many clicks, few setups:** setup is too hard.

**Why I aim for 5 clicks when the benchmark is 3:** messages inside an app often interrupt people. This guide is the main thing on an empty page, when the user has nothing else to do. This part is my assumption, so I would test it first.

---

# Task 2 · Build the fix

## 1. What I looked at

I looked at screens on Mobbin to answer two questions.

**What do other products show when the inbox is empty?**

| Product | What the empty chat area shows |
|---|---|
| [ManyChat](https://mobbin.com/screens/2f6ad845-07f1-474d-99ed-410474bcd143) | What the page is for, and a button to Inbox settings |
| [HubSpot](https://mobbin.com/screens/55e0d664-417f-45d0-93ed-e8be79200ee0) | "No open conversations here" |
| [Fresha](https://mobbin.com/screens/d3ebdb09-4dac-40cc-a00b-9988778dc656) | "No open client messages" |

**What I learned:** none of the three uses this space to show how AI can reply for you. A new user is already here with nothing to do, so it is a good moment for respond.io to show AI Agent.

**What does respond.io already have?**

It already introduces AI Agents on the AI Agents page and in the onboarding checklist, and it has [3 ready-made templates](https://respond.io/help/ai-agents/getting-started-with-ai-agents). So the empty Inbox does not need another introduction. It should bring the templates to where the user is waiting.

**How do other products let you start?**

| Product | What I learned |
|---|---|
| [ElevenLabs](https://mobbin.com/screens/02042d42-1cb8-47ba-89d5-c8c99e719d7c) | Templates named after real jobs are easy to choose from |
| [Chatbase](https://mobbin.com/screens/6c22e0e3-47b0-4910-aaf9-b31364015f84) | Choices on the left and an example chat on the right work well together |
| [Base44](https://mobbin.com/screens/d226418c-149c-44a0-97a4-683ab42d9a3c) | "Create from scratch" can sit next to the templates, so nobody is forced to use one |

**How do phone apps show a feature like this?**

| Product | What I learned |
|---|---|
| [eBay](https://mobbin.com/screens/890af490-d6b5-4da7-b79c-6712b1dfd760) | A drawer at the bottom has room for a chat picture on top, and full-width buttons below |
| [Philips Hue](https://mobbin.com/screens/c2d4a326-b722-4e73-8bfb-98e72076723e) | An empty page only needs a picture, a short message and one button |
| [Spotify Kids](https://mobbin.com/screens/e9eb0131-8c7d-4e9d-a7f1-afa0a8ea3fe1) | A big preview changes when you tap a small face |

[Research on pop-ups](https://www.nngroup.com/articles/popups/) also says not to show one before people get something from the product. So my drawer never opens by itself.

**How do other products talk about their AI Agent?**

| Product | What I learned |
|---|---|
| [HubSpot](https://www.hubspot.com/products/artificial-intelligence/ai-customer-service-agent) | Calls it "your" agent, and sells that it is always on |
| [Tidio](https://www.tidio.com/ai-agent/) | Talks about what customers want, not about the technology |
| [Gorgias](https://mobbin.com/screens/a68782b3-efaa-4aa5-9212-0d5761efda3a) | Shows how your own agent will reply before you turn it on |

**What I learned:** say "your AI Agent", and lead with what the user gets. So my title gives the benefit: "Worry-free replies, even when you're away". The example chat then shows it happening.

**What should the button in the empty Inbox say?**

My first version said "Set Up AI Agent". It sounded like work, but the button only opens an example chat and 4 choices.

| Source | What I learned |
|---|---|
| [Nielsen Norman Group](https://www.nngroup.com/articles/get-started/) | Some people only want information. A button should say exactly what comes next |
| [Conversion Rate Experts](https://conversion-rate-experts.com/the-safe-step-principle/) | Ask for a small step first, and a bigger step when people are ready |
| [Slite](https://mobbin.com/screens/8c35e058-9969-49de-a4a5-93fd949e8d25) | Introduces its AI with "Meet Slite Agent", like meeting a person |

So the button says "Meet Your AI Agent". Only "Set Up Now" leaves the Inbox, after people have seen what an AI Agent does.

<br>

## 2. The 3 ideas I tried

### Idea A · Meet your new teammate

AI Agent has a staff card for each job it can do. Click a card to bring it to the front.

![Idea A, three AI Agent staff cards above the button](docs/ideas/a-staff-card.jpg)

### Idea B · Watch it reply

A customer asks, and AI Agent answers while you are offline. The note shows where the answers come from.

![Idea B, an example chat playing inside a phone](docs/ideas/b-watch-it-reply.jpg)

### Idea C · Floating chats

A short hello on the left, with example chats on the right.

![Idea C, a hello beside two floating chat messages](docs/ideas/c-floating-chats.jpg)

<br>

## 3. The one I chose: Idea C

Respond.io does not have a fancy style. Idea C is neat and tidy, so it fits the product best.

**What I improved after choosing it**
- **Choose straight away:** my first version was an introduction with a "Set up AI Agent" button. Respond.io already has that, so I replaced it with its 3 templates and "Start from scratch".
- **Less to read:** I first used 3 big cards, but they were too much to take in. Now there are 4 small choices with no extra text, and the example chat shows what each one does.
- **See it before you choose:** the example chat changes with each template.
- **A story at 1 AM:** a customer writes while you are asleep, gets an answer in the same minute, and says thank you.
- **A reply that feels human:** each AI Agent has its own name, face and friendly tone. Respond.io uses emojis for its templates, but a person fits better in a chat. A small "AI Agent" tag shows who is really replying.
- **Purple for AI:** respond.io already uses purple on its AI Agents page, so I use it here too.

<br>

## 4. Before and after

**Before:** the page tells you to wait, with no button or next step.

![Before, the empty Inbox with no next step](docs/evidence/5a-inbox-looks-empty.jpg)

**After:** the user picks an AI Agent and sees how it replies.

![After, the empty Inbox shows 4 choices with an example chat](docs/final/new-empty-inbox.jpg)

| Before | After | Why |
|---|---|---|
| "You can respond here once new messages arrive" | "Worry-free replies, even when you're away" | Shows what the user gets, instead of asking them to wait |
| "No conversations to show" | "No chats yet. New messages will show up here." | Sounds like a start, not an error |
| No button | "Set Up Now" and "Set Up Later" | Gives a next step, without forcing it |
| Only a small "Create AI Agent" link in the side menu | 3 templates and "Start from scratch", each with its own example chat | New users can see what each one does before they choose |

**After "Set Up Later":** the user goes back to the normal empty Inbox. It now has a friendly line about AI Agent, and a button to meet it.

![After "Set Up Later", the empty Inbox invites the user to meet their AI Agent while it is quiet](docs/final/set-up-later.jpg)

**On a phone screen:** respond.io's website is even emptier there. It only says "No conversations to show". The desktop card is too much for a small screen, so I split it into 2 steps:
1. The empty Inbox stays light, with one button: "Meet Your AI Agent".
2. The button opens a drawer with the same card. The example chat is on top, and the choices and buttons are below it, near the thumb.

It is one card in the code. Change a word once, and it changes on desktop and on the phone.

<img src="docs/final/on-the-phone.jpg" alt="On a phone screen: before, after, and the drawer that opens from the button" width="900">

<br>

## 5. Decisions and trade-offs

| What I decided | What I gave up |
|---|---|
| Show only the 3 templates respond.io already has | No new template ideas, but nothing new for the team to build |
| Pick Sales Person for the user at the start, so there is always a chat to see | Some people may keep it without comparing the others |
| Remove all explanation text, so there is less to read | You have to tap a choice and watch the chat to see what it does |
| Rename "Sales Agent" to "Sales Person" and "Support Agent" to "Customer Support", so they sound like people | They no longer match the names on respond.io's own template page |
| Use a slightly darker purple than respond.io on buttons | Not an exact match, but the white text is easier to read |
| Keep the example chat short, with a happy ending | It does not show what happens when AI Agent cannot answer |
| Say "Meet Your AI Agent", not "Set Up AI Agent" | It sounds friendlier, but it does not say that people can set one up there |
| On a phone screen, open the card from a button | The first screen is light, but people who do not tap will not see the choices or the chat |
| On a phone screen, make the chat shorter and let it fade out | The buttons fit on most phones, but the thank-you message is hard to read |

**My assumptions**
- The user has connected a channel and has no messages yet.
- The user can use AI Agents on their plan or trial.
- The phone version is respond.io's website on a phone screen, not its mobile app. The website tells phone users that some features are limited, so I assume the AI Agent setup page also opens there. I have not checked this.
- "Set Up Now" opens the setup page respond.io already has, so the prototype ends at that button.

<br>

## 6. What I would do next

- **Check the real numbers and behaviour.** Right now, my funnel is only a plan. I would set it up in Hotjar or a similar tool, to see how many people pick an AI Agent, how many finish setup, and where they stop.
- **Reach people who already have messages.** My card only shows when the Inbox is empty. Once a message comes in, the user would not see it. I would find another way to show AI Agent to them, such as a small tip after they reply by hand.
- Test it with new small-business owners, and check if they understand the 3 templates.
- Show what happens when a customer asks about something else, and AI Agent passes the chat to a person.

---

# Task 3 · Make it reusable

## 1. The second screen: Explore Widgets

**When it shows:** right after a new user connects a channel, before the Inbox.

**Why this screen:** after I connected a channel, I waited in an empty Inbox. New customers had no easy way to find me. A widget is a chat button on your website, or a QR code. It gives customers a way to send the first message.

**Before: respond.io's page today**

![The Explore Widgets page on desktop and on a phone, with large cards](docs/evidence/6-explore-widgets.jpg)

- **Easy to miss.** It is in Settings, and it is not on the onboarding checklist.
- **A lot of scrolling.** There are 12 large cards. On a phone, they are about 4 screens long.
- **Hard to imagine the result.** The preview is almost blank. On a phone, there is no preview.

**After: the same page, with my components**

![The new Explore Widgets page on desktop and on a phone](docs/final/second-screen.jpg)

I kept their page and changed only 3 things:

- **Choices:** all 12 show at once, in the same order.
- **Preview:** it shows what the customer will see. One widget is already picked, so it is never empty. On a phone it is on top.
- **Button:** it is in the same place on desktop. On a phone it stays at the bottom, near your thumb.

On a phone, their title also showed twice. I kept one, so everything fits on one screen.

**What I gave up:** the short text under each widget. The preview now does that job.

**My assumptions**
- respond.io would open this page right after the user connects a channel. You can open it from the [second link at the top](https://engkhong1006.github.io/respond-io-assessment/#widgets).
- The first 4 widgets work in this prototype. The other 8 are turned off. In my account, respond.io also greyed out channels I had not connected.
- "Create Widget" goes to the Inbox here. In the real product, the user would still have to add the widget to their website.

## 2. How it was built

A new AI chat built it from [the component guide](docs/components.md) and [one prompt](docs/prompt.md). It had not seen my other chats.

| Part | First screen | Second screen |
|---|---|---|
| Button | ✓ | ✓ |
| Radio group | ✓ | ✓, 3 in a row |
| Preview | ✓, a chat | ✓, a picture |
| Card and Drawer | ✓ | Not needed, the page is the frame |

- **The first version:** it was only a card on a blank page. After that, I changed the guide and the prompt to fit it into the respond.io platform.
- **The final version:** the AI got it right, so I changed nothing on the screen.
- **The guide:** the AI found 7 gaps. I filled 6. They are all listed under the prompt.

## 3. How another team can use this

**Start**
1. Look at the components in Storybook.
2. Read [the component guide](docs/components.md), or give it to your AI tool.
3. Build the screen, then run `npm run check`. It fails if a fixed colour or size is used.

**Get updates**
- Import the components, do not copy them. Then a fix reaches every screen. For example, the purple panel is in Preview. Change it once, and both screens change.
- Each update gets a version number and a short note on what changed. If a screen needs work after an update, the note says so first.

**Ask for a change**
1. Open a GitHub issue with a picture, what you need, and where you will use it.
2. If 2 or more screens need it, it goes into the component. If only one does, we first look for a way with what we have.
3. Every change updates the component, its Storybook page and the guide together.

This is how I would run it. Today the components are only in this repo, so sharing them as a package is the next step.
