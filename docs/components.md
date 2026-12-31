# How to build a screen with these components

For designers, engineers and AI tools. Read the rules, then copy the examples. You do not need to ask anyone.

## General rules

1. **Use only the 5 components below.** Import them from `components`. Do not make new ones inside a screen. If something is missing, ask for it.
2. **Never type a colour or a size.** Use a purpose token from `tokens/tokens.css`, such as `var(--space-4)` or `var(--color-text)`. Do not use base tokens such as `--purple-600` in a screen.
3. **No styles in a screen.** No new CSS file, no `style`, no `className`. The Card or the page frame already does the layout.
4. **One main button per screen.** Inside a Card it comes last in the code, so it sits on the right.
5. **Make it work without a mouse.** Every choice needs a label. When the page changes, move the keyboard to its title.
6. **Keep words short.** Say what the user does or gets. Use the same word for the same thing everywhere.
7. **Check your work.** Run `npm run check`. It fails if you used a fixed colour or size.

### Which token to use

| For | Use |
|---|---|
| Space inside a component | `--space-1` to `--space-3` |
| Space between parts | `--space-4` or `--space-6` |
| Space around a card | `--space-8` |
| Normal text, quiet text | `--color-text`, `--color-text-muted` |
| Main button and selected | `--color-primary` |
| Hover and focus | `--color-primary-dark`. The Secondary button uses `--color-text-muted` for its focus outline. |
| Light purple background | `--color-surface-brand`, `--color-surface-banner` |
| Corners | `--radius-small` for buttons, `--radius-medium` for messages, `--radius-large` for cards, `--radius-full` for choices |
| Text sizes | `--text-small`, `--text-body`, `--text-heading` |

**Purple is the only colour.** The blue parts of the page are respond.io's own. They are in `screens/respond-io-page`, with their real colours. Use them as a frame, but do not change them or copy from them.

### How to add a new screen

1. Make a folder for it in `screens`. Its icons and pictures go in there too.
2. Pick a page frame from `screens/respond-io-page`, and put the components in it. The frame does the layout for desktop, tablet and phone.
3. Give it an address, such as `#hours`. The example below shows how.
4. While it saves, show `loading` on the main button and turn off the choices. The way out still works, and it stops the saving.

| Page frame | Use it for | What you put in |
|---|---|---|
| `InboxShell` | The Inbox | `children`: a Card |
| `WidgetsShell` | The Explore Widgets page | `children`: the choices. `preview`: a Preview. `action`: the main button. `onBack`: what the back arrow does. |

`WidgetsShell` already has a back arrow, the title "Explore Widgets" and a line under it. You cannot change these words, because the page is respond.io's own. It also moves the keyboard to its title when it opens.

```tsx
export function HoursScreen({ onDone }: { onDone: () => void }) {
  return (
    <WidgetsShell
      onBack={onDone}
      preview={<Preview label="A shop page that shows Open now" image={shopPicture} />}
      action={<Button loading={saving} onClick={save}>Save</Button>}
    >
      <RadioGroup label="Opening hours" name="hours" options={hours} value={picked} onChange={setPicked} disabled={saving} />
    </WidgetsShell>
  )
}
```

**The address.** Add it in `screens/main.tsx`. Any other address opens the Inbox. Copy how `#widgets` does it:

```tsx
const isHours = () => window.location.hash === '#hours'
const openInbox = () => { window.location.hash = '' }

// Inside Prototype:
return onHours ? <HoursScreen onDone={openInbox} /> : <App />
```

After going back, move the keyboard to the Inbox title. Do it in a `useEffect`, so the Inbox is already on the page.

---

## Components

### Button

**Use it for** an action, such as "Set Up Now".
**Do not use it for** picking one of a few choices. Use Radio group.

| Prop | What it does |
|---|---|
| `children` | The words on it. Start with a verb, and capitalise every word. |
| `variant` | `primary` (default) for the main action. `secondary` for another choice. `quiet` for the choice fewer people need, such as "Back". |
| `loading` | Shows a spinner and stops a second click. |
| `fullWidth` | Fills the space it sits in. |
| `disabled`, `onClick`, `type` | Same as a normal button. |

**States:** default, hover, focus, loading, disabled

```tsx
<Button loading={saving} onClick={save}>Save</Button>
```

### Radio group

**Use it for** picking one of 2 to 12 short choices. They sit side by side, 2 or 3 in a row.
**Do not use it for** more than 12 choices, long sentences, or picking more than one.

| Prop | What it does |
|---|---|
| `label` | Says what the choices are for. Only screen readers hear it, so make it clear in the title too. |
| `name` | A name no other group on the page uses. |
| `options` | The choices: `value`, `label`, and an optional `picture` and `disabled`. Use `disabled` to show a choice the user cannot pick yet. It cannot say why, so ask for a change if the user needs a reason. |
| `value` | The one that is picked. Always start with one picked. |
| `onChange` | Gives you the new value. |
| `columns` | `2` (default) or `3`. Use `3` when there is a lot of space, such as a full page. Smaller screens always show 2. |
| `disabled` | Turns all of them off. |

**Icons:** `picture` can be a face, a logo or an icon from `lucide-react`, such as `<Mail />`. The size and colour are set for you. Pick the icon that shows the thing itself, such as an envelope for email, and do not use the same one twice.

**States:** default, hover, focus, selected, one choice turned off, all turned off, 3 in a row

```tsx
<RadioGroup
  label="Who takes over"
  name="takeover"
  options={[{ value: 'team', label: 'Anyone in my team' }, { value: 'me', label: 'Only me' }]}
  value={who}
  onChange={setWho}
/>
```

### Preview

**Use it for** showing an example in the purple panel: one card, a few cards, a chat or a picture.
**Do not use it for** real chats. Nothing in it can be clicked.

| Prop | What it does |
|---|---|
| `label` | Describes the example for screen readers. |
| `children` | Any example, such as one card or a few cards. They sit in the middle, one below the other. |
| `image` | A picture to show. It fills the width. On a phone, a tall picture keeps its bottom part, so put the important part there. Any shape works. Make it at least 800 pixels wide, so it stays sharp. |
| `messages` | A ready-made chat to show. Each message has `from` (`customer` or `ai`), `name`, `text`, `time`, and optional `look` and `reaction`. |
| `note` | A short line above the chat, such as "1:12 AM · You are asleep". |
| `shown` | How many messages to show. |
| `typing` | Shows "Typing…" for the next message. |

Give it only one of these: `children`, `image` or `messages`.

**States:** one card, a few cards, picture, customer message, AI Agent message, typing, with a reaction

```tsx
<Preview label="A shop page that shows Open now" image={shopPicture} />
<Preview label="Example chat with Maya" messages={messages} />
```

**Agent picture** is the face used inside Radio group and Preview: `<AgentPicture look="headset" />`. The looks are `headset`, `glasses` and `bun`. Each one is an image file in `components/images`. To change a face, replace the file.

### Card

**Use it for** one thing the user can do next, with an example of it next to it.
**Do not use it for** lists, or two cards on one screen.

| Prop | What it does |
|---|---|
| `title` | What the user gets, in a few words. |
| `children` | Any content, such as a Radio group. It sits between the title and the buttons. |
| `actions` | One or two buttons. The main one comes last, so it sits on the right. |
| `side` | An example of what the user gets. Use a Preview. |
| `inDrawer` | Use it when the card is inside a Drawer. The example goes on top and gets shorter, and the buttons fill the width. |
| `focusTitle` | Moves the keyboard to the title. Use it when the card opens from another page. |

**States:** with content, without content, in a drawer

There is no line of text under the title. If the title needs explaining, write a clearer title.

**On a phone,** put it in a Drawer. The example is then on top, so the user sees it change.

```tsx
<Card
  title="Worry-free replies, even when you're away"
  actions={<Button>Set Up Now</Button>}
  side={<Preview label="Example chat" messages={messages} />}
/>
```

### Drawer

**Use it for** showing a Card over the page after the user taps a button. It slides up from the bottom on a phone, and in from the right on a desktop. On a desktop, the buttons stay at the bottom.
**Do not use it for** anything that opens by itself, or a Card that fits on the page.

| Prop | What it does |
|---|---|
| `label` | Says what the drawer is for. Only screen readers hear it. |
| `onClose` | Runs when the user taps outside or presses Escape. Give the user a button to close it too. |
| `children` | What is inside, such as a Card with `inDrawer`. |

**States:** open. To close it, take it off the screen.

```tsx
{open && (
  <Drawer label="Meet your AI Agent" onClose={() => setOpen(false)}>
    <Card inDrawer title="…" actions={buttons} side={chat} />
  </Drawer>
)}
```
