---
name: Every Break
description: A carrom club wall, a ply board, and a picture that burns like sparks.
colors:
  wall: "#cfe0b0"
  ink: "#4a120f"
  oxide-deep: "#5b1713"
  pale: "#f3f8e4"
  wall-hover: "#e4efcb"
  ink-hover: "#7a221b"
  heading-gold: "#f7c35a"
  striker-blue: "#4076a8"
  aim-blue: "#245a8c"
  focus-blue: "#1d4f7c"
  ply: "#e9c489"
  frame: "#5f241c"
  frame-edge: "#4a1a16"
  board-ink: "#3a1712"
  board-red: "#b3202c"
  queen-red: "#c5162e"
  man-white: "#fbf0d6"
  man-black: "#2c2220"
  pocket: "#140a0a"
  spark-0: "#260e14"
  spark-1: "#741a22"
  spark-2: "#c43622"
  spark-3: "#ec8026"
  spark-4: "#fac452"
  spark-5: "#fff0b0"
  spark-6: "#ffffff"
typography:
  display:
    fontFamily: "Shrikhand, Georgia, serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Shrikhand, Georgia, serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1.15
  result:
    fontFamily: "Catamaran, system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 600
    lineHeight: 1.2
  body-large:
    fontFamily: "Catamaran, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Catamaran, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Catamaran, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Catamaran, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
rounded:
  none: "0"
  pill: "99px"
spacing:
  xs: "0.3rem"
  sm: "0.6rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.2rem"
components:
  button:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.1rem 1.1rem 0"
    height: "2.8rem"
  button-hover:
    backgroundColor: "{colors.wall-hover}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pale}"
    rounded: "{rounded.pill}"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pale}"
  reading-panel:
    backgroundColor: "{colors.oxide-deep}"
    textColor: "{colors.pale}"
    typography: "{typography.body-large}"
    rounded: "{rounded.none}"
    padding: "1.5rem clamp(1rem, 4vw, 4rem) 3rem"
  legend-swatch:
    rounded: "{rounded.none}"
    size: "1.05rem"
---

# Design System: Every Break

## Overview

**Creative North Star: "The Neighbourhood Carrom Club"**

A pistachio oil-painted wall, oxide-red woodwork, a pale ply board and a blue striker. Against that calm, flat room sits one dense, dark picture in which every dot is a simulated shot and the good ones burn like sparks. The instrument comes first and the reading comes after, on a deep oxide panel below it.

The page is direct and a little dry, like its copy. Everything on the wall is for playing: board, picture, result, controls. Nothing is boxed into cards.

**Key Characteristics:**
- Two flat grounds: the pale green wall for play, deep oxide for reading.
- The board and the picture are the only textured or many-coloured things.
- Blue means the striker: the piece, its aim line, and shots that lose it.
- Outlined pill buttons; square-cornered game surfaces.

## Colors

Pistachio and oxide carry the interface; heat colours and blue carry information.

### Primary
- **Oxide ink** (`ink`): all text on the wall, button outlines, the filled primary button, the slider accent and legend swatch borders.
- **Deep oxide** (`oxide-deep`): the ground of the reading panel.

### Secondary
- **Striker blue** (`striker-blue`): the striker and the lost-striker dots and swatch. A darker **aim blue** (`aim-blue`) draws the aim arrow, the striker's trail and its starting ring. A third, **focus blue** (`focus-blue`), is the focus outline on the wall.

### Tertiary
- **Heading gold** (`heading-gold`): headings and focus outlines inside the reading panel only.

### Neutral
- **Pistachio wall** (`wall`): the page ground and browser theme colour. `wall-hover` is its lighter hover fill.
- **Pale** (`pale`): text on oxide and on filled buttons.

### The board
`ply` playing surface with faint grain, `frame` and `frame-edge` for the rails, `board-ink` and `board-red` for the markings, `man-white`, `man-black` and `queen-red` for the pieces, `pocket` for the holes.

### The spark ramp
`spark-0` to `spark-6` encode men sunk, from 0 to six or more: near-black plum, through red and orange, to white. Striker lost is `striker-blue`, outside the ramp.

### Named Rules
**The Heat Means Men Rule.** The ramp encodes a count. Brightness rises with men sunk, and the legend always shows it beside the picture.

**The Blue Is The Striker Rule.** On the board and the picture, blue refers to the striker and nothing else.

## Typography

**Display Font:** Shrikhand (with Georgia, serif)
**Body Font:** Catamaran (with system-ui, sans-serif), weights 400 and 600

**Character:** A heavy, slanted signboard face for the name and headings, against a plain, open sans for everything that has to be read or operated. Both are self-hosted.

### Hierarchy
- **Display** (400, `clamp(2.5rem, 4.6vw, 4.2rem)`, 1; 2.6rem on narrow screens): the page title, on one line.
- **Headline** (400, 1.9rem, 1.15, balanced wrapping): section headings in the reading panel.
- **Result** (600, 1.4rem, 1.2): what the last shot sank.
- **Body large** (400, 1.125rem): reading-panel prose within 40rem, and the header introduction within 34rem at line height 1.35.
- **Body** (400, 1.0625rem, 1.5): default text and slider labels; slider values are 600.
- **Label** (400, 0.95rem; 0.875rem for axes on narrow screens): axis ends, legend and the picture's status line. The status line uses tabular figures.

### Named Rules
**The Two Voices Rule.** Shrikhand is for the title and headings only. Controls, values and data are Catamaran.

## Layout

The play area is a two-column grid: a square board and, beside it, the picture with its axes, legend and status. The board's side follows `min(46vw - 3rem, 100svh - 19.5rem, 46rem)` with a 22rem floor, so board, result and controls fit a desktop screen together. Result sits under the board, action buttons under the picture, and the three sliders span the full width below. The header is a single row with the title and introduction aligned to their bottoms. Side padding is `clamp(1rem, 3vw, 3rem)`.

At 820px and below everything stacks: picture first, then board (at most 26rem, centred), result, buttons, and one slider per row.

The reading panel is full-bleed, with its content centred in a 40rem measure. Headings have 2.6rem above and 0.5rem below.

## Elevation & Depth

The interface is flat: no box shadows. Sections separate by ground colour. Depth exists only on the board, where each piece casts a small soft shadow down and to the right.

## Shapes

Two forms. Controls are full pills with 2px ink outlines. Game surfaces and data are square-cornered: the board, the picture, the legend swatches and the reading panel. Circles belong to the game: men, striker, pockets and the crosshair reticle.

## Components

### Buttons
- **Shape:** pill, 2px `ink` border, at least 2.8rem tall.
- **Default:** transparent with ink text; hover fills `wall-hover`.
- **Primary:** filled `ink` with `pale` text; hover `ink-hover`. One per screen, the shot.
- **Toggle:** a pressed toggle takes the filled treatment.
- **Disabled:** half opacity, default cursor.
- **Focus:** 3px `focus-blue` outline, offset 3px. In forced-colours mode the primary button takes a `Highlight` border.

### Sliders
Native range inputs tinted with `ink`, 1.8rem tall, with the name at the left and the live value in 600 at the right above each.

### The picture
A pixel grid drawn without smoothing on `spark-0`. Power runs bottom to top and aim left to right, with the end values printed outside it. The current shot is marked by a reticle: a ring with four ticks, pale green (`#d9f0b4`) over a near-black outline (`#1b0509`), so it reads on any heat colour.

### Legend
A wrapping row of 1.05rem square swatches, 1px ink border, numbered 0 to 6+, followed by the striker-lost swatch.

### The board
Drawn in canvas, seen from above. Before a shot it shows the rack and a dashed `aim-blue` sight line with an arrow whose length follows power. After a shot it shows each moved piece's path as a thin translucent line. An invisible 56px circle over the striker is the drag handle. With reduced motion the final position appears without playback.

## Do's and Don'ts

### Do:
- **Do** keep the grounds flat and let the board and picture carry all the detail.
- **Do** show a legend and axis ends wherever the spark ramp appears.
- **Do** keep every control usable by touch, mouse and keyboard, with a visible focus outline that contrasts with its ground.
- **Do** switch to `heading-gold` for headings and focus on deep oxide.

### Don't:
- **Don't** use spark colours to decorate the interface.
- **Don't** use blue on the board or picture for anything but the striker.
- **Don't** add box shadows or cards to the wall.
- **Don't** set controls or data in Shrikhand.
