# Volume 1 · Build and explain a chat

Use the [practice chat](../examples/chat.html) and a blank sheet. Work with a copy in the book folder. Use invented questions. Try the written section without opening the answers.

## Revision notes

- 01.01–02. Match HTML tags and read the tree. A label points to an id. A form collects values by name. A button's type determines its ordinary action.
- 01.03–06. Find the winning declaration, then calculate the size of the box. Compare the layout at both sides of a breakpoint. A theme can change the values used by many rules.
- 01.07–09. Trace the value and type of every input. Evaluate the condition before entering the loop or choosing a return.
- 01.10–12. Follow references through new arrays and objects. A closure reaches names from its definition. A prototype supplies shared behaviour. A module controls which names other files can use.
- 01.13–15. Check the message format before reading fields. Register a handler for later use. Track the call stack, microtasks and ordinary tasks separately.
- 01.16–18. An awaited result can arrive later. A signal can request cancellation. A timer, a stored draft and the visible reply have separate lifetimes.

## Written assessment

Award one point for each correct prediction and one for the explanation. Total 20.

1. A label has for set to draft. The input has id question and name draft. Which attribute needs to change to link the label?
2. A paragraph has class hint. The rules `.hint { color: green; }` and `p { color: blue; }` appear in that order. Which wins for text colour?
3. A card declares width 240 pixels, horizontal padding 12 pixels per side and a two-pixel border. What is its content width under border-box sizing?
4. A grid has 920 pixels of space and a 20-pixel gap. Its columns use one and two shares. Find the widths.
5. What do `"2" + 3` and `2 + 3` produce? Name each result's type.
6. The messages array holds three objects. A filtered array contains the second object. Change its text through the filtered array. What can the original array now show?
7. A function returns `{ ...old, text: "New" }` for an object with text Old. What happens if the spread comes last?
8. In the parser exercise, compare `data: {bad}` with `data: {"text":4}`. Which fails at the grammar stage?
9. A synchronous script registers a timer, queues a microtask and prints End. Predict the print order if each callback prints its own name.
10. A fetch receives status 500. Explain why the response check can run. What changes if the request fails before a response arrives?

## Practical project · Give the user a reply counter

Add a counter below the practice chat's status. It should show the number of fully delivered replies in the current page. It starts at zero. Stopping a partial reply must leave the count alone. Sending another message must still work.

1. Sketch the three states from 01.18 and choose the one transition that increments the count.
2. Add a paragraph with its own identifier. Give it an initial label and value.
3. Find the new paragraph in the script. Give the current count a changeable name.
4. Update both the count and the displayed text at the selected transition. Explain why the shared finish function needs special care.
5. Test an empty draft, a stopped reply, two complete replies and a reload. Write the sequence of expected counts first.
6. Optional extension. Add a button that clears the conversation only while no reply is active. Decide what happens to the counter and explain your choice.

## Oral examination

1. Explain why there can be two different classes named trigger in separate CSS Modules.
2. Explain the difference between a closure and a shared method using the counters and rooms from 01.11.
3. Describe what happens from the instant a user presses Send until the first visible reply piece arrives in the practice chat.
4. Follow a real chat submission from the input component through the interface to the context. Name one difference in how the two applications locate the reply.

## Mastery checklist

- [ ] I can construct and label a usable form.
- [ ] I can predict a winning CSS rule and calculate a box's width.
- [ ] I can trace a loop and explain the return of a function.
- [ ] I can distinguish a new array from new objects inside it.
- [ ] I can read imports, exports, destructuring and the two uses of three dots.
- [ ] I can distinguish a parsing error, an unexpected value and a failed request.
- [ ] I can draw a submission, a partial answer, a stop and a restart.

## Choose a topic to revisit

If your counter increases when a reply stops, trace each call to finish in 01.18. If a value changes unexpectedly, repeat the object drawing in 01.10. If the interface appears frozen, trace the scheduled work in 01.15–17. If the layout breaks on narrow screens, repeat the grid and flex exercise in 01.05.

[Assessment answers](../solutions/volume-01.md) · [Reading order](../TABLE_OF_CONTENTS.md)
