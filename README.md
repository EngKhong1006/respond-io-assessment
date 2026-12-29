# Respond.io Product Designer Assessment

- **Prototype:** _link to be added_
- **Storybook:** _link to be added_

---

## Task 1 · Find the problem

I used the free trial as a new small-business owner, from sign-up to my first reply.

**My journey:** Tried WhatsApp and left → connected Facebook Messenger → waited in the Inbox → got a message → [replied](docs/evidence/5d-first-reply-sent.jpg) → wanted automatic replies

### Summary

| Rank | Issue | Impact on me | Why this rank |
|---|---|---|---|
| **1** | The empty Inbox does not tell you what to do next | **I got stuck and waited** | Any new user can land here after connecting, whichever channel they choose |
| **2** | WhatsApp setup tells you to delete your account | I left WhatsApp | Serious, but only for people who pick WhatsApp, and I could use another channel |
| **3** | Setup pages do not feel like one flow | Small confusion | It affects everyone, but I could continue |

**I chose to fix Issue 1.** The user has done the hard part and connected a channel, but the product goes quiet just before they see any value. The tools that could help already exist. They just need to appear at the right time.

---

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

---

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

| One answer for two different accounts | The free number is only shown here |
|---|---|
| ![Number question](docs/evidence/1b-number-question.jpg) | ![Free number](docs/evidence/1d-free-number.jpg) |

---

### Issue 3 · Setup pages do not feel like one flow

**Where:** Sign-up → Onboarding checklist → Channel Catalog → channel setup

**What goes wrong**
- The layout and progress style change at each step: "Step 1 of 3", then "0 of 4", then numbered tabs.
- Checklist items show a grey tick before they are done.
- WhatsApp and Messenger appear twice, under Business Messaging and Calls. It is not clear that one connection covers both.

**Who it affects:** Every new user.

**Why it matters:** They have to work out each page again, before they have seen any value.

**Evidence:** I was not sure if I was connecting a channel for calls, messages or both.

| Sign-up | Checklist | Channel Catalog |
|---|---|---|
| ![Sign-up](docs/evidence/3a-signup-step.webp) | ![Checklist](docs/evidence/3b-checklist.webp) | ![Channel Catalog](docs/evidence/3c-duplicate-channels.webp) |

_Names and photos are blurred in all screenshots._

---

### How I would measure the fix

**Main number:** the share of new users whose first customer gets a reply within 24 hours of connecting a channel, from them or automatically.

**Track this path in PostHog** (suggested event names)

| Step | Event |
|---|---|
| 1. Connects a channel | `channel_connected` |
| 2. Sees the empty Inbox | `empty_inbox_viewed` |
| 3. Chooses a next step | `inbox_next_step_clicked` |
| 4. Turns on automatic replies | `auto_reply_turned_on` |
| 5. Gets a message | `first_message_received` |
| 6. Customer gets a reply | `first_reply_sent` (by a person or automatic) |

**Test:** show the current Inbox to half of new users and the new one to the other half.

**It worked if**
- More first customers get a reply within 24 hours.
- More new users take a next step from the empty Inbox.
- Few people turn automatic replies off again soon after turning them on.

I do not have the current numbers, so I would measure them first and then set a target with the team.
