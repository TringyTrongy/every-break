# Every Break

**[Open it](https://tringytrongy.github.io/every-break/)**

![The picture of all opening shots filling in, and a shot being played on the board](media/every-break.gif)

Every opening shot in carrom, played to the end and turned into one picture. Aim goes from left to right, power from bottom to top, and brighter dots sink more men. Tap a dot and the board plays that shot.

## What you can do

- Tap a dot, or pull on the board to aim and let go.
- Ask for the best break, and then for the steadiest one, which forgives a shaky hand.
- Look 8 times closer, as often as you like. In the hard-hit part of the picture, about half of the neighbouring dots still disagree at 512 times.
- Move the striker along the line. The whole picture is worked out again.
- Copy a link to a shot.

## What I found

With the striker in the middle, on the full picture of 153,600 dots:

| | Aim | Sinks | With a hand off by up to 1° | Striker lost |
|---|---|---|---|---|
| Best dot | 14.9° off straight, 6.6 m/s | 6 | 1.9 on average | 10% |
| Steadiest | 3.1° off straight, 6.7 m/s | 2 | 1.6 on average | 0.5% |

The averages are from 4,000 shots each, with aim off by up to one degree and power by up to 5%.

## How it works

The board does not move in small steps and hope for the best. For every moment the code works out what happens next (two men meet, somebody reaches the frame, somebody reaches a pocket) and goes to exactly that time. The powder slows everything at the same rate.

- `src/carrom.js`: the board and the physics. It has its own sine and cosine, so that every browser gets the same digits and a shared link plays the same shot.
- `src/map.js`: which dots to play next, the colours, best and steadiest.
- `src/worker.js`: plays rows of dots, on all but one of your processor cores (twelve at most).
- `src/board.js`, `src/app.js`: drawing and the page.

### The bug the picture found

My first version moved in fixed steps and dealt with touching men in list order. It gave a bright streak on the left and none on the right. The board is symmetric, so that could not be right. Now the knocks happen in order of time, a shot and its mirror image end the same way in every test, and making the time step four times smaller does not change the averages.

## What is missing

- Men do not spin, and they do not rub against each other or the frame.
- Sizes and weights follow Wikipedia's [carrom](https://en.wikipedia.org/wiki/Carrom) page. The pocket size (4.45 cm), the powder (1.1 m/s lost every second), the bounce of men and frame, the base lines, and 7 m/s as the hardest shot are my own choices.
- The men start 0.2 mm apart. Set them 0.05 mm apart and the averages move by up to about a quarter, so how you stack them matters.
- No rules beyond the break: no covering the queen, no fouls except losing the striker.
- Phones play a smaller picture (38,400 dots).
- Checked in Chromium on a PC. Not on a real phone, not with a screen reader, not against a real board.

## Run it

```
node serve.js
npm test
```

Nine tests. Among them: mirrored shots end the same, no two men overlap, nobody gains energy, and a lone striker stops where the powder says it should.

## Credits

Fonts: Shrikhand and Catamaran, both under the SIL Open Font License (see `fonts/`). Code under the MIT licence. Built with Claude Code.
