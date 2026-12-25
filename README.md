# Every Break

**[Open it](https://tringytrongy.github.io/every-break/)**

![The picture of all opening shots filling in, and a shot being played on the board](media/every-break.gif)

Every opening shot in carrom, played to the end and turned into one picture. Aim goes from left to right, power from bottom to top, and brighter dots sink more men. Tap a dot and the board plays that shot.

## What you can do

- Tap a dot, or drag from the striker towards the men and let go.
- Ask for the best break, and then for the steadiest one, which forgives a shaky hand.
- Look 8 times closer, as often as you like. In the hard-hit part of the picture, about half of the neighbouring dots still disagree at 512 times.
- Move the striker along the line. The whole picture is worked out again.
- Copy a link to a shot.

## What I found

The full picture is 480 aims by 320 powers, so 153,600 shots. The best dot (14.875° off straight, 657.8 cm/s) sinks six. Aim 0.01° wider and the striker goes in. Aim 0.01° straighter and it sinks two.

| | Aim | Sinks | With a hand off by up to 1° | Striker lost |
|---|---|---|---|---|
| Best dot, striker in the middle | 14.9° off straight, 6.6 m/s | 6 | 1.8 on average | 10% |
| Dead straight, striker in the middle | 0°, 7 m/s | 0 to 6, it varies | 2.1 on average | 0.5% |
| Striker halfway along its line | 20° back towards the men, 7 m/s | 0 to 8, it varies | 3.1 on average | 1.3% |

The averages are from 8,000 shots each, with aim off by up to one degree and power by up to 5%. A lost striker counts as nothing sunk. I searched aims half a degree apart from the middle and the halfway spot, and one degree apart at seven other spots. Anywhere from about a third to four fifths of the way along the line there is an aim that averages close to 3.

**Best break** takes the brightest dot. **Steadiest break** picks up to 28 promising spots from the picture, tries each 400 times with a shaky hand, and tries the best six 2,000 times more. Then it plays one shot from that spot that sinks about the average.

## How it works

The board does not move in small steps and hope for the best. For every moment the code works out what happens next (two men meet, somebody reaches the frame, somebody reaches a pocket) and goes to that time. The powder slows everything at the same rate.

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
- Phones, and computers with fewer than eight processor threads, play a smaller picture (38,400 dots).
- A perfectly straight shot from the middle reaches two men at exactly the same moment. The code has to take one of them first, so that one shot comes out lopsided. No dot in the picture is perfectly straight.
- The slowing is worked out in steps of 1/240 of a second, so the time of a knock is very slightly off.
- Checked in Chromium on a PC. Not on a real phone, not with a screen reader, not against a real board.

## Run it

```
node serve.js
npm test
```

Ten tests. Among them: 150 random shots end the same as their mirror images, men never overlap by more than 0.03 mm and never carry more energy than the striker brought (six shots, checked sixty times a second), and a lone striker stops where the powder says it should.

## Credits

Fonts: Shrikhand and Catamaran, both under the SIL Open Font License (see `fonts/`). Code under the MIT licence. Built with Claude Code.
