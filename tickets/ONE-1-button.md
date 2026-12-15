# Ticket ONE-1: Build the `Button` component

| | |
|---|---|
| **Type** | Feature: UI component |
| **Estimate** | 1–2 days (it's your first one, so take your time) |
| **Figma** | Page **2 · Design System** → component **Button** ([open in Figma](https://www.figma.com/design/dpV5vvhCN1hrBXncL924ZE?node-id=13-280)) |
| **File you'll create** | `src/components/ui/button.tsx` |
| **Reviewer** | Tech lead. Ask for help when you're stuck for more than 20 minutes, or when you're done. |

---

## 1. Background: why are we building this?

Almost every screen in OneRide has a button: "Set", "Open Grab", "Try again", "Save", "Disconnect Grab". If each screen styled its own button, they'd slowly drift apart: slightly different colours, sizes and corners. So we build **one** `Button` component that follows the design, and every screen uses it.

When it's done, using it on a screen should look like this:

```tsx
<Button label="Try again" onPress={reload} />
<Button label="Cancel" variant="secondary" />
<Button label="Open Settings" variant="ghost" size="small" />
<Button label="Open Grab" icon={ExternalLink} fullWidth />
<Button label="Save" loading />
<Button label="Save" disabled />
```

This is your **goal**. Keep it in mind the whole way through.

---

## 2. What the design says (the spec)

These values come directly from the Figma component. **You must match them.**

### 2a. Three styles ("variants")

| Variant | Background | Background when pressed | Text colour |
|---|---|---|---|
| **primary** (blue, main action) | `accent/default` | `accent/pressed` | `text/on-accent` (white) |
| **secondary** (grey) | `bg/subtle` | `bg/pressed` | `text/primary` |
| **ghost** (no background, blue text) | none (transparent) | `accent/subtle` | `text/accent` |

**Disabled** (all variants): text becomes `text/disabled`. Primary's background becomes `accent/disabled`. Secondary keeps `bg/subtle`. Ghost stays transparent.

### 2b. Two sizes

| Size | Height | Left/right padding | Corner radius | Text style | Icon size |
|---|---|---|---|---|---|
| **large** (default) | 52 | 24 (`space/2xl`) | 14 (`radius/md`) | Label/Button: 16px **bold** | 20 |
| **small** | 36 | 16 (`space/lg`) | 10 (`radius/sm`) | Label/Chip: 14px **semibold** | 16 |

The gap between the icon and the text is 8 (`space/sm`) for both sizes.

### 2c. Four states

**Default**, **Pressed** (while a finger is on it), **Disabled** (can't tap, greyed out) and **Loading** (shows a spinning circle and can't be tapped).

### 2d. The design tokens turned into class names

You don't type colours like `#2346F5`. You use the class names set up in [tailwind.config.js](../tailwind.config.js):

| Token | Class |
|---|---|
| accent/default, accent/pressed, accent/subtle, accent/disabled | `bg-accent`, `bg-accent-pressed`, `bg-accent-subtle`, `bg-accent-disabled` |
| bg/subtle, bg/pressed | `bg-subtle`, `bg-pressed` |
| text/on-accent, text/primary, text/accent, text/disabled | `text-fg-on-accent`, `text-fg`, `text-fg-accent`, `text-fg-disabled` |
| space/2xl, space/lg, space/sm | `px-2xl`, `px-lg`, `gap-sm` |
| radius/md, radius/sm | `rounded-md`, `rounded-sm` |
| Label/Button, Label/Chip (size) | `text-label-button`, `text-label-chip` |
| Bold, semibold font | `font-sans-bold`, `font-sans-semibold` |
| Heights 52 and 36 (no token exists) | `h-[52px]`, `h-[36px]` (square brackets = "use this exact value") |

---

## 3. Acceptance criteria (how we'll know it's done)

The ticket is done when **all** of these are true:

- [ ] The file `src/components/ui/button.tsx` exists and exports a component called `Button`.
- [ ] It accepts these props: `label` (required), `onPress`, `variant` (`'primary' | 'secondary' | 'ghost'`, default `'primary'`), `size` (`'large' | 'small'`, default `'large'`), `icon` (optional), `disabled`, `loading` and `fullWidth`.
- [ ] All 3 variants × 2 sizes look like Figma when you compare them side by side.
- [ ] Pressing it visibly changes the background (pressed state).
- [ ] `disabled` greys it out and `onPress` does **not** fire when tapped.
- [ ] `loading` shows a spinner instead of the label, and `onPress` does **not** fire.
- [ ] `fullWidth` makes it stretch across the screen.
- [ ] Screen readers know it's a button (accessibility, see step 11).
- [ ] `npx tsc --noEmit` and `npx expo lint` show no errors.
- [ ] Committed on its own branch with a clear message.

---

## 4. Concepts you'll need (read this first)

You can skim these and come back when a step uses them.

- **Component:** a function that returns UI. `function Button() { return <Text>Hi</Text>; }` is a component. You use it like a tag: `<Button />`.
- **Props:** the inputs you pass to a component, like settings. In `<Button label="Save" />`, `label` is a prop. Inside the component you receive them as an object: `function Button({ label }) { ... }`.
- **TypeScript type for props:** a description of which props are allowed and what kind of value each one takes. It stops you passing `variant="blue"` by mistake.
  ```tsx
  type ButtonProps = {
    label: string;          // required
    disabled?: boolean;     // the ? means optional
  };
  ```
- **`View`:** a box, like `<div>` on the web. **`Text`:** all text must be inside one.
- **`Pressable`:** a box that can be tapped. It has `onPress` (runs when tapped) and `disabled`.
- **`className`:** where NativeWind styling classes go, for example `className="bg-accent px-lg"`.
- **Flexbox:** how React Native lays things out.
  - `flex-row` puts children side by side.
  - `items-center` centres them vertically in a row.
  - `justify-center` centres them horizontally in a row.
- **`export`:** makes something usable from other files. `export function Button` means other files can `import { Button } from '@/components/ui/button'`.
- **`@/`:** a shortcut that means "the `src/` folder".

---

## 5. Step-by-step instructions

> **Tip:** after **every** step, save, look at your phone and make sure the app still loads. Small steps mean that when something breaks, you know exactly what caused it.

### Step 0: Get ready (10 min)

1. Open the terminal in VS Code: **View → Terminal**.
2. Make a new git branch so your work is separate from the main code:
   ```bash
   git checkout -b feat/button
   ```
3. Start the app: `npx expo start`. Scan the QR code with Expo Go and keep the app open on your phone.
4. Open the Figma link above in your browser and click into the Button component. Look at all the variants and get a feel for them.

### Step 1: Create the file with the simplest possible button (20 min)

1. In VS Code, create the folders `src/components/ui/`, then a file inside called `button.tsx`.
2. Write a component that:
   - imports `Pressable` and `Text` from `'react-native'`
   - takes a single prop, `label` (a string), and has a `ButtonProps` type
   - returns a `Pressable` with a `Text` inside it that shows the `label`
   - is exported (`export function Button(...)`)

   Here's the shape. You fill in the `???`:
   ```tsx
   import { Pressable, Text } from 'react-native';

   type ButtonProps = {
     label: ???;
   };

   export function Button({ label }: ButtonProps) {
     return (
       <Pressable>
         <Text>{???}</Text>
       </Pressable>
     );
   }
   ```
3. **Show it on screen.** Open [index.tsx](../src/app/index.tsx), import your button at the top (`import { Button } from '@/components/ui/button';`) and put `<Button label="Hello" />` under the existing "OneRide" text.

✅ **Check:** "Hello" appears on your phone as plain text. It won't look like a button yet, and that's expected.

### Step 2: Make it look like the Primary / Large button (30 min)

Add `className`s to make it match **Style=Primary, Size=Large, State=Default** in Figma.

- **On the `Pressable`:**
  - a blue background
  - a height of 52
  - left and right padding of 24
  - rounded corners of 14
  - its children in a centred row (`flex-row items-center justify-center`)
- **On the `Text`:** white text, the label-button text size and the bold font.

Use the table in section 2d to find the class names.

✅ **Check:** compare it with Figma. A blue pill-shaped button with white bold text should appear.

❓ **If a class does nothing:** check its spelling against `tailwind.config.js`. If it's spelled right and still does nothing, ask for help; it may be the NativeWind/SDK 58 issue.

### Step 3: Make it do something when tapped (15 min)

1. Add an `onPress` prop to the type. Its type is `() => void`, which means "a function that takes nothing and returns nothing". Make it optional.
2. Pass it to the `Pressable`: `<Pressable onPress={onPress} ...>`.
3. In `index.tsx`, test it: `<Button label="Hello" onPress={() => console.log('tapped!')} />`.

✅ **Check:** tap the button and look at the terminal running `npx expo start`. You should see `tapped!`.

### Step 4: Add the pressed state (15 min)

NativeWind has an `active:` prefix. A class with `active:` in front only applies **while the button is being pressed**. For example, `active:bg-accent-pressed` makes the background darker blue while pressed.

1. Add it to the `Pressable`'s className.

✅ **Check:** press and hold the button. It should turn slightly darker blue.

### Step 5: Add the `variant` prop (45 min, the biggest step)

Right now the colours are hard-coded for Primary. We want `variant="secondary"` and `variant="ghost"` to work too.

1. Add the prop to the type: `variant?: 'primary' | 'secondary' | 'ghost';`. The `|` means "one of these".
2. Give it a default value in the function's arguments: `{ label, onPress, variant = 'primary' }`.
3. **Don't write a pile of `if` statements.** Instead, make a **lookup object** outside the component that maps each variant to its classes:
   ```tsx
   const containerClasses = {
     primary: 'bg-accent active:bg-accent-pressed',
     secondary: '???',
     ghost: '???',
   };
   ```
   Fill in the `???` using the table in section 2a. Ghost has no background normally, so it only needs the `active:` class.
4. Make a second lookup object, `labelClasses`, for the **text colour** of each variant.
5. Combine them in the className using a **template string**. That's backticks `` ` `` with `${...}` to insert a value:
   ```tsx
   className={`flex-row items-center justify-center h-[52px] px-2xl rounded-md ${containerClasses[variant]}`}
   ```
6. In `index.tsx`, show all three variants stacked:
   ```tsx
   <Button label="Primary" />
   <Button label="Secondary" variant="secondary" />
   <Button label="Ghost" variant="ghost" />
   ```
   Wrap them in a `<View className="gap-md p-lg">` so they're spaced out.

✅ **Check:** all three match Figma, including their pressed colours.

### Step 6: Add the `size` prop (30 min)

Do the same thing as step 5, but for size:
- Add `size?: 'large' | 'small'` with a default of `'large'`.
- Make lookup objects for the size-related classes: height, padding and radius on the container; text size and font on the label.
- **Move** the size classes you hard-coded in step 2 into the `large` entry. Don't leave duplicates.

✅ **Check:** add `<Button label="Small" size="small" />` and compare it with Figma's Small variant. It should be 36 tall with smaller text.

### Step 7: Add `disabled` (30 min)

1. Add the `disabled?: boolean` prop. Pass it to the `Pressable` as `disabled={disabled}`. Pressable won't call `onPress` while disabled, so that's handled for you.
2. **The styling is the tricky part:** when disabled, the colours from section 2a must change. Text becomes `text-fg-disabled`, and Primary's background becomes `bg-accent-disabled`.

   One clean way to do this is to choose different classes depending on `disabled`:
   ```tsx
   const labelColor = disabled ? 'text-fg-disabled' : labelClasses[variant];
   ```
   Do something similar for the container. **Hint:** only Primary's background changes. Think about how to handle that without breaking Secondary and Ghost.

   Also make sure the darker pressed colour doesn't appear on a disabled button.

✅ **Check:** `<Button label="Disabled" disabled onPress={() => console.log('should NOT print')} />` looks grey, and tapping it prints nothing.

### Step 8: Add an optional icon (45 min)

Some buttons have an icon before the text, like "Open Grab" with an external-link icon. We use `lucide-react-native` icons.

1. Add the prop: `icon?: LucideIcon;`, and import the type: `import type { LucideIcon } from 'lucide-react-native';`.
2. In the function arguments, **rename** it to start with a capital letter: `{ icon: Icon, ... }`. React requires components to start with a capital letter so you can write `<Icon />`.
3. Inside the `Pressable`, **before** the `Text`, render the icon only if one was passed:
   ```tsx
   {Icon ? <Icon size={???} color={???} /> : null}
   ```
4. **Size:** 20 for large and 16 for small. Put these in your size lookup object.
5. **Colour (important lesson):** icons don't accept `className` colours. They need a **real colour value** like `'#FFFFFF'`. That's what the theme hook is for:
   ```tsx
   import { useTheme } from '@/theme/theme-provider';
   // inside the component:
   const { colors } = useTheme();
   // colors['text/on-accent'] gives you the hex string for that colour token
   ```
   Make a third lookup object that maps each variant to the **token name** of its text colour (for example, primary → `'text/on-accent'`). Then pass `colors[thatName]` as the icon colour. Remember that disabled uses `'text/disabled'`.
6. Add the 8px gap between icon and text with `gap-sm` on the `Pressable`.

✅ **Check:** `import { ExternalLink } from 'lucide-react-native';` then `<Button label="Open Grab" icon={ExternalLink} />`. The icon is white on Primary and blue on Ghost.

### Step 9: Add `loading` (30 min)

1. Add `loading?: boolean`.
2. When loading:
   - show React Native's built-in spinner **instead of** the icon and label: `import { ActivityIndicator } from 'react-native';` then `<ActivityIndicator color={...} />`, using the same colour logic as the icon
   - the button must **not** be tappable: `disabled={disabled || loading}`
   - the button should keep its normal colour (not grey) so it doesn't flash
3. **Gotcha:** if the spinner replaces the text, the button might get narrower and the layout "jumps". Check whether that happens. One fix is to keep the text but make it invisible with the `opacity-0` class, and place the spinner on top using `absolute`. Try the simple version first and only do this if you notice the jump.

✅ **Check:** `<Button label="Save" loading onPress={() => console.log('nope')} />` shows a spinner, and tapping prints nothing.

### Step 10: Add `fullWidth` (10 min)

1. Add `fullWidth?: boolean`. When it's true, add the class `self-stretch`, which means "stretch to fill my parent's width".

✅ **Check:** `<Button label="Full width" fullWidth />` spans the screen (minus the padding).

### Step 11: Accessibility (15 min)

Some people use a **screen reader** (VoiceOver on iPhone, TalkBack on Android) that reads the screen aloud. Let's make sure it understands the button. On the `Pressable`, add:

```tsx
accessibilityRole="button"
accessibilityState={{ disabled: ???, busy: ??? }}
```
Fill these in from your props.

**Small buttons need a bigger tap area.** Fingers need at least a 44×44 target, but the small button is only 36 tall. `hitSlop` makes the tappable area bigger **without** changing how it looks. Add `hitSlop={4}` for the small size only. Why 4? Because 36 + 4 top + 4 bottom = 44.

✅ **Check (optional but cool):** turn on VoiceOver or TalkBack and tap the button. It should say "Save, button".

### Step 12: Check everything (20 min)

1. Make a test page in `index.tsx` that shows **every combination**: 3 variants × 2 sizes, plus disabled, loading, icon and fullWidth. Put it inside a `ScrollView` (from `react-native`) so you can scroll.
2. Put your phone next to Figma and go through them one by one.
3. Go through the acceptance criteria in section 3 and tick each one.
4. Run:
   ```bash
   npx tsc --noEmit
   npx expo lint
   ```
   Both must show no errors. If they do, read the message carefully. It gives the file and line number. Ask for help if you're stuck.

### Step 13: Clean up and commit (15 min)

1. **Undo your test code in `index.tsx`.** Put it back to just the "OneRide" placeholder. The test page was for you and shouldn't ship. (Real screens will use the button later.)
2. Read through `button.tsx` once more:
   - no leftover `console.log`
   - no unused imports
   - lookup objects are tidy
3. Commit:
   ```bash
   git add src/components/ui/button.tsx
   git status          # check only the files you meant are staged
   git commit -m "Add Button component (primary/secondary/ghost, large/small, disabled, loading, icon)"
   ```
4. Ask for a **code review** and point the reviewer to the file.

---

## 6. Common mistakes (read when stuck)

| Symptom | Likely cause |
|---|---|
| Red error screen: "Text strings must be rendered within a `<Text>`" | You put text directly in a `View` or `Pressable`. Wrap it in `<Text>`. |
| A style class does nothing | Typo in the class name; check `tailwind.config.js`. Or you used a token name like `bg-accent/default` instead of the class name `bg-accent`. |
| "Cannot find module '@/components/ui/button'" | The file is in the wrong place or misspelled. It must be exactly `src/components/ui/button.tsx`. |
| TypeScript: "Type '"blue"' is not assignable…" | That's TypeScript doing its job. You passed a value that isn't allowed. |
| The icon is black or invisible | You passed a className instead of `color={colors[...]}`, or you used the wrong token name. |
| The app shows an old version | Shake your phone → **Reload**, or press `r` in the terminal. |
| Font looks like the system font | You forgot `font-sans-bold` or `font-sans-semibold`. The size class alone doesn't set the font. |

---

## 7. Out of scope (don't do these in this ticket)

- An icon-only round button. That's a separate Figma component (**Icon Button**) and will get its own ticket.
- A red "destructive" button (like "Delete place"). We'll add it when we build that screen.
- Animations or haptics (vibration on tap).
- Using the button on real screens.

---

## Getting help

- **Stuck?** Give the step number, paste your code, and say what you expected versus what happened. You'll get a **hint first**, not the answer, unless you ask for it.
- **After each step,** feel free to paste your code and ask "is this right?"
- **When you're done,** it gets reviewed like a real pull request, with comments on what's good and what to improve.
