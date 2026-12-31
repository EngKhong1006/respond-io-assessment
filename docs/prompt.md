# The prompt for the second screen

I gave this to a new Claude Code chat. It had not seen my other chats.

**The result:** [the Widgets screen](../screens/second-screen/WidgetsScreen.tsx)

## The exact prompt

```text
Build one new onboarding screen in this project: "respond-io-assessment".

Read docs/components.md first and follow it. Use only the components and page frames in it. Do not change anything in components, tokens, stories, docs or screens/respond-io-page. Do not read git history or other folders on this computer.

THE SCREEN
- Name: Widgets
- Who sees it: a new user who has just connected a channel, before they reach the Inbox.
- Why: their Inbox is empty because customers cannot find them yet. A chat button on their website, or a QR code, lets customers send the first message.
- Page frame: WidgetsShell, which is respond.io's Explore Widgets page.
- Choices: 12 widgets, each with an icon, 3 in a row. The user picks one.
- Preview: a picture that shows how the picked one looks. It changes when the user picks another.
- Main button: "Create Widget".

THE 12 CHOICES, IN THIS ORDER
1. Multichannel
2. Facebook (picked at the start)
3. QR Code
4. WhatsApp
5. Instagram
6. TikTok
7. Telegram
8. Viber
9. LINE
10. Email
11. SMS
12. RCS
The first 4 can be picked. Show the other 8, but turn them off.

ICONS AND PICTURES
- They are ready in screens/second-screen. Use them and do not change them.
- logos.tsx has the logos for Facebook, WhatsApp, Instagram, TikTok, Telegram, Viber and LINE.
- For the other 5, use lucide-react icons.
- images has one picture for each of the first 4 choices.

WHAT THE BUTTONS DO
- Create Widget: show that it is loading for about 1 second, then open the Inbox.
- Back arrow: open the Inbox straight away.

WHERE IT GOES
- Put the screen in screens/second-screen.
- Show it when the address ends with #widgets. Without that, the prototype must open the Inbox as it does now. You may change screens/main.tsx for this.

It must work on a desktop, a tablet and a phone, with a mouse and with only a keyboard.

WHEN YOU FINISH
- Run npm run check.
- Tell me which files you made.
- Tell me anything in docs/components.md that was missing or not clear.
```

The chat also got this short note: "This is a self-contained task. Everything you need is in the project folder "respond-io-assessment" and in the prompt. The app already runs at http://localhost:5173, so you do not need to start it. Do not publish or upload anything."

## What I prepared first

- **Page frame:** a copy of respond.io's Explore Widgets page, with space for the choices, the preview and the button.
- **Components:** Radio group can show 3 in a row and turn off single choices. Preview can show a picture, not only a chat.
- **Pictures:** the logos and the 4 preview pictures.

## What was right with this prompt

- It used only Button, Radio group and Preview, inside the page frame. It changed no component.
- It worked on 5 screen sizes, with a mouse and with only a keyboard.

## What I corrected afterwards

**The screen: nothing.** I kept it as the AI built it.

**The guide: 7 gaps.** I asked the AI what was missing. I fixed 6 of them in [`components.md`](components.md):

| What was not clear | What the guide says now |
|---|---|
| No full example of a new screen | There is one for the screen and one for the address |
| When to move the keyboard to the Inbox title | After the Inbox is on the page |
| If the back arrow works while it saves | It does, and it stops the saving |
| Which words in the page frame are fixed | The title and the line under it |
| How to pick an icon | Show the thing itself, and do not use one twice |
| What size a preview picture should be | Any shape, at least 800 pixels wide |

**Not fixed yet:** a choice that is turned off cannot say why, such as "Coming soon". That needs a change to Radio group.

## My first try

The first version worked, but it was only a card on a blank page. It did not feel like part of respond.io, and it looked almost the same as the first screen.

![The first version, a card with the 12 choices and a preview on a blank page](ideas/widgets-first-version.jpg)

After that, I fixed it to fit into the respond.io platform. I added the Explore Widgets page to the guide and the prompt, so the choices and the preview now sit inside the real page. That try also found gaps in the guide, such as how icons work.

![The final version, inside the Explore Widgets page on desktop and on a phone](final/second-screen.jpg)
