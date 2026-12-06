# The Mystery Bug

> WeCode Coding Club · Challenge #1

**Play the app here: https://wcc1.tiiny.site/**

## The story

Meet the **Meetup Planner**: you type in the votes for each evening, and it names the winner. It works. Mostly.

Two users have sent us bug tickets. Each team gets one ticket and its own build of the app.

Your job: find out **exactly when** it goes wrong and **why**, and write a bug report so exact that the other team can reproduce your bug without asking you.

## The app

| Control | What it does |
|---|---|
| **Build A / Build B** | Switch between the two versions of the app (buttons at the top). |
| **Vote boxes** | One box per evening: Monday, Tuesday, Wednesday, Thursday. |
| **Pick the evening** | Reads the votes in the boxes and shows the winner. Every run is added to the **Run log**. |
| **Clear** | Resets the boxes. |
| **Restart app** | Starts the app from the beginning, like reloading the page. |
| **Code** | The panel at the bottom shows the real code of the selected build. |

The same code is in this repository: [`src/build-a.js`](src/build-a.js) and [`src/build-b.js`](src/build-b.js).

The whole app is in [`app/index.html`](app/index.html), the same page as the live link. You can also download it and open it in your browser.

## Team A · Build A · Ticket #101

### The wrong evening wins

> **From Aino:** "Our vote: Monday 4, Tuesday 9, Wednesday 7, Thursday 12. Thursday clearly has the most votes, but the planner says Tuesday wins with 9 votes. I checked my typing three times. Last month, with a smaller group (3, 5, 2, 8), it worked perfectly."

**Your mission:** Find out exactly when the planner goes wrong, and why. Then write a bug report so exact that the other team can reproduce your bug without asking you.

In the app, use **Build A**.

## Team B · Build B · Ticket #102

### Same numbers, different answers

> **From Marco:** "First count: Monday 4, Tuesday 9, Wednesday 7, Thursday 12. The planner said Thursday wins with 12 votes. Fine. Then I corrected Thursday to 8 and pressed the button again: still Thursday, with 12 votes. There is no 12 on my screen! Clear didn't help. My friend typed the same numbers on her laptop and got Tuesday."

**Your mission:** Find out exactly when the planner goes wrong, and why. Then write a bug report so exact that the other team can reproduce your bug without asking you.

In the app, use **Build B**.

## How to work

1. **Explore:** use the app from the outside only. No code yet: reproduce the ticket, then hunt for the shortest example.
2. **Build:** read the code of your build. Find the cause and fill in the bug report.
3. **Test:** swap reports. The other team follows your report exactly as written, with no questions.
4. **Review:** a quick fix will arrive during the session. Would you ship it? Find one test that proves your answer.

## Your bug report

Answer these four questions for your build.

1. **Shortest example:** the fewest steps that show the bug. Step 1 is always: press **Restart app**. What should the planner say, and what does it say?
2. **Your rule:** the planner gets it wrong exactly when … and it gets it right when …
3. **Cause:** which line(s) of the code, and why?
4. **Fix:** what should the planner do instead? Exact steps, in plain words.

**Exact steps:** one action per step · say what to type and what to press · no "obviously" · someone who has never seen your screen must get the same result.

**Level up (optional):** fix the code in the app's Code panel, then run your shortest example again.

## How to read the code

The code is JavaScript. Text after `//` is a note for humans; the computer skips it. The lines outside the functions run **once**, when the app starts. On every press of **Pick** the app runs `readVotes`, then `announce`.

| Code | Meaning |
|---|---|
| `votes` | a small table: for each evening, what was read from its box |
| `for (… of EVENINGS) { … }` | do the part in braces once for each evening, Monday first |
| `if (a > b) { … }` | do the part in braces only when `a` is greater than `b` |
| `let x = …` | make a box called `x` whose content can change later; with `const` it cannot |
| `function name(…) { … }` | a named part of the program; it runs each time it is called |
| `document.getElementById(evening).value` | whatever is in that evening's box on the page |
