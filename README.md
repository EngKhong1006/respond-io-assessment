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

### How to set up the funnel

**Step 1 · Ask a developer to add these 5 events**

| Add it when | Code to add |
|---|---|
| The channel page opens | `hj('event', 'channel_page_viewed')` |
| The channel is connected | `hj('event', 'channel_connect_success')` |
| The Inbox opens | `hj('event', 'inbox_page_viewed')` |
| The user clicks "Set up AI Agent" | `hj('event', 'ai_agent_selected')` |
| AI Agent is turned on | `hj('event', 'ai_agent_setup_success')` |

**Step 2 · Build the funnel in Hotjar**

Open **Funnels**, click **Add step**, choose **Event**, then pick the event. Do this 5 times, in this order:

1. `channel_page_viewed`
2. `channel_connect_success`
3. `inbox_page_viewed`
4. `ai_agent_selected`
5. `ai_agent_setup_success`

**Step 3 · Add filters**

Under **Filter by**, choose **new users** and set the dates.

**Step 4 · Save it**

Click **Add to Dashboard** and name it "New user: connect to AI Agent".

**Step 5 · Build a second funnel for time to connect**

Use only `channel_page_viewed` and `channel_connect_success`, then choose the **Metric only** view. It shows the average time to connect.

**Step 6 · Check the AI Agent replies in respond.io**

Hotjar cannot see these replies, because the user is offline. In respond.io, open **Reports → Conversations** and use the filter **Closed By User or AI Agent** to show only AI Agent ([guide](https://respond.io/help/dashboard-reporting/reports-conversations)). Compare that with all the chats AI Agent handled.

_Hotjar only counts people who finish all the funnel steps in one visit. Steps 2 to 5 are from [Hotjar's funnel guide](https://help.hotjar.com/hc/en-us/articles/36820004382609-How-to-Use-Funnels)._

### Benchmark: what other products get

| What I looked for | What the report found | Who was measured |
|---|---|---|
| How many users **click** a message inside an app | [27.4%](https://info.moengage.com/hubfs/Customer%20Engagement%20Benchmarks%20Report%202025%20%282026%20and%20Beyond%29/Resilience%20Redefined%20-%202026%20Customer%20Engagement%20Benchmarks%20%28US%20Edition%29.pdf#page=9), about 3 in 10, when it is based on what the user just did | North America, Nov 2024 to Nov 2025 (MoEngage 2026, page 9) |
| How many users **complete setup** | [19.2%](https://userpilot.com/blog/user-onboarding-metrics/) finish a full setup checklist and [37.5%](https://userpilot.com/blog/user-activation-for-saas/) reach their first useful result, about 2 to 4 in 10 | 188 software companies in 2024, 62 in 2025 (Userpilot) |
| How often an **AI agent solves** a customer's question by itself | [61.7%](https://www.dixa.com/customer-service-benchmark-report), about 6 in 10 | 76 support teams, Jul to Sep 2026 (Dixa) |

### My goal

| Result | Click "Set up AI Agent" | Complete setup | AI Agent replies successfully | What it tells me |
|---|:---:|:---:|:---:|---|
| **Success** | 5 or more | 3 or more | 6 or more | The new Inbox works |
| **Not really** | 3 to 4 | 2 | 4 to 5 | It helps, but I need to improve it |
| **Fail** | 2 or fewer | 0 to 1 | 3 or fewer | It did not solve the problem |

- **Click** and **Complete setup** are out of 10 new users who reach the empty Inbox.
- **AI Agent replies successfully** is out of 10 customer chats. It means the customer gets an answer and nobody from the team has to step in.

**The weakest number shows me what to fix:**
- **Few clicks:** people do not notice AI Agent, or do not want it.
- **Many clicks, few setups:** setup is too hard.
- **Many setups, few successful replies:** AI Agent needs better information about the business.

**Why I aim for 5 clicks when the benchmark is 3:** messages inside an app often interrupt people. This guide is the main thing on an empty page, when the user has nothing else to do. This part is my assumption, so I would test it first.
