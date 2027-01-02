# Volume 1 · Assessment answers

## Written assessment

1. Change the label's for value to question or give the input the id draft. The association uses the identifier.
2. Green wins. The class selector has greater specificity than the tag selector under these conditions.
3. Subtract 24 pixels of padding and four pixels of border from 240. The content width is 212 pixels.
4. The available space after the gap is 900 pixels. The tracks take 300 and 600 pixels.
5. The first gives the string 23. The second gives the number 5. A string operand leads to concatenation here.
6. The original array's second object now shows the new text. The collection returned by filter shares the object.
7. The later spread supplies the earlier value Old. The newly created object still has a distinct identity.
8. The first fails JSON parsing. The second parses successfully but its number fails the string check.
9. End, microtask, timer. The current synchronous work finishes before the microtask and the next timer task.
10. An HTTP response is available even when the status reports an error. The program can test ok. A failed exchange can reject fetch before that response check.

## Practical project

Place this paragraph after the status element.

~~~html
<p id="count">Completed replies: 0</p>
~~~

Add these two declarations in the script next to the other element lookups.

~~~js
const countNode = document.getElementById("count");
let completed = 0;
~~~

The first line finds the new element. The second starts the changing number at zero. Inside the final branch of deliver, just before the call to finish with Ready, insert these lines.

~~~js
completed++;
countNode.textContent = "Completed replies: " + completed;
~~~

The increment happens once after the final piece. The second line joins a label to the new number and updates the paragraph. The Stop path calls finish without reaching this increment. Putting the increment in finish itself would count stopped replies too.

Expected counts are zero at startup, zero after a blank submission, zero after stopping, one after the first complete reply, two after the second and zero after reloading. For a clear button you could keep a lifetime count for this page or reset the count with the displayed history. Give the label a meaning that fits your choice.

## Oral examination

1. Each module supplies its own mapping from local names to generated classes. The same local spelling can therefore connect to different rules.
2. Each returned counter can keep access to its own total. Room objects share a method through a prototype. The receiver supplies the particular name used by that method.
3. The form handler prevents default submission, checks the trimmed draft, appends a question and placeholder, changes the controls and sets a timer. The callback later appends text to the retained reply node.
4. ChatInput calls onSend. ChatInterface supplies handleSendMessage, which can call the context's sendMessage. The context creates an identified reply and updates the matching entry. The practice page keeps an element reference directly.

[Return to the assessment](../exercises/volume-01.md)
