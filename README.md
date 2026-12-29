# Respond.io Product Designer Assessment

- **Prototype:** _link to be added_
- **Storybook:** _link to be added_

---

# Task 1 · Find the problem

I used the free trial as a new small-business owner, from sign-up to my first reply.

**My journey:** Tried WhatsApp and left → connected Facebook Messenger → waited in the Inbox → got a message → [replied](docs/evidence/5d-first-reply-sent.jpg) → wanted automatic replies

---

## 1. The issues

### Issue 1 · The empty Inbox does not tell you what to do next

**Where:** Channel connected → Inbox with no messages

**What goes wrong**
- The Inbox only says "You can respond here once new messages arrive". There is no button or next step, so I waited and kept checking.
- AI Agents and Workflows can reply for you, even when you are offline. The empty Inbox does not explain this. It only has a small "Create AI Agent" link in the side menu.
- The onboarding checklist does include AI Agents. As a new user, I did not know I could go back to it and continue.

**Who it affects:** New users with no experience, especially small teams who cannot watch the Inbox all day.

**Why it matters:** They cannot tell if the setup works or what to do while they wait. Respond.io may lose them before they find the features that would help them most.

**Evidence:** I stopped here until someone messaged me. One person had already tapped "Get Started" and was in Contacts, but the Inbox still looked empty.

| The Inbox says it is empty | The new contact is already here |
|---|---|
| ![Empty Inbox](docs/evidence/5a-inbox-looks-empty.jpg) | ![Contacts](docs/evidence/5b-contact-is-there.jpg) |

<br>

### Issue 2 · WhatsApp setup tells you to delete your account

**Where:** Channel Catalog → WhatsApp Business Platform (API) → Valid phone number

**What goes wrong**
- Personal WhatsApp and the WhatsApp Business app share one answer, so both see the same warning.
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

**Why it matters:** They have to stop and guess which card is right, or may think they need to connect twice.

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

- **Why:** the user has done the hard part and connected a channel, but the product goes quiet just before they see any value.
- **How:** turn the empty Inbox into a guide. It tells new users they do not have to wait, and helps them set up AI Agent or a welcome message that replies when they are offline.

---

## 3. How I will measure it in Hotjar

I chose Hotjar because I use it in my work. It shows both the numbers and what people actually do.

### Main number

**Out of every 10 new users who reach the empty Inbox, how many set up AI Agent successfully?**

### Funnel

| Step | What the user does | Counted when | Event |
|:---:|---|---|---|
| 1 | Opens the channel page | The page opens | `channel_page_viewed` |
| 2 | Connects a channel | The "Successfully connected" message shows | `channel_connect_success` |
| 3 | Goes to the Inbox | The empty Inbox opens | `inbox_page_viewed` |
| 4 | Selects AI Agent | They click "Set up AI Agent" | `ai_agent_selected` |
| 5 | Sets up AI Agent | The "AI Agent is on" message shows | `ai_agent_setup_success` |

### How to set it up

1. **Add the 5 events.** Ask a developer to add one line of code at each moment in the table. For example, when the channel page opens: `hj('event', 'channel_page_viewed')`
2. **Test the events.** Go through the 5 steps once and check that every event shows in the recording.
3. **Create the funnel.** In Hotjar, open Funnels, create a new one and name it "New user: connect to AI Agent".
4. **Add the steps.** Choose the 5 events in the same order as the table.
5. **Show new users only.** Send the sign-up date to Hotjar as a user attribute, then filter by people who signed up in the last 7 days.
6. **Compare before and after.** Save the numbers for the current Inbox, launch the new one, then compare the same number of days.

**How to read it:** find the step where most people leave, then watch the recordings of those people to see why.

**Time to connect:** compare the times of event 1 and event 2 in the recordings. A long time means people are struggling, even if they connect in the end.

### Target

| | Today (my guess) | Working | Not working |
|---|:---:|:---:|:---:|
| **Select AI Agent** (step 4) | Close to 0 in 10 | **5 in 10** | 2 in 10 or fewer |
| **Finish setup** (step 5) | Close to 0 in 10 | **3 in 10** | 1 in 10 or fewer |

- **Why close to 0 today:** the empty Inbox does not explain AI Agent, so I expect few new users to find it. I would measure this first.
- **Why 5 in 10 select it:** this is my own target. The guide is the main thing on an empty page, and it appears when the user has nothing else to do.
- **Why 3 in 10 finish it:** on average, about [24.5% of users adopt a core feature](https://userpilot.com/blog/feature-adoption-metrics/) in SaaS products. I aim a little higher because the guide appears at the right time.

I would start with a small group to find problems early, then confirm the numbers with more users. In a group of 10, one person can change the result a lot.

### What else I will check

| Hotjar tool | What I want to learn |
|---|---|
| **Recordings** | Where do people wait, go back or get stuck? |
| **Heatmaps** | Do they notice the AI Agent button, or choose the welcome message instead? |
| **Survey** | "Do you know what to do next?" Yes / No |

### What the result tells me

| If I see this | It means |
|---|---|
| 5 in 10 select it and 3 in 10 finish | **It worked** |
| Few people select it (step 4) | They do not notice it, or it does not interest them |
| Many select it but few finish (step 5) | They like the idea, but setup is too hard |

**What Hotjar cannot show:** it only sees what people do in the browser. To check if customers really get a reply while the user is offline, I would use respond.io's own message data.
