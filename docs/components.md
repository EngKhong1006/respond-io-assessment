# How to build a screen with these components

For designers, engineers and AI tools. Read the rules, then copy the examples. You do not need to ask anyone.

## General rules

1. **Use only the 5 components below.** Import them from `components`. Do not make new ones inside a screen. If something is missing, ask for it.
2. **Never type a colour or a size.** Use a purpose token from `tokens/tokens.css`, such as `var(--space-4)` or `var(--color-text)`. Do not use base tokens such as `--purple-600` in a screen.
3. **No styles in a screen.** No new CSS file, no `style`, no `className`. The Card already does the layout.
4. **One main button per screen.** It comes last in the code, so it sits on the right.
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
| Links, hover and focus | `--color-primary-dark` |
| Light purple background | `--color-surface-brand`, `--color-surface-banner` |
| Corners | `--radius-small` for buttons, `--radius-medium` for messages, `--radius-large` for cards, `--radius-full` for choices |
| Text sizes | `--text-small`, `--text-body`, `--text-heading` |

**Purple is the only colour.** The blue page around the card is respond.io's own. It is in `screens/respond-io-page`, with its real colours. Do not change it or copy from it.

---

## Components

### Button

**Use it for** an action, such as "Set Up Now".
**Do not use it for** picking one of a few choices. Use Choice group.

| Prop | What it does |
|---|---|
| `children` | The words on it. Start with a verb, and capitalise every word. |
| `variant` | `primary` (default) for the main action. `secondary` for another choice. `quiet` for the choice fewer people need, such as "Back". |
| `loading` | Shows a spinner and stops a second click. |
| `fullWidth` | Fills the space it sits in. |
| `disabled`, `onClick` | Same as a normal button. |

**States:** default, hover, focus, loading, disabled

```tsx
<Button loading={saving} onClick={save}>Save</Button>
```

### Card

**Use it for** one thing the user can do next, with an example of it in the purple panel.
**Do not use it for** lists, or two cards on one screen.

| Prop | What it does |
|---|---|
| `title` | What the user gets, in a few words. |
| `children` | What they can choose, such as a Choice group. |
| `actions` | One or two buttons. The main one comes last, so it sits on the right. |
| `side` | What shows in the purple panel, such as a Message preview. |
| `inDrawer` | Use it when the card is inside a Drawer. The example goes on top and gets shorter, and the buttons fill the width. |
| `focusTitle` | Moves the keyboard to the title. Use it when the card opens from another page. |

**States:** with choices, without choices, in a drawer

On a phone, put it in a Drawer. Without one, the words and buttons come first, and the purple panel goes below them.

```tsx
<Card
  title="Worry-free replies, even when you're away"
  actions={<Button>Set Up Now</Button>}
  side={<MessagePreview label="Example chat" messages={messages} />}
/>
```

### Drawer

**Use it for** showing a Card on a phone after the user taps a button. It slides up from the bottom.
**Do not use it for** desktop, or anything that opens by itself.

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

### Choice group

**Use it for** picking one of 2 to 4 short choices. They sit 2 by 2.
**Do not use it for** more than 4 choices, long sentences, or picking more than one.

| Prop | What it does |
|---|---|
| `label` | Says what the choices are for. Only screen readers hear it, so make it clear in the title too. |
| `name` | A name no other group on the page uses. |
| `options` | The choices: `value`, `label` and an optional `picture`. |
| `value` | The one that is picked. Always start with one picked. |
| `onChange` | Gives you the new value. |
| `disabled` | Turns all of them off. |

**States:** default, hover, focus, selected, disabled

```tsx
<ChoiceGroup
  label="Who takes over"
  name="takeover"
  options={[{ value: 'team', label: 'Anyone in my team' }, { value: 'me', label: 'Only me' }]}
  value={who}
  onChange={setWho}
/>
```

### Message preview

**Use it for** showing an example chat between a customer and AI Agent.
**Do not use it for** real chats. Nothing in it can be clicked.

| Prop | What it does |
|---|---|
| `label` | Describes the chat for screen readers. |
| `messages` | Each has `from` (`customer` or `ai`), `name`, `text`, `time`, and optional `look` and `reaction`. |
| `note` | A short line above the chat, such as "1:12 AM · You are asleep". |
| `shown` | How many messages to show. |
| `typing` | Shows "Typing…" for the next message. |

**States:** customer message, AI Agent message, typing, with a reaction

```tsx
<MessagePreview label="Example chat with Maya" messages={messages} />
```

**Agent picture** is the face used inside Choice group and Message preview: `<AgentPicture look="headset" />`. The looks are `headset`, `glasses` and `bun`. Each one is an image file in `components/images`. To change a face, replace the file.
