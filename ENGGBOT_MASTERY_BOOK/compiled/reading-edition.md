<a id="contents"></a>

# ENGGBOT: From Zero to Source Code

The Complete Journey from an Absolute Beginner to an Independent Software Engineer

**Reading edition in progress**

- [00.01 · What happens when you change a theme?](#c00.01)
- [00.02 · Bits, bytes and the cost of a choice](#c00.02)
- [00.03 · How a letter travels in pieces](#c00.03)
- [00.04 · From written instructions to a running program](#c00.04)
- [00.05 · Operating systems, processes and threads](#c00.05)
- [00.06 · Finding a file from two starting points](#c00.06)
- [00.07 · Reading safely with an editor and an AI assistant](#c00.07)
- [00.08 · Shell, Bash and working directory](#c00.08)
- [00.09 · Environment settings without secrets](#c00.09)
- [00.10 · Git snapshots, diffs, branches and GitHub](#c00.10)
- [00.11 · Packages, npm, pip and locked versions](#c00.11)
- [00.12 · Localhost, ports and the internet](#c00.12)
- [00.13 · Resolving a web address](#c00.13)
- [00.14 · Inside a browser](#c00.14)
- [00.15 · HTTP, HTTPS and the client–server exchange](#c00.15)
- [00.16 · Two environments for one application](#c00.16)
- [01.01 · HTML documents, elements and attributes](#c01.01)
- [01.02 · Forms, buttons and accessible DOM trees](#c01.02)
- [01.03 · Selectors, type and colour](#c01.03)
- [01.04 · Boxes and positioning](#c01.04)
- [01.05 · Responsive layout with flex and grid](#c01.05)
- [01.06 · Themes, motion, modules and utilities](#c01.06)
- [01.07 · Values, names and references](#c01.07)
- [01.08 · Decisions and repetition](#c01.08)
- [01.09 · Functions, inputs and results](#c01.09)
- [01.10 · Collections and transformations](#c01.10)
- [01.11 · Scope, closures and prototypes](#c01.11)
- [01.12 · Unpacking values and loading modules](#c01.12)
- [01.13 · Errors, patterns and JSON](#c01.13)
- [01.14 · DOM events and a chat draft](#c01.14)
- [01.15 · Stack, tasks and microtasks](#c01.15)
- [01.16 · Promises and asynchronous requests](#c01.16)
- [01.17 · Timers, cancellation and storage](#c01.17)
- [01.18 · Assemble the plain browser chat](#c01.18)
- [02.01 · From values to inferred types](#c02.01)
- [02.02 · Contracts for structured data](#c02.02)
- [02.03 · Unions, intersections and generic types](#c02.03)
- [02.04 · Guarding unknown input](#c02.04)
- [02.05 · Functions, modules and declarations](#c02.05)
- [02.06 · TSX, compilation and runtime checks](#c02.06)

[Word index](#words) · [Python example](#pieces) · [Answer keys](#a00.01)
 · [Volume 0 assessment](#assessment)
[Volume 1 assessment](#assessment-01)


<a id="c00.01"></a>

# 00.01 · What happens when you change a theme?

Start here. You need a pencil and two scraps of paper. By the end you should be able to predict two clicks, distinguish the parts of a computer you can touch from the rules they follow, and explain why a screen can look right while a preference is lost.

## A button needs a memory

Imagine the ENGGBOT landing page is light. You press the theme button once. Now the page is dark. Press the same button again and the page becomes light.

Stop here. If all I told you was “the button was pressed,” could you predict the next colour?

Try starting in dark instead. The same instruction produces the opposite result. We need one more piece of information, the **current theme**. Information a machine can use is called **data**. The part of the information that describes the situation right now is called **state**. Even before you write code, asking “what does the machine have to remember?” tells you something about the design.

Write CURRENT on one scrap and SAVED on the other. Write light on both. Cover SAVED with your hand.

1. Read CURRENT. If it says light, say dark. Otherwise say light.
2. Cross out CURRENT's old word and write the word you just said.
3. Show CURRENT to an imaginary reader.
4. Uncover SAVED and copy CURRENT onto it.

Repeat once. The instruction stayed fixed. The data changed. A **program** is a set of instructions a computer can follow. You just acted as the part that follows instructions. A paper instruction can rely on you understanding “copy.” A real computer needs that action broken down into smaller operations it can perform.

| Moment | Current | Saved | What the reader sees |
|---|---|---|---|
| Start | light | light | light |
| First decision, before writing | light | light | light |
| Show changed card | dark | light | dark |
| Copy finished | dark | dark | dark |
| Second turn finished | light | light | light |

The third row is worth lingering over. Two answers to “what is the theme?” are correct at once, depending on which card you read. That is a useful way to think about bugs, the name programmers give to mistakes in behaviour.

## Put the work inside a computer

A **computer** is a programmable physical device that takes input, processes data according to instructions and can store or output results. The same device can switch a theme or display a conversation because the instructions and data can change. **Hardware** means physical parts. **Software** includes the programs directing those parts. A mouse is hardware. The browser, the program that displays a website, is software. A press becomes an input the browser can report to the page.

    1  mouse or touch → browser reports a press
                                  ↓
    2  working memory [light] ↔ processor applies rule
                                  ↓
    3                     new choice [dark]
                             ↙          ↘
    4          page appearance          saved preference

Read from the top down. Brackets show example data. A double arrow means read and write. The fork shows two uses of one result, without promising which finishes first. This is a teaching model of client/src/components/ThemeToggle.tsx lines 40–54 and 77–78.

The **central processing unit**, or CPU, is hardware that carries out basic instructions such as comparing two numbers. It follows many such instructions to do the work we described in one sentence. **Random access memory**, or RAM, is working space for instructions and data in use. Random access means a location can be selected directly, like opening a numbered drawer without emptying every earlier drawer. Ordinary RAM loses its contents when power is removed.

**Storage** such as a solid-state drive can keep information without power. A useful picture is a desk for RAM and a filing cabinet for storage. The CPU is the worker at the desk. The picture breaks down because a CPU has smaller working spaces of its own, and the browser can postpone writing to a drive. The cards describe what information is available. They cannot tell us which physical part currently holds each copy.

Why keep two copies at all? Working information lets the page respond now. A saved preference gives a later visit somewhere to look. Browsers provide a named store called **local storage** for a site to keep small pieces of text between visits. A user can clear it. Access can also fail. Seeing a dark page proves very little about the next visit.

## Read a real decision aloud

The project is a collection of named documents called files. A path gives directions to one. Starting in the project, open the folder client, then src, then components, then the file ThemeToggle.tsx. The slashes in the path above separate those steps. Line numbers count from one, including empty lines. There is no need to run ENGGBOT.

At client/src/components/ThemeToggle.tsx line 48 you will find this exact line.

```tsx
    const nextTheme = theme === "light" ? "dark" : "light";
```

Read it from the middle first. “Is theme exactly the text light? If yes choose dark, otherwise choose light.” Then read the left. “Give the answer the name nextTheme.”

- The spaces before the words help show which instructions belong together. The capital T separates two words in one name.
- Quotes tell the reader that the letters inside are data. Without quotes, theme asks for the value associated with a name.
- Three equals signs ask a question about exact equality. The question mark introduces the yes choice. The colon introduces the other choice. Only the chosen side supplies the answer.
- The single equals sign gives a name its initial value here. The word const prevents assigning a different value to that same name during this use. A later press can start a fresh calculation. The semicolon marks the end of this instruction.

After this line, if theme was light, nextTheme means dark. Nothing in that line alone changes the page. This distinction between **computing** a result and **using** it will return throughout the book.

Follow the numbers in the file, jumping backward when necessary. Lines 77–78 connect the button to the instructions called handleClick at 47. Line 48 chooses. Lines 51–54 prepare the appearance change and name a step that requests the new state. Lines 57–72 arrange to take that step during a visual transition if supported, or directly otherwise. Lines 40–45 describe work to do when the choice is applied, including removing old appearance labels, adding the chosen one and saving it. A label called dark selects styling in client/src/index.css lines 37–38. The file order describes several pieces of work. The click determines when some of them run.

## A detective problem with three starting rules

What if there is no saved word and the computer prefers light? Read these source observations separately.

| Place | What it would choose under those conditions |
|---|---|
| client/src/components/ThemeToggle.tsx 25–38 | dark, because even the last choice inside the browser is dark |
| client/src/contexts/ThemeProvider.tsx 14–27 | light, because the dark preference check fails and the last choice is light |
| client/src/App.tsx 121–128 | dark as the replacement for a missing saved word |

The provider is a piece of software meant to share a choice. The button also keeps its own choice. Both can write under the same saved name. App.tsx line 132 includes the button conditionally, leaving it out on the login and sign-up paths. The surrounding provider appears in client/src/main.tsx lines 6–10. These are facts from reading the files. The three predictions assume each reads the original empty store. If one writes before another reads, that assumption can fail. We have not measured the final colour in a running browser.

A good investigation asks which piece read which word, when, and which piece wrote last. Simply finding a file named ThemeProvider would miss the other two.

## Practice before checking

1. Guided. Begin with both cards dark. Stop after showing the changed card. Copy down both words. Pretend the page is closed and rebuild CURRENT from SAVED. Which word returns?
2. Independent. Start with the invented word blue. Apply line 48 twice, accepting each result. Does the first press always produce dark?
3. Diagnose. A classmate claims the colour survived because RAM is permanent. Give a different explanation and one paper experiment that distinguishes the copies.
4. Revision. Say aloud which part is input, which rule computes, what information changes and which two results a tester should inspect.

**Takeaway.** A click is input. A rule reads state and calculates a new value. Displaying and saving are separate work. You can trace those responsibilities before you know how to write the whole program.

[Check your reasoning](#a00.01) · [Reading order](#contents) · [Next, how much information does the choice need?](#c00.02)


<a id="c00.02"></a>

# 00.02 · Bits, bytes and the cost of a choice

[Previous lesson](#c00.01) introduced CURRENT and SAVED. Keep those cards. Today the challenge is to send their contents using only marks in boxes. You will work out how many boxes you need, read an unfamiliar binary number and spot when a proposed representation loses information.

## One question per box

Suppose your partner can see a lamp across the room. They know when to look. You agree that off means light theme and on means dark theme. Set the lamp once. Your partner can recover your choice without hearing you say a word.

Why two positions? A physical circuit can be designed to recognize a range of low voltages and a separate range of high voltages. Small variations within either range then give the same answer. A lamp suggests a convenient picture, though a real memory cell need not emit light or store its information in exactly this way.

A **bit**, short for binary digit, can have one of two values. We write them as 0 and 1. **Binary** means using two alternatives here. The agreement that gives a pattern a meaning is an **encoding**. Reading it back is **decoding**. If your partner reverses the agreement, the signal can arrive perfectly and the answer can still be wrong.

Take a pen. Write 0 for light and 1 for dark. Start both cards light. Click, show the page, then save. Predict the middle row before following the arrows.

    CURRENT  SAVED
       0       0       both light
       ↓       │
       1       0       changed, waiting to save
       │       ↓
       1       1       both dark

Read downward. An arrow indicates a changed box and a vertical stroke means keep its old value. The two columns model the result of client/src/components/ThemeToggle.tsx lines 48 and 54 followed by the save at 44. The implementation uses text. This figure shows a possible encoding on paper.

## How much can two boxes say?

List every pattern systematically. Fix the left box at 0 and try both choices on the right. Repeat with 1 on the left.

| Pattern | Current | Saved |
|---|---|---|
| 00 | light | light |
| 01 | light | dark |
| 10 | dark | light |
| 11 | dark | dark |

There are four situations. If you had only a single lamp and one chance to look, at least two situations would have to share an answer. The reader could never tell those situations apart. This is a way to prove a representation is too small.

For every old pattern, a new box can be 0 or 1. So each added box doubles the count. Follow the pattern from one through eight boxes.

| Bits | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Patterns | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 |

In this book a **byte** is eight bits. You will see the shorthand 2⁸, read “two to the eighth power.” It means multiplying eight copies of two. It counts the possible patterns in one byte. A byte holds one of them at a time.

## Another agreement turns marks into numbers

Your partner wants to send a count instead of a theme. We can assign a value to each position. In the familiar number 23 the 2 contributes two tens and the 3 contributes three ones. Moving one position left multiplies the place value by ten. In binary the multiplier is two. Begin at the right with one. Double as you move left.

    weight   128  64  32  16   8   4   2   1
    mark       0   0   0   0   1   1   0   1
    keep       0   0   0   0   8   4   0   1

Each column asks whether to keep the weight directly above it. Add the bottom row. Eight and four make twelve. One more gives thirteen. The marks 00001101 therefore represent thirteen under this agreement. Leading zeros occupy space but add nothing. This paper diagram prepares you to read the bytes consumed in AI_UI/src/app/api/chat/stream/route.ts line 124.

Try going backwards with nineteen. The largest weight that fits is sixteen. Mark it and subtract it, leaving three. Eight and four are too large. Two fits, leaving one. One fits, leaving zero. Fill the remaining columns with zeros. You should have 00010011. Decode again to check.

By counting from zero and using only whole numbers at least zero, we get an **unsigned integer** representation. All zeros give zero. All ones give 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1, which is 255. That accounts for 256 numbers because zero took the first place. To represent 256 itself with this rule we need the next position on the left.

## Back to the real button

At client/src/components/ThemeToggle.tsx line 44 the browser receives this instruction.

```tsx
    localStorage.setItem("theme", theme);
```

Say “ask local storage to save the current choice under the label theme.” The dot selects an operation offered by the store. Parentheses enclose the information we supply. A comma separates two pieces. The quoted word names the slot. The unquoted name supplies its current contents. The final semicolon ends the instruction. Substitute dark mentally. The slot is still called theme. Its contents are now the four letters d, a, r, k.

At line 27 the matching read asks for that label. What if you saved the digit 1 as text instead? Line 48 from the last lesson compares against the word light. A saved text 1 and a saved text 0 would both fail that test. You changed the writer's agreement without changing the reader's. When debugging a surprising value, record both the received pattern and the rule that interprets it.

One bit is enough to distinguish two valid choices in our model. That tells us nothing exact about the physical space used for a browser's text, labels, bookkeeping or an absent entry. Suppose the setting can also be missing. You now have three situations. One bit is insufficient unless you keep track of absence somewhere else.

## Practice

1. Guided. Decode 01000001 by writing only the weights you keep. Then change its rightmost bit. By how much does the answer change?
2. Independent. Invent a two-box code for light, dark and follow the computer. Reserve one pattern for an error. Give an input that would expose a reader that incorrectly examines only the right box.
3. Design. You must remember three possible current choices and three possible saved choices independently. Do three bits suffice? Prove it.
4. Revision. A friend calls 10 “ten.” Give two other defensible readings using this chapter. Which question should you ask first?

**Remember.** Bits count alternatives. A byte gives eight positions. The encoding tells you whether to read those positions as a number, a pair of settings or something else.

[Answers](#a00.02) · [Next, how a letter travels in pieces](#c00.03)


<a id="c00.03"></a>

# 00.03 · How a letter travels in pieces

In [00.02](#c00.02) you decoded a byte as a number. Now imagine the answer to a chat question ends with café. The computer receives part of the last letter, then pauses. Should it show a broken symbol? Wait for the whole reply? Neither is necessary. By the end you will be able to draw what must be remembered during that pause.

## A number for a character

Try a homemade alphabet. Give A the number 1, B the number 2 and C the number 3. Send 3, 1, 2. Your partner can read CAB. Now send a lowercase letter, an accent or a character from a different alphabet. The table is silent. Two people could extend it in different ways and misread each other's work.

**Unicode** provides a shared system of numbered positions called **code points**. A capital A has the number 65. The single precomposed letter é has the number 233. Precomposed means the letter and accent already have one entry together. A printed shape can also be assembled from several entries, such as an e followed by a combining accent. Counting visible shapes, code points and bytes can therefore give three different answers.

Think of a library catalogue. An entry number identifies a work. A packing rule tells the librarian how to send it. The analogy breaks down because a computer can recover a number directly from the marks in the package. It need not go to a library to fetch the original letter. Drawing the letter on screen is a later job.

**UTF-8** is one rule for turning Unicode text into bytes and back. Common English letters fit in one byte. Other characters can take two, three or four bytes per encoded Unicode scalar value, meaning a code point allowed in this encoding. UTF-8 reserves certain leading marks to tell the reader what comes next.

## Build the bytes yourself

Start with 65. The previous exercise gave 01000001. The initial zero says that this is a complete one-byte unit. In the UTF-8 agreement it represents A.

For 233, keep 128, 64, 32, 8 and 1. Check the sum. The binary digits are 11101001. Although the number fits in eight positions, its first mark is 1. A reader expecting the one-byte rule would lose the boundary. For numbers from 128 through 2047 the rule uses two bytes with eleven available data positions.

    number padded to eleven positions       00011  101001
    first byte template                     110xxxxx
    second byte template                            10xxxxxx
    filled bytes                            11000011 10101001
    ordinary numbers                        195      169

Read down. Each x is a space for one data bit. Keep the five left bits together and the six right bits together. The fixed 110 announces two bytes. The fixed 10 starts a continuation byte. Check the first result by adding 128, 64, 2 and 1. The second keeps 128, 32, 8 and 1. The figure uses invented input for the decoder in AI_UI/src/app/api/chat/stream/route.ts lines 80 and 124.

Work backwards. Strip the first three marks of 11000011 and the first two of 10101001. Join 00011 and 101001. Drop the padding zeros. You recover 11101001. In real decoding the reader also checks whether the sequence is permitted. Joining arbitrary marks would accept malformed input.

## Two waiting rooms

A **stream** makes data available in successive pieces called chunks. A chunk can end anywhere. Imagine slips of paper arriving through a letterbox. Keep a partly delivered letter on one tray and a partly delivered sentence on another. A computer uses working memory for both. Unlike a person, it cannot guess that the sender intended a particular word.

Consider the invented text café followed by a line break. The numbers 99, 97 and 102 encode c, a and f. The number 10 encodes a line break here. A **buffer** is temporary space used to hold data until the next step can use it.

| Incoming bytes | What the decoder remembers afterward | Newly decoded text | Text still waiting for a line break |
|---|---|---|---|
| 99 97 102 195 | 195 | caf | caf |
| 169 | nothing | é | café |
| 10 | nothing | line break | empty, the line can be handed on |

At the first pause, three letters are already known. A decoder that threw away 195 would have no way to interpret 169 correctly. At the second pause there is no incomplete character, yet a line is still waiting. This is why remembering bytes and remembering text solve different problems.

## An optional experiment that runs offline

You can complete this on paper. If you have Python 3, a program that reads instructions written in the Python language, open [pieces.py](#pieces) in a Python editor and choose Run. Alternatively, from the book folder in a terminal, the text window for commands introduced in 00.08, enter `python3 -I -B examples/pieces.py`. Spaces separate the program name, two options and the file path. The options isolate Python from user settings and prevent writing cached instruction files. Only this example is needed. Predict how many lines will contain a letter first.

```python
import codecs
reader = codecs.getincrementaldecoder("utf-8")()
print(repr(reader.decode(bytes([195]))))
print(repr(reader.decode(bytes([169]))))
print(repr(reader.decode(b"", final=True)))
```

1. Read import as “make this collection of tools available by name.” Python includes codecs for working with encodings.
2. The dot selects a tool. The first parentheses supply the quoted encoding name. The tool returns a way to make a reader. The second, empty pair asks it to make one now. The equals sign associates the name reader with this particular reader. Incremental means it can continue where it stopped.
3. Read from the inside out. Square brackets hold a list containing one number. The operation bytes makes a piece of binary data from it. The reader's decode operation takes that piece and returns whatever text is ready. The operation repr makes even empty text visible by showing quotes. The outer print displays that result. Every opening parenthesis has a matching closing one. The line ends without a semicolon in Python.
4. The same reader takes 169. Its remembered 195 completes the pair. Repeating line 2 between these steps would lose that memory.
5. The b before the quotes marks bytes. Empty quotes mean no more bytes. After the comma, final=True names an option and switches it on. The capital T matters. This tells the reader to finish, even if it was waiting.

Expected and locally observed output follows.

```text
''
'é'
''
```

The first line means “nothing ready.” The last means “nothing left.” Try replacing the two numbers with 65 and 66 in your own copy. Then try omitting the fourth line of the original. Python's reader normally reports an incomplete sequence at the final step in that case. A program can instead substitute a replacement character. Check the decoder's error policy before predicting which response you will see.

## What ENGGBOT actually reads

In client/index.html line 5, the page announces its own encoding.

```html
  <meta charset="UTF-8" />
```

The angle brackets delimit a description. The name meta supplies information about the page. The word charset labels the encoding, the equals sign connects the label to its quoted value, and the slash before the closing bracket is optional on this HTML element, which has no contents. This describes a page. The chat reader has a separate choice.

In AI_UI/src/app/api/chat/stream/route.ts lines 80–81, a section named consumePass prepares two kinds of memory.

```ts
        const decoder = new TextDecoder();
        let buffer = '';
```

The first line names a newly made text reader. The word new requests an instance, one individual reader with its own memory. Empty parentheses supply no options. This reader defaults to UTF-8. The name decoder stays attached to it as its internal memory changes. The word let permits replacing the value named buffer. Two single quotes mean empty text. This is the second tray.

At lines 124–126, each incoming piece goes through these steps.

```ts
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';
```

- Read the first line as “decode this piece and append the result to the text we already have.” The name value holds incoming bytes. Curly braces group options. The colon connects the option stream to true, telling the decoder that more bytes may follow. The plus followed by equals joins text and stores the result back.
- The next line splits the text into a list at each line break. Inside quotes, backslash followed by n stands for one line break. If there is none, the entire text becomes the single list item.
- The last line removes and returns the last item with pop. Two vertical bars provide a fallback here. If the removed item is empty or missing, retain empty text. After café and a line break, the list initially contains café and an empty last item. Removing that item leaves café for processing.

Lines 128–130 send the remaining complete lines to handleLine. Lines 86–88 show why our invented café alone would be ignored there. The reader expects a prefix written `data:`. Our table demonstrates the framing step only. At an ordinary end, lines 133–138 finish decoding and consider leftover text even without a final line break. Cancellation skips that particular block. The Python experiment verifies a decoding principle independently. It cannot confirm an external provider's behaviour.

## Practice

1. Guided. After 65, 195 arrive together, what is available as text? What is still held as a byte? Now deliver 169 and 10 together.
2. Independent. Predict every output line of the modified Python example using 65 and 66. Explain why there is a third line.
3. Debug. A developer keeps the text buffer but creates a new decoder for every chunk. Construct two different deliveries of the same bytes that expose the problem.
4. Revision. Explain why a line may reach handleLine and still produce no answer. Does changing the page encoding declaration repair missing stream bytes?

**Takeaway.** An encoding gives bytes meaning. An incremental decoder preserves unfinished characters. A separate text buffer preserves unfinished lines. Track each separately when the result looks wrong.

[Answers](#a00.03) · [Reading order and upcoming lesson 00.04 on executing written instructions](#contents)


<a id="c00.04"></a>

# 00.04 · From written instructions to a running program

[00.03](#c00.03) showed how bytes become letters. If those letters spell an instruction, what makes a computer obey it? By the end you will be able to step through a tiny machine, explain why simply saving text does nothing, and distinguish a translation failure from a failure while running.

## Build a machine with a pencil

Write 65 on paper. In the last lesson it could represent A. On a calculator it might be a quantity. Now imagine a machine designer assigns 65 the meaning “add one.” The number alone cannot decide. We need rules about which bytes are instructions and how to interpret them.

A **programming language** is a set of rules for expressing computations. **Syntax** is the part about the permitted arrangement of marks. The meaning of those marks is called **semantics**. Imagine a recipe. “Add one spoonful” follows an ordinary pattern. Whether the spoon holds sugar or salt matters even when the wording is perfectly formed. A cook can guess a missing step. A processor follows its defined rules, including what to do when an instruction is invalid.

Here is an invented machine with four instructions. It has a small working box called a **register** inside the processor. Call ours R. It also keeps the number of the next instruction in a second box, the **program counter**. Each row is one instruction in this model. Real instructions can occupy different numbers of bytes.

| Code | Read aloud | Effect |
|---|---|---|
| 10 followed by a number | Load | Replace R with that number |
| 20 | Add one | Increase R by one |
| 30 | Show | Copy R to the output as a number |
| 40 | Stop | End this run |

Copy these rows onto paper. The left numbers are addresses, labels for where to look. The vertical line separates an address from its contents.

    0 | 10  64
    1 | 20
    2 | 30
    3 | 40

Put your finger on row zero. Read the instruction (**fetch**), look up what its code means (**decode**), then perform it (**execute**). Advance to the next row unless stopped. Predict the output before looking below.

| Row fetched | R before | Action | R after | Output so far |
|---|---|---|---|---|
| 0 | unknown | Load 64 | 64 | empty |
| 1 | 64 | Add one | 65 | empty |
| 2 | 65 | Show | 65 | 65 |
| 3 | 65 | Stop | 65 | 65 |

Notice that 64 was used as data because the instruction at row zero required an extra number. The machine never tried to execute 64. Also notice that the output is the number 65. Showing A would require another rule about interpreting numbers as text.

    instruction memory → fetch → decode → execute → output if requested
                           ↑                ↕
                    program counter     register R

Read left to right. Upward input selects the row. The double arrow indicates that execution can read or change R. This is a teaching machine for the output request in AI_UI/test.java line 3. Its invented codes cannot run on your CPU.

## Who translates a request?

**Machine code** consists of instructions encoded for a particular processor design. People generally write **source code**, the human-readable expression of a program. Translating it lets people use meaningful names and reuse one source design on several machines.

A **compiler** translates a program into another form. An **interpreter** carries out instructions by examining a representation of the program as it runs. A **runtime** is the supporting environment that makes execution possible, for example by managing memory and providing output operations. These jobs can coexist.

Imagine writing “show the result” on a card. One person could translate that card into our numeric instructions before the session. Another could read the card during the session and perform its meaning. Either way someone has to supply the output device. A real interpreter is itself software executing on hardware. It can work on already translated instructions. The two-person analogy hides that overlap.

## One real request for output

Here is AI_UI/test.java lines 1–5. Java is a programming language. For this first reading, follow the nesting from the outside in.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

1. The word class introduces a named grouping of code. Its name is Main. Public means it is intended to be accessible from outside this grouping. The opening curly brace begins its contents.
2. Lowercase main names a starting operation recognized by the usual Java launcher. Case matters. Public makes the operation accessible. Static lets the launcher use it without first making an individual Main object. An object is an individual software item made according to a definition. Void means the operation hands no result value back to its caller. Inside parentheses, String means text, the brackets mean an array, an ordered collection, and args names the collection of starting words. The second opening brace begins the steps.
3. Follow the dots. Start at Java's System, select out, its standard output destination, then ask println to print one line. Parentheses carry the text. Quotes keep the comma, space and exclamation mark inside that text. The semicolon ends the request.
4. The inner closing brace ends main.
5. The outer closing brace ends Main.

If launched successfully in a compatible environment, the expected visible line is `Hello, World!`. The output goes to a destination while the operation itself returns no value. A person can receive a printed receipt even if the printer sends no number back to the program. A separate caution here is the filename. A conventional Java file compiler expects a public Main class in Main.java. The repository example is named test.java. Seeing that text in a file does not establish that someone ran it successfully.

## Follow the build recipe without running it

A **build** prepares usable outputs from source. Java often compiles to **bytecode**, instructions for a software-defined machine called the Java Virtual Machine, or JVM. A JVM implementation can interpret bytecode or translate it further into processor instructions. A **JAR** is an archive that can group compiled classes together. Think of a parcel containing several instruction sheets. Packaging them does not execute them.

AI_UI/scripts/build-java-runner.sh lines 6–8 name source, output and archive locations. Lines 10–11 remove and recreate build material, so keep this a reading exercise. Lines 15–17 use the Java compiler to target Java 8 compatibility and read UTF-8 source. The inputs are Bridge.java and InMemoryRunner.java. Line 19 packages the output. Look back at the five-line program above. Its filename never entered this list.

AI_UI/public/workers/javaWorker.js line 15 names a corresponding archive in the browser runtime's view of files. Lines 103–113 initialize CheerpJ, software for running Java in this setting, ask it to load the library, then look for InMemoryRunner. If the lookup yields no class, the code raises an error before marking initialization complete. A matching archive name is evidence of intended integration. It cannot establish that a deployed browser can retrieve the archive.

A useful diagnostic order follows the transformations. Did the source obey the language rules? Did translation produce the class? Did packaging include it? Did the running environment load it? Did the output reach the place you inspected? A blank display cannot tell you which answer was no.

## Practice

1. Guided. Exchange rows 1 and 2 in the paper machine. Predict both the displayed number and final R. Explain the difference.
2. Independent. Write a program for the paper machine that shows 7, then 8, and stops. Use only one load.
3. Debug. Someone removes the closing quotation mark on line 3. Someone else successfully compiles a runner but forgets to package its classes. Which problem belongs to which stage?
4. Revision. Explain why a compiler and interpreter can participate in the same run and why the Java build script does not prove the greeting ran.

**Takeaway.** Follow the representation at each step. Source, bytecode, machine instructions and visible output serve different readers. A file on storage needs an execution mechanism.

[Solutions](#a00.04) · [Next, who gives the program time to run?](#c00.05)


<a id="c00.05"></a>

# 00.05 · Who gets to run next?

In [00.04](#c00.04) one finger tracked the next instruction. Now imagine a long speech calculation while you are trying to type. If the computer finishes every speech step before considering a key, the page feels frozen. Can two jobs make progress when there is only one finger?

By the end you should be able to schedule two tasks by hand, distinguish a program from a process and a thread, and explain why a newly created voice worker may still be unable to recognize speech.

## Take turns on one core

A **core** is a processing unit within a CPU that can carry out an instruction sequence. For this exercise assume it handles only one step at a time. Write these two lists separately.

| Page list P | Speech list S |
|---|---|
| P1. Accept a key | S1. Receive sound |
| P2. Add the letter to the draft | S2. Calculate a result |
| P3. Show the draft | S3. Send the result |

Assume both lists are ready at the start. A step costs one tick of an imaginary clock. Try S1, S2, S3, P1, P2, P3. The draft first appears at tick six. Now try P1, S1, P2, S2, P3, S3. It appears at tick five. The total work remains six steps. Try putting P first. What improves and what waits?

To put down P after P1 you must remember that P2 is next and which key was pressed. Use a separate bookmark for S. That saved position and working information are part of the **execution context**. Changing which sequence is running involves saving and restoring enough context to resume. This costs real time, omitted from our table.

    time moves right     1   2   3   4   5   6
    one core             P1  S1  P2  S2  P3  S3

    two cores            1   2   3
    first                P1  P2  P3
    second               S1  S2  S3

Read down one column to see what happens at the same time. P and S identify the lists above. The two diagrams are possible schedules for the idea behind AI_UI/src/lib/tinyasr.ts lines 408–435. They are invented timings. Actual calculation costs vary and a task waiting for sound may have no step it can run.

**Concurrency** means more than one activity can make progress over overlapping periods. **Parallelism** means work actually takes place simultaneously. The top schedule is concurrent. Only the bottom one needs simultaneous execution. More cores cannot make S3 happen correctly before S2 supplies a result.

## Who owns the bookmarks?

The **operating system** is software that manages resources such as CPU time, memory, files and access to devices. It gives programs ways to request services without every program needing to manage the physical devices itself. Its **scheduler** chooses which eligible work runs. Software such as a browser also decides how to divide its own tasks.

A **process** is an instance of a running program with resources and its own view of memory. A **thread** is a sequence of execution within a process, with its own position and working information. Threads in the same process generally share access to much of that process's memory. Separate processes normally have separate memory spaces, though explicit sharing is possible.

Imagine two cooks using one kitchen. They each have their own bookmark but can both reach the same bowl. Separate kitchens make accidental sharing harder. The analogy misses how the operating system enforces memory boundaries. A browser may use several processes for one application. You cannot count them by counting windows.

Try a shared bowl problem with numbers. Put 0 on a card. Each cook must read, add one privately, then write the new number. Both read 0 before either writes. Both calculate 1. Both write 1. Two additions were intended, yet the final number is 1. If one finishes before the other reads, the result is 2. A **race condition** occurs when correctness depends on the timing of operations. This paper experiment explains a risk of sharing. It is not a finding about ENGGBOT.

## A browser asks for help

A browser's **main thread** handles much of a page's interaction work. A **Web Worker** gives browser code a separate place to run instructions outside that main thread. Messages allow the two sides to communicate. A worker cannot directly rewrite the page's displayed document. The page can use a message from the worker to decide what to display. Creating a worker does not reserve a physical core or guarantee a separate operating-system process.

TinyASR is the speech recognition machinery examined in Volume 12. Its job includes turning recorded sound into text. Before that work can start, a helper needs instructions and data. AI_UI/src/lib/tinyasr.ts line 42 gives the browser an address.

```ts
const WORKER_URL = "/workers/tinyasr/tinyasr-worker.js";
```

Read the uppercase name as “worker address.” The underscore joins words in a single name. Quotes keep the slashes and dots as text. The leading slash starts at the top of the serving website. The same ending appears under AI_UI/public in the project. A website address and a location on your disk use different starting places.

At lines 408–410, read the actions in order.

```ts
      const instance = new Worker(WORKER_URL);
      worker = instance;
      instance.onmessage = handleWorkerMessage;
```

1. Create a worker using that address and give the result the local name instance. The word new asks the browser to create something. The parentheses supply the address.
2. Store a way to reach the same worker in the existing name worker. Two names can refer to one thing, like two contacts with the same telephone number. This line starts no second worker.
3. The dot identifies the worker's incoming-message setting. The right side names instructions to run when a message comes back. There are no parentheses after handleWorkerMessage. We are giving the browser instructions for later use. Running them immediately would be premature.

## Created, initialized, loaded

Follow this numbered sequence downward. Arrows represent messages between two participants. A line without an arrow is local work.

    Page                              Speech worker
    1 create and register receiver
    2 send init  ───────────────────→ accept data
    3                                 prepare execution machinery
    4 receive ready ←──────────────── send ready
    5 request a model ──────────────→ load model
    6 receive loaded ←─────────────── report loaded

Source evidence comes from AI_UI/src/lib/tinyasr.ts lines 318–330, 408–445 and 474–485 and AI_UI/public/workers/tinyasr/tinyasr-worker.js lines 222–234. The last two steps illustrate the separate model message when needed. A **model** here is data used by the recognition program to interpret sound.

The page prepares a way to wait at lines 417–419 before sending initialization at 425–436. Line 438 waits for confirmation. Waiting here suspends the remainder of this particular operation while other browser work can proceed. The worker checks for the init message, prepares its machinery and only then sends ready. A different branch accepts model data and reports loaded. Asking “ready for what?” prevents mistaking a working helper for a completed transcription.

What if setup fails? Lines 411–415 install a worker error response. It passes along an error when a recipient is available and calls resetWorker. Lines 359–373 show termination, removal of remembered model information and failure notifications for pending work. Lines 439–442 also reset on a caught initialization failure. A missing reply alone does not prove a crash. Check whether creation, sending, receipt or initialization was the last confirmed step.

## Practice

1. Guided. Assume P runs three steps first, then S. Which tick shows the draft? Which tick sends speech? Compare to the alternating schedule.
2. Independent. Draw a one-core schedule in which the speech result is sent by tick four and P1 happens by tick two. Preserve each list's order.
3. Debug. Trace two additions to the shared card that correctly finish at 2. Explain which step must happen after the first write.
4. Revision. A trace shows creation and ready but no loaded. What has been established? Name two things still worth checking before blaming the CPU.

**Takeaway.** A process groups resources. A thread follows instructions. Scheduling affects timing. Worker messages provide observable milestones that tell you more than the mere existence of a helper.

[Answers](#a00.05) · [Coming next, finding files from different starting points](#c00.06)


<a id="c00.06"></a>

# 00.06 · Finding a file from two starting points

In [00.05](#c00.05) the browser received an address for a voice worker. Suppose you see the address `/workers/tinyasr/tinyasr-worker.js` and want to read its instructions. Where do you start looking? A slash can send you to the top of a website or the top of a computer's directory tree. By the end of this lesson you can identify the starting point, walk the path and check your destination.

## Make a folder tree on paper

Write PROJECT at the top of a page. Draw two boxes below it, labelled client and AI_UI. Put a card named index.html in each box. Now ask someone to fetch index.html. They have two perfectly good answers.

A **file** is a named collection of data that software can read or write. A **directory**, often called a folder, keeps entries that associate names with files or other directories. A **filesystem** is the system an operating system uses to organize and retrieve these items. With directories, both applications can keep a page named index.html without competing for the same name.

Add the remaining boxes below. This is a selection from the ENGGBOT tree. Each indent means one level inside the item above it. A trailing slash identifies a directory in this drawing.

    PROJECT/
      client/
        index.html
        src/
          main.tsx
          App.tsx
          index.css
          contexts/
            ThemeProvider.tsx
      AI_UI/
        index.html
        public/
          workers/
            tinyasr/
              tinyasr-worker.js
      vite.config.ts

Place a finger on PROJECT. The **path** `client/src/main.tsx` gives three steps. Find the client entry, look inside it for src, then find main.tsx there. Each slash separates names. The computer has to find each entry in the right directory. If it fails at src, there is no reason to look for main.tsx in an unrelated folder.

A folder resembles a filing cabinet drawer. The picture breaks down when you ask where the bytes are. A directory can refer to data stored elsewhere on a drive. Moving a name between nearby directories can be as simple as changing entries in a catalogue.

## Give the same directions from somewhere else

Put your finger on client. Tell your partner to find the same file. This time `src/main.tsx` works. These are both **relative paths**. Their meaning depends on a starting directory.

On macOS and Linux, a single dot means the current directory. Two dots together mean its parent, the directory one level up. The following table uses the paper tree. Read one row at a time and move your finger before looking at the destination.

| Start | Path | Destination |
|---|---|---|
| client | `./index.html` | The page inside client |
| client/src | `../index.html` | The same page |
| client/src/contexts | `../App.tsx` | App.tsx inside src |
| client/src | `../../AI_UI/index.html` | The other page |
| client | `client/src/main.tsx` | Fails at the first step in this tree |

For the fourth row, climb from src to client, then from client to PROJECT. Only now can you enter AI_UI. For the last row, the extra client asks for a folder inside client. The error is in the starting assumption. Deleting the first name fixes this particular request.

An **absolute filesystem path** begins at a fixed root. Imagine placing PROJECT inside a folder called lessons at the very top of a Mac's filesystem. Then `/lessons/PROJECT/client/src/main.tsx` would work from any starting directory on that machine. The initial slash means the filesystem root. Windows commonly uses a drive letter and backslashes, as in `C:\lessons\PROJECT\client\src\main.tsx`. These are invented locations. A teammate can keep the same project structure under a different absolute path and still use the relative directions.

## What the last dot tells you

The ending after a filename's last dot is often called its **extension**. In main.tsx the extension is tsx. In index.html it is html. A program can use these hints to choose how to read a file. HTML describes the contents of a web page. CSS describes appearance. TSX allows TypeScript instructions alongside markup that resembles HTML. JavaScript files commonly end in js.

The two dots in vite.config.ts divide a single name. Here ts is the extension and config helps a reader recognize settings. A dot at the beginning of a name can instead mark a hidden file on macOS. Changing a name from picture.png to picture.txt leaves the stored bytes alone. A reader expecting text may now misinterpret those bytes. Recall the distinction between data and its interpretation in 00.03.

## Follow the landing page into the project

A **module** is a unit of code that can make selected things available to other code. A web page can ask the browser to load such a unit. The page in client/index.html line 152 does this.

```html
  <script type="module" src="/src/main.tsx"></script>
```

Read “load a script as a module from the address slash src slash main dot tsx.” Angle brackets surround the opening and closing tags. A tag marks a part of a page description. The first script names the kind of part. The two settings inside it are called attributes. Each equals sign connects a setting to its quoted value. The short name src means source. The slash in the closing tag ends this part. The slash inside the address has a different job.

A **URL** is an address for a resource. Here the leading slash in the URL path starts at the top of the current website. Imagine the page is at `https://example.test/welcome/`. The browser would ask for `https://example.test/src/main.tsx`. It retains the site and replaces the path. A **server** is software that answers such requests. Its rules determine which files or generated responses the browser receives.

Vite is the tool that prepares the landing page for development. In vite.config.ts line 11 it receives this setting.

```ts
  root: "./client",
```

The name root identifies the setting. The colon connects it to the quoted directory path. The comma separates it from the next setting. Starting the project from the repository directory gives us client as the Vite project root. The source mapping in that setup is easiest to see by lining up the two starting points.

    Browser path        /        src/    main.tsx
                        ↓          ↓        ↓
    Project path    client/      src/    main.tsx

Read across the first row, then follow the arrows down. The first arrow is the important one. The site root corresponds here to the directory selected by Vite. The other arrows show the matching names. This diagram uses client/index.html 152 and vite.config.ts 11. Vite can transform the source before delivering it. A published build can use different paths.

## Walk from one module to its neighbours

Open client/src/main.tsx. Lines 1–4 contain four requests.

```tsx
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { ThemeProvider } from "./contexts/ThemeProvider";
```

Read import as “bring in something this file needs.” The quoted text tells the tools where to look. The semicolon ends each instruction. A **package** is a collection of software distributed together. The first line asks for a named item called createRoot from the client part of the react-dom package. The braces select the named item. The slash inside that package name does not turn it into a path starting next to main.tsx.

The second line asks for the main item supplied by the nearby App module and calls it App here. Start at client/src, the importing file's directory. The tools can resolve `./App` to App.tsx in this project. The extension is omitted. This convenience depends on the tools doing the lookup.

The third line asks the tools to include the styling in index.css. There is no local name because the inclusion itself is the desired effect. The fourth line descends into contexts and selects the named ThemeProvider. That is the component whose starting theme you investigated in 00.01.

If you copied main.tsx into contexts, the original `./App` would now point into contexts too. Before blaming App, draw the path from the new location. In the upcoming editor lesson you will use this habit to check a suggestion made by an AI assistant.

## Practice

1. Guided. Start at client/src/contexts. Write a relative path to client/index.html. Trace each step and give the absolute path under the invented lessons directory.
2. Independent. From AI_UI/public/workers/tinyasr, reach client/src/main.tsx. Count every climb and explain why that number is necessary.
3. Debug. Someone looks for `/src/main.tsx` at the top of their Mac's drive. Which two source lines tell you where to look for the landing page's source instead?
4. Revision. Given the worker address from 00.05, find the matching file in the paper tree. What further evidence would you seek before claiming the live browser received it?

**Takeaway.** Ask who reads the path, where that reader starts and which rules it uses to find the next name. Those three answers determine the search.

[Answers](#a00.06) · [Next, reading with an editor](#c00.07)


<a id="c00.07"></a>

# 00.07 · Reading safely with an editor and an AI assistant

You can follow a path from one file to another after [00.06](#c00.06). Now imagine an assistant claims that the page called Home lives beside App.tsx. It offers to shorten the directions to `./Home`. How would you check that claim before accepting an edit?

In this lesson you will locate a name, follow it to a definition and evaluate a proposed change. You can do every step on paper. If you use an editor, open individual files for reading and keep the project closed to automatic changes.

## What an editor shows you

Open a blank document in a plain text editor. Type the following two lines, including the spaces at the beginning of the second line.

```text
page Home
  colour light
```

This is invented text for practice. Count the letters in Home. Now select the word and type Help. The editor changes its working copy in memory. Many editors put a dot beside the tab title to indicate a pending change. Use Undo once. The word should return to Home. You can discard the practice document when finished.

A **text editor** lets you inspect and change the characters in a document. A **buffer** here is the editor's working copy. Recall the waiting text in 00.03. Both buffers hold data for a later operation. When you save, the editor writes the current text to a destination. Some editors save automatically, so check the setting before experimenting with an existing file.

Think of a transparent sheet over a printed page. You can try a change on the sheet and compare it with the page underneath. The comparison stops working once automatic saving writes your change to the file. A separate practice document lets you experiment without that risk.

Four actions are enough for the investigation.

| Action | What to look for |
|---|---|
| Open a file | Its full path, especially when two files share a name |
| Find text | The next occurrence of the characters you typed |
| Go to line | The numbered row, counting blank lines |
| Go to definition | The source location a code-reading tool associates with a name |

An editor may colour quoted text differently from instructions. This is **syntax highlighting**. It helps you spot a missing quote when the colour unexpectedly continues into the next line. An editor can also wrap a long line to fit the window. One numbered line can occupy several rows on screen. Look for the number in the margin when comparing a reference with this book.

## When the editor can follow a name

A plain search for Home finds every matching piece of text, including comments and longer words such as HomePage. To find which Home a program uses, a tool must interpret the surrounding instructions. It may need to read the project settings and other files.

An **integrated development environment**, or IDE, combines editing with tools for understanding, running and debugging code. Debugging means investigating why behaviour differs from what you expected. An IDE can use a language service, software that reads code structure and follows names, to offer a jump to a definition. Editors can gain similar features through extensions, which are extra tools installed into the editor.

Imagine asking a librarian for every book containing the word Home. That resembles text search. Asking for the particular book cited in a footnote resembles following a definition. The librarian can infer a missing reference from experience. A language service needs enough information to resolve it. A missing setting can make a jump fail even when the file exists.

## Trace Home by hand

Start in client/src/App.tsx. Search for the exact word Home. Line 6 reads as follows.

```tsx
import Home from "@/pages/home";
```

Read “make the default item from this module available here under the name Home.” The two names have different roles. Home is what this file uses. The quoted text tells the tools how to find the supplying module. The at sign is part of that text. It has no universal meaning of “project folder.”

An **alias** is a shorter name that a set of rules expands to another name or location. To check this one, open vite.config.ts. Lines 6–7 establish a starting directory.

```ts
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
```

The two leading underscores are part of each name. Read the first line as “convert this module's address to a file path and call the result __filename.” The dots in import.meta.url select the address from information about the current module. Parentheses pass that address to fileURLToPath. The second line passes the resulting path to dirname, which gives the enclosing directory. If the file were `/lessons/PROJECT/vite.config.ts`, the second result would be `/lessons/PROJECT`.

Read the two entries at lines 20–21 inside the alias settings.

```ts
      "@": path.resolve(__dirname, "./client/src"),
      "@shared": path.resolve(__dirname, "./shared"),
```

Each quoted label is followed by a colon and the location it stands for. The dot selects the resolve operation on the path tool. The comma inside the parentheses separates the starting directory from the path to resolve. The comma at the end separates settings. For the first label, begin at the directory containing vite.config.ts and enter client, then src. For the second label, start again at the same directory and enter shared.

    App.tsx line 6             @ / pages / home
                               ↓
    vite.config.ts line 20     client/src
                               ↓
    Expected module            client/src/pages/home.tsx
                               ↓
    home.tsx line 15           default item named Home

Follow the arrows down. They represent lookup steps, with the rest of the original address carried forward. The last step checks a declaration inside the matching file. The tools can supply the missing extension as in 00.06. Read client/src/pages/home.tsx line 15.

```tsx
export default function Home() {
```

The word export makes something available to another module. Default identifies the main item a plain import can take. A **function** is a named or otherwise identifiable group of instructions that can be called. Here its name is Home. The empty parentheses show that the declaration lists no named inputs. The opening brace begins its body. This is the first line of a longer definition. The complete function will become a reading exercise in Volume 3.

Return to App.tsx line 84.

```tsx
      <Route path="/" component={Home} />
```

The angle brackets describe a reusable piece of the interface called Route. Its path setting contains the quoted slash for the site's home address. The component setting uses braces to supply the actual value named Home. The slash before the closing bracket ends this description. Read it as “associate the home address with the page supplied by Home.” Finding this use explains why changing the import matters. The import establishes a connection. The route tells the application when to use it.

## Review an AI proposal

An AI coding tool can predict useful edits from the files and instructions it receives. In an environment such as Antigravity you may work with an assistant that can inspect files and propose changes. An **agent** is software that can take a series of actions toward a goal, using tools when permitted. Its evidence depends on the context it actually received. A convincing explanation can begin with a guessed path.

Try this invented proposal on paper.

```text
Before   import Home from "@/pages/home";
After    import Home from "./Home";
```

Start from the location of App.tsx. The proposed dot means client/src. The rest asks for Home directly inside src. The existing module sits one folder deeper, under pages, with a lowercase filename. Even a computer that ignores differences in capitalization would still need the missing directory.

Write your own replacement on the practice sheet. If you need a relative path, `./pages/home` preserves the destination. Keeping the existing alias also makes sense. It stays anchored at client/src if App moves deeper into the tree. The relative form makes the relationship between neighbours visible without consulting the alias table.

A useful request to an assistant is “Find the defining file for Home. Quote the import, the relevant path setting and the declaration. Show your proposed edit for review.” Compare its answer with the three files yourself. If a tool offers to run commands, inspect the proposed action first. Reading a source file and running the program inside it have different effects. In 00.08 you will learn how to recognize a command that changes directories.

## Practice

1. Guided. On paper, expand `@/pages/home` using the alias table. Write the path after each step. Which word in the declaration lets line 6 use a plain import?
2. Independent. Imagine App.tsx moved to client/src/layout/App.tsx. Write the new relative import path to home.tsx. Would the original alias need to change?
3. Debug. A definition jump fails on Home. Text search finds the declaration. Name two things to inspect before editing the import.
4. Revision. An assistant cites only the route and says it proved where Home is defined. What evidence is still missing? Explain aloud using the diagram.

**Takeaway.** Search finds matching text. A definition lookup follows a name. To evaluate an edit, trace the destination before and after the proposed change.

[Answers](#a00.07) · [Next, the shell and its working directory](#c00.08)


<a id="c00.08"></a>

# 00.08 · Shell, Bash and working directory

In [00.06](#c00.06) you placed your finger on a directory before following a path. When you type a command, how does the computer know where to put that finger? In this lesson you will predict the output of a short Bash program and use the same reasoning to read an ENGGBOT build script.

## The window and the reader

Open a terminal window on paper. Draw a line with a dollar sign and a blank space after it. The dollar sign represents a **prompt**, a signal that the reader is ready for a command. A real prompt may include your name, the current folder or other details. Type only the command that follows it.

A **terminal** is the interface that lets you send text to a program and see its output. A **shell** is the program that reads command language and arranges for commands to run. **Bash** is one shell. A Mac may open a different shell such as Zsh. The commands in this lesson use Bash.

Imagine a service counter where you pass a written instruction through a window. The window is the terminal. The person reading the instruction is the shell. The analogy has a limit. The shell can be given a whole file of instructions and run them without anyone typing at a window. This file is called a **script**.

A **command-line interface** lets you give instructions as text. This makes it possible to repeat a sequence precisely. It also means the same words may do different things if the starting conditions change. Each shell process has a **working directory**, the starting place for its relative file paths.

## Four commands to try on paper

Imagine a folder called lab with two files named draft.txt and notes.txt. The latter contains the word light. Begin one level above lab.

| Command | Read aloud | What changes |
|---|---|---|
| `pwd` | Print working directory | The screen shows the current path |
| `cd lab` | Change directory to lab | The shell's starting point moves |
| `ls -1` | List entries one per line | The screen shows names |
| `cat notes.txt` | Display the contents of notes.txt | The screen shows light |

Read the command name first. A space separates it from the next word. An **argument** is a piece of information supplied to the command. In `cd lab` the argument is a destination. In `ls -1` the dash and digit one give an **option**, a request to change how the command behaves. The name cat comes from concatenate, meaning join together. With one text file it simply sends that file's contents to the output.

Try `cat notes.txt` before moving into lab. In this example the shell starts above the file, so the command reports a missing file. You could supply `lab/notes.txt` or change directories first. A failed `cd` leaves the starting point where it was. This matters when a later command depends on the move.

## Predict a complete run

The book includes a practice folder with exactly two visible entries. The file draft.txt contains dark and notes.txt contains light, each followed by a line break. The following is the entire [where.sh](#shell) script. Predict the last directory before reading further.

```bash
cd examples/shell-lab || exit 1
printf 'Start\n'
pwd
ls -1
cat notes.txt
(
  cd .. && pwd
)
printf 'After\n'
pwd
```

Start in the directory named ENGGBOT_MASTERY_BOOK. To reach it, you can type `cd ` with a space after it, drag the book folder into a Mac terminal window that supports path insertion, then press Return. Check the result with `pwd`. On a system with Bash, run `bash examples/where.sh`. The first word requests a Bash process. The second identifies the script it should read. The outer shell keeps its own working directory.

Here is the expected output for an invented book location. The leading portion of each path will depend on your machine.

```text
Start
/lessons/ENGGBOT_MASTERY_BOOK/examples/shell-lab
draft.txt
notes.txt
light
/lessons/ENGGBOT_MASTERY_BOOK/examples
After
/lessons/ENGGBOT_MASTERY_BOOK/examples/shell-lab
```

Read the script in order.

1. The first line asks Bash to enter examples and then shell-lab. A command reports a number called an **exit status**. Zero means success and a nonzero number signals failure. Two vertical bars mean “run the next command if the first failed.” Here `exit 1` ends the script with a failure status. This prevents reading an unrelated notes.txt if the move fails.
2. The command printf prints formatted text. The single quotes keep the characters together for Bash. The backslash and n tell printf to end the line after Start.
3. The first pwd prints the new location.
4. The list shows the two file names. The exercise uses simple names that appear in this order in the tested environment.
5. The cat command reads notes.txt relative to shell-lab. It prints light.
6. The opening parenthesis starts a **subshell**, a separate execution environment that begins with the current directory.
7. Inside it, two dots mean the parent directory. The two ampersands mean “run the next command only if the first succeeded.” When the move succeeds, pwd prints the path ending in examples.
8. The closing parenthesis ends the subshell. Its change of location ends with it.
9. The second printf prints After and a line break.
10. The final pwd still sees shell-lab.

    Script Bash      shell-lab ──┬─────────────────────── shell-lab
                                │                       ↑
    Subshell                    └→ shell-lab → examples ┘
                                              prints path

Read left to right. The branch starts with a copy of the current directory. The return arrow means execution resumes in the original shell. The directory change inside the branch stays inside it. This is the same principle used by AI_UI/scripts/build-java-runner.sh lines 4–5.

Try replacing notes.txt with draft.txt in a copy of the exercise. Predict which line changes. Next, remove the grouping parentheses on paper. Where would the final pwd point? Keep the original example available for checking.

## Find the Java runner's starting directory

In 00.04 you saw a Java build that prepares an archive. The person running it could start from several directories. How can the script find its source files consistently? Read lines 4–6 of AI_UI/scripts/build-java-runner.sh.

```bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
AI_UI_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
SRC_DIR="$AI_UI_DIR/java-runner/src"
```

The script uses **variables**, names that hold values. In Bash an assignment such as `label=light` stores light under label. There are no spaces around the equals sign. Writing `$label` asks Bash to substitute its value. Double quotes keep an expanded path together even if a folder name contains spaces.

The form `$(command)` means “run this command in a subshell and use its printed output here.” Bash removes trailing line breaks from that output. Work from the inside out. Assume the script is named by the invented absolute path `/lessons/PROJECT/AI_UI/scripts/build-java-runner.sh`.

1. Bash keeps source file names in a numbered collection called BASH_SOURCE. The square brackets select an entry. Counting begins at zero. The braces delimit the whole reference. Here `${BASH_SOURCE[0]}` gives the script's name.
2. The command dirname takes the directory part of that path, giving `/lessons/PROJECT/AI_UI/scripts`. The inner substitution supplies it to cd.
3. The outer substitution changes to that directory and asks pwd to report it on success. The printed path becomes SCRIPT_DIR. The working directory outside the substitution stays where it was.
4. The second line appends `/..` to the stored path and repeats the move and print. AI_UI_DIR now holds `/lessons/PROJECT/AI_UI`.
5. The last line expands that name and appends `/java-runner/src`. The resulting SRC_DIR points to the Java sources. This line constructs text. It does not check the directory's contents.

Lines 7–8 use the same approach to name outputs. Line 10 removes the previous build directory. Keep the project script as a reading exercise. You have enough information to predict its directory calculations using only the practice script.

## Practice

1. Guided. Start in the book folder. Trace the first line of where.sh and the first pwd. Which argument would fail if you started inside examples?
2. Independent. Predict the output changes if you replace notes.txt with draft.txt and remove both grouping parentheses. Give the final directory.
3. Debug. A copied script uses `cd missing && pwd` inside parentheses. The directory is absent. Does that pwd run? Where does the outer script resume?
4. Revision. Explain why the Java script can use its own location to find the source directory even when the caller starts elsewhere. Name the two operations that capture a directory name.

**Takeaway.** Track the working directory alongside the command. A subshell can explore a different location and return information to the shell that started it.

[Answers](#a00.08) · [Next, settings inherited by a process](#c00.09)


<a id="c00.09"></a>

# 00.09 · Environment settings without secrets

In [00.08](#c00.08) a Bash process started with a directory inherited from its caller. It can also start with a collection of named settings. Imagine two people running copies of the same program. One wants to use door number 3000 and the other wants 3100. How can each choose a door without editing the program?

Here a door represents a **port**, a numbered destination for communication with a running service. We will study the network in 00.12. For now, predict which number the program chooses and where it gets that number.

## The settings a process receives

Write a card with the name LAB_COLOUR and the value light. Give a copy to a second person. Ask that person to change their copy to dark. Which colour is on your card?

An **environment variable** is a named text value in a process's environment, the collection of settings available to it. A program can read a value by name and use it to choose its behaviour. An operating system can supply a new process with a copy of the environment prepared by the process that started it. The starting process is the parent and the new one is the child.

The card analogy helps with ownership. It misses the choice of which cards to send. A Bash shell can keep a name for its own computations and can also mark a name for inclusion in the environment of future children. An application may then read more settings from a file.

## Predict which copy changes

Use the shell vocabulary from 00.08. Here is all of [inherit.sh](#inherit). The values are invented. Write the three output lines before you run it.

```bash
unset LAB_COLOUR
LAB_COLOUR=light
bash -c 'printf "First: %s\n" "${LAB_COLOUR-unset}"'
export LAB_COLOUR
bash -c 'LAB_COLOUR=dark; printf "Child: %s\n" "$LAB_COLOUR"'
printf 'Parent: %s\n' "$LAB_COLOUR"
```

From the book directory run `bash examples/inherit.sh`. The program starts a separate shell for this exercise. Its changes last only for that execution and the children it starts.

1. The unset command removes the named setting from this shell, giving the exercise a known starting point.
2. Assign the text light to LAB_COLOUR. There are no spaces around the equals sign. This is a shell variable.
3. Bash with the option `-c` reads the next argument as a command. The outer single quotes keep the parent from expanding the names inside. The new shell receives the command as text. The double quotes inside it keep each expanded value together. In the format passed to printf, the colon is punctuation, the space separates the label from the answer, `%s` stands for the supplied text and `\n` ends the line. The expression `${LAB_COLOUR-unset}` means “use the value if the name exists, otherwise use the word unset.” The hyphen separates the name from the fallback. The child has no such setting yet.
4. Export marks the name for inclusion when Bash starts new processes. It keeps the current value light.
5. Start a second child. The semicolon inside the quoted command separates two instructions. The child receives light, changes its copy to dark and prints the current value using `$LAB_COLOUR`.
6. The original script prints its own value. The child has finished and the original card still reads light.

The observed output was

```text
First: unset
Child: dark
Parent: light
```

    Script shell        light ───────── export light ─────────── light
                          │                 │
    First child           └→ absent        │
    Second child                            └→ light → dark

Read across the top for time. Each downward arrow is a new process starting. The bottom arrow leads to a change in the second child. This diagram models inherit.sh lines 2–6 and prepares you for the environment read at api/index.ts 226.

Try moving export before the first child in a practice copy. Then try changing the second child's assignment to `LAB_COLOUR=`. An empty value and an absent name can behave differently. The first child's fallback expression uses unset only for an absent name. An empty value produces an empty space after the label.

## Read a setting in ENGGBOT

The landing page has a service that answers requests about accounts and other data. The service runs in Node.js, a runtime that runs JavaScript outside a browser. Node provides information about the current process under the name process. In api/index.ts lines 226–227 the service selects a port.

```ts
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
```

Read the first line from right to left in groups. The dot after process selects env, the environment settings. The next dot selects the setting named PORT. The two bars choose the first value if it passes JavaScript's test for a usable value here. A missing setting or empty text fails that test. The fallback is the number 3000. The single equals sign gives the result the local name PORT. The uppercase spelling is a convention. The local name and the environment entry are two different places.

The second line calls the listen operation on app, the object representing this service. It supplies the selected port and a second input, instructions to run when listening starts. The empty parentheses before the arrow list no named inputs for those instructions. The opening brace starts their body. The closing marks occur later in the file. Line 228 reports the selected port.

| Environment entry at the time of the read | Result of the first line | Reason |
|---|---|---|
| Absent | Number 3000 | Missing value selects the fallback |
| Empty text | Number 3000 | Empty text also selects the fallback |
| Text 3100 | Text 3100 | Nonempty text passes |
| Text 0 | Text 0 | Even a single character passes |
| Text apple | Text apple | The test accepts any nonempty text |

The last row matters. Choosing a value and checking whether it is suitable are separate steps. The line selects apple even though the intended port is numeric. To predict the service's response you would need to inspect how the listening operation interprets its input. A successful selection alone cannot prove a service is reachable.

## A file can supply settings too

Imagine a text file with a single invented line `LAB_COLOUR=light`. A program can read the name to the left of the equals sign and the value to the right. A file commonly named .env stores settings using a convention like this. The filename has a leading dot. Its contents only become available to a program if some tool loads them.

The service uses a package called dotenv. In api/index.ts lines 12–20, it constructs a list of possible file paths. The first two, `.env` and `./.env`, point to the same place from a given working directory. The next two start at the directory containing the running module and then its parent. Recall the two bases in 00.06.

Imagine the working directory is `/lessons/PROJECT` and the module sits in `/lessons/PROJECT/api`. The first two attempts refer to the project directory. The third looks inside api. The fourth returns to the project directory. If the running file lives one level deeper, the last two destinations move too.

Lines 22–36 test each candidate and attempt to load the first one found. On a normal successful call the loop stops there. Lines 37–40 supply a fallback call if no file was selected. The locked dotenv version is 16.4.7 in api/package-lock.json. With its default settings, a value already present in the process environment takes priority over a value from the file. So a setting of 3100 supplied before launch can survive a file containing 3000. To debug a surprising result, identify the working directory, the selected file and whether the name was already supplied. Use invented values while practising.

## A browser has a different reader

At client/src/App.tsx line 39 the landing page selects the base address for a request.

```tsx
        const apiUrl = import.meta.env.VITE_API_URL || window.location.origin;
```

Read “use Vite's supplied address if present and nonempty, otherwise use the current site's origin.” An **origin** combines the site's communication scheme, host name and port. The dots on the right walk from the browser window to information about its current location. Line 40 builds the status request using this base.

The spelling `import.meta.env` identifies settings supplied to the page by the development and build tool. Browser code can receive these values as part of the delivered program. A person who can read that program can inspect them. Use public addresses here. Keep private credentials in a trusted server environment and avoid printing them when debugging. A variable name is safe to discuss in a diagram. Its contents may be private.

## Practice

1. Guided. Move export to the line immediately after the light assignment. Predict all three output lines.
2. Independent. Start with a process environment containing PORT as text 3100. The first settings file contains a different value. Trace the default loader and the selection at line 226.
3. Debug. A developer expects empty text and text 0 to select the same port. Use the table to explain the different results.
4. Revision. Where should a private service credential be read? Explain why a public address is a suitable example for the browser's setting.

**Takeaway.** Trace a setting from its source to the process that reads it. Check the time of the read and the exact value, including whether the name exists at all.

[Answers](#a00.09) · [Next, tracking changes to files](#c00.10)


<a id="c00.10"></a>

# 00.10 · Git snapshots, diffs, branches and GitHub

In [00.07](#c00.07) you tried an edit on a disposable sheet. Imagine you have two weeks of changes across ten files. You want to find the exact instruction that changed a button's behaviour. Keeping a second copy called final and a third called final-new gives you no reliable way to answer that question.

By the end of this lesson you can reconstruct a change from three versions of a file, explain what a branch points to and read a real status entry from ENGGBOT.

## Make a history with three cards

Take three pieces of paper. Label them LAST COMMIT, STAGED and WORKING. Write `colour light` on each. This is invented text, and every card represents the same file named notes.txt at a different stage.

**Git** is software for version control. It records selected states of files and the connections between them. A **repository** is the collection of recorded versions and supporting information Git manages. A local project usually has a working directory where you edit files and a hidden .git directory holding repository information. Other arrangements exist, including a working directory whose .git file points elsewhere.

A **commit** records a snapshot of selected files, a message, author information and links to earlier commits. A snapshot describes the state at one point. Git can reuse stored contents across many commits. Imagine a photo album where you can follow a link from a picture to its predecessor. Unlike a camera, Git can record a deliberately prepared selection that differs from the files you see on your desk.

The **working tree** is the set of files you work with. The **index**, also called the staging area, describes the proposed next snapshot. To **stage** a change is to update that proposed snapshot. The index is a precise record of selected contents. A later edit to the same file can leave the staged contents behind.

## Try an edit, then another

1. On WORKING replace light with dark. Leave the other cards alone.
2. Copy WORKING onto STAGED. This represents staging the new version.
3. On WORKING replace dark with blue. Keep STAGED as it was.
4. Predict which colour an ordinary commit of the staged contents would record.
5. Copy STAGED onto LAST COMMIT. Leave the blue working card on the desk.

| Moment | Last commit | Staged | Working |
|---|---|---|---|
| Start | light | light | light |
| First edit | light | light | dark |
| Stage | light | dark | dark |
| Second edit | light | dark | blue |
| Commit | dark | dark | blue |

The fourth row answers the question. The staged version says dark. After the commit you still have a change to blue waiting in the working tree. This is why a person can save a file, stage it, edit it again and later see a difference immediately after committing.

A **diff** describes differences between two versions. In the fourth row, compare STAGED with WORKING. A small part of the resulting report could look like this.

```diff
-colour dark
+colour blue
```

A minus marks a line in the earlier version. A plus marks a line in the later version. These signs belong to the report. The line in the file reads colour blue. Compare LAST COMMIT with STAGED instead and the report would remove light and add dark. When reading a diff, always name both ends of the comparison.

## Read the commands as questions

The following read-only commands are for recognition. The paper exercise supplies everything you need. Each starts with git, which chooses a Git operation from the next word. The examples assume the imaginary repository containing notes.txt.

| Command | Question |
|---|---|
| `git status --short` | Which files differ or are new? |
| `git diff -- notes.txt` | What changed between the index and my working file? |
| `git diff --staged -- notes.txt` | What changed between the current commit and the index? |
| `git log -1 --oneline` | What is the most recent commit on this route through history? |

The double dash alone ends the options and introduces the file path here. The longer option names begin with two dashes. The digit one limits the log to one commit. A log is a history report. The oneline option chooses a compact form. A **commit identifier** is a string derived from the stored commit information. Git can display a short prefix when that prefix identifies one commit unambiguously.

Try reading the fourth row of the table as a status report. In the short format, two positions before the path describe the two comparisons. For a tracked file, a capital M indicates a modification.

```text
MM notes.txt
```

The first M means the index differs from the commit. The second means the working version differs from the index. After step 5 the first position becomes blank. The second still contains M. Preserve the leading space when reading a report.

## Follow a branch

Draw two circles labelled A and B. Let A record light and B record dark. Draw an arrow from B to A. Now place a movable label named main beside B. A **branch** is a movable name for a commit. The arrow back to A belongs to the history. The label can move as new work is recorded.

    main ───────────────→ B dark ──→ A light
                             ↑
    experiment ──→ C blue ───┘
          ↑
         HEAD

Read arrows from labels to their targets and from newer commits to their parents. The example begins with both branches pointing to B. Someone selects experiment and records C. Experiment moves to C. Main stays at B. The name HEAD usually identifies the currently selected branch. Here it points to experiment. A direct selection of a commit is also possible.

The diagram is a teaching example. For ENGGBOT the recorded branch at the baseline was main and the current commit began with 8fba092. The history mechanism explains why a commit identifier is useful in a textbook. A branch can move tomorrow while the identifier still identifies the recorded version.

Two people can make new commits from B independently. A **merge** brings lines of development together. Git can often combine changes automatically. If both people replace the same line with incompatible text, a person may have to decide what the combined version should say. That decision requires understanding the intended behaviour.

## What the book's baseline actually records

The short status at the project root included this tracked file.

```text
 M AI_UI/src/components/ui/chat-message-list.tsx
```

Read the space first. For that path the staged contents matched the current commit. The M in the second position signals a working change. A separate comparison of the file reported six inserted and six removed lines. Those counts describe text changes. You would need to read the actual revised instructions to explain their effect.

The book directory appeared as untracked. A file is **tracked** when Git already has it in the index. An untracked path can exist on disk without appearing in a recorded snapshot. The book's baseline therefore records both the Git commit and fingerprints of files in the working tree. A fingerprint here is a compact value computed from file contents. Comparing it later helps detect changed bytes, including edits that have never been committed.

The root .gitignore file contains these rules at lines 12–15.

```text
.env
.env.*
.env\ *
!.env.example
```

Git uses these patterns when deciding which untracked files to normally leave out of its reports and ordinary additions. The first line names .env. The second matches names beginning with .env. followed by any sequence of characters. The third uses a backslash to keep a literal space in the pattern, followed by a wildcard. The exclamation mark in the fourth line makes an exception for .env.example. Other rules can affect the final decision. These patterns help keep private local settings out of routine additions. A file already tracked remains tracked even when it matches a new ignore rule.

## Where GitHub fits

Git can keep the album on your own computer. **GitHub** is a hosting service for repositories and collaboration. A remote is a named location for exchanging repository information. A push sends commits and requests updates to remote references. A fetch retrieves history and updates local information about remote branches. A pull fetches and then integrates changes according to the chosen settings.

A pull request on GitHub asks other people to review and integrate a proposed change. It can show a diff, discussion and automated check results. Someone can make several local commits before sharing anything. The ENGGBOT baseline establishes the local state. It leaves the state of any hosted copy open.

## Practice

1. Guided. Use the fourth row of the table. Write the two-line diff between LAST COMMIT and STAGED. Then write the short status.
2. Independent. Start from the diagram and record a new commit D on experiment. Draw each arrow and say which commit main names.
3. Debug. A teammate says the commit identifier alone lets them reproduce every quoted line from the current working tree. Use the status entry to explain what extra evidence is necessary.
4. Revision. Explain the difference between ignoring an untracked file, staging an edit, committing it and sharing it through GitHub.

**Takeaway.** A saved file, a staged version, a recorded snapshot and a shared copy can each hold different contents. Compare the two versions relevant to your question.

[Answers](#a00.10) · [Next, packages and locked versions](#c00.11)


<a id="c00.11"></a>

# 00.11 · Packages, npm, pip and locked versions

In [00.10](#c00.10) you learned how to record a version of your own files. What happens if your code needs somebody else's work? The landing page and the AI workspace both use a styling tool called Tailwind. If a teammate gives you a rule for one of those applications, how can you tell whether the other application understands it?

By the end of this lesson you can find the requested version, identify the selected version and trace a dependency through another package. You can do this with the text of the project files alone.

## Borrow a tool

Imagine that you want to show a date and time beside a message. You could write every formatting rule yourself. You could also use a ready-made collection of instructions that someone has packaged for other people to use.

A **package** is a distributable unit of software. It has a name, often a version, and information about what it needs. A **library** supplies reusable operations that another program can call. A package can contain a library, a command-line program, or both. A **dependency** is something a piece of software relies on to do its work.

Draw three cards. Write CHAT on the first, CLOCK on the second and CALENDAR on the third. These are imaginary tools. Draw an arrow from CHAT to CLOCK because the chat display uses the clock. Draw another from CLOCK to CALENDAR because the clock needs a way to calculate dates.

Your direct dependency is CLOCK. CALENDAR is a **transitive dependency**, one reached through another dependency. You can be affected by a calendar bug even if your own code never mentions CALENDAR. Unlike borrowing a single physical tool, borrowing software can bring a whole network of other tools with it.

A **package manager** reads requirements, chooses compatible versions, obtains packages and makes them available to a project. A **registry** is a catalogue and distribution service for packages. A package manager can also use other sources, including local files. In the JavaScript ecosystem, the package manager used here is npm. For Python, you will often see pip.

## Solve a version puzzle

Give CLOCK three available versions. Write 1.2.0, 1.4.2 and 2.0.0 on its card. For an ordinary stable release, read the three numbers in order as major, minor and patch. A common convention called **semantic versioning** uses the major number for incompatible changes, the minor number for compatible additions and the patch number for compatible fixes. A maintainer's promise of compatibility still needs testing.

Your imaginary chat asks for `^1.2.0`. In npm's version rules, for this positive major number the caret allows compatible versions from 1.2.0 up to but excluding 2.0.0. Compare the numbers from left to right. The first unequal number decides which is greater.

| Candidate | Fits? | Reason |
|---|---|---|
| 1.1.9 | No | Its minor number is too small |
| 1.2.0 | Yes | It meets the lower bound |
| 1.4.2 | Yes | It is newer within major version 1 |
| 2.0.0 | No | It reaches the excluded boundary |

If a tool selects 1.4.2 today, write that down. Tomorrow 1.5.0 may become available. The original request still permits it. The request alone cannot reproduce today's precise selection.

A **manifest** describes what the project asks for. A **lockfile** records a resolved set of packages, including exact versions and relationships. It resembles a shopping list with the individual products selected and recorded. It also describes dependencies of those products. The analogy has limits. Operating system differences, optional packages, installation settings and the version of the package manager can affect what actually appears on disk.

## Read a real request

ENGGBOT's root package.json is a manifest. JSON is a text format for structured data. Within a group of settings, quoted names on the left of colons have values on the right. The comma separates entries. The following is one entry inside the development dependencies group, at line 140.

```json
    "tailwindcss": "^3.4.14",
```

Read “request the package tailwindcss, starting at 3.4.14 and staying below 4.0.0.” Tailwind helps turn styling instructions into rules that a browser can use. The caret belongs inside the text describing the version range. The trailing comma means another entry follows. This fragment needs its enclosing document to be valid JSON.

Open the root package-lock.json and look for the entry at lines 27910–27911.

```json
    "node_modules/tailwindcss": {
      "version": "3.4.17",
```

The quoted name identifies a package location under node_modules, the directory npm normally uses for installed packages. The slash separates the directory from the package name. The opening brace introduces a group of details. The first detail gives the exact selected version. The comma leaves room for further details. Compare 3.4.17 with 3.4.14. Both start with 3 and 4. Seventeen is greater than fourteen, so the selected version fits.

Now open AI_UI/package.json line 94.

```json
    "tailwindcss": "^4",
```

This shorter requirement allows stable versions starting at 4.0.0 and below 5.0.0. The corresponding AI_UI/package-lock.json lines 15234–15235 read as follows.

```json
    "node_modules/tailwindcss": {
      "version": "4.1.11",
```

Both entries have the same package location relative to their own project. Follow the heading of the file before reading the number. The two lockfiles give different answers because the projects ask for different major versions.

    Root package.json                     AI_UI/package.json
          ^3.4.14                                 ^4
             ↓                                    ↓
    Root package-lock.json                AI_UI/package-lock.json
          3.4.17                                4.1.11
             ↓                                    ↓
    client/src/index.css                  AI_UI/src/app/globals.css
    @tailwind base                        @import "tailwindcss"

Read downward within one column. The first arrow connects a request to the recorded choice. The second points to a source file that provides evidence of integration. The last row abbreviates the styling instructions at client/src/index.css 1–3 and AI_UI/src/app/globals.css 1. Those files give you a concrete place to begin comparing how the two projects use the tool. Volume 1 will teach the styling language.

## Follow a dependency one level deeper

Look at the root package.json line 145.

```json
    "vite": "^5.4.14"
```

Here the last entry in the group needs no trailing comma. Vite is the development and build tool you met in 00.06. The root lockfile at 28777–28778 selects 5.4.19. Within that entry, the dependencies group at 28783–28786 requests Rollup with the range `^4.20.0`. Rollup is a tool for combining modules into outputs. Its root lockfile entry at 27192–27193 records 4.43.0.

Walk the chain with your cards. Root asks for Vite. Vite asks for Rollup. The selected Rollup version is within the range because 43 exceeds 20 and the major number remains 4. If you only looked at the project's own list of development dependencies, you could miss this relationship.

A manifest can distinguish **dependencies** from **devDependencies**. The latter usually support development, testing or building. A build tool can affect the code visitors receive even when the visitors never run that tool. Check the source and build settings before deciding which packages are necessary.

## Recognize what a package command would do

Read the following commands as examples of requests to a package manager. They can change files, run package scripts or contact a registry. Use the paper model here.

| Command | Meaning |
|---|---|
| `npm install` | Install the project's packages and reconcile the lock with the manifest as needed |
| `npm ci` | Install from a matching lockfile, replacing the existing node_modules tree |
| `npm run build` | Ask npm to run the project's named build script |
| `python3 -m pip install -r requirements.txt` | Ask that Python interpreter to run pip and install the listed requirements |

The first word chooses the program. The next words choose an operation or supply inputs. In the Python example, `-m` means run a module by name and `-r` tells pip to read a requirements file. Targeting a particular Python interpreter matters when several Python installations exist.

In python-clients/requirements.txt lines 1–3 you find these requests.

```text
setuptools>=80.0.0
grpcio>=1.67.1
grpcio-tools>=1.67.1
```

Read each line as a package name followed by a minimum version. The two marks `>=` mean greater than or equal to. The second line allows 1.67.1 and later versions under the applicable package rules. It gives no upper bound. The hyphen in grpcio-tools is part of that package's name.

At python-clients/riva/client/auth.py line 7 the code imports grpc. A distribution name such as grpcio can supply a module with a shorter name. The requirements file alone leaves the precise installed version unknown. These files provide evidence for that Python client. They do not establish that the current browser speech system runs it.

## Practice

1. Guided. Test 3.4.13, 3.5.0 and 4.0.0 against the root Tailwind requirement. Explain one decision using the lower bound and one using the upper bound.
2. Independent. Trace the Vite and Rollup selections. Draw the two arrows and label each with its requested range and locked version.
3. Debug. Someone reads Tailwind 4.1.11 in AI_UI and assumes the landing page uses the same release. Which three files would you inspect to test that claim?
4. Revision. Explain what a minimum version in the Python requirements file tells you and why a package can be present even if your own code never names it.

**Takeaway.** A range describes acceptable choices. A lock records a selection. A source reference shows how the code asks for a tool. Use all three when investigating a dependency.

[Answers](#a00.11) · [Next, localhost and ports](#c00.12)


<a id="c00.12"></a>

# 00.12 · Localhost, ports and the internet

In [00.09](#c00.09) a service chose a number for its port. Why would a browser on the very same computer need a number to reach it? In this lesson you will draw a delivery route, identify three local destinations in ENGGBOT and diagnose a mismatch between a sender and a listener.

## Deliver a message in pieces

Write the word HELLO on paper. Cut it into three pieces. Label them 1 of 3, 2 of 3 and 3 of 3. Give them to a partner in the order 3, 1, 2. Ask your partner to reassemble them. Now hold back piece 2. What could your partner do besides guessing the missing letters?

This is a model of a problem faced by networks. A **network** connects devices so they can exchange data. The **internet** connects many networks using shared rules. A **protocol** is an agreement about how to format, send and interpret information. It lets machines built by different people communicate.

Networks can share a route among many users by carrying small units called **packets**. Each packet includes information needed for delivery and a portion of data. A **header** holds control information. The **payload** is the data a particular layer carries. A letter in an envelope gives you a useful picture. Unlike the paper slips, internet packets need not carry a simple piece number or the total number of pieces in a message.

The Internet Protocol, or IP, provides a way to address packets and carry them between networks. An **IP address** is a numbered address used for that delivery. A **router** looks at the destination and decides where to send the packet next. A router can make progress using the next step without knowing what the entire message means.

    Sender → home router → provider network → destination network → receiver
       ↑                                                             │
       └──────────────────── reply can take another route ───────────┘

Read the top line from left to right. Each arrow represents a possible forwarding step. The bottom line shows a reply. This invented journey models a remote request of the kind configured in vercel.json lines 8–13. The source specifies a destination, leaving the actual network route to the systems involved.

IP delivery can lose packets or deliver them out of order. One common transport protocol, TCP, provides an ordered stream of bytes to programs. It tracks positions in the stream, acknowledges received data and can arrange to send missing data again. A connection can still fail. Other transports use other rules. In 00.03 you saw that a reader may receive half of a character. A program's read can combine bytes from several packets or split available data into smaller chunks. A read boundary alone tells you little about the original packets.

## Which program should receive the bytes?

Suppose the destination machine runs both a chat service and a page server. The address got us to the machine. Now the operating system needs to know which service should receive the communication.

A **port** is a number used by a transport protocol to identify a communication endpoint. For TCP and UDP, port numbers fit in sixteen bits, giving the range 0 through 65535. Recall the doubling pattern in 00.02. Sixteen bits give 65,536 patterns including zero. Some numbers have special uses. A listening service normally has an address, a transport protocol and a local port.

Imagine an office building with a street address and numbered desks. The address locates the building. The desk number gets the message to the right service. The analogy breaks down because a port can serve many connections at once. The operating system can distinguish TCP connections using both ends' addresses and port numbers.

A **client** asks for a service. A **server** listens for requests and responds. One program can play both roles. A server can receive a request from a browser and then act as a client of another server.

## Take the shortest route

Your computer can send a message to itself. A **loopback** address routes traffic back inside the machine. The name localhost normally refers to loopback. A common loopback address is `127.0.0.1`. Another is `::1`, written using a newer IP address format. The next lesson explains how names become addresses.

Imagine two laptops in the same room. On laptop A, a service listens at localhost port 3000. On laptop B, a browser asks for localhost port 3000. Which laptop gets that request? B does. Each machine takes localhost to mean itself. The connection can fail even though A's service is working perfectly.

For a local test, the operating system can deliver the bytes internally. The messages still use networking rules. No external router is required. This lets a developer test the boundary between programs on one machine.

## Read the three local destinations

Look at vite.config.ts lines 26–29.

```ts
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
```

These lines are inside the server settings. The first colon connects the setting port to the number 5173. A comma separates settings. The next line opens a group named proxy. A **proxy** receives a request and forwards it on behalf of the requester. The quoted `/api` names a path prefix. The next opening brace begins the rules for that prefix. The target names a destination using HTTP, the language of web requests. The double slash introduces the host, localhost. The colon after localhost introduces port 3000. The two groups close later in the file.

The term **API** means application programming interface. Here it refers to the set of requests the service offers to other software. Think of a menu. A client can order a particular operation using its agreed address. A menu alone cannot tell you whether the kitchen will successfully prepare the order.

In api/index.ts 226–227 the service chooses PORT or the fallback 3000 and asks to listen there. Its listening callback also calls checkDatabaseStructure at line 229. This is a reason to study the settings on paper. Running a server can do work beyond accepting connections.

Now read the root package.json lines 10–12.

```json
    "dev:frontend": "vite",
    "dev:backend": "npm --prefix api run dev",
    "dev": "concurrently \"npm run dev:frontend\" \"npm run dev:backend\"",
```

The quoted names on the left identify scripts. The colons inside the first two names are just characters in the labels. The first script names Vite. The second asks npm to use the api directory and run its script named dev. The third uses a tool called concurrently to start both tasks. A backslash before a quote inside the text preserves that quote as part of the command. Each quoted command is one argument to the tool. The **frontend** is the part concerned with the user's interface. The **backend** supplies services to it.

A third task has its own definition in AI_UI/package.json line 6.

```json
    "dev": "next dev -p 3001",
```

Next.js is a framework, a collection of tools and conventions for building an application. Here the command asks Next to start its development service with port 3001. The option `-p` takes the following number. The root dev entry above names only two tasks. Finding a third script in another directory does not start it.

## Trace a status request

Assume a browser opened the landing page at `http://localhost:5173`. Assume the fallback in client/src/App.tsx 39 supplies that origin. Line 40 builds an address ending in `/api/auth/status`.

    Browser → localhost:5173  Vite receives /api/auth/status
                 │
                 └→ localhost:3000  API receives /api/auth/status
                         │
    Browser ← Vite ←─────┘ response

    Separate workspace → localhost:3001  Next development service

Arrows point to the receiver. The bottom row identifies a separate destination. It is outside the illustrated request. The diagram combines App.tsx 39–40, vite.config.ts 26–32, api/index.ts 226–227 and AI_UI/package.json 6. The proxy rule at line 32 replaces the initial `/api` with the same text. The path survives the forwarding step.

The browser sends the request to Vite. Vite sees a matching prefix and makes its own request to the target. The service can answer that request and Vite can pass the response back. These are predictions for the stated configuration. A chosen port may be occupied, a process may be missing or the browser may have been given another base address.

If the service selects 3100, its listener and the proxy target disagree. Check the intended target and the actual listener before investigating the contents of the response. If the browser instead requests an explicit separate service address, the Vite proxy might never see that request.

## Practice

1. Guided. Draw the path of a request for `/api/auth/status` using the default local settings. Which process acts as both server and client?
2. Independent. A second laptop tries localhost port 3001. The workspace is running on the first laptop. Explain where the second request goes.
3. Debug. A page loads on 5173 but its status request fails after the service moves to 3100. Identify the setting to inspect in each process.
4. Revision. Explain how a lost packet can affect a stream and why the reader in 00.03 still needs to handle partial characters.

**Takeaway.** A host identifies where to deliver data. A port helps select the receiving service. A proxy can make a second request, so trace both destinations.

[Answers](#a00.12) · [Next, resolving a web address](#c00.13)


<a id="c00.13"></a>

# 00.13 · Resolving a web address

In [00.12](#c00.12) you sent a message to a machine using a number. People usually enter a name. How does the browser know which machine to contact, and how does that machine know which page you want? By the end you can split an address into parts, trace an address lookup and explain why the same path can lead to different services.

## Take an address apart

Write this invented address on a card. The name example.test is reserved for examples. Keep the exercise on paper.

```text
https://study.example.test:8443/notes/one?theme=dark&size=2#summary
```

A **URL**, or Uniform Resource Locator, identifies a resource and describes how to reach it. A resource can be a document, an image or the result of a service operation. Read this one in groups. Cover everything after the host first.

| Part | Text | What it tells the reader |
|---|---|---|
| Scheme | https | Use secure web communication |
| Host | study.example.test | Which named host to contact |
| Port | 8443 | Which service number to use |
| Path | /notes/one | Which resource to request there |
| Query | theme=dark&size=2 | Extra information for the request |
| Fragment | summary | A location or state within the resulting document |

The colon after https ends the scheme. The two slashes introduce the part containing the host and optional port. A second colon separates the port from the host. An initial slash begins the path. A question mark begins the query. The hash sign introduces the fragment. A browser normally keeps the fragment for its own use when sending a web request.

A query often uses pairs of names and values. Here an equals sign joins each name to its value and an ampersand separates the two pairs. The application decides what to do with them. The address sends the text 2. A program that needs the number two must interpret it. The settings example in 00.09 used the same distinction.

Suppose your note title contains a space. A URL can represent that space with `%20`. The percent sign starts an encoded byte and 20 is the number written in base sixteen. In base sixteen, the first position to the left of the ones column counts sixteens. Two sixteens and zero ones make 32, the UTF-8 byte for a space. A literal ampersand inside a query value can be encoded as `%26` to keep it distinct from the separator.

## Work out the origin

The **origin** of a typical web address consists of its scheme, host and effective port. If the port is omitted, HTTP normally uses 80 and HTTPS uses 443. A different path can still belong to the same origin. A different port can change it even on the same machine.

Compare these addresses on paper.

| Address | Origin written with its effective port |
|---|---|
| `https://study.example.test/one` | `https://study.example.test:443` |
| `https://study.example.test:443/two` | `https://study.example.test:443` |
| `https://study.example.test:8443/two` | `https://study.example.test:8443` |
| `http://study.example.test/two` | `http://study.example.test:80` |

The first two share an origin. A browser may omit the default port when printing the address. This matters because browsers use origins when deciding which pages can access each other's data. It also tells you why localhost ports 5173 and 3001 are distinct destinations in the previous chapter.

## Ask where a name lives

The labels in a **domain name** form a hierarchy. Read study.example.test from right to left. The broadest visible label is test. The name example.test lies underneath it. The more specific name study.example.test lies underneath that. A dot separates labels.

Imagine a library directory that sends you first to the department responsible for a subject, then to a shelf catalogue. The **Domain Name System**, or DNS, distributes responsibility for names in a similar way. A **resolver** is software that looks up answers. An **authoritative name server** supplies records for a portion of the name hierarchy. A name can have several addresses, and several names can point to one address. A phone book with one entry per person misses both possibilities.

Use a fictional lookup in which the answer is `192.0.2.7`. That address is reserved for examples. Assume the resolver begins without a cached answer. This is a simplified teaching trace for a hypothetical hierarchy.

    1 Browser → resolver       address for study.example.test?
    2 Resolver → root          who handles test?
    3 Resolver → test          who handles example.test?
    4 Resolver → example.test  address for study.example.test?
    5 Resolver → browser       192.0.2.7
    6 Browser → service        contact 192.0.2.7 on port 8443

Read downward. The arrows mark the direction of each question or final answer. Steps 2 and 3 return directions to the next server. Step 4 returns the address in this model. This illustrates the lookup a browser might prepare for when it reads a DNS hint like client/index.html line 13. The invented names and addresses describe no actual lookup.

A **cache** holds a result for reuse. DNS records carry a lifetime called a time to live, or TTL. Suppose the resolver stores its answer at 10:00 with a lifetime of 60 seconds. At 10:00:20 it can answer again from that copy. At 10:01:05 that copy has expired and it needs a fresh answer under this model. Real lookup paths can include operating-system caches, locally defined names and several other intermediaries. Localhost ordinarily uses local rules.

Notice the scope of the question. The resolver receives the name. The path, query and fragment play no role in this address lookup. Even a successful lookup leaves the service free to reject an unknown path.

## Find a hint on the landing page

Read client/index.html line 13.

```html
  <link rel="dns-prefetch" href="//accounts.google.com" />
```

The angle brackets surround a link element. Here it supplies a relationship to an external resource. The rel setting names the relationship. The value dns-prefetch asks the browser to consider looking up the host early. The href setting supplies the address. Two slashes without a scheme borrow the page's scheme and introduce a host. The closing slash is optional for this kind of HTML element.

The point of early lookup is to overlap waiting with other work. If the browser later needs the host and the answer is still usable, it can save time. This is a hint. It can be ignored. Line 16 gives a different hint, preconnect, which can also prepare a connection. Neither line establishes that the user has signed in.

## Resolve the workspace address

A **redirect** sends the browser to a different address. In the landing application's chat dashboard the code prepares a destination when it has user data. Read client/src/pages/chat-dashboard.tsx line 82.

```tsx
    const aiUiUrl = import.meta.env.VITE_AI_UI_URL || "/AI_UI";
```

Read “choose the supplied workspace address, falling back to slash AI underscore UI.” The dots select the environment setting described in 00.09. The two bars choose the fallback for a missing or empty value. The quotes surround a path that begins at the site root.

Line 87 builds the address.

```tsx
    const redirectUrl = new URL(aiUiUrl, window.location.origin);
```

The word new asks for an individual URL object, a software item that keeps the address parts together. Parentheses enclose two inputs separated by a comma. The first is the chosen address. The second supplies a base for resolving relative addresses. The dots reach the current site's origin. A semicolon ends the instruction.

If the current origin is `http://localhost:5173`, the fallback path produces `http://localhost:5173/AI_UI`. A fully specified address such as `http://localhost:3001/` supplies its own origin. The browser can reach a different port only if the selected address or a forwarding rule leads there. Lines 88–92 add query values, then line 94 asks the browser to replace its current location. The query can contain user information. Practise with the invented theme query and keep real account details out of shared examples.

## Follow a path through a deployment rule

The root vercel.json lines 8–9 include this pair.

```json
      "source": "/AI_UI",
      "destination": "https://enggbot1.vercel.app"
```

The quoted labels describe the incoming path and the destination. The colon separates each label from its text. The comma continues the group. This pair belongs to a list of **rewrites**. A rewrite can serve a request from another location while the browser keeps the original address. The configured host is source evidence. The exercise requires no connection to it.

For a request ending in `/AI_UI` the rule points to the workspace host. Lines 12–13 add a pattern for paths below it. The parentheses in `(.*)` mark a capture. The dot stands for a character and the star allows repeated matches, including zero. This captures the remaining path text, and `$1` inserts that first captured part into the destination. An invented path `/AI_UI/projects` therefore points to `/projects` on the configured host. The deployment rule and the local proxy in 00.12 belong to different setups. To diagnose a failed trip, check which one is handling the address.

## Practice

1. Guided. In the first address, change the path to /notes/two and the fragment to details. Which parts determine the origin? Which part stays in the browser during the request?
2. Independent. A resolver receives a record at noon with a lifetime of 90 seconds. Can it reuse that record at 12:01:15? At 12:01:35? Show the elapsed seconds.
3. Debug. A developer expects the fallback workspace path to select port 3001 from a page on port 5173. Calculate the URL at line 87 and identify the missing evidence.
4. Revision. Explain why the browser can resolve a host successfully and still fail to open a page. Give one example involving the service and one involving its path.

**Takeaway.** Resolve a name to find an address. Use the scheme and port to contact a service. Read the path and query to understand the request the service receives.

[Answers](#a00.13) · [Next, inside a browser](#c00.14)


<a id="c00.14"></a>

# 00.14 · Inside a browser

In [00.13](#c00.13) you followed a web address to a service. Imagine that the service sends back a page containing the words “Hello, reader.” How do those bytes turn into letters at particular positions on a screen? And why does the original ENGGBOT document contain an empty box where the application appears?

By the end you can draw the browser's working representation of a page, predict which step a style change affects and trace the landing page's empty box to the code that fills it.

## Draw a page in layers

Use a sheet of paper as a screen. Write the words Hello and Send in two boxes. A partner asks you to move Send above Hello. You can redraw the page. A browser needs a way to remember what each box means so that a program can change one part without rewriting the entire page.

Here is a complete small HTML document for this paper exercise.

```html
<!DOCTYPE html>
<html>
  <head><title>Practice</title></head>
  <body>
    <p>Hello</p>
    <button>Send</button>
  </body>
</html>
```

HTML describes a document using **elements**, recognizable parts such as paragraphs and buttons. The marks in angle brackets are tags. An opening tag starts an element. A closing tag repeats the name with a slash before it. The text between the tags can include more elements.

1. The first line asks for the usual modern HTML reading mode. The exclamation mark identifies a declaration. This line supplies information about how to read the document.
2. The html element contains the page's main parts.
3. The head holds information about the document. The title supplies Practice for places such as the browser tab. The two closing tags finish the title first and the head second.
4. The body begins the visible document content.
5. The p element marks a paragraph containing Hello.
6. The button element describes a control labelled Send. This example supplies no chat action.
7. The closing body tag ends the visible content.
8. The closing html tag ends the outer element.

The spaces at the start of a line help you see nesting. Follow matching tags to determine which part contains which. You can write the head, title and their closing tags on one line because the tags mark the boundaries.

## Turn text into a tree

A **parser** reads a sequence of symbols according to rules and builds a structured representation. In 00.04 the invented processor recognized the start of an instruction. Here the browser recognizes tags and text. It builds a **Document Object Model**, or DOM, a representation of the document that programs can inspect and change.

Draw the result using the following simplified tree. Each branch connects a parent to a child. A **node** is one item in this structure. The little quoted words represent text nodes. The diagram omits whitespace and the document declaration for clarity.

    document
      └─ html
          ├─ head
          │   └─ title
          │       └─ "Practice"
          └─ body
              ├─ p
              │   └─ "Hello"
              └─ button
                  └─ "Send"

Read from document down. The paragraph and button are siblings because they share body as a parent. This exercise uses the same nesting pattern as client/index.html 1–10 and 74–77. A family tree is a helpful analogy. The browser can add, remove or move nodes in its tree as the page runs.

Trace the first three opening tags. The browser enters html, enters head, then enters title. It puts Practice inside title. Closing title moves the reader back to head. Closing head takes it back to html. When body opens, it becomes a sibling of head. The parser has rules for recovering from many mistakes, so the tree can differ from the structure you intended.

## Give the boxes an appearance

CSS, or Cascading Style Sheets, describes how to present elements. Imagine the page also has this rule.

```css
button { color: blue; }
```

The word button selects the elements to style. The braces enclose instructions. The word color names the property, the colon separates the property from its value and the semicolon ends that instruction. The browser works out which rules apply to each part of the document. Here the button text becomes blue.

A browser has several jobs between receiving a document and displaying it. The following is a simplified sequence. Actual work can overlap and repeat.

    HTML bytes → decoded text → document tree ─┐
                                               ├→ style → layout → paint → display
    CSS text → parsed rules ───────────────────┘
    Script → changes to document or styles → further work as needed

Read each arrow as “supplies information to the next step.” Style combines the tree and rules. **Layout** determines positions and sizes. **Paint** prepares drawing instructions for visible parts such as glyphs, the shapes used to draw letters. The browser can rasterize those instructions into pixels, the small picture elements of the display, and combine layers for presentation. This model uses the document and script in client/index.html 77 and 152 and the styling in client/src/index.css 37–39 and 71–73.

Ask your partner to move Send. On paper you erase and redraw it. A browser can update just the affected parts. Changing blue to red can leave the box dimensions alone. Changing the text to Send a long message might change the button's width and move neighbouring items. These are predictions. The actual layout depends on the available space and the rules.

## Which part of the browser does the work?

A browser coordinates several responsibilities. A browser process can manage tabs, navigation and permissions. Networking code retrieves resources. A rendering engine turns the document and styles into a visual page. A JavaScript engine executes instructions written in JavaScript. Graphics software can help draw and combine layers.

The word **render** means produce a representation for display. Depending on the speaker, it can mean calculating a page's structure or drawing its pixels. Ask which output they mean. React is the interface library in this application. It can prepare a description of the interface. The browser still has to display the result.

Recall processes and threads from 00.05. Browsers can isolate pages in different processes and use several threads to divide work. The exact arrangement varies. A long computation on a page's main thread can delay responses to input. The voice worker in AI_UI/src/lib/tinyasr.ts 408–410 has a separate place to run. Its message can tell the page what to change. The page still needs time to apply the result.

## Find the empty box in ENGGBOT

Read client/index.html lines 76–77.

```html
<body>
  <div id="root"></div>
```

The body begins. The div element groups content. Its attribute id gives this group the identifier root. The closing div tag follows immediately. Draw an empty div node under body. The identifier lets later instructions find that particular node. A page should give each such identifier to one element.

Line 152 requests the main module you followed in 00.06. Vite can prepare the TSX source for the browser. The browser receives JavaScript it can execute. In client/src/main.tsx lines 6–10, the development source gives the following instructions.

```tsx
createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);
```

Follow the nested parentheses from the inside out.

1. The name document gives access to the browser's document. The dot selects its getElementById operation. The quoted argument root asks for the node whose id is root. The operation can return a missing result if the name is absent.
2. The exclamation mark after the inner closing parenthesis tells TypeScript to treat that result as present for its checks. It is a promise by the programmer. The mark disappears when the code is converted to JavaScript. It cannot create a missing element.
3. The outer call passes the element to createRoot, imported at line 1 from react-dom/client. This gives React a place to manage a view. The dot after the call selects the returned root's render operation. The opening parenthesis begins the input to that operation.
4. The angle brackets describe the requested interface. ThemeProvider surrounds App so that it can supply theme information to the application. App has no children written between separate tags here. The slash before the closing angle bracket ends its description.
5. The closing tag ends ThemeProvider. The closing parenthesis ends the render request. The semicolon ends the instruction.

The root lockfile records react-dom 18.3.1 at lines 26585–26586. App.tsx 130–137 describes a page containing the conditional theme button and the router. A **router** in this interface chooses a view for the current address. It differs from the network router in 00.12, which forwards packets. The names describe two kinds of directing work.

Draw the empty div again. Under it draw a box labelled application content. The program asks React to manage that part of the page. The original HTML also contains other elements outside the div, including a separate group starting at line 80. The tree on screen can grow even while the original file remains the same.

If a developer changed the identifier to landing in the HTML alone, the lookup would miss the element. The exclamation mark would leave the problem in place. When investigating a blank page, compare the identifier and lookup first, then check whether the module arrived and whether its instructions ran successfully.

## Practice

1. Guided. Draw the practice document's tree again. Add a paragraph after the button. Name its parent and siblings.
2. Independent. Explain which stages might repeat when the button label becomes wider. Compare with changing only the text colour.
3. Debug. The document contains an element with id app. The startup code searches for root. Trace the result through the exclamation mark and the call to createRoot.
4. Revision. Say aloud how the empty div can become a page. Identify one responsibility each for the parser, React and the browser's layout machinery.

**Takeaway.** The browser builds a working document, applies presentation rules and draws the result. Code can change the working document after it arrives.

[Answers](#a00.14) · [Next, the request and response](#c00.15)


<a id="c00.15"></a>

# 00.15 · HTTP, HTTPS and the client–server exchange

In [00.12](#c00.12) you followed a request through two local services. In [00.14](#c00.14) you built a page from a document. Now imagine that the page asks, “Is this visitor signed in?” A server replies successfully with the answer “no.” What should the page do?

By the end you can read a web request, distinguish the outcome of the exchange from the answer inside it and trace the two status branches in ENGGBOT's local API.

## Write a question that a machine can read

Take two cards. Write “Please give me the current status” on one. Write “Request understood. Visitor signed out” on the other. A person can interpret both. A computer needs an agreement about where the operation, destination and answer begin and end.

**HTTP**, the Hypertext Transfer Protocol, defines a way to exchange requests and responses. The client sends a request describing what it wants. The server returns a response describing what happened and can include the requested data. The cards model the roles. Actual programs can have many exchanges underway, and their messages carry structured information.

Read this invented HTTP/1.1 example. Newer versions of HTTP preserve much of the meaning while representing the messages differently.

```http
GET /status HTTP/1.1
Host: example.test
Accept: application/json

```

The first line has three parts separated by spaces. GET is the **method**, the operation requested. GET asks to retrieve a representation. The path /status identifies the target. HTTP/1.1 names the protocol version used in this example.

The next two lines are **headers**. Each gives a name, a colon and a value. Host identifies the intended site. Accept describes a format the client can handle. The value application/json names JSON, the structured text format you met in 00.11. The slash separates the broad category from the specific format. An empty line ends the headers. Here the request has no further content.

A different method, POST, can submit data for processing. Imagine a request to create a note. The note text might travel in the **body**, the content following the headers. A program can choose how to respond to each method and path. The pair helps identify which operation to run.

## Read two answers from one response

Turn over the second card. Here is the simulated reply.

```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 23

{"authenticated":false}
```

The first line identifies the version, the numeric **status code** and a short description. The number 200 means the request succeeded. Content-Type describes the format actually supplied. Content-Length gives the number of body bytes. Count the braces, two quotes, thirteen letters in authenticated, the colon and the five letters of false. Each occupies one byte here, giving 23. The example body ends at the closing brace.

The empty line separates the headers from the body. The braces group the data. The quoted name authenticated is paired with false. In JSON the unquoted word false is a **Boolean**, one of the two logical values true and false. It answers the application's question. The status code answers a different question about how the request went.

| Example | What the client learned |
|---|---|
| 200 with authenticated false | The request succeeded and the service reported a signed-out state |
| 200 with authenticated true | The request succeeded and the service reported a signed-in state |
| 401 | The request lacks valid authentication credentials for the operation |
| 403 | The server understood the request and refuses the operation |
| 404 | The requested resource was unavailable at that address |
| 500 | The server encountered an unexpected problem |
| No response received | There is no HTTP status code to read |

A **credential** is information a system uses to establish identity or access. The table describes common meanings. Each operation has its own rules for when to use them. A status-checking service can legitimately answer “signed out” in a successful response.

## Protect the journey

Imagine posting the two cards through a chain of people. A person carrying the cards might read or change them. **HTTPS** uses HTTP over a protected connection. A protocol called TLS provides protection for the data in transit. It helps the client verify the server's identity, keeps the contents private between the protected endpoints and detects tampering.

A certificate is a signed statement connecting a name to information used to verify an identity. The browser checks the certificate and its chain of trust for the requested host. The protected channel then carries web messages. A sealed envelope suggests privacy, but it misses how the browser checks the identity of the recipient and how a server can read the message after delivery.

The server still has to decide what the visitor may do. A secure transport alone cannot make that decision. A request may also pass through an intermediary that ends one protected connection and starts another. The intermediary can see what it receives. This is why the local HTTP example and the HTTPS destination in vercel.json 60–61 describe specific legs of a journey.

## Trace ENGGBOT's status question

The landing page can check local evidence of a signed-in state before asking the service. In client/src/App.tsx lines 25–32 it calls isAuthenticated and can set localAuth. Lines 60–61 use the opposite of localAuth to enable the query. A **query** here is a request for data managed by the application's data-fetching library. This is a different use of the word from the query part of a URL.

Assume the query is enabled and a request is needed. Line 39 chooses the base address. Read lines 40–45.

```tsx
        const response = await fetch(`${apiUrl}/api/auth/status`, {
          credentials: "include",
          headers: {
            "Accept": "application/json",
          }
        });
```

Read the block from the inside out. The backticks surround text with a place for a value. The dollar sign and braces around apiUrl insert the current address. If that address is `http://localhost:5173`, the complete destination is `http://localhost:5173/api/auth/status`.

The comma separates the address from a group of options. The braces enclose that group. The credentials setting asks the browser to include applicable credentials, such as cookies. A **cookie** is a small piece of data a browser can store and send back under rules about the site and request. The option cannot create a missing credential or override every browser restriction.

The headers setting contains a second group. It asks for JSON. The inner closing brace ends the headers. The outer brace ends the options. The final parenthesis ends the call to fetch, the browser operation used to make the request. The default method here is GET. The word await pauses this part of the work until the response becomes available or the operation fails. Other browser work can proceed. The local name response receives the result when the request succeeds at the transport level.

For the local path described in 00.12, Vite forwards the request to the API service. In api/index.ts line 51 the service loads initGoogleAuth and line 170 calls it with app. That setup registers the operation in api/auth/google.ts line 373. The name of the file gives a clue about where to search. The actual registered path gives the stronger evidence.

## Follow the reply

Read api/auth/google.ts lines 378–382.

```ts
    if (req.isAuthenticated()) {
      res.json({ authenticated: true, user: req.user });
    } else {
      res.json({ authenticated: false });
    }
```

The name req represents the incoming request. Its isAuthenticated operation tests whether this request has an authenticated user. The empty parentheses ask it to run without extra inputs. The surrounding parentheses hold the condition after if. The opening brace begins the work for a yes answer.

The name res represents the response. The dot selects its json operation. The object inside the parentheses has a field named authenticated with the value true and another named user with the value from req.user. A comma separates the fields. The semicolon ends the call. The closing brace ends that branch. Else introduces the other branch. It sends only the false field. The final brace closes that branch.

Neither branch explicitly sets an error status. Under normal handling the response can be successful in either case. The server's earlier setup includes session support at api/index.ts 118. A **session** lets the service associate requests with a continuing interaction. The details of identity and session checks belong to Volume 5.

    1 Browser → Vite → local API       GET /api/auth/status
    2 Local API                        check request identity
    3a Yes → browser through Vite      true and user data
    3b No  → browser through Vite      false
    4 Browser                          check response status, then read JSON
    5 Page                             decide whether to route to login

Read down. Choose one of 3a and 3b. Each arrow represents a request or result. The trace assumes the local URL and enabled query. Sources are App.tsx 35–68, vite.config.ts 26–32, api/index.ts 51 and 170 and api/auth/google.ts 373–383. The root deployment rules can direct this same path to another application.

Back in App.tsx lines 47–51 the code checks response.ok. This is true for HTTP status codes from 200 through 299. An unsuccessful status triggers an error. A successful status leads to reading the JSON body. Lines 52–54 report and pass along errors. The query settings at 57–59 allow one retry after a delay and give fresh results a reuse period. This means a repeated question can sometimes use stored data.

Lines 65–68 then check whether local evidence is absent, loading has finished and either the authenticated flag or user data is missing. Under those conditions the page requests the login location. A false answer can lead there even after a successful exchange. A true flag without user data also meets the last condition. Trace the body before deciding which branch the page should take.

## Practice

1. Guided. Mark the method, path, response status and body in the paper example. Which part tells you the visitor is signed out?
2. Independent. Predict the next action for a successful reply with authenticated true but no user field, assuming no local evidence and loading finished.
3. Debug. Compare a 500 reply with a 200 reply whose body contains false. At which step do the paths first differ in App.tsx?
4. Revision. Explain what HTTPS protects, what a server still has to decide and why a local route handler may differ from the deployed one.

**Takeaway.** A web exchange has a destination, an operation, an outcome and often a body. Follow each one when explaining what the user sees.

[Answers](#a00.15) · [Next, development and production](#c00.16)


<a id="c00.16"></a>

# 00.16 · Two environments for one application

You have followed the landing page from a file to a browser, and a question from the browser to a service. Now suppose a teammate says, “The page works on my laptop, but the published site sends me back to login.” Which steps would you compare?

By the end you can explain what a build produces, trace the same request through two configurations and identify a concrete difference in the answers ENGGBOT can return.

## Make two copies for different readers

Imagine you are preparing a printed exercise sheet. Your working document includes margin notes and an answer key. You want to keep editing it. The reader needs a finished sheet with the questions in the right order. If you correct a typo in the working document, a copy already handed out still contains the old spelling.

A **development environment** is the combination of tools, settings, files and services used while creating and testing software. A **production environment** is the setup serving the intended users. A **build** prepares an output from source files. A **deployment** makes a chosen version available in a target environment.

Use three cards. Label them SOURCE, BUILD and SERVED. Write light on all three. Edit SOURCE to dark. Read the served card. Next, copy SOURCE to BUILD. Read the served card again. Finally, deploy by copying BUILD to SERVED.

| Time | Source | Build | Served |
|---|---|---|---|
| Start | light | light | light |
| Edit | dark | light | light |
| Build | dark | dark | light |
| Deploy | dark | dark | dark |

The third row explains why a successful build alone can leave the old version visible. Real deployments can also use caches and multiple servers. A saved file, a successful build and an observed response are separate pieces of evidence.

The printing analogy misses something else. A site can serve files and also run programs that answer new questions. An application might read a setting while building the page or later when answering a request. The time at which it reads that setting matters.

## Find the landing page's output

Read the root package.json line 13.

```json
    "build": "vite build",
```

The label build names a script. The colon separates it from the command text. Inside the quotes, vite names the tool and build asks it to prepare output. The trailing comma separates this entry from the next. A script name describes an action that can be requested. Its presence in a file shows what is configured.

In vite.config.ts lines 13–17 the tool receives these settings.

```ts
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    sourcemap: true
  },
```

Read the opening brace as “here are the build settings.” Each colon connects a setting to its value. Commas separate entries. The first setting names the output directory. Recall the Vite root `./client` from line 11. Starting there, two dots go up to the project directory and dist selects a directory beside client.

The next line asks Vite to empty that output directory when building. The value true switches this behaviour on. The last setting requests **source maps**, files that associate positions in generated code with positions in source. They can help a debugger show the original line behind an error. The closing brace finishes the group. The final comma continues the wider configuration.

A build can combine modules, translate TSX into JavaScript and prepare browser resources. A combined output is often called a **bundle**. The build tool can also shorten generated text to reduce the amount to transfer. The exact files depend on the build. A source map can help you find the original instructions even when the generated file has very different line numbers.

Line 14 of the root manifest defines a longer script named vercel-build. Follow its pieces using the rule for `&&` from 00.08. The script asks for a Vite build first. On success it creates directories and copies selected files, including a chat page, a fallback page and icons. The command also copies the built index page to a file named 404.html. The sequence can stop at a failed step. Read it as a recipe with side effects on the output directory.

## Compare the two recipes

Vercel is a platform that can build and serve applications. The root vercel.json lines 3–5 identify the recipe and output.

```json
  "buildCommand": "npm run vercel-build",
  "outputDirectory": "dist",
  "framework": "vite",
```

Read each quoted name as a setting. The first value asks npm to run the longer script just described. The second names the output directory. The third identifies Vite. The commas carry us to the next item in the file.

Now read AI_UI/vercel.json lines 3–5.

```json
  "buildCommand": "npm run vercel-build",
  "framework": "nextjs",
  "outputDirectory": ".next"
```

The same script name has a different meaning in this directory. AI_UI/package.json line 9 defines vercel-build as `next build`. The output directory is .next. The leading dot is part of the name. The final setting has no trailing comma because it is the last entry.

The workspace uses Next.js, which can build both pages and server operations. Its lockfile selects Next.js 14.2.4. The local API has another recipe. Its package.json lines 7–9 name a development command that launches index.ts through a TypeScript loader, a build using the TypeScript compiler and a start command that reads dist/index.js. The two dist paths are relative to different homes. The landing page's `dist` and the service's `api/dist` are separate locations.

## Follow the same question twice

Take the status request from [00.15](#c00.15). Assume the browser is using its current origin as the base and that the request is made. For development, use the proxy settings from 00.12. For deployment, use the root rewrite rule from vercel.json lines 60–61.

```json
      "source": "/api/auth/status",
      "destination": "https://enggbot1.vercel.app/api/auth/status"
```

The first value matches the incoming path. The second gives the destination. Read the address in groups using 00.13. The scheme is https. The host is enggbot1.vercel.app. The path is still /api/auth/status. The browser can keep its original address while the platform forwards the request.

    Development
    Browser → Vite on 5173 → API on 3000 → api/auth/google.ts
                                             ├─ signed in → true and user
                                             └─ signed out → false

    Deployment configuration
    Browser → root rewrite → workspace host → AI_UI status route
                                               └─ false

Read across each row. A fork gives possible answers from one handler. The second row assumes the configured destination serves the workspace code in this snapshot. Evidence for the first row is vite.config.ts 26–32, api/index.ts 51 and 170, and api/auth/google.ts 373–383. Evidence for the second is vercel.json 60–61 and AI_UI/src/app/api/auth/status/route.ts 1–7. These are source-based traces. A live deployment could use a different revision or settings.

The workspace handler is short enough to read in full.

```ts
export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';

export async function GET(_req: NextRequest) {
  return NextResponse.json({ authenticated: false });
}
```

1. Export makes the setting available outside the module. Const gives the name runtime a fixed value here. The quoted text selects the Node.js environment. The semicolon ends the instruction.
2. The empty line separates the setting from the import.
3. Import brings two named items from the server part of the Next package. The braces group the names and a comma separates them. NextRequest describes an incoming request. NextResponse provides ways to construct responses.
4. The second empty line separates the import from the operation.
5. Export makes GET available to the framework. The word async allows work that may finish later. The word function begins the definition. The parentheses name one input, _req. The underscore suggests that the input is unused. The colon and NextRequest describe the expected kind of input for TypeScript. The opening brace starts the body.
6. Return hands the result to the caller. The dot selects the json operation. The parentheses supply an object with the field authenticated set to false. The returned response carries that data. The semicolon ends the instruction.
7. The closing brace finishes the definition.

In this framework the directory path under app/api supplies the URL path, and the exported name GET identifies the method. The code receives a request but never reads it. There is one return path. A different incoming user cannot change the Boolean chosen by this function. This is a fixed response in the inspected source. The reason the authors chose it remains open.

## Investigate the reported difference

Start by writing what you know. In the local example the request can return a user. Under the deployment mapping above the inspected workspace handler returns false. In App.tsx 65–68, a false result can lead to login when local evidence is absent and loading has finished.

Now vary one condition. Suppose the landing page has a configured base address pointing elsewhere. The request may take a different route. Suppose local evidence disables the query. There may be no status request at all. Suppose the published service runs a later version. The handler might differ from the one in this book.

A careful investigation records the selected address, the forwarding rule, the version of the receiving service and the response shape. A single observed login screen cannot tell you all four. You can practise the reasoning using the two cards from 00.15. No account is needed.

## Practice

1. Guided. Trace the output directory of the landing build starting from client. Then identify the workspace's output directory and explain why both scripts can share the same name.
2. Independent. Assume a user is recognized by the local API. The page has no local evidence and asks for status. Predict the response from each diagram row under its stated assumptions.
3. Debug. Someone changes the source and successfully builds the page. The published copy still has the old wording. Use the three cards to identify a missing step and name another explanation involving a cache.
4. Revision. Explain why finding an exported GET operation proves less than seeing a successful response from a particular deployment. Identify two further facts you would need.

**Takeaway.** Follow the selected version, the settings and the route. Each can change what the visitor receives even when the page asks the same question.

[Answers](#a00.16) · [Volume 0 assessment](#assessment) · [Volume 1](#c01.01)


<a id="c01.01"></a>

# 01.01 · HTML documents, elements and attributes

When you open a website, the browser has to tell the difference between a heading, a sentence and a control you can use. In [00.14](#c00.14) you drew the tree that a browser builds. Here you will write the document that produces such a tree, predict where a link goes and recognize the different jobs of several ENGGBOT documents.

## Give words a structure

Write these words in a blank text document.

```text
Chat notes
Try one question.
Back to the note
```

A reader might guess that the first line is a heading. Another might treat all three lines as ordinary text. A browser needs an explicit description.

**HTML** stands for HyperText Markup Language. Markup uses special marks to describe the parts of a document. Hypertext lets one part point to another location. The same text can carry structure, meaning and directions for navigation.

Imagine a printed sheet with labels in the margin. You could label one line “heading” and another “link.” The labels guide a typesetter. HTML puts the labels inside the stream of text where software can read them. Some labels also produce interactive behaviour, which a printed margin note cannot do by itself.

Start with a single paragraph.

```html
<p>Try one question.</p>
```

Say “open paragraph, read the sentence, close paragraph.” The opening tag is `<p>`. The closing tag is `</p>`. The slash just after the opening angle bracket signals the end. The whole unit, including the text, is a paragraph **element**. A tag is one boundary marker. An element is the part of the document those markers describe.

Now put a second element inside it.

```html
<p>Try <strong>one</strong> question.</p>
```

The word one is now marked as important. A browser typically displays it in bold. The meaning is importance. A style can change its appearance while the meaning stays. When you read aloud, give the word extra emphasis.

Track the open elements on a paper list. Add p, then strong. Close strong first, then p. The last element opened is the first one you finish. The pattern is called **nesting**. If you close p first, the browser has to recover from crossed boundaries and the resulting tree can surprise you.

## Write a page you can open

The complete [note.html](#note) file is below. Predict the tab title, visible heading and destination of the link. You can open this file directly from the examples folder in a browser. It uses only local content. If you make your own version, save plain text with the extension .html and use UTF-8 encoding. Check that an editor has not added an extra .txt ending.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Chat notes</title>
</head>
<body>
  <main>
    <h1>Chat notes</h1>
    <p id="first">Try <strong>one</strong> question.</p>
    <a href="#first">Back to the note</a>
  </main>
</body>
</html>
```

Expect the tab to say Chat notes. The page shows a prominent heading, a sentence with one emphasized word and a link. Activating the link selects the paragraph as its destination. The address should end with `#first`. On a short page you may see no scrolling because the destination is already in view.

Read each line in order.

1. The document type declaration asks the browser to use its modern standards mode. The exclamation mark begins the declaration. The name html identifies the document format.
2. The html element contains the document. The attribute lang declares the language. The equals sign attaches the value en, the language code for English. Quotes delimit the value.
3. The head begins the part containing information about the document.
4. The meta element declares the character encoding. The name charset identifies this setting. UTF-8 gives the reader the byte rules from 00.03. This is a **void element**. It has no contents and needs no closing tag.
5. The title element supplies text for the tab and other places that identify the document.
6. The closing head tag ends the metadata section. **Metadata** means information describing the document.
7. The body begins the page's content.
8. Main identifies the primary content of this page. A browser can expose this region to navigation tools used by people who listen to the page.
9. The h1 element marks a top-level heading. The number describes the heading level. It gives the page a title within the content.
10. The paragraph has the identifier first. The strong element surrounds just one word. Spaces on both sides keep the sentence readable.
11. The a element is an anchor. The href attribute supplies a destination. The hash sign introduces a fragment, the part of the address that points within this document. The text between the tags is what the reader can activate.
12. Close main after the last piece of primary content.
13. Close body after the page content.
14. Close html to finish the document.

An **attribute** supplies extra information on an opening tag. The name goes on the left of the equals sign and the value goes inside quotes on the right in these examples. Several attributes can appear together, separated by spaces. The attribute belongs to the element whose opening tag contains it.

## Follow the link by hand

    note.html
       └─ body
           └─ main
               ├─ h1     Chat notes
               ├─ p      id first
               │   ├─ text    Try
               │   ├─ strong  one
               │   └─ text    question.
               └─ a      href #first ──→ p with id first

Read the branches as containment. The long arrow is a reference across the tree. The drawing omits the head and some whitespace. It models examples/note.html lines 7–13, using the same identifier idea as client/index.html 77.

When the reader activates the link, the browser resolves the address relative to this document. The fragment supplies the name first. It finds the matching identifier and can move the view to that paragraph. The link remains a sibling of the paragraph. Following a reference does not move an element into another element.

In a practice copy, change only the paragraph's identifier to introduction. Predict what happens on the next click. The link still requests first. The browser can update the address even when the intended paragraph is missing. Restore the match by changing the link to `#introduction`. An identifier should be unique in its document so the destination is unambiguous.

## Read the landing document

Compare your first two lines with client/index.html 1–2.

```html
<!DOCTYPE html>
<html lang="en">
```

The same declaration and language choice appear here. The landing page also names its encoding at line 5. At lines 8–10 it adds three details.

```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <base href="/" />
  <title>ENGGBOT - AI Powered Engineering Assistant</title>
```

Read the first line as a request about the **viewport**, the area where the browser displays the page. The name attribute identifies the kind of metadata. Its content attribute holds two settings separated by a comma. The first asks for the layout width to follow the device width. The second requests an initial scale of one. A phone can use this information when laying out a page. The slash near the closing bracket is optional on these void elements.

The base element sets a starting address for resolving relative links. Here the slash selects the website root. Imagine a page loaded at `https://example.test/notes/one`. Without a base setting, a link to `help` would normally resolve to `https://example.test/notes/help`. With this base it resolves to `https://example.test/help`. Even a fragment-only link can resolve against the base address. Check the head before assuming it stays on the current path.

The last line names the browser tab. The hyphen inside the title is ordinary text. At line 77 the body provides the empty root element. At line 152 it requests a module. You can follow that module to the render call in client/src/main.tsx 6–10. The part React supplies can change while the title in the original HTML stays the same.

## Pages with different jobs

An **entry point** is where a reader or tool begins a particular sequence. A project can have multiple HTML entry points. A **static file** is stored as a file that can be served directly. It can still contain instructions that act after it reaches a browser.

Read client/chat.html lines 9–10.

```html
  <title>ENGGBOT - AI Chat Interface</title>
  <meta http-equiv="refresh" content="0;url=/" />
```

The metadata requests a refresh with a delay of zero seconds. Inside the quoted value the semicolon separates the delay from the destination. The slash means the site root. The following script also writes browser storage and requests navigation. A stored label saying authenticated is only a browser value. The status lesson in 00.15 showed why an independent service check matters.

The file client/public/200.html has a different title at line 6. Lines 9–14 ask for index.html and use its text to replace the document. The page body at line 19 displays a loading message while the work is pending. Its role can be inferred from these instructions. The root build recipe copies this fallback page and chat.html to different locations. A separate rule at vercel.json 72–73 points `/chat` to `/chat/index.html`, so the filename chat.html alone cannot tell you what answers that path.

Finally, AI_UI/index.html 59–63 contains a heading, a redirect message and a spinner element. Its script at line 56 sets a destination. The existence of an index.html in that directory does not establish it as the starting document of the Next.js application. Check the framework and deployment settings as you did in 00.16.

## Practice

1. Guided. Draw the open-element list just after reading the word one in note.html. Which elements must close before the reader starts the link?
2. Independent. Add a second paragraph with a new identifier and give the link that destination. Predict the new fragment and describe the tree change.
3. Debug. A page at `https://example.test/work/notes` links to `help` and has a base of `/`. A teammate searches for the help page under work. Calculate the actual destination.
4. Revision. Explain the difference between the title and h1 in the practice page. Why might a static page still lead to another document?

**Takeaway.** HTML describes parts, their relationships and their meaning. When a page surprises you, check the boundaries, attributes and starting address.

[Answers](#a01.01) · [Next, forms and buttons](#c01.02)


<a id="c01.02"></a>

# 01.02 · Forms, buttons and accessible DOM trees

Your note from [01.01](#c01.01) gives the reader a sentence and a link. Now you want the reader to enter a question. How does the browser know which text belongs to which box, what to do when a button is pressed and what to announce to someone using a screen reader?

You will build a local practice form, predict its behaviour from the markup and recognize the same relationships in ENGGBOT's shared sign-in page.

## A box needs a purpose

Draw a rectangle and write Question to its left. On a second sheet, draw a rectangle with the word Question inside. Imagine that someone types into it and the word vanishes. How can they tell what the box is for when they come back to it?

A **label** gives a control its name. An **input** is a control that accepts a value. A **form** groups controls for a task and defines what happens when the user submits it. A paper form gives a similar grouping. A browser can also check a value, move keyboard focus and associate a label with a control even if the two are far apart visually.

Start with two elements.

```html
<label for="question">Question</label>
<input id="question" name="draft">
```

Read the first line as “the label Question belongs to the control identified by question.” The value of for matches the id on the second line. The opening angle bracket begins each tag. The slash closes the label. The input is a void element, so no closing tag follows it. An input with no type specified defaults to a text field.

The name draft has another job. It identifies the entry when the form collects values. Write “What is a byte?” in the field. In the collected data the name is draft and the value is the entered question. The id is still question. Changing the id alone can break the label. Changing the name alone can break the code that looks up the collected data.

## Predict what each button does

Open [question.html](#question) from the examples folder in your browser. This complete page uses a dialog, a small area for an interaction. Its form is designed to close the dialog on successful submission without sending the practice text to a server.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Question practice</title>
</head>
<body>
  <main>
    <h1>Question practice</h1>
    <dialog open>
      <form method="dialog">
        <label for="question">Question</label>
        <input id="question" name="draft" required>
        <button type="submit">Check</button>
        <button type="reset">Clear</button>
      </form>
    </dialog>
  </main>
</body>
</html>
```

The declaration, language, head, encoding and title follow 01.01. The closing head tag ends the information about the page. Body, main and h1 begin the content and give it a visible heading. The new lines work as follows.

1. The dialog element groups the interaction. The presence of open asks for it to be displayed initially. This example opens it within the page.
2. The form begins. Its method setting selects dialog behaviour. A successful submission closes the enclosing dialog.
3. The label points to the control named by its id. The visible word Question stays outside the text field.
4. The input adds required. This attribute asks the browser to check for a value before accepting a submission. Like open, it is a **Boolean attribute**. Its presence switches it on. Writing `required="false"` still leaves it present.
5. The first button has type submit. Its text gives it the visible name Check. Activating it asks the form to submit.
6. The second button has type reset. It restores the controls to their initial values. In this case the text field starts empty.
7. The closing tags finish form, dialog, main, body and html in reverse nesting order. The heading lies outside the dialog and remains on the page when the dialog closes.

Predict the results before trying these steps. With the field empty, activate Check. A browser with native form validation should keep the dialog open and indicate that the field needs a value. Type a question, activate Clear and watch the field return to empty. Type again and activate Check. Expect the dialog to disappear while the heading stays. Reload the file to repeat the exercise.

**Validation** means checking whether input meets stated requirements. A required text field can accept a string of spaces, so this particular check cannot tell whether the person asked a meaningful question. In real applications the receiving service must also enforce its own requirements. The browser's checks help a person correct an entry early.

Try changing the field to `type="email"` in a practice copy. Compare the result for `hello` with the result for `hello@example.test`. The browser can check the shape of the address. It cannot establish that an inbox belongs to the person typing.

## Read the tree through a keyboard

    main
      ├─ h1       Question practice
      └─ dialog
          └─ form
              ├─ label     Question ──for──→ input with id question
              ├─ input     text, required
              ├─ button    Check, submit
              └─ button    Clear, reset

The indented branches show containment. The horizontal arrow shows the naming relationship. This tree comes from examples/question.html lines 8–18. The same naming relationship appears in client/src/pages/auth-page.tsx 267–270.

**Focus** is the current destination for keyboard input. In the practice page try Tab to move between controls and Shift with Tab to move backward. Once the field has focus, typing changes its value. When a button has focus, the keyboard can activate it. A clear visual indicator helps you see where the next action will go.

**Accessibility** means making a system usable by people with different abilities and ways of interacting. A screen reader is software that can announce information about a page. The browser can expose a control's role, accessible name and current state through an accessibility tree. This representation draws on the DOM and other information. It can omit visual decoration and combine a label with the control it names.

A screen reader might announce the field as “Question, edit text, required.” The exact words depend on the reader. Cover the visual labels on your drawing. Can you still tell the difference between Check and Clear from what each control exposes?

HTML that expresses the purpose of each part is called **semantic HTML**. A button supplies a button role and keyboard behaviour. A plain div with the word Check inside only groups content. Adding a click action to that div leaves work to do for keyboard and assistive technology users. A real button provides the starting behaviour with less code.

## Find the shared ENGGBOT form

The landing page uses separate route files for login and sign-up. In client/src/pages/login.tsx line 4 the page returns an AuthPage element. The corresponding line of sign-up.tsx supplies the signUp setting. Both import the same definition from auth-page.tsx. The files contain TSX, where a description of the interface sits alongside program instructions.

Compare the practice label with the actual email label at client/src/pages/auth-page.tsx line 267.

```tsx
                    <label htmlFor="email">Email</label>
```

In this React description the attribute is spelled htmlFor. It supplies the same association as for in the HTML example. The word Email between the tags is the label. Two lines later the input begins.

```tsx
                      <input id="email" type="email" name="email" required autoComplete="email"
                        placeholder="you@company.com" value={email} onChange={event => setEmail(event.target.value)} />
```

Read the two lines as one element. The id matches the label. The type asks for email input. The name supplies the key when values are collected. Required asks for a value. The autoComplete setting gives a hint about the kind of information a browser can offer to fill in. The placeholder shows an example when the field is empty. The placeholder is temporary, so the label remains useful after typing.

The braces around email ask for the value of a program name. They differ from the quotes around the literal name of a field. The braces after onChange hold instructions for a change. Read the arrow as “given an event, do the following.” An **event** is a report of something that happened. The dot after event selects the target control. The second dot reads its value. The parentheses pass that value to setEmail, which requests an update. The slash before the closing angle bracket ends this TSX description.

On paper, start with empty text. Imagine the user types a. The target's value becomes a. The change instructions request that the application remember a. A later view can supply that value back to the field. This is a preview of a controlled input. Volume 3 will investigate how the application schedules the update.

## Follow the submit action

Read line 233 in the same file.

```tsx
          <form className="flex flex-col gap-6" onSubmit={submit}>
```

The className attribute supplies styling labels separated by spaces. The onSubmit setting names instructions to run when the form is submitted. The braces supply the program's submit operation. At lines 297–300 the main button has type submit. A separate button at line 63 has type button, which lets it perform its own action without submitting the form. An ordinary button inside a form can default to submission, so specifying its job matters.

At lines 121–128 the submit operation prevents the browser's default submission, checks whether another operation is underway and collects form values. The code looks up the value named password. Compare the name on the password input at line 69 and the identifier selected at line 55. For a normal password the name is password. For the confirmation field it is confirmPassword.

The password visibility control at lines 72–75 uses an icon. Its aria-label supplies an accessible name that changes between showing and hiding the field. The button can communicate its purpose even without visible words inside it. The surrounding markup and CSS still need practical keyboard and screen reader checks before anyone can assess the full experience.

## Practice

1. Guided. Change the practice input's id to prompt and leave the label alone. Predict what loses its association. Which attribute should change with it?
2. Independent. Draw the form tree with a second field named topic. Give it a unique id, a matching label and a name for collection. Show the two name–value pairs for an invented submission.
3. Debug. A developer changes the visibility button from type button to type submit. What unintended task could it request? Why might required fields block the request?
4. Revision. Explain why a placeholder and a permanent label serve different purposes. Describe how a person using a keyboard could check the two buttons in the practice form.

**Takeaway.** A control has a purpose, a name, a value and an action. Follow the label to the identifier, the collected value to its name and the button to its form.

[Answers](#a01.02) · [Next, selectors and colour](#c01.03)


<a id="c01.03"></a>

# 01.03 · Selectors, type and colour

You used HTML to identify the parts of a page in [01.01](#c01.01). Suppose you want every ordinary note to appear in purple and every hint to appear in green. You could repeat the instruction beside each paragraph. How would you change the colour of fifty hints tomorrow?

This lesson gives you a way to write one rule for many elements, settle a conflict between rules and read a colour or a font choice in ENGGBOT's source.

## Give a rule a target

Draw three rectangles. Label the first heading, the next paragraph and the last paragraph with hint. On a separate sheet write “make paragraphs blue.” Which rectangles receive the instruction?

CSS, or Cascading Style Sheets, describes presentation. Its rules let you describe a group of elements once. A **selector** identifies which elements match a rule. A **declaration** sets one property, a feature such as the text colour, to a value.

```css
p { color: blue; }
```

Read “for each paragraph, set the text colour to blue.” The letter p selects elements with that tag name. The braces enclose declarations. The word color is the property. The colon separates it from the value blue. The semicolon ends the declaration. The spaces help people read the rule.

Think of a theatre director giving instructions to every actor playing a particular role. A performer can receive more than one instruction. In CSS the browser follows precise rules for deciding which instruction wins. It cannot infer which colour you had in mind.

## Open a page with competing instructions

Read the complete [colour.html](#colour) example. Before opening the local file in a browser, write down your guesses for the heading and both paragraphs.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Chat colours</title>
  <style>
    body { color: #18324a; font-family: Georgia, serif; }
    p { color: #336699; }
    .hint { color: #006644; font-weight: 700; }
    p { color: #663399; }
  </style>
</head>
<body>
  <main>
    <h1>Chat colours</h1>
    <p>Write a question.</p>
    <p class="hint">Try <strong>one</strong> topic.</p>
  </main>
</body>
</html>
```

The first five lines select the modern reading mode, set the document language to English, begin the head, name the encoding and supply the tab title. The style element on line 6 begins a block of CSS.

- Line 7 sets the body's foreground colour and preferred font family. A second declaration begins after the first semicolon. The comma separates two font choices.
- Line 8 gives both paragraphs a blue colour.
- Line 9 gives elements in the class hint a green colour and a heavier weight. The dot selects a class, a reusable label attached to elements. The number 700 requests a bold weight.
- Line 10 gives both paragraphs a purple colour.
- Lines 11–14 close the style and head, then open the body and main content.
- Line 15 supplies a visible heading. Line 16 supplies an ordinary paragraph. Line 17 gives the second paragraph the class hint and marks one word as important. The class attribute contains hint without the dot. The dot belongs to the CSS selector.
- Lines 18–20 close the main region, body and document.

The expected heading is dark blue, the ordinary paragraph is purple and the hint is green and bold. The word one can be at least as heavy as its surroundings. The font depends on the available choices on your machine.

## Work out which instruction wins

The **cascade** is the procedure that decides which declaration supplies a property's value. It considers the source and importance of rules, their grouping and other factors. For the ordinary rules in this exercise, compare selector specificity first and use the later declaration to break a tie.

**Specificity** measures how precisely a selector identifies its target under CSS counting rules. For our simple examples, an identifier selector outranks a class selector, and a class selector outranks a tag selector. Imagine three columns for counts of identifiers, classes and tags. Compare the first column, then the second if tied, then the third.

| Selector | Identifiers | Classes | Tags |
|---|---:|---:|---:|
| p | 0 | 0 | 1 |
| .hint | 0 | 1 | 0 |
| p.hint | 0 | 1 | 1 |
| #first | 1 | 0 | 0 |

In CSS, a hash before a name selects an id. In a colour value the hash has a different meaning. Read the position of the mark before interpreting it.

    Heading          no matching colour rule → inherit body colour
    First paragraph  p blue → p purple       → purple wins tie
    Hint paragraph   p blue + .hint green + p purple → green wins
    Word one         no matching colour rule → inherit green

Read the arrows as the outcome of comparing applicable declarations. The plus signs list candidates. The diagram traces examples/colour.html lines 7–10 and 15–17. The same concept helps explain the body rule in AI_UI/index.html 8–11.

**Inheritance** supplies certain values from a parent to a child when the child has no overriding value of its own. Text colour and font family usually inherit. A background usually does not. This explains why the heading receives the body's text colour and why the word one remains green.

Try moving the hint rule to the top of the style block in a practice copy. Its colour should still win against the two p rules. Next change the final selector to `p.hint`. It now selects a paragraph that also has the hint class. Its extra tag makes it more specific than .hint. Predict both paragraphs again before opening the file.

## Mix a colour from three numbers

A screen can create many colours by varying red, green and blue light. CSS frequently expresses these three amounts as **hexadecimal** digits. In 00.13 you used the place value sixteen. Complete the system by assigning A through F the values ten through fifteen.

A six-digit colour has two digits per channel. Divide `#336699` into 33, 66 and 99. The first pair gives three sixteens plus three, or 51. The second gives six sixteens plus six, or 102. The third gives nine sixteens plus nine, or 153. Blue has the strongest contribution.

The largest two-digit amount is FF. Fifteen sixteens plus fifteen gives 255. The smallest is 00. Equal amounts give shades of grey, with all zeroes producing black and all maximums producing white. A three-digit colour repeats each digit. Thus `#000` expands to `#000000` and `#fff` to `#ffffff`.

Colour also affects readability. Black text on a black background gives the reader no visual distinction between the letters and the surrounding area. When you change a foreground, check it against the background where it actually appears. A page can have different backgrounds for a card, a button and the surrounding document.

## Follow a real font choice

At AI_UI/index.html lines 8–11 the opening rules for the body read

```css
    body {
      background-color: #000;
      color: white;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

The opening brace begins the body's rule, which closes at line 20. The first declaration selects a black background. The second sets white text. The third lists font families in order. A **font family** groups related designs for drawing characters. A browser tries the available choices in order, using another family when needed. The hyphenated names at the beginning refer to system font choices in supporting browsers. Quotes keep multiword family names together. The generic sans-serif ending asks for a family without decorative strokes at the ends of letters.

The heading and redirect message at lines 60–61 can inherit this foreground and font. This is the standalone workspace redirect document from 01.01. For the landing application's authentication screen, follow client/src/pages/auth-page.tsx line 8 to its imported stylesheet. At client/src/pages/auth-page.css lines 1–6 you find this rule.

```css
@font-face {
  font-family: "Google Sans";
  src: url("../assets/auth/google-sans.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
```

The at sign introduces a special CSS instruction. This one describes a font the page can use. The first declaration gives it a family name. The next supplies a URL relative to the stylesheet and identifies the font file format. Starting in pages, climb to src, then enter assets and auth. The file google-sans.woff2 exists there.

The two weights describe a supported range from 400 to 700. The swap setting lets the browser display a fallback while waiting, then switch to the downloaded font. The closing brace ends the description. A separate rule at line 17 asks for Google Sans and then a generic fallback. Registering a font and choosing it are two steps.

## Measure the caption

The caption in client/src/pages/auth-panel.tsx 67 has the class auth-caption. Its stylesheet gives this rule at lines 46–52.

```css
.auth-caption {
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
```

A **rem** is a unit relative to the root element's font size. Assume that size is 16 CSS pixels, the browser's units for layout. Three quarters of 16 gives a caption size of 12. The requested weight 500 lies between ordinary 400 and bold 700. The line height of one rem gives 16 pixels of line space. The em unit in letter-spacing here uses the caption's own font size, so one tenth gives 1.2 pixels of additional spacing. The final declaration displays the letters in uppercase. It leaves the underlying text available in its original spelling.

If the root font size changes to 20, the caption becomes 15 pixels with a line height of 20 and extra spacing of 1.5. Notice how a single setting can change several measurements together. In the next chapter you will use those measurements to work out how much room a control occupies.

## Practice

1. Guided. Change the last selector in the practice page to `p.hint`. Which colours now win for the two paragraphs? Show the matching rules.
2. Independent. Decode `#0f8` into three ordinary numbers. Write the expanded spelling first.
3. Debug. A caption still displays text after its preferred font fails to load. Trace the fallback choice. Which file path would you check first?
4. Revision. For a root size of 24 pixels, calculate the caption's size, line height and additional letter spacing. Explain why the two units give different answers.

**Takeaway.** Identify what a rule selects, which property it changes and what value wins. Then translate the value into a visible effect.

[Answers](#a01.03) · [Next, boxes and positioning](#c01.04)


<a id="c01.04"></a>

# 01.04 · Boxes and positioning

In [01.03](#c01.03) you calculated a caption's font size. Suppose the caption sits on a card with a declared width of 200 pixels. You reserve exactly 200 pixels for it, but its border sticks out. Where did the extra width come from?

By the end you can calculate the space occupied by a card, place a badge at its corner and explain why a loading spinner with a width of 40 pixels can measure 48 across.

## Draw the edges first

Draw a rectangle 20 squares wide. Write a short message in it. Add a square of empty space on either side, then draw a border one square thick around everything. Leave another two squares on each side before the next item.

Count the distance from the left border's outer edge to the right border's outer edge. It is 24 squares. The original 20 described only the message area. The two squares beyond each border have a different purpose. They separate this object from its neighbours.

The **CSS box model** describes the layers a browser uses to lay out an element.

    margin | border | padding |      content      | padding | border | margin
       16  |    2   |    12   |        200        |    12   |    2   |   16
           └──────────────── border box 228 ────────────────────────┘
    └────────────────────── total width 260 ──────────────────────────────┘

Read from the centre out. Numbers are CSS pixels for the practice card below. The inner bracket measures the border box. The outer bracket includes the margins. The same layers occur in AI_UI/index.html 21–27.

**Content** is the inner area for text or other material. **Padding** creates room inside the border. The element's background usually extends across the padding. The **border** marks an edge and can have its own width, style and colour. The **margin** is space outside the border. These layers resemble a framed photograph with a mat inside and space between frames. The analogy misses the browser's ability to adjust dimensions when available space changes.

## Build a card with a counter

Open [boxes.html](#boxes) locally after predicting the location of the number 1. Here is the complete file.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Message box</title>
  <style>
    .card {
      position: relative;
      box-sizing: content-box;
      width: 200px;
      padding: 12px;
      border: 2px solid #336699;
      margin: 16px;
    }
    .badge { position: absolute; top: 0; right: 0; }
  </style>
</head>
<body>
  <article class="card">
    <span class="badge">1</span>
    <p>One question</p>
  </article>
</body>
</html>
```

The first five lines declare HTML, English, the head, UTF-8 and the tab title. Line 6 begins the style block. Line 7 selects the class card and opens its declarations.

1. The position setting relative keeps the card in the page's ordinary arrangement. It also makes the card a reference for positioning its badge.
2. The box-sizing setting content-box says to measure the declared width at the content edges.
3. The width sets the content to 200 CSS pixels. The letters px identify the unit.
4. A single padding value applies to all four sides.
5. The border shorthand sets thickness, line style and colour in one declaration. Solid means a continuous line. The blue value is the one you decoded in 01.03.
6. The margin value applies to all four sides. The closing brace ends the rule.
7. The badge rule puts the number at the card's top right. Zero needs no length unit here. Each semicolon ends a declaration.
8. Close the style and head, then open the body. Article marks a self-contained piece of content. Its class attaches the card rule. The span groups the number and applies the badge rule. The paragraph supplies the message. The remaining tags close the article, body and document.

Expect a blue frame with 228 pixels between the outside border edges. The number appears inside its top right corner. The height depends on the paragraph and browser defaults. The browser's default body margin can add space outside the card. Measure the card's own border before counting any surrounding space.

## Change the meaning of width

In a practice copy replace content-box with border-box. Keep every number the same. What can shrink?

| Measurement | content-box | border-box |
|---|---:|---:|
| Declared width | 200 | 200 |
| Left and right padding together | 24 | 24 |
| Left and right borders together | 4 | 4 |
| Content width | 200 | 172 |
| Border box width | 228 | 200 |
| Width with both margins | 260 | 232 |

With content-box, add the padding and border to the declared width. With border-box, the declared width already includes them. Subtract 24 and 4 to find the space inside. This works for the given dimensions because the declared width is large enough to contain both layers. In either arrangement the margins sit outside.

The distinction is especially useful for a full-width field. If a parent provides 200 pixels of content width, a child with width 100% and content-box sizing can extend beyond the parent's content area when it has padding and a border. A border-box child with the same declared width can keep both inside the 200 pixels.

Now change padding to `8px 12px`. With two values, the first applies vertically and the second horizontally. With four values, read clockwise from the top. For example, `4px 8px 12px 16px` means top 4, right 8, bottom 12 and left 16. Adjacent vertical margins in ordinary block layout can sometimes combine into a single gap. Avoid simply adding both without checking the layout.

## Decide where the badge belongs

In **normal flow**, blocks such as paragraphs normally take their places one after another. A **positioned** element can use offsets such as top and right. The relationship depends on its position setting.

| Setting | What happens in the practice example |
|---|---|
| static | The normal default. The offsets do not move the element. |
| relative | The element keeps its original space and can move visually from that position. |
| absolute | The element leaves normal flow and uses a containing block for its offsets. |
| fixed | The element normally uses the viewport as its reference and stays there during scrolling. |
| sticky | The element can stick at a chosen boundary while its scrolling area moves. |

A **containing block** is the rectangle used as a reference for layout and positioning. For our absolute badge, the positioned card supplies that rectangle. The offsets start at the card's padding edges just inside the border. The badge uses no space in the paragraph's normal layout. A long line could run underneath it.

Remove the card's relative setting in a practice copy. With no other positioned ancestor in this example, the badge can move to the top right of the initial containing block. The number is still inside the article in the DOM. Its visual reference has changed. Restore relative and try `right: 8px` to move the badge eight pixels inward.

## Measure the ENGGBOT spinner

In AI_UI/index.html the redirect document includes the spinner element at line 62. The rule begins at lines 21–27.

```css
    .spinner {
      width: 40px;
      height: 40px;
      margin: 24px auto;
      border: 4px solid rgba(255, 255, 255, 0.2);
      border-left-color: #fff;
      border-radius: 50%;
```

The dot selects the spinner class. The first two declarations request a square. The margin sets 24 pixels above and below and automatic space on both sides. With a fixed-width block in a sufficiently wide column, automatic side margins can share the remaining space. This particular page also uses a flexible layout, which you will study next.

The border is four pixels thick. The letters rgba introduce red, green, blue and **alpha**, the degree of opacity. The parentheses group the four values. The commas separate channels. Three maximum colour values give white. An alpha of 0.2 gives one fifth opacity. The next line makes just the left border fully white. A radius of 50% rounds the square into a circle. The animation declaration follows at line 28.

This standalone document uses the ordinary content-box sizing for the spinner. There is no padding in the rule. The border adds four pixels on each side, giving an outer diameter of 48. The margin stays outside the visible circle. Before carrying that calculation into another application, inspect its sizing rules. For example, the landing page includes Tailwind's base styles and the installed Tailwind 3.4.17 base stylesheet sets border-box sizing. The same width can yield a different result under that rule.

## Find the reference for a real overlay

The authentication panel has a decorative drawing. In client/src/pages/auth-panel.tsx line 58 the aside element has the class relative. Line 59 includes CircuitLines. Its drawing at line 23 uses the class auth-circuit. The relevant rule begins at client/src/pages/auth-page.css lines 68–72.

```css
.auth-circuit {
  position: absolute;
  inset: 0 0 7rem;
  width: 100%;
  height: calc(100% - 7rem);
```

Read the selector as “the element labelled auth-circuit.” Absolute positioning places the drawing relative to its containing block. In this structure the positioned panel supplies the intended reference. The inset shorthand gives top zero, right zero, bottom seven rem and left zero. Three values give top, both sides and bottom.

The width requests the full available reference width. The height uses calc, a CSS calculation. The parentheses enclose a subtraction. The percent refers to the containing block's height here. With a reference height of 600 pixels and a root font size of 16 pixels, seven rem gives 112. The requested height is 488 pixels. These are invented dimensions. The actual panel depends on its surroundings.

Lines 73–75 also adjust opacity, prevent the decoration from receiving pointer events and apply a fading mask. The drawing can cover part of the panel visually while allowing the user to interact with the content beneath. On the landing page the theme control uses another placement strategy. The fixed class at ThemeToggle.tsx 76 places it relative to the viewport in the usual setup.

## Practice

1. Guided. Give a content-box card a width of 150 pixels, padding of 10 pixels and a three-pixel border. Calculate its outer border width.
2. Independent. Keep those settings and switch to border-box. How much width remains for content? What is the total with five-pixel margins on both sides?
3. Debug. An absolute badge jumps to the corner of the page after a class is removed from its parent. Which property would you check? Why is changing the badge's text unlikely to fix it?
4. Revision. If the workspace spinner used border-box, what would its outer diameter and inner width be? Explain how the actual source produces a different measurement.

**Takeaway.** Identify the edge a measurement refers to and the rectangle used for positioning. Those two facts let you predict where a box ends.

[Answers](#a01.04) · [Next, flexible layouts](#c01.05)


<a id="c01.05"></a>

# 01.05 · Responsive layout with flex and grid

A 228-pixel card from [01.04](#c01.04) might fit a phone screen. Two such cards side by side need at least 456 pixels before you add space between them. How should a page respond when its reader has only 360 pixels to spare?

In this lesson you will lay out two panels, predict the space a browser divides between them and decode ENGGBOT's sign-in screen at three widths.

## Decide which direction matters

Cut two paper strips. Label them Save draft and Clear draft. Put them in a row with a small gap. Try fitting them inside a narrow rectangle. You might shrink them, wrap one onto another line or place them in a column.

**Flexbox** is a layout system for arranging items along a main axis. An axis is a direction along which the browser measures and places things. A row uses the horizontal direction in our English examples. A column uses the vertical direction. The other direction is the cross axis.

A **flex container** is an element that arranges its direct children as flex items. The children can grow or shrink, and the container can distribute spare space. A line of people waiting at a counter gives a useful picture. Unlike people, the items can change their widths according to instructions.

Imagine a row 320 pixels wide with two items of 100 pixels each and a gap of 20. The occupied width is 220. If both items can grow equally, each gets half of the 100 remaining pixels. The final widths are 150 and 150. If the first item receives twice the growth share of the second, the first gets about 67 extra pixels and the second about 33. These calculations assume no other limits. Minimum widths and long text can change the result.

## Divide the page into tracks

Now use a sheet with columns drawn on it. Put a subject list in one column and the current question in another. You might also want a heading to stretch across both. This problem involves the positions of items across rows and columns together.

**CSS Grid** arranges direct children in a system of rows and columns. A **track** is the space between two adjacent grid lines. A **gap** is the space between tracks. A grid can use fixed widths, flexible widths or combinations of both.

Suppose a grid has 616 pixels available. Set a gap of 16 and allocate the rest to two columns with shares of one and two. Subtract the gap first. The remaining 600 pixels split into three shares of 200. The first column gets 200 pixels and the second gets 400.

    Available width 616
    ┌───────────────┐ 16 ┌───────────────────────────────┐
    │ Topics        │    │ Questions                     │
    │ 200 pixels    │    │ 400 pixels                    │
    └───────────────┘    └───────────────────────────────┘

Read from left to right. The spaces between the boxes represent the gap. The numbers are the intended track widths in the practice page below, using a hypothetical available width. The same method of dividing a grid into shares will help you read the twelve-column rule in client/src/pages/auth-page.tsx 206.

## Make the arrangement respond

**Responsive design** adapts the presentation to available space and other conditions. A **breakpoint** is a threshold where a rule starts or stops applying. The following [layout.html](#layout) page switches to two columns at 640 pixels of viewport width.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chat layout</title>
  <style>
    main { display: grid; gap: 16px; }
    aside, article { padding: 12px; background: #e5edf5; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    @media (min-width: 640px) {
      main { grid-template-columns: 1fr 2fr; }
    }
  </style>
</head>
<body>
  <main>
    <aside>Topics</aside>
    <article>
      <h1>Questions</h1>
      <div class="actions">
        <button type="button">Save draft</button>
        <button type="button">Clear draft</button>
      </div>
    </article>
  </main>
</body>
</html>
```

Predict the layout before opening the file in a browser. Narrow the window until the panels stack. Widen it again and watch where the switch happens. The buttons have no attached actions. They are present to demonstrate layout.

The first four lines specify the document, language, head and encoding. The viewport line asks the browser to use the device width with an initial scale of one. The title names the tab. The style tag begins the instructions.

1. The main selector turns the main region into a grid. Its two children will use one column by default in this exercise. Gap leaves 16 pixels between adjacent tracks.
2. The comma in the next selector applies the same rule to aside and article. Each gets 12 pixels of inner space and a pale blue background.
3. The dot in .actions selects the class on the button container. Display flex gives its direct children a flexible row. Gap adds eight pixels between items. The wrap setting allows a second line if the buttons need it.
4. The at sign in @media begins a **media query**, a condition on the display environment. The parentheses enclose the minimum-width test. The colon separates the tested feature from its threshold. The brace begins the group of rules to use when the test passes.
5. The inner main rule defines two column tracks. The unit fr represents a share of available grid space. The space separates the two track definitions. One share and two shares give three in total. With simple content and enough room, the second track is twice the first.
6. The two closing braces end the inner rule and its condition. The remaining opening tags begin the body and main grid.
7. The aside holds supporting information. The article contains a heading and the actions container. The class attribute selects the .actions style. The buttons have explicit type button and visible labels.
8. The last five tags close the actions group, article, main, body and html in order.

At 639 pixels the media query fails and the panels stack. At exactly 640 it passes. The grid's actual available width can differ from the viewport width because of surrounding margins. If the viewport is 640 pixels wide and the body has eight pixels of margin on each side, the grid has 624 pixels. Subtract the gap and split 608 into three shares. Expect approximately 203 and 405 pixels for the tracks if their contents fit. Padding on the panels takes some of each track's space.

## Read the sign-in screen

The authentication page uses Tailwind, the styling tool introduced in 00.11. It supplies small classes called **utilities**. Each typically describes one styling choice. A prefix such as `lg:` asks for the choice at a particular minimum width. The colon separates the condition from the utility name.

The root project locks Tailwind 3.4.17. Its installed default configuration in node_modules/tailwindcss/stubs/config.full.js lines 815–821 defines sm at 640 pixels, lg at 1024 and xl at 1280. The project settings in tailwind.config.ts 9–17 add a separate container setting. The grid classes in this example use the general screen breakpoints.

Read client/src/pages/auth-page.tsx lines 206–209.

```tsx
    <main className="auth-page grid min-h-screen w-full overflow-hidden lg:h-dvh lg:grid-cols-12">
      <AuthPanel signUp={signUp} />
      <div className="order-1 flex items-center justify-center px-4 py-10 lg:order-2 lg:col-span-7 lg:px-8 xl:col-span-8">
        <section className="auth-card flex w-full max-w-md flex-col gap-6 rounded-xl border p-6 sm:p-8">
```

The first line opens the main area. The className setting lists classes separated by spaces. Auth-page identifies custom styling. Grid selects grid layout. Min-h-screen asks for at least the screen height, w-full requests full width and overflow-hidden clips overflow. At lg, h-dvh requests the dynamic viewport height, which can respond to changes in visible browser space. Grid-cols-12 creates twelve equal flexible columns at the same threshold.

The second line inserts the supporting panel. The braces pass the current signUp value to that component. Its own outer element is in client/src/pages/auth-panel.tsx line 58.

```tsx
    <aside className="auth-panel relative order-2 flex flex-col overflow-hidden border-t lg:order-1 lg:col-span-5 lg:border-r lg:border-t-0 xl:col-span-4">
```

The aside is relatively positioned. It uses a flex column, clips overflow and has a top border. Its initial order is 2. At lg its order becomes 1, it spans five columns and its border moves from the top to the right. At xl its span becomes four columns. The opening tag continues with content in subsequent lines.

Return to the third line in auth-page.tsx. The form's surrounding div begins with order 1. It centres its child along both flex axes. The px and py utilities choose horizontal and vertical padding from the project's spacing scale. At lg this region moves to order 2, spans seven columns and receives larger horizontal padding. At xl it spans eight.

The fourth line opens a section containing the form card. It uses a flex column with full available width up to the maximum named md, which defaults to 28 rem here. It has a gap between children, rounded corners, a border and padding. At sm the padding increases from the spacing step 6 to step 8. The card can reach its maximum width while its containing panel keeps growing.

## Predict the arrangement at three widths

    390 pixels          1100 pixels             1400 pixels
    ┌────────────┐      ┌────────┬──────────┐   ┌──────┬────────────┐
    │ Form       │      │ Panel  │ Form     │   │Panel │ Form       │
    ├────────────┤      │ 5      │ 7        │   │ 4    │ 8          │
    │ Panel      │      └────────┴──────────┘   └──────┴────────────┘
    └────────────┘

Read each drawing as a separate viewport. Numbers inside the two wide drawings count grid columns. The panel appears first in the source but the order settings place the form first in the narrow layout. At 1100 the lg settings apply. At 1400 both lg and xl apply, with the wider span settings taking effect. These are source-based predictions using the two class lists and the installed defaults.

For a 1200-pixel grid with no gap, each of twelve columns gets 100 pixels. The panel takes 500 and the form region takes 700. At 1320 pixels each column gets 110. The panel now takes 440 and the form region takes 880. The screen grew wider while the supporting panel became narrower because its share changed.

Inside the form, client/src/pages/auth-page.css 162–169 uses a flex column for each field. The label and input group sit one below the other with a gap of half a rem. This is how grid and flex can cooperate. Grid divides the screen. Flex arranges a group within one of the resulting regions.

Visual order and document order can differ. When investigating keyboard navigation, follow the actual focus sequence as well as the visible layout. A visual change alone may leave the order of focusable elements in the document intact.

## Practice

1. Guided. A two-column grid has 916 pixels available and a gap of 16. Find the widths for one and two shares.
2. Independent. Predict the form and panel order at 1023, 1024 and 1280 pixels. Give the column counts when the twelve-column rule applies.
3. Debug. A developer expects the form card itself to occupy eight columns at xl. Which element actually receives that span? What limits the card's width?
4. Revision. Explain why the action buttons can wrap without changing the grid column count. Identify the two containers involved.

**Takeaway.** Work from the outer container inward. Determine the active width rules, subtract gaps and then calculate the available space for each child.

[Answers](#a01.05) · [Next, themes and motion](#c01.06)


<a id="c01.06"></a>

# 01.06 · Themes, motion, modules and utilities

In [00.01](#c00.01) you traced the word dark from a button to a saved setting. How can one word change the text, background and borders of a whole page? How does the browser know which changes should happen gradually?

By the end you can follow a colour through a named CSS setting, distinguish a transition from a timed animation and locate the styling rule behind a class imported from a separate file.

## Give a colour a job

Imagine drawing three cards with the same blue ink. Tomorrow you need to change that blue. If every card lists its own number, you must find every occurrence. If you name the ink and give the name one value, all three cards can share the change.

A **CSS custom property**, often called a CSS variable, is a named value that participates in the cascade. Its name begins with two hyphens. The browser can substitute its value into other declarations using var. Different elements can supply different values for the same name. Think of a palette sheet passed down a family tree. The analogy breaks down when a child supplies its own sheet for one colour and inherits the rest.

Start with one rule.

```css
.card { --ink: #162c38; color: var(--ink); }
```

The dot selects a class. The braces enclose two declarations. The custom property named --ink receives a dark colour. The second declaration asks for that value as the text colour. The parentheses contain the name to look up. Each semicolon ends a declaration. Read the result as “use the current ink for the text.”

If a name might be missing, `var(--ink, black)` supplies a fallback. The comma separates the name from the fallback. Without a usable value or fallback, the declaration can fail when the browser computes the result. Check the spelling of the name and the location of its definition.

## Compare two palettes

Open the standalone [theme.html](#theme) after predicting the colours of both notes. Move a pointer over each note and away again. The practice page contains no button or saved setting.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Theme practice</title>
  <style>
    .card { --paper: #fff; --ink: #162c38; }
    .card.dark { --paper: #162c38; --ink: #fff; }
    .card { color: var(--ink); background: var(--paper); padding: 16px; }
    .card:hover { background: #346178; color: #fff; }
    @media (prefers-reduced-motion: no-preference) {
      .card { transition: background-color 300ms, color 300ms; }
    }
  </style>
</head>
<body>
  <p class="card">Light note</p>
  <p class="card dark">Dark note</p>
</body>
</html>
```

The first five lines declare the document type, language, metadata area, encoding and title. The style element opens the CSS rules.

1. The first card rule names a white paper colour and dark ink. The shorthand `#fff` expands to six f digits.
2. The second selector has two class names without a space. It matches an element carrying both labels. Its two classes give it higher specificity than the single class, so the dark card receives dark paper and white ink.
3. The third rule reads the two values. It also adds 16 pixels of padding on all sides.
4. The colon before hover introduces a **pseudo-class**, a condition on the selected element. When the pointer is over a card, the rule supplies a different background and white text. It leaves the named values available for later use.
5. The media query checks whether the user has expressed a preference for reduced motion. The group applies under the no-preference condition.
6. The transition property requests a gradual change for background colour and text colour. Each lasts 300 milliseconds, or three tenths of a second. The comma separates the two transitions.
7. The next brace ends the condition. The closing style and head tags finish the settings. The body opens the visible page.
8. The first paragraph has class card. The second has card and dark, separated by a space. The final tags close the body and document.

Expect a dark-on-white first note and a white-on-dark second note. Hovering over either asks for white text against the blue background. With reduced motion requested, the rule for changing colours still applies. The gradual transition is omitted by the media condition.

Try removing dark from the second paragraph. Both now use the light palette. Next try a space in the selector, turning it into `.card .dark`. This means “a dark element inside a card.” The two classes on one paragraph no longer satisfy the selector. The space changes the relationship.

## Follow the actual theme label

In client/src/components/ThemeToggle.tsx lines 41–44, the button's update locates the document element, removes the light and dark classes, adds the current choice and saves it. In the landing page, that document element is the outer html element. The authentication page can receive the theme from an ancestor.

Read the beginning of its rule in client/src/pages/auth-page.css 8–10.

```css
.auth-page {
  --auth-background: #fff;
  --auth-foreground: #030712;
```

The class selector identifies the page. The opening brace begins the group of settings. Its first two values choose a white background and dark text. Farther down in the same rule, lines 18–19 consume those names.

```css
  color: var(--auth-foreground);
  background: var(--auth-background);
```

The first line applies the current foreground to text. The second uses the current background. Both use parentheses to request a named value. The rule ends at line 21. At lines 23–25 a more specific selector supplies different values.

```css
.dark .auth-page {
  --auth-background: #030712;
  --auth-foreground: #e5e7eb;
```

Read the space as “inside.” The second group begins with a dark background and light foreground. The group continues through line 32. Notice that the two declarations applying colour and background appear only in the original rule. Their inputs change when the second group matches.

    html with class dark
      └─ main with class auth-page
          ├─ --auth-background → #030712 → background
          └─ --auth-foreground → #e5e7eb → color

Branches indicate containment and settings on the page. Arrows show value substitution. The trace combines ThemeToggle.tsx 41–44, auth-page.tsx 206 and auth-page.css 8–32. If dark were placed only on main itself, the descendant selector would need another dark ancestor to match.

This is a styling trace. On the login and sign-up routes the landing App omits the theme button. The document can still carry a choice from other initialization code. Recall the different starting rules in 00.01.

## Watch a change across time

A **transition** interpolates between an old value and a new one when a property changes. Imagine a dimmer moving from bright to dim. You choose the endpoints and the duration. The browser calculates intermediate values. A property must support the required kind of interpolation for the change to look continuous.

In auth-page.css line 119 the button requests transitions on background colour and opacity, each for 150 milliseconds. Lines 126–128 give a hover rule.

```css
.auth-button:hover {
  background: var(--auth-hover);
}
```

The class and condition select a button under the pointer. The background takes a value defined by the current theme. The final brace ends the rule. For a regular button whose background changes, the transition can soften that change. A more specific or later competing rule can affect the actual result. The submit button has its own rules at 139–148.

An **animation** can describe stages on a timeline independently of a change caused by hovering. A **keyframe** describes a value at a particular point in that timeline. Compare the following block at lines 289–294.

```css
@keyframes auth-enter {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}
```

The at sign introduces a named animation sequence. The word from marks its start. An opacity of zero makes the element transparent. The transform shifts its drawing down by 24 pixels. Positive vertical movement points downward in this page. The two braces close the starting frame and the whole sequence.

The stylesheet supplies only the starting frame. The ending values come from the element's ordinary computed styles for the animated properties. If the element normally has full opacity and no translation, it becomes visible and moves to its usual location. A transform can move the drawing without changing the space reserved by the layout.

At lines 255–262, the stylesheet requests auth-enter for direct children of the headline when reduced motion is not requested. The sequence lasts 600 milliseconds. The timing word ease-out makes it slow toward the end. The word both applies the relevant endpoint styles during a delay and after the active animation. A heading receives an additional delay of 100 milliseconds. Under these assumptions its movement begins at 100 milliseconds and finishes at 700. At 400 it is halfway through the time interval. Its visual position need not be halfway because the timing curve changes the rate.

## Find a class supplied by another file

In a large project, two developers can independently choose the class name trigger. Global rules can then affect both controls. A **CSS Module** is a stylesheet processed so its local class names can be used through a mapping supplied to the importing code.

In AI_UI/src/components/liquid-glass/glass-menu.tsx line 14 the component imports the mapping.

```tsx
import styles from "./glass-menu.module.css"
```

Read “bring the main result from the nearby stylesheet into this file under the name styles.” The line ends without an explicit semicolon. The toolchain recognizes the module convention. At line 24, inside a trigger description, it uses

```tsx
      className={styles.trigger}
```

The braces ask for a program value. The dot selects the trigger entry. The corresponding file glass-menu.module.css begins with `.trigger` and gives it a 24-pixel width and height. A build tool can generate a distinct class string for this module and supply it through the mapping. Imagine a label such as trigger_73. That spelling is invented. The important relationship is the one between the local selector and the imported entry.

Utility classes solve another problem. They give the author short names for common styling decisions. ThemeToggle.tsx line 79 uses `bg-white` and `dark:bg-gray-800` in the same class list. The second utility applies a dark background when the dark condition matches. The root tailwind.config.ts line 4 selects class-based dark mode. The workspace has its own Tailwind 4 configuration in AI_UI/src/app/globals.css, including a custom dark variant at 26 and theme mappings at 89–92. The landing page uses Tailwind 3.4.17. The workspace uses 4.1.11. Check which stylesheet and tool supply a class before following it.

## Practice

1. Guided. Write the two values consumed by the dark authentication page's colour and background declarations. Explain why the second selector wins.
2. Independent. In the practice file, compare `.card.dark` with `.card .dark`. Draw markup that matches the second selector and describe the result.
3. Debug. The heading appears immediately on a device that requests reduced motion. Which media condition explains that result? What would you check if the colours also failed to change?
4. Revision. Trace the menu's trigger class from the TSX file to its local stylesheet. Explain how its lookup differs from a utility such as bg-white.

**Takeaway.** Find the condition that applies, the name it supplies and the declaration that consumes it. For motion, add the starting point, timing rule and endpoint.

[Answers](#a01.06) · [Next, values and names in JavaScript](#c01.07)


<a id="c01.07"></a>

# 01.07 · Values, names and references

You have written a document and styled its parts. Now imagine that someone types a question and the page displays the number of questions asked so far. The next question changes that number. What must a program remember, and what happens if two names point to the same piece of information?

This lesson starts JavaScript from the first instruction. You will predict a program's output, identify which names can be assigned again and trace a pair of real model settings in ENGGBOT.

## Give data a name

Put the number 1 on a slip of paper. Write count on a second slip and place it beside the first. A partner can now ask for count without seeing the number. Replace the number with 2 and ask the same question again.

A **value** is a piece of data a program can use. A **variable** is a name associated with a value. Programmers also call this association a **binding**. The name lets us refer to the information again. The number is the information we currently get from that name.

JavaScript is a programming language used by browsers and by runtimes such as Node.js. It provides instructions for creating names, calculating values and passing information to other operations. A browser can run JavaScript inside a page. Node can run a file of JavaScript directly. We will use that second arrangement for small experiments without a website.

Read the smallest changing example.

```js
let count = 1;
count = count + 1;
```

Say “let count start at one. Find the current count, add one and assign that result to count.” The first line **declares** the name and gives it its initial value. The second line **assigns** a new value to the existing name. The single equals sign tells the program to store the result of the expression on the right. An **expression** is a piece of code that produces a value.

Treat each semicolon as the end of a statement. The spaces around the signs are there for readability. A statement is an instruction the language can carry out. The program completes the calculation on the right before replacing the old association on the left. It therefore reads 1, calculates 2 and stores 2. Reading this as a mathematical equation would make the second line seem impossible.

## Predict a whole run

Here is [values.js](#values). Cover the output. Use a table on paper to record the names as each statement runs.

```js
const title = "Chat";
let count = 1;
const before = count;
count = count + 1;
const draft = { text: "Hi" };
const alias = draft;
alias.text = "Hello";
console.log(title, before, count);
console.log(draft.text, alias.text);
console.log("1" + 1, 1 + 1);
```

If Node is available, start from the book directory and enter `node examples/values.js`. The program name selects the runtime. The path tells it which file to read. The file uses only invented text and numbers. The observed output was

```text
Chat 1 2
Hello Hello
11 2
```

Read each line aloud.

1. Const declares a name that cannot be assigned another value after initialization. Title receives the text Chat. The double quotes mark the boundaries of the text. The quotes themselves are outside the stored value.
2. Let declares count with the number 1. The absence of quotes matters.
3. Before receives the current value of count. It now holds 1 independently.
4. The calculation gives 2 and changes count. The name before still gives 1.
5. The curly braces construct an **object**, a collection of named properties. The property name text stands to the left of the colon. Its value is the string Hi. The name draft refers to the new object.
6. Alias receives the same object reference. It gives us another way to reach the same object.
7. The dot selects the property named text. Assignment changes the object's property to Hello. Neither name receives a new object.
8. Console provides an operation called log. The dot selects it. Parentheses ask it to run. The comma separates three inputs. The runtime prints their current values on one line.
9. Both dot expressions read the same property. The two outputs agree because both names reach the changed object.
10. The first plus joins text. The second adds numbers. The comma separates the two calculations supplied to log.

## Draw memory without guessing its addresses

A **primitive** is a value such as a number or a string that has no mutable properties of its own. A **string** is a sequence of text units. JavaScript also has Boolean values, null, undefined, symbols and big integers among its primitive types. You will meet these as the examples need them.

An object can hold properties that change. Giving another name the same object value gives it access to that object. Use a paper arrow for this reference. The arrow is a way to reason about identity. It does not tell us the actual memory address or where the runtime stores the data.

    After line 3              After line 4
    count  → 1                 count  → 2
    before → 1                 before → 1

    After line 6              After line 7
    draft ──┐                 draft ──┐
            ├→ text Hi                ├→ text Hello
    alias ──┘                 alias ──┘

Read each arrow as “this name gives access to this value.” The paired arrows in the lower drawing meet at one object. The model describes examples/values.js and prepares you for the two worker names in AI_UI/src/lib/tinyasr.ts 408–410.

| After instruction | Count | Before | Object's text |
|---|---:|---:|---|
| 2 | 1 | Unavailable | Unavailable |
| 3 | 1 | 1 | Unavailable |
| 4 | 2 | 1 | Unavailable |
| 5 | 2 | 1 | Hi |
| 6 | 2 | 1 | Hi |
| 7 | 2 | 1 | Hello |

A common mistake is to assume that const freezes the object. It fixes the association between the name and the value. The property change on line 7 is allowed. An instruction such as `draft = { text: "New" };` would try to replace the value associated with a constant name and would fail during execution.

Strings behave differently. If a string contains Hi and you want Hello, create a new string. A string's characters cannot be edited in place. In the stream lesson you saw the buffer receive longer text after each piece. That is a good reason to choose let for its name.

## Know what the plus sign receives

The value `1` is a number. The value `"1"` is text containing one digit. JavaScript can use plus to add numbers or join strings. In this example, when one value is text and the other is a number, the number becomes text before joining. The word for joining strings is **concatenation**.

Try these expressions on paper.

| Expression | Result | Reason |
|---|---|---|
| `1 + 2` | Number 3 | Both are numbers |
| `"1" + "2"` | Text 12 | Join the two strings |
| `"1" + 2 + 3` | Text 123 | Join 1 and 2, then append 3 |
| `"1" + (2 + 3)` | Text 15 | Group the numeric addition first |

A value's **type** describes the kind of data and the operations available for it. To inspect a type in these examples, read `typeof count` as “what kind of value does count hold?” It produces the string number. The expression `typeof "1"` produces string. Try adding `console.log(typeof count, typeof title);` to your own example. Predict the output before running it.

JavaScript numbers can have fractional parts. Many decimal fractions are approximations when stored in binary. Try `console.log(0.1 + 0.2);` in your copy. The result in Node is 0.30000000000000004. This is a reason to check how a measurement is represented before requiring two calculated values to be exactly equal.

## Trace the real names

In AI_UI/src/lib/tinyasr.ts lines 52–55 the speech system gives two model files names and size estimates.

```ts
const SILERO_VAD_FILE = "silero_vad.onnx";
const SILERO_VAD_MB = 1.9;
const TINYPAR_FILE = "tinypar.tpar";
const TINYPAR_MB = 0.7;
```

Read the first and third lines as fixed names for strings. The dots inside the quotes are part of filenames. The second and fourth lines hold numbers. The dots in those numbers separate the whole and fractional parts. Underscores join words in a single name. The uppercase convention helps readers recognize settings that stay fixed.

At lines 400–401 the code supplies each pair to fetchModelBytes. The first pair gives the filename and its size estimate. The second does the same for the optional paragraph model. The names make the pairs easier to check. A filename ending in .onnx is still ordinary text at this step. The actual model bytes have to be obtained later.

What changes if the estimate changes? The reader at line 218 receives an expected size as a separate input. Changing a number in this table does not change the literal file name. To predict its effect, follow the size input through the reader. Volume 12 will do that in detail.

Now compare AI_UI/src/app/api/chat/stream/route.ts lines 81–82.

```ts
        let buffer = '';
        let passContent = '';
```

The two single quotes hold an empty string. The names begin with equal values and have separate assignments. At line 124 the reader appends newly decoded text to buffer. At line 126 it assigns the unfinished remainder back to that name. The use of let permits both changes. PassContent is used to collect content from processed data. Reading one name gives no automatic update to the other.

The same file uses a changing count at line 190.

```ts
        let continuations = 0;
```

The count begins at zero. Line 198 increases it when a continuation begins. Its value helps the program limit how many times it attempts to continue a reply. That limit introduces the next question. How does a program decide whether to take another step?

## Practice

1. Guided. Move the assignment to before below the increment in values.js. Predict the first output line and explain why the other lines stay the same.
2. Independent. Give draft an object with property text set to First. Give a second name the same object. Change the second name's text to Second. Draw the two arrows and predict the result of reading draft.text.
3. Debug. A message counter prints 11 after adding one to a value that looked like 1. Write a test for its type and explain the output.
4. Revision. Explain why the model names use const, the chat buffer uses let and an object named with const can still change a property.

**Takeaway.** Track the current value, its type and which names can reach it. That tells you whether a change affects one name or several readers.

[Answers](#a01.07) · [Next, decisions and repetition](#c01.08)


<a id="c01.08"></a>

# 01.08 · Decisions and repetition

In [01.07](#c01.07) you gave names to a draft and a count. Now decide whether the draft is ready to send. A message containing only spaces should wait. A useful message should also wait if the previous request is still running. How can you express both requirements in one instruction?

You will make a decision table, follow a loop until it stops and use both skills to predict which parts of ENGGBOT's streaming code can run.

## Turn a question into a value

Write “there is text” on one card and “the service is busy” on a second card. Give each card one of two values, true or false. These are **Boolean values**. They express the answer to a yes-or-no question. In JavaScript the words true and false have no quotes. The text `"false"` is a string with five characters.

An **operator** is a sign or word that performs an operation on one or more values. You already used plus and assignment. A comparison operator produces a Boolean answer.

| Expression | Read aloud | Answer |
|---|---|---|
| `3 > 0` | Is three greater than zero? | true |
| `3 < 3` | Is three less than three? | false |
| `3 <= 3` | Is three less than or equal to three? | true |
| `1 === "1"` | Are the values strictly equal? | false |
| `"Hi" !== "hi"` | Are these strings different? | true |

The three equals signs test strict equality, which keeps the distinction between number and text. An exclamation mark before two equals signs tests inequality. A single equals sign assigns a value. Confusing assignment with a comparison can change the very data you meant to inspect.

## Combine two requirements

Use the two cards to decide whether a message is ready. The exclamation mark on its own means logical negation. It turns true into false and false into true. Two ampersands mean logical AND. Both requirements must pass.

| Has text | Busy | Not busy | Has text AND not busy |
|---|---|---|---|
| false | false | true | false |
| false | true | false | false |
| true | false | true | true |
| true | true | false | false |

Read across one row at a time. The third column reverses the second. The final column is true only when both the first and third are true. Two vertical bars mean logical OR. For example, a message should wait if it has no text OR the service is busy.

Think of two checks at an entrance. If the first fails, the second can be skipped. JavaScript evaluates AND from left to right and stops as soon as it finds a value that fails the test. OR stops as soon as it finds one that passes. This is called **short-circuit evaluation**. The analogy misses a detail. These operators can return the actual value they stopped on. That explains how the fallback in 00.09 could supply a port number.

When JavaScript needs a yes-or-no choice, it treats values such as empty text, zero, false, null and undefined as false for that purpose. Null is an explicit absence. Undefined often means a value has yet to be supplied. Nonempty text, including `"false"`, passes the test. Programmers call these categories **falsy** and **truthy**. Use an explicit comparison when the distinction matters.

## Predict a complete run

Here is [decisions.js](#decisions). Use a pencil to record the message and each pair of numbers before running `node examples/decisions.js` from the book directory.

```js
const draft = "  Hi  ";
const busy = false;
if (draft.trim().length > 0 && !busy) {
  console.log("Ready");
} else {
  console.log("Wait");
}
let count = 0;
for (let i = 0; i < 5; i += 2) {
  count++;
  console.log(i, count);
}
```

The first two lines give names to the text and the Boolean. Line 3 begins an **if statement**. The parentheses enclose a condition. The opening brace starts the group of instructions that run when it passes.

Read the dots from left to right. The trim operation produces a string with whitespace removed from both ends. Its empty parentheses mean we supply no extra information. The original draft keeps its spaces. The length property of Hi is 2. The greater-than comparison succeeds. The two ampersands ask for the next check. Busy is false, so the exclamation mark gives true.

Line 4 prints Ready. The brace on line 5 ends the first group. Else introduces the alternative group, which would print Wait on line 6. The closing brace on line 7 ends it. Only the selected group runs.

Line 8 initializes a counter. Line 9 begins a **loop**, a way to repeat instructions. A for loop puts three parts inside parentheses, separated by semicolons.

1. Start i at zero. This runs once.
2. Test whether i is less than five. Do this before each turn.
3. Add two to i after each completed turn. The shorthand `i += 2` means add two and keep the result in i.

The opening brace starts the repeated body. Line 10 uses two plus signs after count to increase it by one. Line 11 prints i and count. The closing brace ends the body and sends the loop to its update step.

    Start i at 0 → test i < 5 ──false──→ finish
                       │
                      true
                       ↓
                  add 1 to count
                       ↓
                  print i and count
                       ↓
                  add 2 to i ─────────→ test again

Read downward on a true answer. The last arrow returns to the test, skipping initialization. This drawing models examples/decisions.js 9–12 and the loop in AI_UI/src/app/api/chat/stream/route.ts 295–297.

| Value tested | Passes? | Count after body | Printed pair | Next i |
|---|---|---:|---|---:|
| 0 | Yes | 1 | 0 1 | 2 |
| 2 | Yes | 2 | 2 2 | 4 |
| 4 | Yes | 3 | 4 3 | 6 |
| 6 | No | 3 | Nothing | End |

The observed output was

```text
Ready
0 1
2 2
4 3
```

Try a draft of three spaces. The first check fails, so the program skips the busy check and prints Wait. The loop still runs because it lies outside both groups. Next use a limit of four with the same step. The final successful value is two. Changing less than to less than or equal would let four through.

A **while loop** repeats as long as its condition passes. Use it when you can describe a stopping condition more naturally than a fixed count. Check what changes on each turn. If no part of the condition can become false, a loop can run indefinitely. Trace such a case on paper.

## Trace a limit in ENGGBOT

The streaming service can try to continue a reply that reached a length limit. AI_UI/src/lib/ai/openrouter-client.ts line 21 supplies this setting.

```ts
export const MAX_CONTINUATIONS = 2;
```

The word export makes the name available to another module. Const binds it to the number two. The chat stream imports the setting near the top of its file. Read AI_UI/src/app/api/chat/stream/route.ts 190–198.

```ts
        let continuations = 0;
        while (
          !isCanceled &&
          !result.error &&
          result.finishReason === 'length' &&
          totalContent.trim().length > 0 &&
          continuations < MAX_CONTINUATIONS
        ) {
          continuations++;
```

The first line initializes the count. The parentheses after while enclose one condition spread over several lines. The ampersands join five checks.

1. Cancellation must be false.
2. The error property of result must be absent or otherwise falsy.
3. The finishReason property must equal the exact text length. This is a label reported by the upstream operation.
4. After trimming, the accumulated content must have positive length. Here length is a property that measures the string.
5. The count must still be below the configured maximum.

The closing parenthesis ends the test and the opening brace starts the loop body. The first statement increases the count. The rest of the body attempts another pass. A failed attempt can still have increased the count.

Assume every pass returns more text and the same length label. At zero all checks pass. The count becomes one. At one they pass again and the count becomes two. At two the final check fails. There can be two continuation attempts after the initial pass under these assumptions. If the first continuation finishes with a different label, the third check fails before the count comparison is reached.

## Follow a second loop

The same route has a separate path for predefined answers. Lines 292–294 split the text into a list that retains whitespace pieces, set a chunk size of six and create an empty list for the output. A **list** holds items in order. Positions begin at zero. You will learn how to build and change lists in 01.10.

Read lines 295–297.

```ts
      for (let i = 0; i < words.length; i += CHUNK_SIZE) {
        chunks.push(words.slice(i, i + CHUNK_SIZE).join(''));
      }
```

Read the loop header as “begin at position zero, continue while the position is inside the list, then advance six positions.” The braces enclose one repeated statement.

Work from the inner parentheses outward. Slice selects entries from i up to but excluding i plus six. The comma separates the two boundaries. Join combines the selected text using an empty separator, indicated by the two single quotes. Push adds the resulting text to the output list. The outer parentheses contain the result of those inner operations.

Try the invented answer `one two three four five`. The retained spaces give nine pieces. The first six include three words and three spaces. The next three contain two words and one space. The second slice stops at the end of the available list. The joined pieces reproduce the original text when placed back together. Here six counts list entries. The comment on line 293 calls them words, which would lead you to predict a different boundary.

## Practice

1. Guided. Set busy to true in the practice file. Predict the first output line and explain why the number pairs stay the same.
2. Independent. Change the loop to start at 1, stop before 8 and advance by 3. Write the printed pairs and the first failing value.
3. Debug. A continuation has already started once. The latest result has a finish reason of stop. Which check prevents the second continuation? Does the program need to compare the count?
4. Revision. Explain why an answer containing five words and four spaces can produce two chunks at size six. Distinguish the number of entries from the number of words.

**Takeaway.** Evaluate each condition in order. For repetition, record the starting value, the test, the changes inside the body and the step that brings you back to the test.

[Answers](#a01.08) · [Next, functions and returned values](#c01.09)


<a id="c01.09"></a>

# 01.09 · Functions, inputs and results

In [01.08](#c01.08) you wrote a decision once. Imagine you need the same decision in three places. One place prepares an ordinary answer, another prepares a streamed answer and a third runs a test. If each has a copy, you must remember to update all three whenever the rule changes.

You will write one reusable rule, trace the inputs of each call and follow a result into two parts of ENGGBOT's chat service.

## Give a sequence of steps a name

Ask a partner to double a number. Give them 3. They hand back 6. Give them 7. They hand back 14. You reuse the same instruction with different information.

A **function** is a group of instructions that can be called to perform work. A **call** asks the function to run. A **parameter** names an input in the definition. An **argument** is the value supplied at a particular call. The **return value** is the result handed back to the caller.

```js
function double(n) {
  return n * 2;
}
const answer = double(3);
```

Read “define double with one input named n.” The parentheses list parameters. The opening brace begins the body. The word return means finish the call and send back the result. The star multiplies. The semicolon ends the statement. The closing brace finishes the definition.

The final line is a separate instruction. Its parentheses contain the argument 3. The call gives n the value 3, calculates 6 and returns it. Only then can the name answer receive 6. Defining the function makes the rule available. It takes the call to use it.

Think of a recipe with a blank for the number of people. The parameter is the blank. The argument is the number written in it. The analogy misses the fact that a program can call the same function while earlier calls are still underway. Each call gets its own local names.

## Trace the caller's next step

    caller                 double                 caller resumes
    double(3) ──────────→ n receives 3
                          n * 2 gives 6
                          return 6 ────────────→ answer receives 6

Read the first arrow as passing an input and the second as returning a value. The caller waits for the ordinary call to finish before completing its assignment. This invented trace models the relationship between the call at AI_UI/src/lib/ai/openrouter-client.ts 248 and the helper at 34–39.

A function can also cause a **side effect**, an observable action such as printing, storing data or changing an object. Printing and returning are different actions. If double printed 6 and reached the end without returning a value, the caller would receive undefined. It could see the printed number on screen, yet answer would contain no usable number.

## Build a reusable decision

Here is the complete [limits.js](#limits) exercise. The numbers 12 and 6 are deliberately small. Write the four results before running `node examples/limits.js` from the book directory.

```js
function chooseLimit(requested, detailed = false) {
  if (typeof requested === "number" && Number.isFinite(requested) && requested > 0) {
    return requested;
  }
  return detailed ? 12 : 6;
}
const first = chooseLimit(4, true);
console.log(first);
console.log(chooseLimit(0, true));
console.log(chooseLimit("4"));
console.log(chooseLimit());
```

Read the first line as a definition with two inputs. The comma separates requested from detailed. The equals sign in the parameter list provides a **default value**. When the second argument is omitted or is undefined, detailed receives false. The opening brace begins the instructions.

The condition on line 2 has three checks. The first uses typeof to ask for the type and compares it with the text number. The second uses the standard Number tool's isFinite operation. The dot selects the operation and the parentheses supply the value to check. It rejects special numeric values such as Infinity and NaN, the latter representing an invalid numeric result. The third check asks whether the number is positive. The two ampersands require all three checks to pass.

Line 3 returns the requested number immediately when the test passes. The closing brace on line 4 ends the conditional group. Line 5 gives the remaining calls a choice. Read the question mark as “if detailed passes, use 12.” Read the colon as “otherwise use 6.” Return ends the call with the chosen value. The closing brace on line 6 ends the function definition.

The remaining lines make four calls.

| Line | Requested | Detailed | First check that fails | Result |
|---|---|---|---|---:|
| 7 | Number 4 | true | None | 4 |
| 9 | Number 0 | true | Positive number | 12 |
| 10 | String 4 | false by default | Type | 6 |
| 11 | undefined | false by default | Type | 6 |

Line 7 stores the returned value under first. Line 8 prints first. Lines 9–11 nest the call directly inside console.log. Read each inner call first. Its answer becomes the argument of log. The final call supplies an empty pair of parentheses to chooseLimit, so the first parameter receives undefined.

The observed output was

```text
4
12
6
6
```

Try `chooseLimit(2.5, false)` in your own copy. The number is finite and positive. It passes all three checks. The rule accepts a fraction. If the purpose required a whole number, the programmer would need to express that extra requirement.

Try `chooseLimit(undefined, true)`. The first input fails the type check and the second selects the larger fallback. Try `chooseLimit(0, "false")`. The text is nonempty, so the conditional expression treats it as true. An argument's spelling alone cannot tell you its type.

## Read an actual chat helper

A language model processes pieces of text called **tokens**. A token can be a word, part of a word or punctuation. The service can request a maximum number of output tokens. This is a setting for a request. The eventual response may stop earlier.

In AI_UI/src/lib/ai/openrouter-client.ts lines 18–19 the service defines two settings.

```ts
export const DEFAULT_MAX_TOKENS = 4096;
export const THINKING_MAX_TOKENS = 8192;
```

The word export makes these names available outside the module. Const keeps each name associated with its initial value. The first names the ordinary maximum and the second the thinking-mode maximum. The two values differ by a factor of two.

Now read lines 34–39 of the same file.

```ts
function resolveMaxTokens(requested: number | undefined, thinking_mode: boolean): number {
    if (typeof requested === "number" && Number.isFinite(requested) && requested > 0) {
        return requested;
    }
    return thinking_mode ? THINKING_MAX_TOKENS : DEFAULT_MAX_TOKENS;
}
```

The first line is TypeScript, which lets the author describe expected types. Read the colon after requested as “expects.” The single vertical bar allows either a number or undefined. The second parameter expects a Boolean. The underscore joins two words in one name. The colon after the closing parenthesis says that the function is expected to return a number.

The braces, checks and return statements follow the practice program. This time the larger fallback uses the name THINKING_MAX_TOKENS and the ordinary fallback uses DEFAULT_MAX_TOKENS. The function has no default assignment in its parameter list. Its callers supply the mode.

| Requested value | Thinking mode | Returned number | Reason |
|---|---|---:|---|
| 900 | true | 900 | Explicit positive number |
| undefined | false | 4096 | Ordinary fallback |
| 0 | true | 8192 | Zero fails the positive check |
| 1.5 | false | 1.5 | Finite and positive |
| Infinity | true | 8192 | Fails the finite check |

TypeScript's expected types help during development. The checks inside the function also run when the program executes. If an unexpected string somehow reaches the first parameter, the first check fails and the helper uses a fallback. The function itself does not impose a maximum on a positive finite input. Another stage can still apply additional limits.

## Trace the two callers

At line 248 the ordinary generation operation uses this instruction.

```ts
            const max_tokens = resolveMaxTokens(options.max_tokens, thinking_mode);
```

The first dot reads the max_tokens property from the options object. The comma separates that argument from the mode. The parentheses make the call. The result is bound to the local name max_tokens. The property on options and the local name play distinct roles.

Line 334 inside generateStream repeats the call. Lines 247 and 333 supply false as a default when the mode is missing. A default in the caller can therefore determine the answer of the helper.

    generate          ──→ resolveMaxTokens ──→ local max_tokens
    generateStream    ──→ resolveMaxTokens ──→ local max_tokens

Each row describes a separate call. Arrows carry arguments in and a result back out. The diagram follows openrouter-client.ts 245–250 and 332–343. The stream path forwards the selected value to requestWithFallback. The ordinary path also uses the selected value in preparing its request. The helper selects a number. It does not generate text or contact a model.

Suppose someone changes the ordinary fallback. Test the calls with a missing requested value and mode false first. A call with an explicit valid number takes an earlier return and may hide the difference. Choosing a test input that reaches the changed line is part of reading code.

## Practice

1. Guided. Trace `chooseLimit(0, false)` and `chooseLimit(0, true)`. Which statements run in each call?
2. Independent. Write a function called doubleCount with a parameter count that defaults to 1. Return twice that value. Predict the results for no arguments, zero and five.
3. Debug. A developer expects the actual helper to reject 2.5. Walk every check. Which requirement would have to be added?
4. Revision. Explain why the helper's result can be used by two callers without those callers sharing the same local variable.

**Takeaway.** Identify the definition, the call, the argument values and the first return reached. Then follow the result back to the caller.

[Answers](#a01.09) · [Next, collections and transformations](#c01.10)


<a id="c01.10"></a>

# 01.10 · Collections and transformations

In [01.09](#c01.09) a function chose one result from two inputs. Imagine that a user has written a hundred messages. How could you find the first question, collect all the questions and display a list of their titles without writing a hundred separate instructions?

You will build an ordered collection, apply a rule to each item and trace the first stages of ENGGBOT's conversation title generator.

## Decide what belongs together

Take three paper cards. Give each an identifier, a yes-or-no answer to “written by the user?” and a piece of text. Put them in the order they arrived.

Each card resembles an **object**. It groups related facts as named properties. An **array** is an ordered collection whose entries can be read by position. The cards can be arranged in an array. You can also have arrays of numbers, strings or other arrays.

Write a small object and read it aloud.

```js
const note = { id: 2, content: "What is RAM?" };
```

The braces contain the properties. Each colon joins a name to its value. The comma separates the two properties. The semicolon ends the declaration. Read `note.content` as “the content property of note.” You can also use `note["content"]`. The square brackets evaluate the expression inside them to choose a property name. If a variable called key holds the string content, `note[key]` reaches the same property. By contrast, `note.key` asks for a property literally named key.

Put the values in an array.

```js
const topics = ["memory", "storage", "files"];
```

The square brackets here create the collection. The commas separate its entries. Inside quotes, each entry is text. To read a position later, put square brackets after the array's name.

| Expression | Result |
|---|---|
| `topics[0]` | memory |
| `topics[1]` | storage |
| `topics[2]` | files |
| `topics.length` | 3 |
| `topics[3]` | undefined |

An **index** is a position in the array. Counting begins at zero. The final occupied position in this ordinary three-item list is two. The expression `topics[topics.length - 1]` subtracts one from the count to find that position. An empty array has no last item, so check the length before trying to use a property of the result.

## Apply a rule to each card

A **method** is an operation reached through an object, such as the trim operation on a string. Arrays offer methods that inspect, change or transform their entries. Some accept a function as an input. That function is a **callback**. The method calls it as part of its own work.

Here is the smallest version of a callback that doubles each number.

```js
const result = [2, 5].map(n => n * 2);
```

Read “take the array containing two and five. For each entry, call the function that takes n and returns n times two.” The arrow is a short way to define a function. With one simple parameter, the parentheses around n may be omitted. With a single expression after the arrow, the function returns that expression's value. Map collects the two results in a new array. The input 2 yields 4 and 5 yields 10.

A sorting desk offers a useful comparison. A person can search for the first matching card, collect every matching card or write a new label for each. With arrays, the outcome depends on which method you choose. A new collection can still refer to the very same objects.

## Predict the whole conversation

Here is [messages.js](#messages). Make three cards and follow each instruction. Run `node examples/messages.js` from the book directory after predicting all four output lines.

```js
const messages = [
  { id: 1, isUser: false, content: "Welcome" },
  { id: 2, isUser: true, content: "What is RAM?" }
];
messages.push({ id: 3, isUser: true, content: "And storage?" });
const first = messages.find(m => m.isUser);
const prompts = messages.filter(m => m.isUser);
const labels = prompts.map(m => m.content);
console.log(first.content);
console.log(labels.join(" | "));
console.log(messages.slice(-2).length, messages.length);
prompts[0].content = "What is memory?";
console.log(messages[1].content, labels[0]);
```

1. The opening bracket starts an array assigned to messages.
2. The first object represents a message written by someone other than the user. The comma after its brace separates it from the next entry.
3. The second object belongs to the user. Its identifier is 2. Its position is 1. The identifier belongs to the card, while the position depends on the order.
4. The bracket closes the list. The semicolon finishes the declaration.
5. Push adds a new object to the end of the existing array. The parentheses carry the object. Its identifier is 3 and its position is 2. The array now has length three.
6. Find calls the arrow function for each message until an answer passes the test. The parameter m stands for the current message. Its isUser property supplies the Boolean answer. The first match is the object with id 2.
7. Filter applies the same test throughout the collection and builds a new array containing both matching objects.
8. Map takes each object in prompts and returns its content. The result is a new array of two strings.
9. The first print reads the content of the first matching object.
10. Join makes a single string. The quoted separator contains a space, a vertical bar and another space. It appears between the two labels.
11. Slice takes a portion of the array. A start of negative two counts backward from the end. With no ending position it takes the last two entries. The first length is two and the original length remains three.
12. The first entry of prompts is the same object as the second entry of messages. Change its content to the new question.
13. The last line prints the changed property and the earlier string saved in labels. Only the property changed.

The observed output was

```text
What is RAM?
What is RAM? | And storage?
2 3
What is memory? What is RAM?
```

## Draw the shared objects

    messages[0] ──────→ object 1  Welcome
    messages[1] ──┐
    prompts[0] ───┼───→ object 2  What is memory?
    first ────────┘
    messages[2] ──┐
    prompts[1] ───┴───→ object 3  And storage?

    labels[0] ────────→ string    What is RAM?

An arrow means “reads this value.” The converging arrows show shared identity after line 12. The labels array holds text captured earlier. This is a model of examples/messages.js 6–13 and the message selection at AI_UI/src/lib/storage.ts 60.

A **mutation** changes an existing value such as an array or object. Push mutates an array. Filter, map and slice return new arrays. The new arrays can still contain references to existing objects. To reason about a change, ask whether the collection changed, an object inside it changed or a new value was created.

Try replacing the assignment on line 12 with `prompts[0] = { content: "Other" };`. Now one entry in the prompts array changes to refer to a different object. The original messages array still refers to the earlier object. The difference becomes visible in the last print.

## Follow the first user message into a title

The project uses a function named generateTitleFromMessage in AI_UI/src/lib/storage.ts. At line 152, a caller can use a supplied title or ask this function to produce one from messages. The function starts by searching the collection. Read line 60.

```ts
  const firstUserMessage = messages.find(m => m.isUser);
```

Read “call find on messages and test each message's isUser field.” The arrow defines the test. The first passing object becomes the value of firstUserMessage. If no entry passes, find returns undefined. The guard at lines 62–64 handles that case and also a first match with missing or empty content. It returns New Conversation. It does not continue looking for another user message with better content.

The function then trims text, removes certain added sections and looks for a sentence boundary. For this first trace, use the invented question `what is ram?`. Assume it is the first user message. The question mark is found after the final word, so the text passed onward is `what is ram`.

Read lines 87–89.

```ts
  const words = content.split(' ').filter(Boolean);
  const maxWords = 8;
  let truncated = words.slice(0, maxWords).join(' ');
```

Split separates text at spaces. The two quotes enclose one space. The result is an array. Filter receives Boolean as its callback. Here Boolean converts an entry to true or false according to the rules from 01.08. Empty strings fail and ordinary words pass. The second line fixes a maximum of eight words. The third takes entries from zero up to but excluding eight and joins them with a single space. The let name permits later replacement.

For three words the slice contains all three. For nine words it contains the first eight. Lines 90–95 can append dots and then remove ending punctuation. That removal can also remove the dots just added. Check the final text before assuming the first truncation is what the reader sees.

The capitalization step at lines 100–104 reads

```ts
  const title = truncated
    .split(' ')
    .map((word: string) => word ? word[0].toUpperCase() + word.slice(1) : '')
    .join(' ')
    .trim();
```

The line breaks let you read a chain of operations downward. The first line begins a declaration. Split produces an array. Map calls an arrow function for each word. The parentheses around the parameter allow the TypeScript annotation `word: string`. The question mark checks whether the word has text. The first character at position zero becomes uppercase. The plus joins the rest of the word from position one onward. The colon gives empty text as the alternative. The parentheses close the map call. Join puts spaces back between the new words. Trim removes whitespace at the edges.

For the practice question, the three transformations are what to What, is to Is and ram to Ram. The title becomes What Is Ram. This rule preserves the remaining characters of each word. It does not recognize acronyms. Lines 107–111 apply a separate character-length limit and fallback.

The same idea appears in AI_UI/src/context/chat-context.tsx line 246. There map selects each message's id for a collection of displayed identifiers. One operation can produce a list of labels in one place and identifiers in another. The callback determines what each item becomes.

## Practice

1. Guided. Write the positions and identifiers of the three messages before line 12. Which two messages does slice with negative two select?
2. Independent. Write an expression that selects only user messages and produces their identifiers. Predict its result for the practice array.
3. Debug. The first user message contains an empty string. The second contains a useful question. What title does the real guard return and why?
4. Revision. Explain why editing a property through prompts can change the original messages array's visible contents while leaving labels alone.

**Takeaway.** Choose a method by the answer you need. Find selects one match, filter keeps matches, map transforms entries and slice takes a range. Check which values are still shared.

[Answers](#a01.10) · [Next, scope and closures](#c01.11)


<a id="c01.11"></a>

# 01.11 · Scope, closures and prototypes

In [01.09](#c01.09) a function received a number and returned a result. Suppose you need two independent counters, one for each conversation. Each should remember the last number it returned. Where can that information live between calls?

You will make two functions with independent memories, then create two objects that share one method. These ideas explain how a theme button remembers its next colour and how the compiler interface keeps its own collection of files.

## Find the name that an instruction can see

Write count on a sheet. Draw a smaller rectangle inside the sheet and write another count inside it. If you ask for count inside the rectangle, which number should the reader use?

**Scope** describes where a name is available. In JavaScript the surrounding code determines the scopes to search. This is called lexical scope. A **block** is a group of statements enclosed in braces. A declaration using let or const inside a block belongs to that block.

```js
const count = 5;
{
  const count = 9;
  console.log(count);
}
console.log(count);
```

The first line gives the outer name the value five. The opening brace begins a block. The next declaration creates a different name with the same spelling in the inner scope. The first print reads the closer declaration and gives nine. The closing brace ends that scope. The second print gives five. The inner declaration temporarily hides the outer one. This is called **shadowing**.

Imagine a desk in a room inside a building. You look on the desk first, then in the room, then farther out. The analogy breaks down if you imagine moving the function to a different room by calling it elsewhere. The search follows the location of the definition in the code.

## Keep a name available for later

Create a paper counter with an instruction attached. The instruction says “add one to the number on this particular card and give me the result.” Hand the instruction and the card to someone else. They can keep using that particular number after you leave the room.

A **closure** is a function together with access to the surrounding bindings it uses. A function returned by another function can keep using a local name from the earlier call. The name stays available through that connection. Each call that created a new binding can supply a different one.

Predict the first print in [rooms.js](#rooms). Then predict the two equality tests. Run `node examples/rooms.js` from the book directory.

```js
function makeCounter(start) {
  let total = start;
  return () => {
    total++;
    return total;
  };
}
const next = makeCounter(0);
const other = makeCounter(10);
console.log(next(), next(), other());
class Room {
  constructor(name) {
    this.name = name;
  }
  label() {
    return "Room " + this.name;
  }
}
const a = new Room("A");
const b = new Room("B");
console.log(a.label(), b.label());
console.log(a.label === b.label);
console.log(Object.getPrototypeOf(a) === Room.prototype);
```

Read the counter section first.

1. The definition opens with one parameter, start.
2. Each call creates its own changeable total and initializes it from start.
3. Return hands back a function. The empty parentheses before the arrow list no parameters. The opening brace starts the function's body. The arrow defines work for later.
4. When that returned function is called, it increases total by one.
5. It hands back the increased number.
6. The closing brace ends the inner body. The semicolon ends the outer return instruction.
7. The closing brace ends makeCounter.
8. The first call supplies zero and stores the returned function under next.
9. A second call supplies ten and stores a different function under other.
10. The print evaluates its inputs from left to right. The first two calls use the first total, then the last call uses the second.

    next  ──→ function A ──→ total A   0 → 1 → 2
    other ──→ function B ──→ total B  10 ────→ 11

The arrows from names show access to functions and their surrounding values. The numbers show changes over time. This model comes from examples/rooms.js 1–10 and prepares you to follow the inner function at client/src/components/ThemeToggle.tsx 54.

The second call to next reads the updated value. A closure keeps access to a binding. It does not merely remember a photograph of the initial number. If total were declared inside the returned function instead, each call could create a fresh total and the count would start over.

## Give similar objects a common method

Suppose every conversation room needs a name and a label. Each name should be different. The rule for preparing the label can be shared. A **class** supplies a way to create objects with common behaviour. An object made from the class is an **instance**.

Continue the script.

11. The word class begins a definition named Room. The opening brace encloses its methods.
12. Constructor identifies the special initialization method. Its parentheses list the incoming name.
13. The word this identifies the instance being initialized. The dot selects its name property. The equals sign assigns the parameter's value to that property. The left and right uses of name do different jobs.
14. The brace ends the constructor.
15. The label method takes no named inputs. It opens a new body.
16. Return joins the quoted text Room and a trailing space to the instance's name. The plus connects the strings.
17. The brace closes the label method.
18. The next brace closes the class.
19. New asks for an instance of Room and supplies A to its constructor. The name a receives the new object.
20. The same steps create a separate object with the name B.
21. The two dot calls supply different receivers. In the first call this refers to a. In the second it refers to b. The print receives the two labels.
22. The equality test compares the function values themselves. There are no call parentheses after label here.
23. Object.getPrototypeOf asks for the object that supplies inherited properties to a. Compare it with the object named by Room.prototype.

The observed output was

```text
1 2 11
Room A Room B
true
true
```

## Why the last two answers are true

A **prototype** is an object that another object can consult when it lacks a requested property. The class puts its ordinary instance methods on Room.prototype. The new objects each receive a link to that shared object.

    a  owns name "A" ──┐
                       ├→ Room.prototype owns the label method
    b  owns name "B" ──┘

The arrows represent prototype lookup. This diagram models examples/rooms.js 11–23 and the getFile method in AI_UI/src/lib/bundler.ts 21–25. The first lookup of a.label checks a, then its prototype finds the method. The second lookup reaches the same function. The name property lives on each instance separately.

A shared noticeboard in a building gives a rough picture. Each resident can read the same instructions and use a different room number. A prototype can itself have a prototype, so the search can continue through several objects until it finds a property or reaches the end.

Try adding `a.name = "West";` before the prints. The first label changes and the second stays Room B. Next predict what happens if you take the method out of its call. In `const show = a.label;` the name show receives the function. Calling `show()` later does not supply a as the receiver. For this class method, this is then undefined and reading this.name fails. A closure and a method call can therefore solve different problems of access.

## Trace the theme switch

In client/src/components/ThemeToggle.tsx 47–48, the click handler calculates nextTheme. It then names a function at line 54.

```tsx
    const switchTheme = () => setTheme(nextTheme);
```

Read “keep a function under switchTheme. When called, ask setTheme to use nextTheme.” The empty parentheses list no parameters. The arrow introduces the work. The parentheses after setTheme supply the value the function can see from the surrounding handler. The semicolon ends the declaration.

Imagine a click when the theme is light. The handler calculates dark and creates this function. The variable nextTheme belongs to that particular handler call. Lines 57–62 can pass switchTheme to the browser for later use. Line 70 calls it directly when the transition facility is unavailable. The callback can still see dark even if the handler has finished by the time the browser invokes it.

Compare this with the counters. The counter changes its surrounding total on each call. The theme callback reads the particular nextTheme value computed for one click. A later click can create another callback with another value. In Volume 3 you will investigate how the choice available to a handler can become stale.

## Locate an instance in the compiler interface

A bundler prepares related files for use together. AI_UI/src/lib/bundler.ts lines 11–19 begin a class for that work.

```ts
export class Bundler {
  private files: FileMap;
  constructor(files: FileMap = {}) {
    this.files = files;
  }

  setFiles(files: FileMap) {
    this.files = files;
  }
```

Export makes the class available to other modules. The opening brace begins a class that continues beyond the excerpt. Private tells TypeScript that the files property is intended for use inside the class. The annotation FileMap describes a collection mapping file paths to text. It is defined at line 3. The semicolon ends the field declaration.

The constructor receives a collection, defaulting to an empty object when no value is supplied. The empty braces inside the parameter list construct that object. The constructor stores the input on the instance. The closing brace finishes initialization. The method setFiles receives a replacement collection and assigns it to the same property. It can change the contents accessible through the existing instance without creating a new Bundler.

At lines 21–25 the class provides a lookup.

```ts
  getFile(path: string): string | null {

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return this.files[normalizedPath] || null;
  }
```

Read the method signature as “receive a text path and return text or null.” The blank line separates the signature from the work. The test asks whether the path starts with a slash. The question mark chooses the original path if so. The colon introduces the other choice. The backticks delimit a template string. The dollar sign and braces insert the value of path after a slash. The square brackets use that computed name to select a property from the instance's files. The two bars choose null for a falsy result. The closing brace finishes the method.

Imagine the instance holds a file named `/main.js` with text Hello. Both main.js and /main.js lead to that same key. A missing file gives null. An existing file with empty text also gives null because the empty string fails the fallback test.

The compiler component in AI_UI/src/components/compiler.tsx 164–166 creates a new Bundler using a file name built from the language extension. It stores the instance in bundlerRef.current. Later calls at lines 232, 263 and 270 can replace the file collection. The class gives the component a single place to keep the files and the instructions for finding them.

## Practice

1. Guided. Call next once more and other twice after the practice script finishes. Predict the three numbers.
2. Independent. Write a function that receives a greeting and returns a function that adds a person's name. Predict the output of two separately created greetings.
3. Debug. A call to getFile returns null for an existing empty file. Walk the expression that produces that result. Which two cases does it combine?
4. Revision. Explain how two Room objects can use the same label function and produce different strings. Compare this with two independent counters.

**Takeaway.** To find a value, ask whether the name comes from the surrounding code, the current receiver or a prototype. Each relationship has its own lookup rules.

[Answers](#a01.11) · [Next, unpacking values and loading modules](#c01.12)


<a id="c01.12"></a>

# 01.12 · Unpacking values and loading modules

In [01.10](#c01.10) you used an array to hold messages. Imagine that a second part of your application needs the same rule for adding a message. You could create a shared file and decide which operations other files may use. How would you carry the old messages into a new collection while keeping the earlier version available?

You will write two cooperating files, unpack named properties and distinguish the two jobs of three dots in JavaScript.

## Give another file access to a rule

A **module** is a unit of code with its own top-level scope. A module can **export** selected names or values. Another module can **import** those public parts. This gives a program a way to reuse work and keep private helper names local.

Imagine two desks. The first holds a set of instructions and a catalogue of the instructions it offers. The second asks for a particular item from the catalogue. Unlike photocopying a page, importing a name connects the reader to the supplying module. In JavaScript modules an imported binding can reflect changes to the exported binding.

A module may have several named exports and one default export. Start with a named export.

```js
export const size = 3;
```

The word export makes this name available. The rest of the line creates the same fixed binding you met in 01.07. A neighbouring module could use the following statement.

```js
import { size } from "./settings.mjs";
```

The braces select the named export. The quoted path starts with a dot and slash, so it begins in the directory containing the importing file. The ending mjs tells Node to treat the file as a JavaScript module. This two-line illustration assumes the first line lives in settings.mjs. The two files below are the runnable exercise.

## Collect several inputs

Suppose an operation takes one existing list and any number of new items. You could require the caller to construct an array every time. JavaScript can collect the remaining arguments for you.

```js
function collect(first, ...rest) {
  return rest;
}
```

The first parameter receives the first argument. The three dots before rest gather the remaining arguments into an array. The name rest is a choice made by the programmer. A **rest parameter** must come last. Calling `collect("A", "B", "C")` gives first the string A and rest the array containing B and C. The function returns that array. Calling it with just A gives an empty array.

The same three dots can perform the reverse job when you build a new array.

```js
const old = ["A", "B"];
const next = [...old, "C"];
```

The first bracketed expression makes a two-entry array. The second uses **spread syntax** to place each entry of old into a fresh array, followed by C. Without the three dots the first entry would be the whole old array. Draw a small box around A and B to see the difference between putting that box inside another and copying its contents across.

## Build a pair of modules

The first file is [notes.mjs](#notes). It defines rules for combining notes and updating the text of one note.

```js
export function addNotes(list, ...items) {
  return [...list, ...items];
}

export default function rename(note, text) {
  return { ...note, text };
}
```

1. Export makes addNotes available by name. The function receives a list and collects all remaining arguments in items.
2. The return expression creates an array. The first spread contributes the entries of list. The comma separates the two contributions. The second spread contributes the new items.
3. The closing brace ends the first definition. The blank line separates the operations.
4. Export default supplies the module's main value. Rename takes a note and new text.
5. The braces now make an object. The spread copies the note's own enumerable properties, the properties available for this kind of copying. The shorthand text means “use the property name text with the value of the parameter text.” The later property wins if the earlier copy also supplied text.
6. The closing brace ends the second definition.

The second file is [use-notes.mjs](#use-notes). Keep both in examples. From the book directory run `node examples/use-notes.mjs`. Predict the results first.

```js
import rename, { addNotes } from "./notes.mjs";

const start = [{ id: 1, text: "Draft" }];
const [first] = start;
const changed = rename(first, "Ready");
const { id, text: label } = changed;
const all = addNotes(start, changed, { id: 2, text: "Next" });
console.log(first.text, id, label);
console.log(start.length, all.length);
console.log(all[0] === first, changed === first);
```

Read the import as “give the default export the local name rename and bring in the named export addNotes.” The comma separates the default import from the group of named imports. The file path points to a neighbour. The blank line separates the import from the rest of the instructions.

The start array has one object. Its id is 1 and its text is Draft. The square brackets on the left of the next assignment extract the first entry. This pattern is called **destructuring**, a way to take parts out of a value and give them names. The name first now refers to that original object.

Rename receives first and the new string Ready. Its return value is another object with id 1 and text Ready. Changed holds that object. The braces on the left of the following declaration unpack its properties. Id takes the property of the same name. The colon in `text: label` means “read text and call the local result label.” Here the colon is part of a pattern for extracting a value. In the earlier object literal the colon specified a value to put in.

AddNotes receives the start array, the changed object and a new object. Its first parameter takes start. Its remaining arguments become a two-entry items array. The return value has three entries. The final three lines print the values, the two lengths and two strict equality tests.

The observed output was

```text
Draft 1 Ready
1 3
true false
```

    start[0] ──┐
    first ─────┼→ object A  id 1, Draft
    all[0] ────┘
    changed ───┬→ object B  id 1, Ready
    all[1] ────┘
    all[2] ─────→ object C  id 2, Next

The arrows indicate which names reach the same object after the calls. This example models the array construction at AI_UI/src/context/chat-context.tsx 317 and the object update at 447. The two objects with id 1 have different identities. Strict equality checks whether the references point to the very same object.

## Predict an easy mistake

Try reversing the field order in the rename function on paper.

```js
return { text, ...note };
```

The new text is placed first. The old note then supplies its own text. Draft wins. The result is a new object with the old wording. Spreading does a **shallow copy**, meaning it copies the immediate values. If a property itself refers to an object, both copies can still reach that same inner object.

Try unpacking a missing property. In `const { tag = "draft" } = changed;` the name tag receives the fallback when the property is undefined. If the property exists with the value null, the fallback remains unused. To gather every remaining property after extracting id, use `const { id, ...rest } = changed;` in a fresh scope. Rest becomes an object with the remaining text property.

## Follow a message update

In AI_UI/src/context/chat-context.tsx lines 317–318 the chat code prepares a new array.

```tsx
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
```

The array starts with the entries of messages. Spread puts them in their existing order. The comma introduces one more entry, userMessage. The second line calls setMessages with the new array. The earlier array can still be read with its previous length. This is a useful strategy when other parts of the interface need to detect a change.

Later, a stream can supply more text. Read lines 445–449.

```tsx
                setMessages(prev => prev.map(m =>
                  m.id === aiMessageId
                    ? { ...m, content: m.content + data.text }
                    : m
                ));
```

The outer arrow receives prev, the previous list. The map method visits each message under the name m. The inner arrow returns the result of a conditional expression. The three equals signs compare the message id with aiMessageId. The question mark begins the matching choice. The braces construct a new object with the earlier fields. The later content field takes the old text and appends the new piece. The colon introduces the alternative, which returns the original object m. The two closing parentheses finish map and setMessages.

Imagine the list contains a user message and a reply whose content is Hel. The next piece is lo. The user message fails the id check and remains the same object. The reply passes and receives a new object with content Hello. The resulting array has the same length. If two entries shared the matching id, both would be updated. This is why the identity of a message matters.

## Follow a second module through a styling helper

The landing page has a shared helper called cn. Read client/src/lib/utils.ts lines 1–6.

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

The first import selects clsx and a type description named ClassValue. The word type marks the latter for TypeScript's checks. The second imports twMerge. Both quoted names identify packages. The blank line separates imports from the helper definition. These statements use line endings without explicit semicolons.

The export makes cn available by name. The three dots gather its arguments into inputs. The annotation after the colon describes an array of ClassValue entries. The brackets following the type name mean a collection of those values. The opening brace begins the helper.

Read the return line from inside outward. Clsx combines class inputs into text. TwMerge processes that text to resolve conflicting Tailwind utilities. The two closing parentheses end the calls. Return supplies the resulting class string. The last brace closes the definition.

At client/src/components/ui/button.tsx line 5 the button imports cn through the alias from 00.07. Line 43 extracts settings such as className and size, with a default for asChild and a rest object for remaining properties. Line 47 calls cn. Line 49 spreads the remaining properties into the control. The same three dots gather values in one location and distribute them in another.

## Practice

1. Guided. Reverse the property order inside rename. Predict the first and third output lines and explain why the identity comparison stays the same.
2. Independent. Create a named export that receives a list and one note and returns a new array with the note first. Show how another module imports it.
3. Debug. The programmer writes `[messages, userMessage]` in place of the source expression. For three existing messages, what is the new length and what is its first entry?
4. Revision. Explain how the streaming update can return a new array while preserving the identity of an unchanged user message.

**Takeaway.** Look at where a pattern appears. A parameter or extraction pattern can gather values. A new collection can spread them. A module connects the named operations across files.

[Answers](#a01.12) · [Next, errors and structured text](#c01.13)


<a id="c01.13"></a>

# 01.13 · Errors, patterns and JSON

In [00.03](#c00.03) you joined a stream of bytes into lines of text. A complete line can still contain a broken instruction or an unexpected value. Imagine receiving `data: {"text":"Hi"}`, then `data: {bad}`. How can you keep the first piece and handle the second without losing the whole conversation?

You will distinguish a failed parse from a failed data check, write a small pattern for cleaning text and trace how ENGGBOT recognizes the end of a stream.

## Agree on the shape of a message

Take an object from [01.10](#c01.10) and write it on a card. A program can hold a reference to that object in memory. A remote program needs a representation it can receive and read. **Serialization** converts the value into a form suitable for storage or transmission. **Parsing** reads the representation and constructs a value.

JSON stands for JavaScript Object Notation. It is a text format that many languages can read. A JSON document can describe objects, arrays, strings, numbers, Boolean values and null.

```json
{"text":"Hi","length":2,"ready":true}
```

Read the braces as a group of properties. The quoted names are followed by colons and values. Commas separate properties. The string Hi needs double quotes. The number 2 and the Boolean true have no quotes. The text between the braces is a description of the data.

In ordinary JavaScript you could write `{ text: "Hi" }` as an object expression. JSON requires the property name to be quoted. Single quotes around strings, trailing commas and comments also fail the ordinary JSON grammar. A valid JSON document can still contain the wrong kind of information for a particular application.

Use `JSON.stringify({ text: "Hi" })` to obtain text containing `{"text":"Hi"}`. The dot selects stringify from the standard JSON tool. The parentheses contain the object to convert. To read the text back, use `JSON.parse('{"text":"Hi"}')`. The outer single quotes belong to JavaScript and enclose a string. The inner double quotes belong to the JSON inside it.

The picture is like sending a completed paper form. The receiver can check whether it can read the form, then check whether the answer in a box is suitable. The analogy misses how strict the first check can be. A single missing quote can prevent the receiver from reading any of the fields.

## Give the reader a way to recover

An **exception** is a signal that interrupts the normal sequence of instructions. A function can raise one with throw. An operation such as JSON.parse can also raise one when it cannot read the supplied text. A **try** block marks work where exceptions can be handled. A **catch** block provides instructions for what to do with the exception.

Imagine the following small reader.

```js
try {
  JSON.parse("{bad}");
  console.log("Read");
} catch (error) {
  console.log(error.name);
}
```

The opening brace begins the guarded work. The malformed string reaches parse. The reader expects a quoted property name after the opening brace. It encounters b instead and raises a SyntaxError. The next print is skipped. The first closing brace ends the guarded block. Catch gives the exception the local name error. Its name property supplies the text SyntaxError. The final brace ends the recovery block.

The JavaScript program itself is valid. Its input string is malformed JSON. If you removed a closing brace from the actual program, JavaScript might be unable to begin executing it. A catch block inside an unreadable program cannot rescue that situation.

## Find a pattern in text

Imagine that a user types three spaces between two words. You want to replace any run of spaces, tabs or line breaks with one space. A **regular expression** is a pattern that describes which sequences of characters to find.

```js
const clean = "Hi   there".replace(/\s+/g, " ");
```

The first and last slashes mark the pattern. The backslash and s together match a whitespace character. The plus means one or more in succession. The letter g after the closing slash requests all matches. The comma separates the pattern from the replacement. The quotes around a single space supply that replacement.

Read the string from left to right. H and i fail the pattern. The first space starts a match. The next two spaces extend it. The letter t ends it. All three spaces are replaced with one. The output is Hi there. The original string remains unchanged. With the g omitted, a second group of spaces later in the text would stay as it was.

A pattern can be useful without knowing what the words mean. It also treats a line break as whitespace here. Replacing it with a space could erase a paragraph boundary. Choose the rule according to the kind of text you intend to preserve.

## Predict a complete reader

The following [parse.js](#parse) is a teaching model. It uses five invented inputs. Predict each output and run `node examples/parse.js` from the book directory.

```js
function readLine(line) {
  if (!line.startsWith("data:")) return "skip";
  const body = line.slice(5).trim();
  if (body === "[DONE]") return "done";
  try {
    const data = JSON.parse(body);
    if (typeof data?.text !== "string") {
      throw new Error("Expected text");
    }
    return data.text.replace(/\s+/g, " ").trim();
  } catch (error) {
    return error.name;
  }
}
console.log(readLine('data: {"text":"Hi   there"}'));
console.log(readLine('data: {bad}'));
console.log(readLine('data: {"text":7}'));
console.log(readLine("data: [DONE]"));
console.log(readLine("comment"));
```

1. The function receives one line. The opening brace begins its body.
2. StartsWith asks whether the first characters are the exact prefix data followed by a colon. The exclamation mark reverses the answer. If the prefix is missing, return skip.
3. Slice begins at index five, after the five characters of the prefix. Trim removes surrounding whitespace. Both operations return text.
4. The three equals signs compare the result with the exact marker. The square brackets inside the quotes are ordinary characters. A match returns done before parsing.
5. Try begins the work that might raise an exception.
6. Parse interprets the remaining text as JSON and supplies the value named data.
7. The two marks `?.` form **optional chaining**. If data is null or undefined, this property read gives undefined. Otherwise it reads text. The typeof operation supplies a type name. The exclamation mark and two equals signs ask whether that name differs from string.
8. New creates an Error object with a message describing the requirement. Throw raises it.
9. The closing brace ends the conditional group.
10. The successful path replaces runs of whitespace, trims the result and returns the cleaned string.
11. Catch receives an exception under the name error.
12. Return sends its name back to the caller. In this exercise the name is enough to distinguish the two failures.
13. The closing brace ends catch.
14. The final brace ends the reader.
15. The first call passes valid JSON containing text. The print displays the cleaned result.
16. The second passes malformed JSON. The parser raises a SyntaxError.
17. The third passes valid JSON with a number where the reader requires a string. The explicit check raises Error.
18. The fourth reaches the end marker. The return happens before the parser.
19. The fifth has no matching prefix. The first return handles it.

The observed output was

```text
Hi there
SyntaxError
Error
done
skip
```

    line → prefix present? ── no ──→ skip
                 │ yes
                 ↓
             end marker? ──── yes ─→ done
                 │ no
                 ↓
             parse JSON ─── failure → SyntaxError
                 │ success
                 ↓
             text string? ── no ───→ Error
                 │ yes
                 ↓
             clean and return text

The arrows mark branches in examples/parse.js 1–14. The prefix and marker gates resemble AI_UI/src/app/api/chat/stream/route.ts 86–94. The explicit type error and whitespace replacement are teaching choices.

Try a sixth input, `data: null`. The parser succeeds. Optional chaining gives undefined, so the type check raises Error. Try `data: {"text":""}`. The text is a string, so the reader returns empty text. A blank output line can be a successful result.

## Compare the two readers in ENGGBOT

At AI_UI/src/app/api/chat/stream/route.ts lines 87–94 the server-side reader begins as follows.

```ts
          const line = rawLine.trim();
          if (!line || !line.startsWith('data:')) return;

          const jsonData = line.slice(5).trim();
          if (!jsonData || jsonData === '[DONE]') return;

          try {
            const data = JSON.parse(jsonData);
```

The first line trims the entire incoming line. The second uses logical OR to stop for an empty line or an absent prefix. A return with no expression finishes the function with undefined. The blank line separates that check from extraction. Slice and trim isolate the body. The next OR also skips an empty body and the end marker. The final two lines open the guarded work and parse the body.

This reader looks for information from the upstream service. Lines 96–113 can handle an error field or examine a choice and its content. A usable piece can be processed and sent onward. The catch at 114–116 reports an error while handling the line. It covers work after parsing as well as parsing itself. A log message about processing a line can therefore indicate several kinds of failure.

In AI_UI/src/context/chat-context.tsx the browser-side reader has its own check at lines 406–407.

```tsx
          if (line.trim() === '') return;
          if (!line.startsWith('data:')) return;
```

The first line checks whether the trimmed text is empty. It does not store that trimmed text back in line. The second tests the original prefix. A line with spaces before data can pass the server's initial trim and fail this browser check. Lines 410–417 then isolate the body, recognize the end marker and parse JSON. The browser looks for fields such as error or text. Lines 451–456 provide separate error reporting for the inner and outer operations.

## Read another kind of pattern

In AI_UI/src/lib/ai/predefined-answers.ts lines 506–509, a different reader prepares a question for matching.

```ts
  const normalised = message
    .toLowerCase()
    .replace(/[?!.,;:'"]/g, '')
    .trim();
```

The first line names the result. The next converts letters to lowercase. Between the slashes the square brackets define a **character class**, a set of possible single characters. The question mark, exclamation mark, dot, comma, semicolon, colon and both kinds of quotes are literal members here. The g requests every match. The replacement is an empty string, so the matched characters disappear. Trim removes whitespace at the edges.

For `  Hello, World!  `, the lowercase step gives hello and world in lowercase with the punctuation still present. Replacement removes the comma and exclamation mark. Trim leaves `hello world`. The rule does not remove the internal space. For `hi,there` it produces `hithere`. Lines 511–519 search the prepared text for configured keywords and return the first matching answer or null. A small change in punctuation can change what gets matched.

## Practice

1. Guided. Predict the results for `data: {"text":"One   two   three"}` and `data: {"text":false}` in the teaching reader.
2. Independent. Write one line with an invalid JSON property name and another with a valid property but the wrong value type. Predict the two error names.
3. Debug. A line begins with a space before data. Compare the two ENGGBOT prefix checks. Which one can accept it?
4. Revision. Explain why a valid JSON document can still fail a data check. Give an example that would also show why optional chaining is useful.

**Takeaway.** Separate the outer message format, JSON grammar and expected data shape. A reader can succeed at one stage and fail at the next.

[Answers](#a01.13) · [Next, changing a document](#c01.14)


<a id="c01.14"></a>

# 01.14 · DOM events and a chat draft

You can describe a page in HTML, give it an appearance with CSS and make a decision in JavaScript. Now connect the three. A visitor types a question and activates Add. How can the page display a new list item without loading another document?

By the end you can find an element, read a control's current value, add a node to the document and explain why passing a function to a listener differs from calling it.

## Make a change to the working document

In [00.14](#c00.14) you drew the browser's document tree. Give the tree a paragraph with the identifier status. Write Ready inside it. Now imagine that code finds that paragraph and replaces the text with Waiting.

```js
const statusNode = document.getElementById("status");
statusNode.textContent = "Waiting";
```

Read the first line as “ask the current document for the element identified by status.” The browser supplies the name document. The dot selects a method. The parentheses pass the desired identifier as text. The returned element is an object that the code can use to reach this part of the tree.

The second line uses the textContent property to set the element's text. The assignment replaces its existing child content with text. The browser can display the new words. The HTML file on storage still has the old words. If the lookup returns null, the property assignment fails because there is no element to update.

Imagine pointing to an entry on a whiteboard. You can erase its text and write something else. The browser also keeps the relationship between that entry and its neighbours, so it can identify exactly which part of the interface changed.

## Decide when the code should run

A page can load before the user types. Running the two instructions immediately would show Waiting even if the person had done nothing. We need a way to register an action for later.

An **event** is a report of an occurrence such as a click. An **event listener** is a function registered to run when an event of a particular kind reaches a target. Registering the listener is like giving a receptionist your number for a later call. The analogy breaks down because a browser can send the same event to several listeners, including listeners on surrounding elements.

Try saying these two expressions aloud.

| Expression | Meaning |
|---|---|
| `addDraft` | The function itself |
| `addDraft()` | Call it now and use its result |

When a registration operation needs a function, give it the first form. Calling it too soon can run the action before the user has entered anything. If the call returns undefined, that result supplies no working listener.

## Make a local list of questions

Open [draft.html](#draft) directly from the examples directory. First predict what happens if you activate Add with an empty input, with only spaces, then with the question What is RAM? This example keeps everything in the page.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Draft practice</title>
</head>
<body>
  <main>
    <h1>Draft practice</h1>
    <label for="draft">Question</label>
    <input id="draft">
    <button id="add" type="button">Add</button>
    <ol id="history"></ol>
  </main>
  <script>
    const draft = document.getElementById("draft");
    const add = document.getElementById("add");
    const historyList = document.getElementById("history");
    function addDraft() {
      const text = draft.value.trim();
      if (!text) return;
      const item = document.createElement("li");
      item.textContent = text;
      historyList.appendChild(item);
      draft.value = "";
    }
    add.addEventListener("click", addDraft);
  </script>
</body>
</html>
```

Read the document from top to bottom.

1. Lines 1–6 choose the document mode and language, open the head, declare the encoding, supply the tab title and close the head.
2. Lines 7–9 open the body and main region and supply a heading.
3. Line 10 gives the input a label. Its for value matches the id on line 11. The input accepts text by default.
4. Line 12 names a button add. The button type indicates an ordinary action. Its visible text is Add.
5. Line 13 creates an empty ordered list. The letters ol stand for ordered list. Its identifier is history. The closing tag ends the list immediately.
6. Line 14 closes main. Line 15 begins a script containing JavaScript instructions. Placing it after the controls lets the browser build those nodes before the lookups.
7. Lines 16–18 look up the three elements by their identifiers. Each const name receives a reference to its element. The name historyList is a local choice. It can differ from the id history.
8. Line 19 defines addDraft. The empty parentheses list no named parameters. The opening brace starts its body.
9. Line 20 reads the input's current value, then calls trim to remove surrounding whitespace. The current value is the text the person has typed.
10. Line 21 uses the exclamation mark to test for empty text. Return stops this call before any new item is created.
11. Line 22 asks the document to create an element named li, short for list item. The element exists in memory but has no place in the page yet.
12. Line 23 assigns the question text to the item. A string that looks like a tag is inserted as text here. It stays readable as the characters the person typed.
13. Line 24 appends the item as the last child of the ordered list. Now the item belongs to the document.
14. Line 25 clears the input by assigning empty text. The list item already holds the earlier string.
15. Line 26 ends the function. Line 27 registers it on the button for the click event. The comma separates the event name from the function. There are no call parentheses after addDraft.
16. Lines 28–30 close the script, body and document.

Expect an empty list on opening. Activating Add with spaces produces no new item. With a question and surrounding spaces, the page should show a numbered item containing the trimmed question and clear the input. Add a second question. Expect a second numbered item below the first. Reloading the file starts the list again.

## Follow a single click

    Before click                           After click
    input value "  What is RAM?  "         input value ""
    ol history                             ol history
      no children                            └─ li
                                                 └─ "What is RAM?"

The two columns are snapshots of examples/draft.html lines 20–25. The branches show containment. The list item starts disconnected. Assigning its text fills it. Appending attaches it to the tree. The same create, fill and attach operations appear in client/src/components/ThemeToggle.tsx 9–16, with a different order for filling and attaching.

The function reads the draft each time it runs. Suppose you moved line 20 outside the function, just after the initial lookups. The first read would capture the input's value at page setup. The person could type later and still have the handler see the old text. This error is easier to recognize if you write the time of each read next to your diagram.

Test a literal string such as `<strong>note</strong>`. The list should display the brackets and letters. Inserting a user's words as text preserves their meaning as text. Interpreting them as markup would give those characters a different role.

## Trace a real element from creation to removal

In client/src/components/ThemeToggle.tsx the button can prepare a temporary stylesheet. Read lines 10–17 inside updateStyles.

```tsx
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = css;
  return el;
```

The first line looks for the identifier supplied by STYLE_ID, defined at line 7. The words after as tell TypeScript to treat the result as a style element or null. They do not change what the browser returned. Let allows el to receive a replacement when the lookup fails.

The condition asks whether el is absent. If so, create a style element, assign its id and append it to the document head. The closing brace ends the condition. The next instruction assigns the supplied CSS text whether the element was created or found. Return hands the element back to the caller.

The new element is a style element, so its text is interpreted as styling instructions. In the practice list the text belongs to an ordinary list item. The receiving element determines the purpose of its contents.

What if two requests to update the styles arrive before cleanup? The second lookup can find the existing style element and replace its text. Line 21 uses optional chaining to remove it when it exists. The cleanup path in lines 64–71 differs depending on whether the browser supports the transition operation.

## Follow a listener in the header

The landing page's HeroHeader is included by client/src/components/hero-section.tsx at line 48. In client/src/components/hero5-header.tsx lines 17–21 the header prepares a scroll listener.

```tsx
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
```

The first line defines a function with no named inputs. It reads the window's vertical scroll position and asks for a true state when that position is greater than 50. The closing brace ends the function. The next line registers the function for scroll events. The final line returns another function for later cleanup. It removes the same listener from the same target using the same event name.

At a scroll position of 50, the test gives false. At 51 it gives true. Lines 28–30 use the state to choose additional styling. The effect containing these instructions registers the event and supplies cleanup when the header leaves the page. Volume 3 will explain the timing of those effects.

Compare the practice file, where the listener lasts for the document's lifetime. A reusable interface can appear and disappear within a single page. Without suitable cleanup, an earlier listener could keep responding after the interface has gone.

## Practice

1. Guided. Trace a click with an input containing three spaces. Which statements run? Does the input get cleared?
2. Independent. Add a second button with id clear. Write a listener that empties the list by setting its textContent to an empty string. Predict what happens to the input.
3. Debug. Someone writes `add.addEventListener("click", addDraft());`. Explain which action happens during setup and what is missing at click time.
4. Revision. Compare the first and second calls to updateStyles before cleanup. Explain why the second can reuse the first element.

**Takeaway.** Find the target, register the action, read fresh data when the event arrives and update the relevant node. For a temporary interface, also trace how the listener or node is removed.

[Answers](#a01.14) · [Next, the call stack and event loop](#c01.15)


<a id="c01.15"></a>

# 01.15 · Stack, tasks and microtasks

In [01.14](#c01.14) an event listener waited for a click. Now imagine that a click starts three jobs. One prints a message immediately, one schedules a timer with a delay of zero and one requests a small follow-up. Which job finishes first?

You will draw the active calls, track two kinds of waiting work and explain why a timer cannot interrupt a running JavaScript function.

## Keep a place for the return

Write this program on paper.

```js
function double(n) {
  return n * 2;
}
function price(n) {
  return double(n) + 1;
}
console.log(price(3));
```

The first function doubles its argument. The second calls double and adds one to the returned value. The last line asks for the price of three and sends the result to log. The star multiplies. The plus adds. Each pair of parentheses either lists parameters in a definition or supplies arguments in a call.

When price calls double, it has unfinished work. It must remember the value of n and the place where the addition remains to be done. When double returns six, price resumes and calculates seven. The print receives seven.

A **call stack** is a record of active calls ordered so the most recent call finishes first. Each call adds a **frame** containing information needed for that call and its return. Think of a stack of bookmarks. You put down a bookmark before opening another book and resume from the newest bookmark first. The analogy does not require the runtime to store every frame in the same physical way.

    Time →      A             B             C             D
    Top                       double(3)
                price(3)      price(3)      price(3)
    Base        script        script        script        script

Read each column upward from the base. At A the script has called price. At B double is active. At C its frame is gone and price has the result six. At D price has returned seven. The print itself can now run. This simplified drawing omits the runtime's internal calls. It illustrates the nested evaluation of the helper in client/src/lib/utils.ts line 5, where clsx supplies an input to twMerge.

A **task** is a piece of work the browser can schedule, such as running a script or handling a timer. If a task starts a long calculation on the page's main thread, a button can feel unresponsive. The browser may have received the click while the JavaScript work for it is still waiting.

## Separate the waiting work

Imagine two trays beside the stack. One holds ordinary tasks, such as running a timer callback once it is eligible. The other holds **microtasks**, short follow-up jobs that the browser checks at particular points, including after a task's JavaScript work finishes.

The **event loop** coordinates work over time. In a simplified browser model, it selects a task, lets the relevant instructions finish, runs the waiting microtasks and can give the browser a chance to update the display. It then continues looking for work. A microtask can queue another microtask. The browser normally processes the resulting queue before moving to the next task.

The tray analogy misses two details. The browser can choose among several task sources. It also has rules for when rendering is appropriate. A single universal first-in, first-out line would give the wrong picture of a busy browser.

## Predict the order of five prints

Read [order.js](#order) and record the five lines in the order you expect to see them. Run `node examples/order.js` from the book directory. This experiment uses a scheduling relationship shared by Node and browsers for this case. Their wider event loops have different details.

```js
function announce(text) {
  console.log(text);
}
function prepare() {
  announce("start");
  setTimeout(() => announce("timer"), 0);
  queueMicrotask(() => announce("microtask"));
  announce("end");
}
prepare();
announce("after");
```

1. The first line defines announce with a parameter called text.
2. The print uses the current value of that parameter.
3. The closing brace ends the function.
4. The next definition opens prepare with no named inputs.
5. The call prints start immediately, then returns control to prepare.
6. SetTimeout receives a function and a delay of zero milliseconds. The empty parentheses and arrow define a function for later. The comma separates it from the delay. Zero requests the earliest timer opportunity. It does not make the function run inside this statement.
7. QueueMicrotask receives another function. This registers the call to announce for the microtask queue.
8. The ordinary call prints end while prepare is still active.
9. The closing brace finishes prepare. Control returns to the script.
10. The script's call to prepare is what began steps 5–9.
11. The script then calls announce again and prints after. Only when the current work finishes can the registered microtask run. The timer callback runs later.

The observed output was

```text
start
end
after
microtask
timer
```

Trace the timeline using the three paper areas.

| Moment | Current work | Waiting microtask | Timer request | Last print |
|---|---|---|---|---|
| After line 5 | prepare | None | None | start |
| After line 6 | prepare | None | Registered | start |
| After line 7 | prepare | announce microtask | Registered | start |
| After line 8 | prepare | announce microtask | Registered | end |
| After line 11 | script finishing | announce microtask | Registered | after |
| Microtask runs | announce | None | Registered | microtask |
| Timer runs | announce | None | Consumed | timer |

The timer was registered first. The microtask still printed first. Registration order alone does not determine which kind of waiting work gets the next turn.

Try reversing lines 6 and 7. The same output is expected here. Next insert `announce("inside");` between those lines. The print occurs during the ordinary work. Predict where it appears. If a program repeatedly schedules more microtasks without finishing, it can prevent the next timer or display update from getting a turn. Test that case on paper.

## Find the waiting work on the landing page

In client/src/components/hero-section.tsx lines 34–40, the landing page schedules a change.

```tsx
  useEffect(() => {
    // Simulate content loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])
```

Read the outer call as “give React an effect to run after the view has been applied.” A comment begins with two slashes. It tells the human reader that the loading is simulated. The browser does not execute that comment.

Inside the effect, the timer call receives an arrow function. The opening brace starts that function's body. Its only instruction asks for the loading state to become false. The closing brace finishes the callback and the comma introduces the delay, 2000 milliseconds. The result of setTimeout is an identifier for the pending timer. The name timer receives it.

The return statement supplies another function. That function calls clearTimeout with the captured identifier when cleanup runs. The outer closing brace finishes the effect. The empty brackets describe its dependency list. In this ordinary setup it is intended to run when the component first appears. Development checks can cause an extra setup and cleanup cycle. Volume 3 will examine those details.

The component begins with loading true at line 32. Lines 42–44 choose the placeholder, called HeroSectionSkeleton. The later view includes HeroHeader at line 48. The timer asks for a state update after the delay. It does not measure whether a network transfer has completed. This explains why a fast connection can still leave a visible loading interval.

## Follow a timer into a later result

The conversation storage code in AI_UI/src/lib/storage.ts 441–462 uses two kinds of waiting work. It first looks for a pending timer associated with the conversation id. If it finds one, it cancels that timer. Then it sets another timer with a delay of 500 milliseconds.

Assume a change arrives at time zero and a second at 300 milliseconds. The second can cancel the first pending timer and request another. If there are no further changes, the new timer becomes eligible around 800 milliseconds. This pattern is called **debouncing**. It waits for a quiet interval before starting the work.

At lines 450–451 the timer callback starts a save and registers an operation with then. A **promise** is a value that represents the eventual success or failure of work. When that promise is fulfilled, the registered reaction can run as a microtask. A rejection can reach the catch operation at 456–458. The next lesson will trace how these values are created and passed along.

    Change at 0 ms → pending timer for 500 ms
    Change at 300 ms → cancel old timer → pending timer for 800 ms
    Timer runs → start save → later result → reaction runs

Each arrow gives the next step in the imagined case. The first two rows describe the timer entries. The last row separates beginning the save from reacting to its result. Sources are storage.ts 441–462. The example assumes ordinary timing and a still-pending first timer. It gives no completion time for the save itself.

If a developer sees a log message after the second change, the timestamp alone cannot prove when the underlying work started. Record when the timer was scheduled, when its callback began and when the result became available.

## Practice

1. Guided. In the price example, draw the stack just before double returns. Which function still has an addition to perform?
2. Independent. Move the microtask registration before the timer registration in order.js and add a print called inside between them. Predict the six lines.
3. Debug. A developer expects the hero placeholder to disappear as soon as the network becomes idle. What starts the state change in this file?
4. Revision. A conversation changes at 0, 200 and 450 milliseconds. With a 500-millisecond quiet interval, when is the final timer first eligible? Explain why that time differs from completion of the save.

**Takeaway.** Record active calls separately from scheduled callbacks. Finish the current work, check the microtasks and then consider the next task.

[Answers](#a01.15) · [Next, promises and requests](#c01.16)


<a id="c01.16"></a>

# 01.16 · Promises and asynchronous requests

In [01.15](#c01.15) a callback waited for its turn. Imagine a browser asking for a reply that may arrive in one second, ten seconds or never. How can the program describe what to do with that future result without holding the page still?

You will trace a promise, distinguish a failed exchange from an unsuccessful HTTP status and follow the first part of ENGGBOT's chat request. The practice file uses invented replies and no connection.

## Ask for a result you do not have yet

Imagine ordering a book from a library. You receive a ticket. You can put it away, do something else and return when the book is available. The ticket also gives the library a way to report that the order failed.

A **promise** is a JavaScript object representing an eventual outcome. It can be pending, fulfilled with a value or rejected with a reason. Fulfillment and rejection are the two ways it can settle. Once settled, it keeps that outcome. The ticket analogy has a limit. Several functions can register to receive the same result, and a promise by itself cannot cancel the underlying work.

Start with an already fulfilled promise.

```js
const reply = Promise.resolve("Hello");
reply.then(text => console.log(text));
console.log("Waiting");
```

The first line selects resolve from the built-in Promise object and offers it a string. The name reply receives a promise fulfilled with Hello. The second line registers a function using then. The arrow gives the eventual value the local name text and prints it. The third line prints Waiting immediately. Even though the promise is already fulfilled, the registered function runs later as a microtask. Predict Waiting followed by Hello.

The then operation returns a new promise. A normal return from the registered function can fulfill that new promise. An exception can reject it. A returned promise can pass its eventual outcome along the chain. This lets a reader connect several steps without waiting inside the original call.

For example, `reply.then(text => text.length).then(n => console.log(n));` first produces the number five and then prints it. The first function returns a number. The second receives that number. If a chain rejects, a catch handler can receive the reason and decide how to recover.

## Read the same idea from top to bottom

An **async function** is a function that returns a promise. A return statement can supply the value for fulfillment. An uncaught exception rejects the promise. The word **await** asks an async function to suspend its remaining work until an awaited result is available. Other work can proceed while this call waits.

```js
async function readGreeting() {
  const text = await Promise.resolve("Hello");
  return text.length;
}
```

The word async modifies the function definition. The parentheses list no inputs. The first statement starts an operation that supplies a promise. Await pauses this call. When the continuation runs, the value Hello is assigned to text. Return supplies the number five. The caller of readGreeting gets a promise for that number. It can use then or await the promise inside another async function.

If the awaited promise rejects, the await expression raises the rejection reason at that point. A surrounding try and catch can handle it. Recall the malformed input example in 01.13.

## Predict two replies

The complete [request.js](#request) uses a substitute for a web request. It creates two small response objects. Write down the expected order of the three printed lines before running `node examples/request.js` from the book directory.

```js
async function pretendFetch(ok) {
  return { ok, json: () => Promise.resolve({ text: "Hello" }) };
}
async function read(ok) {
  try {
    const response = await pretendFetch(ok);
    if (!response.ok) throw new Error("Request failed");
    const data = await response.json();
    return data.text;
  } catch (error) {
    return error.message;
  }
}
read(true).then(text => console.log(text));
read(false).then(text => console.log(text));
console.log("Started");
```

1. The first function receives a Boolean named ok. The async prefix means the caller gets a promise.
2. The return statement supplies an object. The shorthand ok means the property has the same name and value as the parameter. The comma separates it from a property named json. That property holds a function with no inputs. When called, it returns a fulfilled promise containing an object with a text property.
3. The closing brace ends the first function.
4. The second function accepts its own ok input. This is a separate binding.
5. Try begins the protected work.
6. Call the substitute with the current value of ok. Await pauses this call before response receives the result.
7. When the call resumes, the exclamation mark reverses the response's ok flag. If it fails, throw creates an error with the message Request failed.
8. Otherwise call the response's json function and await its promise. The returned object becomes data.
9. Return the object's text.
10. The closing brace ends the protected work. Catch opens a group that receives the error.
11. Return the message from the error. This handles the exception and supplies an ordinary string result.
12. The closing brace ends catch.
13. The next brace ends read.
14. Start the successful case and register a print for its result.
15. Start the unsuccessful case and register a second print.
16. Print Started immediately.

The observed output was

```text
Started
Request failed
Hello
```

Why did the second call finish first? Both reach the first await before the script ends. The first continuation finds ok true and pauses again to read the body. The second continuation finds ok false and returns the error message from catch. Its print can run before the successful call's print.

    Script       read(true) → read(false) → print Started
    First wait   true resumes → waits for body
    First wait   false resumes → catches error → result Request failed
    Second wait  true resumes → result Hello
    Prints       Request failed → Hello

Read the rows in sequence. The arrows show steps within each call. The result handlers are separate scheduled work. In this example the successful continuation that reads the body can finish before the first result handler prints. The failed case still registered its print earlier. This simplified trace models examples/request.js and introduces the two waits in client/src/App.tsx 40–51.

Change the second call to `read(true)` in a practice copy. Expect Started and then Hello twice. Next change the substitute to return a rejected promise by replacing line 2 with `throw new Error("Offline");`. Both callers can receive Offline through catch. The printed results are still ordinary strings because the handler returns the message.

## What a real fetch supplies

The browser's **Fetch API** makes requests. The function fetch takes an address and can take options. It returns a promise for a response. When the browser has the response information available, the promise can fulfill even while the body is still arriving.

A response with status 404 or 500 can fulfill that promise. The browser received an HTTP response. The program can inspect the status or its ok flag and choose what to do. A failure to make the exchange, such as an unavailable network, can reject the promise. Reading a body as JSON is another operation with its own promise. Invalid JSON can fail at that later stage.

The practice substitute models these decisions. It returns an object with a json method that supplies an already prepared value. A real response.json reads and parses the body. A response body is normally consumed once. Choose the reader appropriate to the data you expect.

## Open the chat request one layer at a time

In AI_UI/src/context/chat-context.tsx the sendMessage operation begins at line 285. The code can prepare extra context for files before it reaches the request. Read lines 375–391.

```tsx
        const response = await fetch('/api/chat/stream', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: contentForAPI,
            rawMessage: content,
            hasAttachments: files.length > 0,
            model: currentModel,
            thinkingMode: thinkingMode,
            engineeringMode: engineeringMode,
            conversationId: conversationId,
            replyToId,
            conversationHistory: updatedMessages.slice(-10)
          })
        });
```

The first line calls fetch with a path starting at the site root and an options object. Await suspends the caller until a response arrives or the request fails. The method selects POST. The nested header names the body format. The quotes allow the hyphenated name Content-Type to appear as a property. The closing brace and comma end that group.

The body starts with JSON.stringify. Its parentheses contain a new object. Work through the fields with a pencil.

- Message takes the prepared content. RawMessage takes the original content. Lines 333–350 show how the prepared version can acquire additional file context.
- HasAttachments takes the Boolean result of comparing the file count with zero.
- Model takes the current model choice. ThinkingMode and engineeringMode take their current values.
- ConversationId identifies the conversation. The shorthand replyToId carries the value of the name with the same spelling.
- ConversationHistory uses slice with a negative starting position to take up to the last ten entries of the updated list.

The closing brace ends the object being serialized. The parenthesis closes stringify. The next brace and parenthesis finish the options and fetch call. The semicolon ends the statement. An undefined property can be omitted when the object becomes JSON.

Imagine a message with no files, a list of thirteen entries and an absent reply identifier. The attachment flag is false. The history includes positions three through twelve. The reply property can be absent from the serialized text. These are synthetic values for tracing the expression.

## Follow the response without waiting for all the text

The next two decisions appear at lines 393–400.

```tsx
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error("Stream reader could not be created");
        }
```

The first condition tests the opposite of ok. The error message uses backticks with the status inserted between the dollar sign and braces. Throw interrupts this path. The closing brace ends the test.

For a successful response, the body can provide a stream reader. Optional chaining skips the method call if the body is absent. The next test raises a separate error if no reader was obtained. The empty line visually separates the two checks.

At line 467 another wait begins.

```tsx
          const { done, value } = await reader.read();
```

The method read supplies a promise for the next result. The braces on the left unpack two properties. Done indicates whether the stream has ended. Value supplies the piece when data is available. Lines 469–475 handle the ending case. The byte decoder and line buffer from 00.03 can then finish their work.

A status check can succeed and a later read can still fail. When tracing a missing reply, record whether the request failed, the status was unsuccessful, the body was missing or a later read stopped. Each observation points to a different step.

## Practice

1. Guided. Predict the print order if both calls in request.js receive false. Why does Started appear first?
2. Independent. Write an async function that awaits a fulfilled promise containing the text Chat and returns its length. Show how to print the eventual number.
3. Debug. A server sends an HTTP 404 response. Which check in the chat code raises the error? How would a rejected fetch differ?
4. Revision. A list has fourteen entries. Which positions does the chat request include? Explain why the program can start reading a reply before all its text has arrived.

**Takeaway.** A promise represents an outcome. Await suspends a particular call. A web response and its body can become available at different times, so check each stage.

[Answers](#a01.16) · [Next, timers, cancellation and storage](#c01.17)


<a id="c01.17"></a>

# 01.17 · Timers, cancellation and storage

In [01.16](#c01.16) you waited for a reply. Suppose the user stops waiting and closes the chat. Should the page keep accepting pieces of that reply? Should the draft disappear too?

You will trace a cancellation signal, compare two browser stores and follow a conversation cache entry through a save and a read. The practice program uses an in-memory store.

## Put a deadline on work

Imagine giving a colleague a task and a note that says “stop if I ring the bell.” You also set an alarm to ring the bell after a minute. If the colleague finishes early, you cancel the alarm. There are three distinct actions here. Start work, schedule the stop request and cancel the alarm when it is no longer useful.

A **timer** asks the runtime to schedule a callback after a delay. The value returned by setTimeout identifies that timer. Calling clearTimeout with the identifier can prevent a pending callback from running. The delay is a minimum waiting period under ordinary scheduling, since other work can delay the callback.

A **cancellation signal** communicates that work should stop. JavaScript provides AbortController to create a controller and its associated signal. Pass the signal to the operation that should listen. Keep the controller where you can ask for cancellation.

```js
const controller = new AbortController();
const signal = controller.signal;
controller.abort();
console.log(signal.aborted);
```

The first line creates the controller. The next reads its signal property. The third calls abort without arguments. The last asks whether the signal has been marked as aborted. Expect true. The signal stays in that state. Use a fresh controller for a fresh operation.

The bell picture has a limit. A signal can reach several listeners. Each operation must support the signal to respond to it. Cancelling a request at the browser does not reverse work a remote service has already completed.

## Save an independent copy

A **key** is a name used to retrieve an entry. Imagine a cupboard of labelled envelopes. The envelope marked draft contains one question. A second envelope marked theme contains the preferred colour. Storing another question at the same key replaces the earlier contents.

JavaScript's Map is an in-memory collection of keys and values. It offers set to store a value, get to retrieve one, has to test for an entry and delete to remove it. A browser provides other stores that keep text across page loads. The following exercise uses a Map so it can run without touching browser storage.

## Predict the signal and the saved text

Read [stop.js](#stop). Predict all three output lines and run `node examples/stop.js` from the book directory with a Node runtime supporting AbortController.

```js
const store = new Map();
const key = "practice-draft";
const controller = new AbortController();
const signal = controller.signal;
store.set(key, JSON.stringify({ text: "Hello" }));
const timer = setTimeout(() => controller.abort(), 0);
console.log(signal.aborted);
signal.addEventListener("abort", () => {
  const draft = JSON.parse(store.get(key));
  console.log(signal.aborted, draft.text);
  store.delete(key);
  console.log(store.has(key));
});
```

1. New constructs an empty Map. The empty parentheses supply no starting entries.
2. The name key receives an invented string.
3. A new controller creates its own signal.
4. The dot reads the signal and the new name provides another way to reach it.
5. Set receives the key and a string. Read from inside outward. The braces create an object with a text property. Stringify converts it to JSON. The comma separates the key from the serialized value.
6. The timer receives a function that will call abort. The zero delay asks for the earliest timer opportunity. The identifier is saved for a later experiment.
7. The print checks the current signal before the timer callback gets its turn.
8. The signal's listener registration names the abort event and supplies a function. Its braces enclose the response to that event.
9. The listener retrieves the saved text using the key and parses it back into an object.
10. The print reads the signal state and the saved text.
11. Delete removes the entry with that key.
12. Has asks whether the entry remains. The outer call prints the answer.
13. The closing brace ends the listener, the parenthesis ends registration and the semicolon ends the statement.

The observed output was

```text
false
true Hello
false
```

    Start          signal false    store contains Hello
       ↓
    Timer callback signal true     store contains Hello
       ↓
    Listener       read Hello → delete entry
       ↓
    End            signal true     key absent

Read downward for time. The store column shows what survives cancellation. This trace models examples/stop.js and introduces the separate timer and signal in AI_UI/src/lib/ai/openrouter-client.ts 252–264.

Try inserting `clearTimeout(timer);` after the last line. The script finishes the registration before the timer can run. Cancelling the pending timer leaves the signal false. Only the first line prints. Now try adding `controller.abort();` after the registration instead. The listener runs during that call. When the timer later calls abort again, the already-aborted signal does not deliver a second abort event.

## Follow the real deadline

In AI_UI/src/lib/ai/openrouter-client.ts lines 252–254, the ordinary generation method prepares its timeout.

```ts
            const controller = new AbortController();
            const timeoutMs = thinking_mode ? 120000 : 60000;
            const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
```

The first line creates a controller. The second uses a conditional expression. Read the question mark as “if thinking mode is active, choose 120000.” Read the colon as “otherwise choose 60000.” These values are milliseconds. Divide by one thousand. The two deadlines are 120 seconds and 60 seconds.

The third line registers an arrow function. Its empty parentheses mean it needs no named input. The function will ask the controller to abort. The second argument is the chosen delay. The timer identifier receives a separate name.

At line 264 the method supplies controller.signal to requestWithFallback. The signal can travel through the request helpers to the fetch options at lines 168–173. An operation listening to that signal can reject when cancellation occurs. The caller still needs a way to handle the outcome.

At lines 322–324 a finally block calls clearTimeout with timeoutId. **Finally** marks cleanup that runs when the protected work exits, including through a return or exception. If an ordinary answer arrives after five seconds, the timer can be cleared long before the deadline. If the timer already fired, clearing it cannot undo the earlier abort.

Follow the exact method name. This example concerns generate. The separate generateStream method at lines 332–344 has different signal handling. A setting found in one method does not automatically apply to every request in the project.

## Stop a reader that has become stale

The browser chat has a second decision at AI_UI/src/context/chat-context.tsx lines 460–467.

```tsx
        while (true) {

          if (isCanceledRef.current || currentRequestIdRef.current !== requestId) {
            reader.cancel();
            break;
          }

          const { done, value } = await reader.read();
```

The loop starts with a condition that always passes. Its body has separate ways to finish. The blank lines visually separate the checks. The first dot expression reads the current cancellation flag. The two bars mean OR. The second dot expression reads the latest request identifier. The inequality test compares it with the identifier for this particular run.

If either condition passes, the code calls cancel on the reader. Break leaves the loop. The closing brace finishes the conditional. Otherwise the next instruction awaits a read and unpacks done and value. The loop continues beyond the excerpt.

Imagine request A is still reading when request B becomes current. A reaches the check with its own identifier A and the current identifier B. The inequality is true, so A requests cancellation and stops looping. This is a way to prevent old work from continuing into a newer conversation.

The check occurs before the read. If the flag changes while the code is waiting, this particular check cannot see the change until execution reaches it again. To understand the exact timing of a stop, look for other checks and cancellation calls as well.

## Choose the lifetime of a draft

The Map in the practice example disappears when the program ends. Browser storage can survive a page reload. Two common stores expose similar operations.

| Store | Typical lifetime and scope |
|---|---|
| localStorage | Persists across visits for a given origin until removed or cleared |
| sessionStorage | Belongs to an origin within a particular tab's page session and usually survives reloads in that tab |

A browser can restrict storage, clear it or refuse a write. A page on another port has a different origin. An entry saved at localhost on 5173 may be unavailable to the workspace on 3001. A key is only meaningful inside the store being consulted.

Both browser stores work with text. SetItem writes a string under a key. GetItem returns the string or null when the key is absent. RemoveItem deletes an entry. These are synchronous operations, so a large amount of work can occupy the page's main thread.

The landing page's home.tsx lines 39–40 reads a setting from both stores and compares each with the string true. The same name can hold different values in the two stores. A stored preference or indicator can help the page decide what to display. An identity check at a trusted service is a separate decision.

## Follow the cached conversation

A **cache** keeps a copy for later reuse. In AI_UI/src/lib/storage.ts lines 349–351 the key includes a user prefix and conversation identifier. The save operation starts at 355 and checks whether it is running on the server. The relevant browser work is at lines 359–365.

```ts
    const cacheKey = getConversationCacheKey(conversationId);
    const cacheData = {
      conversationId,
      messages,
      timestamp: Date.now()
    };
    localStorage.setItem(cacheKey, JSON.stringify(cacheData));
```

The first line calls the key helper. The next opens an object. ConversationId and messages are shorthand for properties with those names and values. The timestamp property takes the number returned by Date.now, the current time measured in milliseconds from a standard starting instant. The brace closes the object. The last line serializes the object to text and stores it under the selected key.

Imagine a prefix learner and conversation identifier 7. The helper would give `learner_msg_cache_7`. The actual prefix comes from another operation. The stored text now describes the identifier, messages and timestamp.

The loader at lines 377–395 retrieves the same key. Missing text gives null. Otherwise the loader parses the JSON and compares its conversationId with the requested id. If they differ, it removes the entry and returns null. A matching entry can supply the messages or an empty list. A caught failure also returns null. The timestamp is stored but this particular loader has no age check. A timestamp alone cannot establish that an entry has expired.

## Practice

1. Guided. Insert clearTimeout after the practice script's listener registration. Predict the signal, stored key and printed output.
2. Independent. Calculate the ordinary and thinking deadlines in seconds. If an ordinary result arrives at 12 seconds, which cleanup keeps the unused timer from firing?
3. Debug. An old request has no cancellation flag, but the current identifier has changed. Which check stops it and when can that check run?
4. Revision. A cached conversation has a matching key but a different identifier inside its JSON. Trace the loader's decision. Explain why the stored timestamp is irrelevant to this branch.

**Takeaway.** Track the timer, the signal, the active reader and the stored value separately. They have different lifetimes and different ways to end.

[Answers](#a01.17) · [Next, assembling the chat](#c01.18)


<a id="c01.18"></a>

# 01.18 · Assemble the plain browser chat

The draft page in [01.14](#c01.14) added a question to a list. Now give it a reply, a Stop button and a way to start the next turn. You will build a complete local chat with plain HTML, CSS and JavaScript, then follow the corresponding paths in ENGGBOT.

The practice chat has a fixed simulated reply. It runs in one file without a server or account. Its purpose is to make the timing and ownership of each visible change easy to inspect.

## Start with a conversation on paper

Draw an empty list, a question field, two buttons and a status line. Write Ready below them. When you send a question, draw two new rows. The first contains your question. The second is the place where the reply will grow. Put a timer card next to the second row.

When the timer fires, add the first piece of text. Replace the timer card with another. If you press Stop before the next timer fires, remove that card. Leave the partial reply on the page.

A **state transition** is a change from one situation to another in response to an event. In this exercise a single variable named active holds either null or the identifier of the next timer. Null means the program can accept a fresh submission.

    Ready ── valid submission ──→ Replying
      ↑                              │
      │                        first piece → Replying
      │                              │
      └──── final piece ──────────────┤
                                     └── Stop → Stopped
                                                   │
                         new submission ───────────┘ → Replying

Read the arrows as events and the words as visible status labels. Ready and Stopped both allow a fresh submission. A blank submission leaves the current situation alone. The drawing models examples/chat.html 47–83 and the separate generating and stopping paths in AI_UI/src/context/chat-context.tsx 271–284 and 477–492.

## Build the interface

Save the following three consecutive blocks together in one plain text file named chat.html inside a practice directory. You can also open the complete [chat.html](#chat) example directly from the book. Use the book's examples directory to distinguish this file from the project's separate redirect document with the same filename.

The first block gives the page its structure and appearance.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Practice chat</title>
  <style>
    body { font: 1rem/1.5 system-ui, sans-serif; color: #18324a; }
    main { max-width: 40rem; margin: 2rem auto; padding: 1rem; }
    ol { padding-left: 1.5rem; overflow-wrap: anywhere; }
    .actions { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    input { flex: 1; min-width: 8rem; }
    button, input { font: inherit; padding: 0.5rem; }
  </style>
</head>
<body>
  <main>
    <h1>Practice chat</h1>
    <p>Replies are simulated. Reloading clears this conversation.</p>
    <ol id="history" aria-live="polite"></ol>
    <form id="composer">
      <label for="draft">Your question</label>
      <div class="actions">
        <input id="draft" required>
        <button id="send" type="submit">Send</button>
        <button id="stop" type="button" disabled>Stop</button>
      </div>
    </form>
    <p id="status" role="status">Ready</p>
  </main>
  <script>
```

Walk through the first 31 lines.

- Lines 1–7 declare the document, English language, encoding, viewport, tab title and start of the styles. The viewport setting lets the layout respond to narrow device widths.
- Line 8 uses the font shorthand. The slash separates the size from a line height of one and a half times that size. The family list asks for the system interface font with a generic fallback. The final declaration sets dark text.
- Line 9 limits the content width. Two rem above and below provide breathing room. Automatic side margins centre the region when there is spare width. Padding separates content from the edges.
- Line 10 gives the ordered list room for its numbers. Overflow-wrap allows a long unbroken string to break across lines when necessary.
- Line 11 makes the controls a flexible row with a gap and permission to wrap. Line 12 lets the input grow and sets a minimum width.
- Line 13 gives buttons and the input the surrounding font and padding. The comma selects both element types.
- Lines 14–19 close the styles and head, open the content and give the user a heading and an explanation.
- Line 20 gives the history a name. The aria-live setting asks assistive software to announce changes politely, at a suitable opportunity. The list begins empty.
- Lines 21–24 identify the form, associate the label with the input and group the controls. Required asks the browser to check for a value.
- Line 25 makes Send submit the form. Line 26 gives Stop its own button action and disables it initially. These separate types let the user stop without starting a second request.
- Lines 27–29 finish the controls and form, then provide a status region with the initial message Ready. The status role gives assistive software information about the region's purpose.
- Lines 30–31 close main and begin the script after the elements exist.

## Connect the controls to the document

Continue with the next block inside the script.

```js
    const form = document.getElementById("composer");
    const draft = document.getElementById("draft");
    const historyList = document.getElementById("history");
    const send = document.getElementById("send");
    const stop = document.getElementById("stop");
    const status = document.getElementById("status");
    let active = null;

    function addLine(text) {
      const item = document.createElement("li");
      item.textContent = text;
      historyList.appendChild(item);
      return item;
    }

    function finish(message) {
      active = null;
      send.disabled = false;
      stop.disabled = true;
      status.textContent = message;
      draft.focus();
    }

```

Lines 32–37 look up the six named elements. Each quoted identifier matches one in the first block. The constants keep references to those objects. Line 38 creates a changing binding. No timer is active at startup.

Lines 40–45 define addLine. It receives text, creates a list item, fills the item and appends it to the history. Returning the element gives the caller a way to update that same row later. The closing brace ends the function.

Lines 47–53 define finish. The message parameter carries the next status. Set active to null, enable Send, disable Stop and replace the status text. The focus call moves keyboard input back to the draft. Both successful completion and stopping can use this one rule.

## Schedule a reply

Finish the file with the last block.

```html
    form.addEventListener("submit", event => {
      event.preventDefault();
      const text = draft.value.trim();
      if (!text || active !== null) return;
      addLine("You: " + text);
      draft.value = "";
      const reply = addLine("Practice: ");
      send.disabled = true;
      stop.disabled = false;
      status.textContent = "Replying";
      const pieces = ["I read ", "your question."];
      let index = 0;
      function deliver() {
        reply.textContent += pieces[index];
        index++;
        if (index < pieces.length) {
          active = setTimeout(deliver, 700);
        } else {
          finish("Ready");
        }
      }
      active = setTimeout(deliver, 700);
    });

    stop.addEventListener("click", () => {
      if (active === null) return;
      clearTimeout(active);
      finish("Stopped");
    });
  </script>
</body>
</html>
```

Read lines 55–77 in groups.

1. Register a function for the form's submit event. The arrow receives the event object. PreventDefault asks the browser to skip ordinary form navigation. This leaves the current document available for the new rows.
2. Read and trim the current input. If it is empty or active holds a timer, return immediately. The strict inequality checks whether the active value differs from null.
3. Add a row with the prefix You and the question. Clear the input. Add a second row with a prefix and keep the returned element under reply.
4. Disable Send, enable Stop and display Replying. The button properties change the controls themselves.
5. Create two pieces of text. The first ends with a space. The array indexes are zero and one. Index starts at zero.
6. Define deliver inside this particular submission. It can still reach reply, pieces and index when called later. This is the closure from 01.11.
7. Append the piece at the current position to the reply's existing text. The plus and equals signs together store the result back. Increase index by one.
8. If more pieces remain, register another timer and replace active with its identifier. Otherwise call finish with Ready. The closing braces end the alternative and the inner function.
9. The timer on line 76 starts the first delivery. The one on line 71 schedules later deliveries. Both use a delay of 700 milliseconds. The closing brace and parenthesis on line 77 complete the registration of the form listener.

Lines 79–83 register the Stop listener. Its empty parentheses indicate that it needs no event details. If no timer is active, return. Otherwise cancel the pending timer and finish with Stopped. The three closing tags end the script, body and HTML.

## Check the result

Open the file in a browser and try the following cases. The time values describe a quiet browser with prompt timer scheduling. Write the expected result before each test.

| Action | Expected visible result |
|---|---|
| Open the page | Empty history, Ready, Send available, Stop disabled |
| Submit spaces | No new row |
| Send What is RAM? | Two rows, empty input, Replying |
| Wait about 700 milliseconds | Reply reads Practice: I read |
| Wait another 700 milliseconds | Reply reads Practice: I read your question. Status returns to Ready |
| Send again and stop after the first piece | Partial reply stays and status changes to Stopped |
| Send a new question | Two more rows appear and the new reply can finish |

The code's simulated test uses a controlled clock to check blank input, duplicate submissions, cancellation before and after a piece, restarting, literal text and final focus. It tests the handler logic. The table gives the expected browser experience for you to inspect.

A user can type a new draft while the first reply is arriving. Send stays disabled and the submission guard prevents another reply from starting. Finishing gives focus back to the input without erasing that new draft.

## Match the practice actions to ENGGBOT

The actual chat makes several decisions that the short exercise omits. In AI_UI/src/components/ui/chat-input.tsx line 119, Enter without Shift starts submission. The send button at 717 also names handleSend. At lines 88–107 the handler accepts nonempty trimmed text or an attachment, checks several disabled and recording conditions, then calls the supplied operation.

```tsx
      onSend(message, attachments, replyToMessage?.id);
```

The parentheses contain three arguments. The comma separates each pair. Optional chaining reads the id when a reply target exists and supplies undefined if it is absent. The input then clears the draft, attachments and reply target. The practice page sends a single trimmed string. The real handler passes the original message value.

In AI_UI/src/components/chat-interface.tsx 333–346 the parent supplies the operation. Read line 334.

```tsx
                onSend={handleSendMessage}
```

The braces supply a function value. This connects the name onSend in the input to handleSendMessage in the surrounding interface. Without web search, line 229 forwards the content, files and reply identifier to sendMessage. The web-search branch can add context first.

The chat context creates a user object and then a separate reply object. Read AI_UI/src/context/chat-context.tsx 360–367.

```tsx
      const aiMessageId = crypto.randomUUID();
      const aiMessage: ExtendedChatMessage = {
        id: aiMessageId,
        content: "",
        isUser: false,
        timestamp: aiTimestamp,
        isStreaming: true
      };
```

The first line asks the browser for a new identifier. The next declares a message with an expected TypeScript shape. The opening brace begins the properties. The id receives the generated value. The content begins empty. The Boolean isUser marks the other speaker. The timestamp receives the earlier calculated time. The last Boolean marks the reply as in progress. Commas separate fields. The closing brace and semicolon finish the declaration.

Lines 370–371 add the placeholder to the list. The request at 375 begins the stream from 01.16. The update at 445–449 matches the reply by identifier. The practice chat keeps a direct reference to one list item. ENGGBOT locates its reply in the current message collection. Its stopping operation at 271–283 marks cancellation, changes the loading state and ends the streaming flag. On ordinary completion, lines 477–492 can also save the conversation when private mode is off.

## Practice

1. Guided. Trace a question from the submit event through the first delivery. Write active, index, status and reply text just before the next timer fires.
2. Independent. Add a third piece to the response. Adjust the existing punctuation and predict the number of timer callbacks needed.
3. Debug. A developer removes the assignment on line 71 but leaves the first timer. What happens after the first piece? Explain why Send stays disabled.
4. Revision. Describe the difference between updating a reply through a direct DOM reference and locating it by identifier in a message array. Use the two examples to explain why both work.

**Takeaway.** A working chat needs an input decision, a place for each turn, a way to deliver pieces and an explicit end to the work. You can now trace those pieces before studying the framework that coordinates ENGGBOT's interface.

[Answers](#a01.18) · [Volume 1 assessment](#assessment-01) · [Volume 2](#c02.01)


<a id="c02.01"></a>

# 02.01 · From values to inferred types

In [01.07](#c01.07) you saw that adding one to the text `"2"` produces the text 21. Suppose a message counter should show three. The mistake might live in a file you wrote last month. Could a tool point out the troublesome assignment before you open the page?

You will compare JavaScript's runtime behaviour with TypeScript's checks, predict the type of a name from its initial value and test an explicit annotation in a small program.

## Find the moment a mistake becomes visible

Write the following on paper.

```js
let count = 1;
count = "2";
console.log(count + 1);
```

The first line associates count with a number. The second replaces its value with a string. The last line reads the string and joins the digit one to it. JavaScript prints 21. It has followed the rules of the language even though the result is wrong for a counter.

JavaScript uses **dynamic typing**. Values have types at runtime, and an ordinary variable can hold values of different types at different times. An operation such as plus can decide how to behave using the values it receives. That flexibility is useful when reading different kinds of data. It also means a reader may need to follow many possible assignments to know what will happen.

Imagine checking a shopping list at a counter. The assistant can notice that you handed over a word when a quantity was expected. A second assistant can examine the written instructions before the shop opens and point out that the quantity column will receive a word. That earlier check depends on the information available in the instructions.

**Static type checking** examines a program before execution. It asks whether the values a piece of code might use fit the operations or destinations that expect them. TypeScript adds a type system to JavaScript. It lets authors express expectations and gives tools a way to check them. A type checker can catch many mismatches while leaving questions about real user input and actual execution open.

## Let the checker infer a type

TypeScript can read the first line and infer that count is intended to hold numbers. **Type inference** is the process of deriving a type from information already present in the program.

```ts
let count = 1;
count = 2;
```

The word let allows a new assignment. The checker sees a numeric starting value and infers the type number for this variable. The new number is compatible with that expectation. The assignment passes.

Change the second line to `count = "2";`. The quotation marks now produce a string. The checker compares string with the expected number and reports an error. The JavaScript runtime still has its own behaviour if such code reaches it.

A **type annotation** states an expectation explicitly.

```ts
let count: number = 1;
```

Read “declare count as a number and initialize it to one.” The colon separates the name from the type. The equals sign still introduces the initial value. The semicolon ends the statement. This time the programmer supplied the expectation directly. The annotation can make a decision visible to the next reader even when the checker could have inferred it.

The two situations have the same expected type here. When the initial value gives too little information, a deliberate annotation can also guide the checker. For example, an empty array of questions needs a way to describe the items that will arrive later.

## Test a successful program

The book contains [inference.ts](#inference). The extension ts identifies TypeScript source. The example uses the installed TypeScript 5.6.3 checker and a book-only helper. Predict the output and then run `node tools/type-test.cjs inference` from the book directory. The helper checks the file, translates its TypeScript syntax into JavaScript in memory and runs only that example.

```ts
let count = 1;
const label = "Questions";
let draft: string = "First";
count = count + 1;
draft = "Second";
console.log(label, count, draft);
```

1. Let gives count the initial number one. The checker infers number.
2. Const gives label the text Questions. For this simple constant, TypeScript can retain the exact string as a **literal type**, a type representing a particular value. The name cannot be reassigned.
3. The colon supplies an explicit type for draft. The quoted initial value satisfies string.
4. Read count, add one and assign the result. Both operands are numbers, so the result fits the inferred type.
5. Replace the draft with another string. The annotation permits different text values.
6. The dot selects log. The parentheses supply the three current values, separated by commas. The print is a runtime operation.

The observed output was

```text
Questions 2 Second
```

| Name | Checker's expectation | Value at the print |
|---|---|---|
| count | number | 2 |
| label | the literal Questions | Questions |
| draft | string | Second |

The table separates the permitted type of a name from its current contents. A current value of 2 fits number. It would also fit a more restrictive expectation that allowed only 2. In the next lessons you will learn to express such choices.

## Read a diagnostic

The second file, [type-error.ts](#type-error), deliberately contains the counter mistake from the beginning.

```ts
let count = 1;
count = "2";
console.log(count + 1);
```

The three lines are identical to the JavaScript example. The first gives the checker an initial type. The second supplies the incompatible assignment. The third would join text and a digit if the script ran as JavaScript.

From the book directory, run the following check on this one educational file.

```text
node ../node_modules/typescript/lib/tsc.js --noEmit --strict --skipLibCheck --target ES2020 --module commonjs examples/type-error.ts
```

Node runs the installed TypeScript compiler's command-line program. The two dots climb from the book directory to the project. The option noEmit asks for checking without writing generated JavaScript. Strict enables a group of stronger checks. SkipLibCheck skips checking the contents of library declaration files. Target selects a JavaScript language level and module selects a module format. The final argument supplies the example file directly. Each option begins with two dashes.

The observed diagnostic was

```text
examples/type-error.ts(2,1): error TS2322: Type 'string' is not assignable to type 'number'.
```

Read the file name first. The parentheses locate line two, column one. TS2322 identifies the kind of diagnostic. The message names the supplied type and the expected type. The command reports failure because the example deliberately violates the expectation.

    Source line 1 → infer number ─┐
                                  ├→ compare → report mismatch at line 2
    Source line 2 → read string ──┘

Read both branches into the comparison. The drawing models the diagnostic for examples/type-error.ts and the type expectations in AI_UI/src/context/chat-context.tsx 65–68. A checker can point to the first visible mismatch even when the surprising output would appear later.

Try replacing the quoted digit with the number 2 in a practice copy. The check should pass. The printed calculation would give three. An alternative would be to convert text to a number deliberately. In JavaScript, `Number("2")` produces the number 2. A conversion can also produce NaN for unsuitable text. A number type alone does not guarantee a meaningful count.

## Find the same pattern in ENGGBOT

In client/src/contexts/ThemeProvider.tsx line 44 the theme operation calculates a next value.

```tsx
    const nextTheme = theme === 'light' ? 'dark' : 'light';
```

Read the condition as an exact comparison with light. The question mark introduces the choice dark when the comparison passes. The colon introduces light otherwise. The name nextTheme receives the result. Both alternatives are literal strings. The checker can infer the two possible values from this expression. The project uses them at lines 59 and 65 when it asks to update the theme.

At line 3, the file gives that pair a name.

```tsx
type Theme = 'dark' | 'light';
```

The word type introduces a name for a type. The equals sign defines it. The single vertical bar separates alternatives. Read “Theme can be the exact text dark or the exact text light.” There is no new runtime variable called Theme. The name describes allowed values to the checker.

The expression `const nextTheme = "blue";` could describe a valid JavaScript string. The problem appears when code tries to supply that value to an operation that expects Theme. The checker can compare the inferred literal with the allowed alternatives. In 02.03 you will learn how these alternatives combine.

Now look at AI_UI/src/context/chat-context.tsx 65–68.

```tsx
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [thinkingMode, setThinkingMode] = useState(true);
  const [webSearchMode, setWebSearchMode] = useState(false);
```

Read each line as a request for a current value and a way to update it. The square brackets unpack two entries from the result of useState. The parentheses supply the initial value. The checker can infer a Boolean state from the initial true or false. The update operation can accept the other Boolean value too. Line 328 asks to set isLoading to true. The first line's false describes the initial state.

Notice the contrast with the explicit type at line 64 for an empty message list. The list begins without any sample message. The author supplies the expected item shape. That is where our next chapter begins.

## Practice

1. Guided. In the successful example, change line 5 to `draft = 17;`. Predict the diagnostic's supplied and expected types.
2. Independent. Write a declaration for a Boolean named ready, initialized to false. Give it an explicit annotation and write a valid later assignment.
3. Debug. A checker accepts a variable of type number when it holds a negative count. Explain why that can happen. Name one additional check you could write.
4. Revision. Compare a JavaScript runtime that prints 21 with a TypeScript diagnostic on line two. Which information does each one report?

**Takeaway.** A value has a runtime type. The checker also tracks expectations before execution. Read the initial value, any annotation and the later assignment together.

[Answers](#a02.01) · [Next, contracts for structured data](#c02.02)


<a id="c02.02"></a>

# 02.02 · Contracts for structured data

In [02.01](#c02.01) you asked the checker to keep a count numeric. Now a single message has a text, an identifier, a speaker and a timestamp. How can you describe all four requirements once, then ask the checker to apply them to every message?

You will write an interface, name an object type with an alias and trace how the chat context describes a list whose first value is empty.

## Describe what a reader needs

Imagine that you ask a colleague to bring you a message card. You will need to read the question and identify the card later. Write two required fields on a blank form. One field is id and the other is text. Any card that supplies those fields with the right kinds of values can serve your purpose.

An **object type** describes the properties a value must supply and the types of their values. An **interface** gives such a description a name. A **type alias** also gives a type a name and can describe other kinds of types as well. Think of these descriptions as contracts between the code supplying a value and the code using it. The paper form analogy misses that the checker works from source and can accept a value with additional properties.

```ts
interface Note {
  id: string;
  text: string;
}
```

Read “define the shape Note.” The opening brace begins the property list. Each colon separates a property name from the type it must have. The semicolons separate the members. The closing brace ends the description. There are no values here. The compiler can check an object against the description without creating any object named Note.

Write the same requirement with an alias.

```ts
type NoteShape = { id: string; text: string };
```

The word type introduces the alias. The equals sign defines what the name stands for. The braces contain the same two member descriptions. The final semicolon ends the declaration. Both forms can describe the same object shape. An interface can also participate in declaration merging, where compatible declarations with the same name in the same scope contribute members. A type alias cannot be reopened in that way.

## Test the shape rather than the spelling

Consider three cards supplied by another part of a program.

| Card | Required fields present? | Fits Note? |
|---|---|---|
| `{ id: "a", text: "RAM" }` | Both strings | Yes |
| `{ id: 1, text: "RAM" }` | Identifier is a number | No |
| `{ id: "b" }` | Text missing | No |

TypeScript commonly uses **structural typing**. Compatibility depends on the available structure. A value can satisfy an interface even if its author never used the interface's name. A card with an extra pinned field can also supply the two required fields.

There is a useful wrinkle. When you write a fresh object literal directly where a Note is expected, TypeScript can check for extra properties. It may flag a misspelled property as an excess property. If you first store a richer object under a name and then pass that value to code needing only the smaller shape, the required fields can be enough. This is one reason two seemingly similar assignments can produce different diagnostics.

## Build a notebook

A notebook needs a title and a list of notes. The expression `Note[]` means an array of Note values. The square brackets after a type name describe the collection. In a value expression, brackets can instead create an array or select an entry. Read their position before deciding which job they do.

The complete [contracts.ts](#contracts) example uses both an interface and an alias. Predict the two output lines. From the book directory run `node tools/type-test.cjs contracts` to check and run it in memory.

```ts
interface Note {
  id: string;
  text: string;
}
type Notebook = { title: string; notes: Note[] };
function show(book: Notebook): string {
  return book.title + ": " + book.notes.map(n => n.text).join(" / ");
}
const first = { id: "a", text: "RAM", pinned: true };
const book: Notebook = { title: "Study", notes: [first] };
book.notes.push({ id: "b", text: "Storage" });
console.log(show(book));
console.log(first.pinned, book.notes.length);
```

1. Lines 1–4 define Note. Both id and text are required strings.
2. Line 5 defines Notebook. The title is a string. Notes is an array of values satisfying Note. The braces describe the type and the semicolons separate its members.
3. Line 6 defines show. The annotation after book tells the checker what the caller must supply. The colon after the closing parenthesis gives the expected return type.
4. Line 7 takes the title, adds a colon and a space, then joins the note texts. Read the map call as “for each note n, return its text.” The arrow introduces the callback. Join uses a slash with spaces as a separator. The plus signs join the resulting strings.
5. Line 8 closes the function body.
6. Line 9 creates a concrete object. Its inferred shape includes pinned as well as the two required fields.
7. Line 10 constructs a notebook. The annotation asks for a shape check. The array contains the original first object, which satisfies Note.
8. Line 11 calls push on the notes array. The new object has both required properties, so the checker accepts it. Push increases the array length.
9. Line 12 calls show and prints the returned string.
10. Line 13 prints the Boolean stored in the first object and the number of entries in the notebook.

The observed result was

```text
Study: RAM / Storage
true 2
```

    book → title "Study"
         → notes[0] ──┐
    first ────────────┴→ id "a", text "RAM", pinned true
    book → notes[1] ───→ id "b", text "Storage"

The arrows indicate actual object references in examples/contracts.ts 9–13. The first note still has its pinned field. The type of `book.notes[0]` in this example gives the checker only the Note properties. The connection to the original object remains. This is the same distinction you met in 01.10 between a reference and a copy. It prepares you for the message list described in AI_UI/src/context/chat-context.tsx 30–31.

Try replacing the last print's first argument with `book.notes[0].pinned` in a practice copy. The checker reports that pinned is absent from the Note description. The original first variable has a richer inferred type. The annotation did not remove the property from memory. It limited which facts a reader of that collection can rely on.

## Read the chat contract

In AI_UI/src/context/chat-context.tsx lines 15–20, the base message description reads

```tsx
export interface ChatMessageBase {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
}
```

Export makes the description available to other modules. The opening brace begins the list of required members. Id identifies a message and content holds its text. IsUser is a Boolean indicating whether the message belongs to the user. Timestamp is a string. The closing brace ends the interface.

Imagine these two possible values.

```js
const first = { id: "m1", content: "Hi", isUser: true, timestamp: "today" };
const second = { id: "m2", content: "Hi", isUser: "true", timestamp: "today" };
```

Both have the required names. The first satisfies the basic types. The second uses the string true where the interface expects a Boolean. Notice that the timestamp rule accepts the word today as a string. The interface alone gives no guarantee that the timestamp is formatted as a real date. A reader that needs a valid date must check more than the type.

A separate description at lines 7–12 identifies the fields of an attachment.

```tsx
export interface Attachment {
  id: string;
  name: string;
  type: string;
  url: string;
}
```

The opening and closing lines delimit the interface. Each of its four fields is a string. The property called type belongs to an attachment. It is an ordinary field name here. The field called url describes the address as text. The checker can detect a number in either place, but it cannot confirm that the address points to a useful resource.

## Follow the description into the application

Read lines 22–28.

```tsx
export interface ExtendedChatMessage extends ChatMessageBase {
  isUser: boolean;
  attachments?: Attachment[];
  replyToId?: string;
  metadata?: Record<string, any>;
  isStreaming?: boolean;
}
```

The word extends brings the base requirements into the new interface. The repeated isUser description agrees with the inherited Boolean requirement. The question marks mark optional properties. The attachment field, when supplied as an array, describes items with the Attachment shape. The reply identifier is text. The metadata field uses a named type that associates string keys with values of a permissive type called any. We will examine this choice in 02.03 and 02.06. The final optional flag describes whether the message is streaming.

Read the opening of the context description at lines 30–31.

```tsx
interface ChatContextType {
  messages: ExtendedChatMessage[];
```

The first line opens a larger description of the chat interface. The second requires an array of extended messages. In the same file, line 64 gives the state operation an explicit type.

```tsx
  const [messages, setMessages] = useState<ExtendedChatMessage[]>([]);
```

The square brackets on the left unpack the current collection and its update operation. The angle brackets after useState supply the type to use for this call. The square brackets inside them say “array of extended messages.” The empty brackets inside the parentheses are the starting value. At startup there are zero messages. The checker still has a description for every message that may be added.

Compare the real user message at lines 307–314. It supplies an id, display content, the Boolean true, a timestamp and optional attachment and reply information. The reply from 01.18 supplies false and a streaming flag. Both can fit the same list because they share the required base fields.

## Practice

1. Guided. Give the practice notebook a third note with id c and text Arrays. Predict the output and the new length.
2. Independent. Write an interface named Prompt with a string question and a Boolean answered. Write a type alias for an array of those prompts and give it an empty starting value.
3. Debug. A message includes every required field but sets isUser to the text true. Identify the incompatible field and give a suitable replacement.
4. Revision. Explain why a note with an extra field can be supplied through first, yet a reader using the Note description cannot assume that field exists.

**Takeaway.** A type describes what a reader can rely on. Check the required fields, their values and the shape of each nested collection.

[Answers](#a02.02) · [Next, combining and reusing types](#c02.03)


<a id="c02.03"></a>

# 02.03 · Unions, intersections and generic types

In [02.02](#c02.02) each note needed an identifier and text. Now suppose a note can appear on either side of the page, and some notes are pinned. You want to select the first note without losing information about its side. How can one rule serve notes, numbers and other collections while preserving the type of the result?

You will combine types, write a reusable function and trace the same choices in the theme and notification code.

## Choose between possibilities

Draw two circles. Write left in the first and right in the second. A valid side must belong to one of the circles. Write this rule in TypeScript.

```ts
type Side = "left" | "right";
```

The double quotes surround literal values. The single vertical bar means “either of these alternatives.” This is a **union type**. A value fits a union when it fits at least one of its alternatives. You can also combine broader types, such as `string | number`, to permit either kind.

Read the bar in its context. In a type description the single bar combines possibilities. In an expression the two bars from 01.08 choose a value at runtime. The two operations happen at different stages.

Now imagine one sheet describing a note and another sheet describing its placement. A complete card must satisfy both sheets.

```ts
type Placed = Note & { side: Side };
```

The ampersand forms an **intersection type**. The result must meet both sets of requirements. Given the Note from 02.02, a Placed value must have id, text and a permitted side. The ampersand does not combine two actual objects. It combines requirements.

If both descriptions demand the same property with incompatible types, the result can become impossible to satisfy. For example, `{ id: string } & { id: number }` expects an id that is both a string and a number. There is no ordinary value that meets that requirement.

## Allow a missing property

A question mark after a property name marks it as optional. The declaration `pinned?: boolean` allows a note to omit pinned. Reading that property can produce undefined. It can also produce false or true. Write the three possibilities beside the card before choosing how to display them.

A useful fallback is `note.pinned ?? false`. The two question marks mean “use the right side when the left is null or undefined.” This is called **nullish coalescing**. It keeps false, zero and empty text when those are actual values. The two bars from 01.08 also fall back for those values. Try comparing `0 ?? 9` with `0 || 9`. The first gives zero. The second gives nine.

## Keep the input type connected to the output

Write a function to pick the first entry of a list. If the list has numbers, you want the result described as a number or missing. If it has notes, you want the result described as a note or missing.

A **generic** is a definition that takes one or more type parameters. Think of a form with a blank for the kind of item. You fill in the blank each time the form is used. The checker can often infer the type from the argument. The type choice guides checking. It does not add a new argument to the JavaScript call.

Here is the complete [choices.ts](#choices) example. Predict its output, then run `node tools/type-test.cjs choices` from the book directory.

```ts
type Side = "left" | "right";
type Note = { id: string; text: string };
type Placed = Note & { side: Side; pinned?: boolean };
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const notes: Placed[] = [{ id: "a", text: "RAM", side: "left" }];
const note = first(notes);
if (note) {
  console.log(note.text, note.side, note.pinned ?? false);
}
const names: Record<Side, string> = { left: "Start", right: "End" };
console.log(names.left, first<number>([]));
```

1. The first line names the two permitted sides.
2. The second names a shape containing an identifier and text. Both are strings.
3. The third combines that shape with a required side and an optional Boolean.
4. The angle brackets after first introduce the type parameter T. Inside the parentheses, items is an array whose entries have type T. After the closing parenthesis, the return type permits T or undefined. The brace begins the function body.
5. Return reads the first entry at index zero. An empty array gives undefined.
6. The closing brace ends the function.
7. The annotation on notes requires an array of Placed values. The array contains one object. Its side is left and it omits pinned.
8. The call supplies the array. The checker infers T as Placed. The result can be a Placed value or undefined.
9. The condition asks whether note has a value. For this particular pair of alternatives, a successful test establishes that the note object is present.
10. The print reads the text and side. The missing pinned field selects the fallback false.
11. The closing brace ends the conditional.
12. Record describes a mapping from keys to values. The first type argument supplies the permitted keys. The second supplies the type of each value. The comma separates the two arguments. Here the object must have a string value for both left and right.
13. The last print reads the left value and calls first with the type argument number. The empty brackets inside the parentheses supply an empty array. The returned value is undefined.

The observed output was

```text
RAM left false
Start undefined
```

    Placed[]  → first with T = Placed → Placed or undefined
    number[]  → first with T = number → number or undefined
                      │
                      └→ same runtime operation, read position zero

Read each row as a separate call. The arrows connect input types to the possible result types. The last arrow identifies the shared operation in examples/choices.ts 4–6. The same pattern of supplying types to a reusable definition appears in client/src/lib/theme-animations.ts 26.

Try changing the last call to `first<number>(["one"])`. The checker can report that the string does not satisfy the selected type. Change the array to `[1, 2]` and the first number is available. The runtime still reads position zero for both kinds of array.

## Read a complete mapping in the theme code

In client/src/lib/theme-animations.ts lines 11–12 the author names two types.

```ts
export type TransitionVariant = "circle";
export type StartPosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";
```

The export keyword makes the descriptions available to other modules. The first permits one literal string. The second permits four alternatives separated by vertical bars. The hyphens are part of the quoted text. Each semicolon ends a declaration.

An interface called PositionConfig at lines 14–24 requires two numeric coordinates, two strings for styling positions and a keyframe name. Now read the start of the mapping at lines 26–33.

```ts
const POSITION_MAP: Record<StartPosition, PositionConfig> = {
  "top-right": {
    cx: 40,
    cy: 0,
    maskPosition: "top right",
    transformOrigin: "top right",
    keyframeName: "scale-top-right",
  },
```

The annotation after the name calls for a Record. The angle brackets give the four allowed key names and the shape required under each key. The equals sign supplies the actual object. Its first key is top-right. The nested braces contain the five required properties. The numbers give coordinates. The two position strings use spaces for styling. The final string names the animation. The closing brace ends this entry and the comma introduces another. The remaining keys follow through line 55.

At line 63 the operation reads `POSITION_MAP[start]`. The square brackets use the value of start as the key. A permitted StartPosition gives a corresponding PositionConfig under the declared contract. If a programmer added a fifth position to the union but forgot its mapping, the checker could report a missing key. This is a concrete benefit of connecting a set of choices to a complete mapping.

## Derive smaller and more flexible shapes

A **utility type** creates a new description from an existing one. You can use this to describe a change, a summary or a value before the program supplies an identifier.

| Example | What the checker expects |
|---|---|
| `Partial<Note>` | Both id and text become optional |
| `Pick<Note, "text">` | Keep only the text requirement |
| `Omit<Note, "id">` | Leave id out of the resulting description |
| `Readonly<Note>` | Prevent assignments through this view of the two properties |
| `Record<Side, Note>` | Require a note under each of left and right |

These descriptions do not edit the actual objects. A readonly view can still refer to an object that changes through another reference. A partial description permits a missing field. It does not supply a default value for it.

The landing page's notification helper in client/src/hooks/use-toast.ts 11–16 uses an intersection.

```ts
type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}
```

Read “meet the imported ToastProps requirements and add the following fields.” The id is required. The title and description can contain values React can display. The dot in React.ReactNode selects a type name supplied by React. The optional action uses another imported type. The closing brace ends the additional requirements. The line endings here separate members.

A toast is a short notification. At line 41 the update action accepts `Partial<ToasterToast>`. A change can describe only the pieces it supplies. The helper for creating a notification starts with line 140.

```ts
type Toast = Omit<ToasterToast, "id">
```

The first type argument is the original shape. The second identifies the omitted member. The function at lines 142–143 generates the id itself. The author has expressed who is responsible for supplying that particular field.

## Practice

1. Guided. Replace the practice note's side with centre. Which declaration explains why the checker rejects that value?
2. Independent. Describe a type that requires both a text property and a numeric priority. Allow a flag named urgent to be omitted. Write one matching object.
3. Debug. The first function receives an empty list. Explain why the output type includes undefined. How could you safely use the result before reading its text?
4. Revision. A new theme position is added to the permitted alternatives. What else needs to change? Explain how Record helps find the missing work.

**Takeaway.** A union describes alternatives. An intersection combines requirements. A generic connects a reusable rule to the specific types supplied at each use.

[Answers](#a02.03) · [Next, checking unknown inputs](#c02.04)


<a id="c02.04"></a>

# 02.04 · Guarding unknown input

In [02.03](#c02.03) you gave a note two possible positions. Now imagine receiving a message from another program. It might describe a spoken word, a pause or something you cannot interpret. How can you decide which fields you can safely read?

You will check an unknown value, narrow a union by a shared field and examine how the speech interface selects the right update. You will also test whether a real project guard checks everything its name promises.

## Ask for evidence before using a value

Put three cards face down. One says “word, Hello.” Another says “pause, two seconds.” The last says “word, seven.” If you lift the last card and read seven as though it were text, your first decision was incomplete. You recognized a word card without checking what the card actually carried.

The type **unknown** describes a value whose usable shape has yet to be established. You can receive it and pass it along. Before using it as a specific kind of object you need evidence about its contents.

A **type guard** is a test that helps the checker determine a more specific type. **Narrowing** is the process of reducing the possibilities along a particular path through the code. A guard is like a person at a desk who checks a card before handing it to the next worker. The analogy has a limit. A programmer can write a guard whose stated promise is stronger than the checks it actually performs.

Begin with a plain type check.

```ts
function count(value: unknown): number {
  if (typeof value !== "string") return 0;
  return value.length;
}
```

The first line says the function accepts an unknown value and returns a number. The second line asks whether its type differs from string. If so, return zero and leave the function. In the third line the checker knows the earlier test must have failed. The value is now a string on this path, so reading length is allowed.

For the string Hello the answer is five. For null the first return gives zero. The checker can reason about the path because the early return removes the alternative. Merely printing an error message inside the condition would allow execution to continue with a value that may still be unsuitable.

## Build a union with a common label

A **discriminated union** groups alternatives that each carry a shared property with a distinct literal value. The common property is called the discriminant. Think of the word or pause label printed at the top of each card. It tells you which other fields to expect.

The [guards.ts](#guards) example checks the label and the corresponding data. Predict its four printed lines before running `node tools/type-test.cjs guards` from the book directory.

```ts
type Update =
  | { kind: "word"; text: string }
  | { kind: "pause"; seconds: number };

function isUpdate(value: unknown): value is Update {
  if (typeof value !== "object" || value === null) return false;
  if (!("kind" in value)) return false;
  if (value.kind === "word") {
    return "text" in value && typeof value.text === "string";
  }
  return value.kind === "pause" && "seconds" in value &&
    typeof value.seconds === "number" && Number.isFinite(value.seconds);
}

function describe(value: unknown): string {
  if (!isUpdate(value)) return "Invalid";
  if (value.kind === "word") return value.text;
  return "Pause: " + value.seconds;
}

console.log(describe({ kind: "word", text: "Hello" }));
console.log(describe({ kind: "pause", seconds: 2 }));
console.log(describe({ kind: "word", text: 7 }));
console.log(describe(null));
```

Read the three declarations separately.

1. Lines 1–3 define Update. The vertical bars mark alternatives. The word alternative requires a string called text. The pause alternative requires a number called seconds. The braces group the fields. The quoted values of kind identify the alternatives.
2. Line 5 declares isUpdate with an unknown input. The return annotation `value is Update` is a **type predicate**. It tells the checker that a true answer establishes Update for this parameter. The actual function returns a Boolean.
3. Line 6 rejects anything whose type is different from object and also rejects null. JavaScript's typeof reports object for null, which is why the second test matters. The two bars let either failure end the check.
4. Line 7 tests whether kind is present. The word in checks whether that property exists on the object or along its prototype chain. The parentheses group the question and the exclamation mark reverses the answer.
5. Lines 8–10 test the word case. The two ampersands require a text property and a string value. If the property is missing, the second check is skipped. The closing brace ends this branch.
6. Lines 11–12 handle the remaining possibility. The kind must equal pause, seconds must be present and the value must be a finite number. The closing brace on line 13 ends the guard.
7. Lines 15–19 define a second function. The first early return handles failed checks. On the remaining path the checker can treat value as Update. The word case returns its text directly. The only remaining alternative is pause, so the final line can read seconds and join it with the label.
8. Lines 21–24 make four calls and print the returned strings. The last call supplies null.

The observed output was

```text
Hello
Pause: 2
Invalid
Invalid
```

    unknown
       │
       ├─ guard fails → Invalid
       │
       └─ guard succeeds → Update
                            ├─ kind word  → text
                            └─ kind pause → seconds

Read the branches as the alternatives remaining after each check. This diagram traces examples/guards.ts 5–19 and previews the tagged choices in AI_UI/src/lib/tinyasr.ts 10–14.

Try passing a pause with the number negative one. The current guard accepts it because the value is finite. If a pause must be nonnegative, add that check to the rule. A contract about shape and a rule about meaning can require different tests.

## Read a real predicate critically

In client/src/pages/chat-dashboard.tsx lines 15–19, the dashboard describes its user data.

```tsx
interface UserData {
  name: string;
  email: string;
  avatar: string;
}
```

The interface requires three string properties. The field names describe their roles. The type alone says nothing about the validity of an email address or the availability of an image.

The guard at lines 70–75 reads

```tsx
  const isUserData = (data: any): data is UserData => {
    return data && typeof data === 'object' &&
      'name' in data &&
      'email' in data &&
      'avatar' in data;
  };
```

Read the first line as a constant name for an arrow function. The parameter data has type any, which allows the code to use it with few restrictions from the checker. The predicate promises UserData on a successful test. The arrow and opening brace begin the body.

The first part of the return expression tests whether data is truthy and has the object type. The ampersands then require the three named properties to be present. The closing brace ends the function. The semicolon finishes the declaration. Line 77 selects user or null using the result.

Try this invented object on paper.

```js
const sample = { name: 7, email: false, avatar: null };
```

The object passes the initial truthiness and object checks. All three properties exist. The predicate can therefore pass even though none of the values is a string. The checker trusts the predicate when narrowing. A reader who wants stronger evidence could test the values with typeof after checking their presence. The practice guard shows that approach.

This distinction matters when a later instruction assumes a string operation is available. The predicate tells the checker what to believe. The checks inside the predicate determine what the program actually established.

## Follow the speech event kind

TinyASR sends updates about recognized speech. In AI_UI/src/lib/tinyasr.ts lines 3–8, a word has a text field, numeric start and end fields and an optional join flag. Lines 10–14 describe four kinds of event.

```ts
export type TinyAsrEvent =
  | { type: "commit"; words: TinyAsrWord[] }
  | { type: "replace"; words: TinyAsrWord[] }
  | { type: "partial"; open: TinyAsrWord[]; tail: TinyAsrWord[] }
  | { type: "eou"; at: number; p: number };
```

The first line names and exports the union. Each vertical bar introduces an alternative. The property named type is the discriminant. Commit and replace each supply a words array. Partial supplies two arrays named open and tail. The end-of-utterance label eou has two numeric fields. The square brackets indicate arrays of the word shape. The semicolons separate properties and end the declaration.

An operation that receives an arbitrary TinyAsrEvent cannot assume every event has words. A test for commit narrows the type to the first alternative. The test makes the words field available to that branch.

In AI_UI/src/components/ui/chat-input.tsx lines 137–139 the receiving operation takes an array of these events and visits them in order. Read the branches at 140–154.

```tsx
      if (event.type === "commit") {
        committedWordsRef.current.push(...event.words);
        openWordsRef.current = [];
        tailWordsRef.current = [];
        changed = true;
      } else if (event.type === "replace") {
        committedWordsRef.current = [...event.words];
        openWordsRef.current = [];
        tailWordsRef.current = [];
        changed = true;
      } else if (event.type === "partial") {
        openWordsRef.current = event.open;
        tailWordsRef.current = event.tail;
        changed = true;
      }
```

The first comparison chooses commit. The dot before current reaches the collection kept by the interface. Push and spread add individual words to the committed list. The two empty arrays clear provisional words. The changed flag records the update.

The else if group tests replace only if the first test failed. It builds a new committed array from the supplied words, clears the two provisional lists and marks a change. The last condition selects partial. This time the event carries open and tail. The two assignments replace those provisional lists. The closing brace finishes the last branch.

Use three invented word cards. Start with committed Hello. A partial event supplies open world and an empty tail. The displayed text can become Hello world. A commit event supplying world then appends it and clears the provisional lists. The visible wording can stay the same while the internal state changes. A replace event with one word Welcome would replace the committed list.

The method has no branch here for eou. An eou event alone leaves changed false, so the early return at line 157 stops this particular update. If another event in the same batch changed the lists, the code can still format them at lines 159–163. The type makes all four cases visible. You must inspect the branches to learn which ones actually change the interface.

## Practice

1. Guided. Trace a pause card with seconds set to the text two. Identify the check that fails.
2. Independent. Extend the practice union with `{ kind: "end" }`. Which checks and return paths need to change before the reader can describe that event?
3. Debug. Give an object with the three dashboard property names that would pass the guard but fail the declared shape. Explain why.
4. Revision. Compare a partial speech event with a commit. Which fields can each supply, and which lists change?

**Takeaway.** Establish what a value can be before reading its fields. A guard narrows a possibility, and a discriminant selects the corresponding branch.

[Answers](#a02.04) · [Next, functions and declarations](#c02.05)


<a id="c02.05"></a>

# 02.05 · Functions, modules and declarations

In [01.12](#c01.12) two files shared a function. In [02.04](#c02.04) a guard checked the shape of an incoming value. Now imagine importing a JavaScript function whose code belongs to another package. How can the checker know which arguments to allow and what result to expect?

You will describe a callback, supply a declaration for a local JavaScript module and trace how the file-processing route obtains a PDF parser.

## Describe work that can be passed around

Imagine a person who prints labels. You give them a word. They can put it in brackets or change it to uppercase. You want to choose the formatting rule separately from the instructions for printing.

A **function type** describes the inputs a function accepts and the result it supplies. It lets a program accept different implementations that satisfy the same requirements.

```ts
type Format = (text: string) => string;
```

Read “Format describes a function taking text and returning text.” The parentheses list the expected parameters. The colon describes the parameter's type. The arrow separates the inputs from the output. The semicolon ends the alias. Here the arrow describes a type. It does not define instructions to run.

Compare that with a function value.

```ts
const loud: Format = text => text.toUpperCase();
```

The annotation on loud asks the checker to use the Format contract. The arrow now defines executable work. Its parameter receives a string. The dot selects the uppercase operation and the empty parentheses call it. The expression supplies the result. For the argument ram the function returns RAM.

The difference is like a job description and the person doing the job. A job description tells you what to ask for. It cannot produce a label by itself. A function can satisfy the type while producing a result that is unhelpful to the reader. For example, always returning an empty string fits Format.

## Write the implementation and the description

This exercise has three files. Read them in order. The first supplies JavaScript work. The second tells the checker how to use it. The third calls it.

The complete implementation is [label.js](#label).

```js
export function label(text) {
  return "[" + text + "]";
}
```

The opening line makes a function named label available as a named export. Its parameter has no explicit annotation because this is JavaScript. The opening brace begins the body. The second line joins an opening square bracket, the argument and a closing square bracket. The brackets within quotes are literal characters. Return hands the new string to the caller. The closing brace ends the function.

The complete declaration file is [label.d.ts](#label.d).

```ts
export function label(text: string): string;
```

A **declaration file** describes types and available names for a checker. Its ending d.ts identifies the file as a source of declarations. Read this line as “the module exports label, which accepts a string and returns a string.” The parentheses enclose the parameter. The first colon identifies its type. The second colon gives the return type. The semicolon ends the declaration. There is no body because the JavaScript file supplies it.

The two files share a base name. In this exercise TypeScript resolves the import of label.js to its neighbouring type declaration for checking. The runtime reads the JavaScript implementation. The declaration is an agreement the author must keep accurate.

## Call the module twice

The complete consumer is [label-reader.ts](#label-reader).

```ts
import { label } from "./label.js";
type Format = (text: string) => string;
function display(text: string, format: Format): void {
  console.log(format(text));
}
display("RAM", label);
display("RAM", text => text.toUpperCase());
```

1. The import selects the named export. The quoted path starts in the current module's directory. The braces name the item the reader needs.
2. The type alias describes a function that takes a string and returns a string.
3. Display receives two arguments. Text is a string. Format is a function satisfying the named type. The return annotation void says the caller should expect no useful result value from display.
4. The inner call passes text to the supplied formatter. The outer call prints its result. The semicolon finishes the statement.
5. The closing brace ends display. Its observable work is printing.
6. The first call supplies the text RAM and the imported function. The comma separates the arguments. Passing label without parentheses supplies the function itself.
7. The second call supplies a new arrow function. It receives the same text and returns its uppercase version.

Predict both printed lines. From the book directory run `node tools/label-test.cjs`. The helper checks the TypeScript consumer, translates it in memory and loads the local JavaScript implementation as a module. It uses the project setting that treats .js files as JavaScript modules. The observed output was

```text
[RAM]
RAM
```

    Checker      label-reader.ts → label.d.ts → signature fits Format
    Runtime      label-reader.ts → label.js   → "[" + text + "]"
    First call   display → label → "[RAM]" → print
    Second call  display → uppercase function → "RAM" → print

Read the arrows as lookup or execution steps within each row. This diagram traces the three example files and models the separation between AI_UI/src/types/pdf-parse.d.ts and the import in AI_UI/src/app/api/files/process/route.ts 76.

Try changing the declaration's return type to number in a practice copy. The checker would see a formatter supplying a number where display needs a string. The JavaScript implementation would still produce the brackets. If the declaration were wrong in a way that hid an incompatible implementation, passing the check could give the reader a mistaken expectation. Check both sides of the agreement.

## Describe a callback in ENGGBOT

At AI_UI/src/lib/tinyasr.ts lines 29–34 the speech module describes its handlers.

```ts
export interface TinyAsrSessionHandlers {
  onStatus?: (status: TinyAsrStatusUpdate) => void;
  onEvents: (events: TinyAsrEvent[]) => void;
  onWarning?: (message: string) => void;
  onError?: (message: string) => void;
}
```

The first line exports a named object description. Each property describes a function. The question marks make the status, warning and error callbacks optional. The event callback is required. The parentheses give each function's expected input. The arrow points to void because these are notifications. The sender supplies information and expects no useful return value.

The status handler receives a status update. The event handler receives an array of the event alternatives from 02.04. The warning and error handlers each receive a string. The closing brace finishes the description.

In AI_UI/src/components/ui/chat-input.tsx 229 the component supplies applyTinyAsrEvents as onEvents. The speech module stores the supplied operation in activeEventHandler at tinyasr.ts 621. The names change across the boundary. Follow the function value from the caller's object to the receiver's property to find the connection.

If a caller omits onStatus, the speech code can still continue. At line 386 it uses optional chaining to call the handler when present. The question mark in the property declaration describes a possibility. The optional call handles that possibility at runtime.

## Read a package declaration

In AI_UI/src/types/pdf-parse.d.ts lines 1–15 the project supplies a description for a package path.

```ts
declare module 'pdf-parse/lib/pdf-parse.js' {
  interface PdfParseResult {
    numpages: number;
    numrender: number;
    info: any;
    metadata: any;
    text: string;
    version: string;
  }

  type PdfParse = (data: Buffer | Uint8Array, options?: any) => Promise<PdfParseResult>;

  const pdfParse: PdfParse;
  export default pdfParse;
}
```

The first line tells TypeScript that a module is available under the exact quoted name. The opening brace begins its declarations. The nested interface describes the result. Numpages and numrender are numbers. Info and metadata have the permissive type any. Text and version are strings. The first closing brace ends that interface.

The alias PdfParse describes a function. Its first argument can be either of two ways of holding bytes. Buffer is a byte container commonly used in Node.js. Uint8Array is an array whose entries hold unsigned eight-bit numbers. Recall the byte range in 00.02. The vertical bar allows either input. The second argument is optional. Its type leaves the contents open.

The arrow points to a Promise whose eventual successful value should fit PdfParseResult. The angle brackets connect the promise to its result type. The next declaration gives pdfParse that function type. Export default makes it the module's main export. The final brace closes the module description.

## Follow the actual reader

In AI_UI/src/app/api/files/process/route.ts the PDF reader loads the module only when it needs the parser. Read lines 76–77.

```ts
        const mod = await import('pdf-parse/lib/pdf-parse.js');
        return (mod as any).default || mod;
```

The first line uses **dynamic import**. The parentheses pass the module path to an operation that returns a promise. Await pauses this call until the module is available. The name mod receives the loaded module's exported names. The second line uses a type assertion, written as any, which loosens checking of the following property access. The dot reads default. The two vertical bars choose the module value as a fallback if that property is falsy.

The declaration describes a default function. The runtime code also accommodates a different way of exposing the implementation. Lines 70–82 keep a promise for the parser so later requests can reuse the ongoing or completed load. The failure branch clears the saved promise and throws the error again. Lines 84–86 await the parser, call it with the buffer and return the parsed text or an empty string. Lines 87–90 catch a failure and also return empty text.

A result of empty text can therefore have more than one cause. The document may have no usable text, or loading or parsing may have failed. The declaration helps identify the expected success shape. The error paths tell you what the caller can actually observe.

## Practice

1. Guided. Change the first call in the practice consumer to `display("CPU", label);`. Write the output and identify which file supplies the brackets.
2. Independent. Write a function type for a callback that accepts a number and returns a string. Give it a function that adds the prefix Count to the number.
3. Debug. A declaration promises a string but its JavaScript implementation returns a number. Which file determines the running value? Which file tells the checker what to expect?
4. Revision. Explain why the PDF reader can return empty text after a failed import. What does clearing the saved promise allow on a later call?

**Takeaway.** A signature describes the work an operation promises. A declaration makes that promise available to the checker. Follow the implementation to see what actually runs.

[Answers](#a02.05) · [Next, TSX and compilation](#c02.06)


<a id="c02.06"></a>

# 02.06 · TSX, compilation and runtime checks

In [01.02](#c01.02) you read an email field written in TSX. You have since learned to describe types, check values and call functions. Now you can follow the transformation from an element description to a JavaScript call.

You will inspect the project settings that govern this translation, run a tiny TSX example and explain four types that describe very different situations.

## Make an element description into a call

A browser can execute JavaScript. The expression `<Badge name={nameText} />` also contains a tag, an attribute and a value from the program. A tool needs to translate that description into instructions the runtime understands.

**JSX** is syntax for writing element descriptions inside JavaScript. **TSX** combines that syntax with TypeScript's type descriptions. In a typical project a capitalized tag refers to a component, a reusable piece of the interface. A lowercase tag such as button names a built-in element. The exact interpretation depends on the tools and library.

Imagine a short order on a card. It says “make a badge for Sam.” A clerk converts it into the instruction “call the badge maker with the name Sam.” This resembles the transformation below. A real interface library can use the resulting call to build a description of the interface and decide later when to run the component.

A **compiler** translates a program into another representation. **Transpilation** is a form of compilation that translates between source languages, here from TypeScript and JSX syntax into JavaScript. Checking the types and producing the translated output are separate operations. A tool can perform one without doing the other.

## Run a small translation

The complete [preview.tsx](#preview) file uses an invented function named render so you can observe the translation without learning a framework. Predict what will appear when you run `node tools/preview-test.cjs` from the book directory.

```tsx
type Props = { name: string };
function Badge(props: Props): string {
  return "Hello " + props.name;
}
function render(view: (props: Props) => string, props: Props): string {
  return view(props);
}
const nameText = "Sam";
console.log(<Badge name={nameText} />);
```

1. The first line names an object type with a required string property. Props is short for properties, the information supplied to a component.
2. The second defines Badge. Its parameter must satisfy Props. The colon after the parentheses gives the expected string result.
3. The function reads the name property and joins it to Hello with a trailing space.
4. The closing brace ends Badge.
5. The render function receives two inputs. The first is a function that accepts Props and returns text. The comma after the inner string type separates that function description from the second input, the props object. The outer return type is string.
6. The function calls the supplied view with that object and gives the result back to its caller.
7. The closing brace ends render.
8. NameText receives the string Sam.
9. The print contains a TSX expression. The angle brackets surround a description. Badge selects the named function. The name attribute receives the value of nameText because the braces ask for a program expression. The slash closes the description without child elements. The closing parenthesis finishes the log call.

The helper checks the file with the installed TypeScript compiler. For this exercise it selects a translation rule that calls render. It checks the generated call and runs the resulting JavaScript in memory. The observed output was

```text
Hello Sam
```

The relevant generated expression is `render(Badge, { name: nameText })`. Follow the call with the skills from 01.09. The first argument is the function Badge. The second is an object containing a name. Render passes it to Badge, which supplies the resulting string. The outer print displays it.

    Source                <Badge name={nameText} />
                             │
    Checking                 ├──→ name must be a string
                             │
    Translation              └──→ render(Badge, { name: nameText })
                                             │
    Execution                                └──→ Hello Sam

Read downward. The side arrows show two separate uses of the source. This diagram describes examples/preview.tsx and the local checking helper. The project uses different settings for its TSX, including the preserved syntax in client/src/pages/sign-up.tsx 4.

Try changing nameText to the number 7 in a practice copy. The checker can flag the mismatch because the component expects a string. If you changed only the annotation to allow numbers, the plus operation could still produce a greeting. The type system describes which inputs you intend to allow. The runtime operations determine what happens to those inputs.

## Read the project's settings

The root tsconfig.json describes a TypeScript project. Its first three lines select files under client/src, shared and server, with exclusions for common generated directories and test filenames. A **configuration file** supplies settings to a tool. Its values can change what a check covers.

Read lines 7–11.

```json
    "noEmit": true,
    "module": "ESNext",
    "strict": true,
    "lib": ["esnext", "dom", "dom.iterable"],
    "jsx": "preserve",
```

The quoted names identify settings. Each colon introduces a value and the trailing comma separates entries. The Boolean true enables noEmit, asking the compiler to avoid writing generated program files. The module setting selects modern JavaScript module syntax. Strict enables a family of stronger checks. The lib array supplies type descriptions for language features and browser APIs, including collections that can be visited in order. The last setting asks to preserve JSX syntax for a later tool when producing output.

The project can therefore use TypeScript for checking and Vite for preparing the browser's code. The root settings at lines 15–20 also describe module resolution, the starting directory and aliases. The at sign alias in 00.07 is one example. The project has incremental checking enabled at lines 5–6. That setting can save information for future checks. The book's example tools use specific files and options to avoid that project-wide operation.

The workspace uses AI_UI/tsconfig.json. Its target at line 3 is ES2017. It allows JavaScript files at line 5. Lines 7–8 enable strict and noEmit. Lines 13–15 select isolated module checking, preserve JSX and enable incremental checking. The paths entry at 22 points `@/*` to the workspace's own src. In the root project the same spelling points to client/src. This is another reason to locate the applicable configuration before interpreting an import.

## Follow a real TSX attribute

The landing page's sign-up wrapper in client/src/pages/sign-up.tsx lines 3–5 is short.

```tsx
export default function SignUpPage() {
  return <AuthPage signUp />;
}
```

The opening line exports the main function of the module. The empty parentheses list no parameters. The return instruction supplies a component description. AuthPage is imported on line 1. The attribute signUp appears without an explicit value. In JSX this supplies the Boolean true. The slash closes the element description. The closing brace ends the function.

Compare client/src/pages/auth-page.tsx line 81.

```tsx
export function AuthPage({ signUp = false }: { signUp?: boolean }) {
```

Read the first braces as a pattern that takes signUp from the supplied object. The equals sign gives it a default of false when it is missing or undefined. After the colon, the second pair of braces describes the expected object. The question mark allows the property to be omitted. The closing parenthesis ends the parameter list. The last brace opens the function body.

The login wrapper at login.tsx line 4 supplies no signUp property. The default can therefore select false. The sign-up wrapper supplies true. A single component can use those two values to choose which fields and instructions to display. This pairing gives you a way to understand the actual TSX before studying React in Volume 3.

## Four types that often look mysterious

| Type | What it tells the reader |
|---|---|
| any | The checker permits many operations without establishing a specific shape |
| unknown | The value can be received, but its use requires suitable evidence |
| never | No ordinary value can satisfy this type |
| void | The caller should expect no useful return value |

The dashboard predicate in 02.04 accepts any. That gives its author freedom to inspect properties, but the checker cannot enforce a careful examination of the values. Unknown makes the need for checks visible. In the practice guard, object and property tests came before using a field.

The root client uses unknown in client/src/lib/queryClient.ts lines 10–14.

```ts
export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
```

The first line begins an exported asynchronous operation. The next two require text for the method and address. The third describes optional data. Unknown already includes undefined, so listing undefined separately is redundant here. The comma permits the parameter list to end on the next line. The closing parenthesis finishes the inputs. The annotation describes a promise of a response. The body begins after the brace.

Lines 15–20 choose whether to send JSON using a truthiness test. An input of zero or false would fail that test and lead to an omitted body. Unknown allows such an input. The runtime condition determines how the function handles it. A caller needing to transmit false would need a different rule for distinguishing absence from a supplied value.

The type never can describe an operation that cannot return normally, such as a function that always throws. It can also prevent two options from appearing together. Read the alternatives in client/src/components/ui/chart.tsx lines 14–15.

```tsx
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
```

The first bar introduces a choice with an optional colour and no usable theme value. The second choice requires a theme mapping and excludes a usable colour. The question marks allow properties to be absent. In this project's ordinary optional-property settings, explicitly supplying undefined can also be accepted for an optional field.

The words typeof THEMES ask for the type of the object defined at line 7. Keyof selects its property names, light and dark. Record asks for a string under each of those keys. A single fixed colour and a complete two-colour theme represent two different ways to configure the chart. The surrounding type at lines 9–17 combines the choice with optional labels and icons.

Void serves another purpose. In 02.05 a notification callback had a void return type. It can finish normally. Its caller expects to use the effect of the call, such as updating a view, without relying on a returned value. A never-returning function cannot reach that normal completion.

## Check what arrives at runtime

Suppose a program reads JSON from a response. A checker can accept an assertion that the parsed data is a Note. The assertion gives the checker an expectation. A **runtime validation** step actually examines the received value. It might test for an object and then require a string id and text. The guard in 02.04 supplies a model for those checks.

Use this distinction when debugging a surprising result. Ask what the checker knew, what the translator produced and what value the running code received. These are separate questions with separate evidence.

## Practice

1. Guided. In preview.tsx change the attribute to `name="nameText"`. Predict the greeting and explain the difference from the original braces.
2. Independent. Follow login.tsx and sign-up.tsx to the shared AuthPage. Write the effective value of signUp in each case.
3. Debug. A caller passes false as the data argument to apiRequest. Predict the body selection and identify the runtime test responsible.
4. Revision. Explain why a function returning void can finish normally while a function returning never cannot. Give a practical use of never in the chart type.

**Takeaway.** Read the configuration, the typed description and the running operation in order. A successful check establishes only the requirements that the checker could examine.

[Answers](#a02.06) · [Next, boundaries and encapsulation](#contents)


<a id="a00.01"></a>

# 00.01 · Answer key

1. Dark fails the test for light. CURRENT becomes light. SAVED remains dark because you stopped before copying. Reopening from the saved card brings back dark. The screen could have changed perfectly.
2. Blue fails the exact test, so the other side gives light. Light passes next time and gives dark. The rule accepts every value other than light on the same side. It does not check that the input was one of the intended words.
3. A browser could load the preference from persistent storage. Change CURRENT, skip saving and discard CURRENT. Recreate it from SAVED. Repeat with the copy step included. Only the second trial restores the change. This tests the model, without proving how a particular browser stores bytes.
4. The press is input. Line 48 calculates. The current theme changes when the change is applied. Inspect the visible page and the saved word independently. For extra credit distinguish the saved value from the system preference used when starting.

[Back to the lesson](#c00.01)


<a id="a00.02"></a>

# 00.02 · Answer key

1. Keep 64 and 1 to get 65. Clearing the last mark gives 64, a decrease of one. Changing the leftmost zero instead would add 128.
2. One agreement gives 00 light, 01 dark, 10 follow and 11 error. Send 00 and then 10. The right box is identical. A reader using only that box must give the same result twice and will fail at least once.
3. For each of three current choices there are three saved choices. Three groups of three make nine. Three bits allow eight patterns, so no. Four allow sixteen. One easy design uses two places per card with the code from answer 2.
4. Under the unsigned binary rule, 10 gives two. Under the two-card rule it says current dark and saved light. Ask which encoding the sender used. In everyday decimal notation ten would also be reasonable.

[Return](#c00.02)


<a id="a00.03"></a>

# 00.03 · Answer key

1. A is ready. The decoder retains 195. The next piece completes é and supplies a line break. The text splitter can hand on Aé and keep an empty remainder. This invented line lacks the expected data prefix.
2. The lines are `'A'`, `'B'` and `''`. Each byte contains a whole letter. Finishing still asks for a result, and repr makes the empty result visible.
3. Send 195 and 169 together in one trial. Send 195 alone followed later by 169 in the second. A fresh reader for the second chunk has lost the leading byte. Text storage cannot rescue it because it was never complete text. Depending on the reader, expect an error or replacement. Vary only the split to isolate this cause.
4. handleLine checks the trimmed prefix. For instance café fails that check after decoding successfully. Page metadata describes a separate document. Missing bytes need investigation at the sender, transport or stream reader.

[Return](#c00.03)


<a id="a00.04"></a>

# 00.04 · Answer key

1. Load gives 64, show copies 64 to output, add one changes R to 65, then stop. The earlier copy remains 64.
2. Use rows containing `10 7`, `30`, `20`, `30`, `40` in order. The first show leaves R unchanged. Omitting the second show changes R without reporting it.
3. The missing quote prevents the text from being recognized correctly during translation. The missing classes are a packaging problem that may first become visible during loading. Investigate the earliest missing output.
4. A compiler can create bytecode that a runtime later interprets. The build names two runner files, neither of which is test.java. Packaging also says nothing about a later launch.

[Return](#c00.04)


<a id="a00.05"></a>

# 00.05 · Answer key

1. P3 happens at tick three and S3 at six. Alternating showed the draft at five and sent the result at six. Giving P priority here delays the start of S, even though its last step stays at six.
2. S1, P1, S2, S3, P2, P3 works. At tick four all three S steps and one P step have been spent. The later draft is the cost.
3. A reads 0, calculates 1 and writes 1. B then reads 1, calculates 2 and writes 2. B must read after A writes for this order. Merely delaying B's write leaves its earlier stale reading intact.
4. The helper reached its initialization reply. Check whether the page needed a fresh model and sent it, whether the worker received the message and whether an error or reset interrupted loading. Even a loaded reply alone would say nothing about microphone input.

[Return](#c00.05)


<a id="a00.06"></a>

# 00.06 · Answer key

1. Use `../../index.html`. The first climb reaches src and the second reaches client. The absolute path in the exercise is `/lessons/PROJECT/client/index.html`.
2. Use `../../../../client/src/main.tsx`. The climbs reach workers, public, AI_UI and PROJECT in that order. Only PROJECT has client as a child in this tree.
3. The script at client/index.html 152 gives the website path. The root setting at vite.config.ts 11 supplies client for this local setup. Together they point to client/src/main.tsx.
4. The matching file is AI_UI/public/workers/tinyasr/tinyasr-worker.js. Check which application serves the address, how it exposes public files and the actual response to the request. The name alone establishes a candidate.

[Return to the lesson](#c00.06)


<a id="a00.07"></a>

# 00.07 · Answer key

1. Replace @ with client/src, append pages, then home. The candidate file is client/src/pages/home.tsx. The word default supplies the item taken by the plain import.
2. Use `../pages/home`. Climb from layout to src, then enter pages. The alias remains anchored at the directory selected in vite.config.ts, so it can stay as written.
3. Check whether the editor opened the intended project and whether its language service understands the alias. Also compare spelling and capitalization against the actual path. A failed jump alone provides too little evidence for a change.
4. The route tells us where the name is used. Follow it to the import in App.tsx, expand the alias in vite.config.ts and check the default declaration in pages/home.tsx. Each step answers a different question.

[Return to the lesson](#c00.07)


<a id="a00.08"></a>

# 00.08 · Answer key

1. The relative destination examples/shell-lab leads to the book's practice directory. The first pwd ends in examples/shell-lab. From inside examples the same argument asks for another examples directory, so this move fails in the exercise tree.
2. The text light becomes dark. The first path and the file listing stay the same. The move to the parent now happens in the script shell. Both remaining paths end in examples.
3. A failed cd gives a nonzero status. The ampersands skip that pwd. The outer script resumes with the directory it had before the group, assuming ordinary Bash execution without an additional rule to exit on failure.
4. Bash supplies the source name. The dirname command extracts its directory part. The script uses cd and pwd in command substitution to capture a path from there, then repeats that operation one level higher. The final source path is built from the captured parent.

[Return to the lesson](#c00.08)


<a id="a00.09"></a>

# 00.09 · Answer key

1. The first child now receives light. The lines read First: light, Child: dark and Parent: light. Moving export changes the environment available when the first child starts.
2. Under the default loading rules the existing text 3100 takes precedence. The selection uses that text because it is nonempty. The program then passes it to listen.
3. Empty text fails the choice test and selects the number 3000. Text 0 passes because it contains a character. The chosen value is the text 0. You need a separate check to determine whether the software can use a given selection.
4. Read the private value within the trusted service. The browser receives the public address so it knows where to send a request. A visitor can inspect delivered page code, which makes that location unsuitable for a private credential.

[Return to the lesson](#c00.09)


<a id="a00.10"></a>

# 00.10 · Answer key

1. The staged diff removes `colour light` and adds `colour dark`. Write `-colour light` followed by `+colour dark` on separate lines. The status reads `MM notes.txt` because blue also differs from dark.
2. D points to C, C points to B and B points to A. Experiment points to D and HEAD still identifies experiment. Main continues to name B.
3. The working file has a modification beyond the staged version. The commit identifies the earlier recorded file. To reproduce the quoted working text you need the working version or the corresponding change. A fingerprint can check a candidate copy but cannot recover the text by itself.
4. An ignore rule affects routine discovery of untracked files. Staging chooses contents for the next snapshot. Committing records those contents in local history. Sharing requires a further exchange with a remote repository.

[Return to the lesson](#c00.10)


<a id="a00.11"></a>

# 00.11 · Answer key

1. The patch number 13 falls below 14, so 3.4.13 fails. Version 3.5.0 fits because its minor number is larger and its major number stays at 3. Version 4.0.0 reaches the excluded upper boundary.
2. Root → Vite has range ^5.4.14 and selection 5.4.19. Vite → Rollup has range ^4.20.0 and selection 4.43.0. Rollup is reached transitively along that path.
3. Read root package.json for the request, root package-lock.json for the selection and client/src/index.css for the styling instructions. They show a 3.x request, a 3.4.17 lock and the landing page's Tailwind directives.
4. The minimum constrains the earliest acceptable version. It leaves other choices open. A package can be required by another package you use directly. Follow the dependency chain to discover that relationship.

[Return to the lesson](#c00.11)


<a id="a00.12"></a>

# 00.12 · Answer key

1. The browser sends the path to Vite on 5173. Vite forwards it to the API on 3000. The response returns through Vite. Vite serves the browser and acts as a client of the API.
2. The address points back to the second laptop itself. A listener on the first laptop cannot answer that request through the second laptop's loopback path.
3. Compare the effective PORT in the API process with the proxy target in vite.config.ts. Under the lesson assumptions the target still names 3000. Also check the browser's actual requested address before assuming it went through Vite.
4. TCP can detect missing stream data and arrange another transmission. The program can still receive a chunk ending inside a character because the stream supplies bytes independently of text boundaries. The decoder must carry the incomplete bytes forward.

[Return to the lesson](#c00.12)


<a id="a00.13"></a>

# 00.13 · Answer key

1. The origin remains https, study.example.test and port 8443. The fragment details stays with the browser. The path changes the requested resource.
2. At 12:01:15 the age is 75 seconds, so the cached record is still usable in the model. At 12:01:35 it is 95 seconds old, beyond the lifetime.
3. The address is `http://localhost:5173/AI_UI`. Look for a configured workspace address or a forwarding rule that connects this path to the other service. The development script's port alone supplies neither.
4. The named host might have no listener at the selected port. A listening service might also lack a matching operation for the requested path. Resolving the name addresses an earlier part of the journey.

[Return to the lesson](#c00.13)


<a id="a00.14"></a>

# 00.14 · Answer key

1. The new paragraph is a child of body. The first paragraph and the button are its siblings. Its text is a child of the new paragraph.
2. A longer label can require layout to calculate new dimensions, then painting and display work. A colour change can affect style and paint while leaving dimensions alone. The actual work depends on the browser and rules.
3. The lookup returns a missing result, called null in this case. The exclamation mark affects type checking only. React receives no valid container, so root creation fails. The first repair is to make the two names agree.
4. The parser builds the initial tree including the empty div. React receives that element as a container and can put the requested interface inside. The browser calculates the positions and sizes of the visible parts before drawing them.

[Return to the lesson](#c00.14)


<a id="a00.15"></a>

# 00.15 · Answer key

1. GET is the method and /status is the path. The status is 200. The body contains the false value that reports the signed-out state.
2. With no local evidence and loading finished, a missing user field satisfies the last part of the check at line 67. Line 68 requests the login location.
3. The first branch in the response handling is the ok check at line 47. A 500 reply triggers the error path. A 200 reply continues to JSON reading at line 51, where the false value becomes available for the later decision.
4. HTTPS protects the exchange in transit between the endpoints and helps verify the server's identity. The application must still decide whether the request has an authenticated user and sufficient permission. A deployment rewrite can send the same path to a different service than the local proxy.

[Return to the lesson](#c00.15)


<a id="a00.16"></a>

# 00.16 · Answer key

1. The Vite root is client. The two dots climb to the project directory, then dist selects the output there. The workspace's declared output is AI_UI/.next. Each application has its own package.json, so the same script name can refer to different commands.
2. The local handler can return true with user data. The workspace handler shown returns false. If the query finishes with no local evidence, the latter result satisfies the login condition. The actual destination and deployed revision still matter.
3. The build card can change while the served card stays old. Check whether the new build was deployed. A browser or intermediary might also reuse an earlier response from a cache.
4. An export shows an operation in source. Check which revision the destination serves and which rule sends the request there. The actual response would provide evidence about that particular exchange.

[Return to the lesson](#c00.16)


<a id="a01.01"></a>

# 01.01 · Answer key

1. The open elements are html, body, main, p and strong. Head and title are already closed. Strong and p must close before the link begins.
2. For example, insert `<p id="second">Try another question.</p>` after the first paragraph and change href to `#second`. The two paragraphs and the link are siblings under main. Activating the link now targets the second paragraph.
3. The base points to the site's top level. The relative name help resolves to `https://example.test/help`. Without the base the current directory of the document would supply work.
4. Title describes the document for the tab and similar places. The h1 is a heading within the page. A static file can carry metadata that requests navigation or a script that loads another document.

[Return to the lesson](#c01.01)


<a id="a01.02"></a>

# 01.02 · Answer key

1. The label still targets question, so it loses its explicit link to the renamed input. Change for to prompt. The collected name draft can remain as it was.
2. Add `<label for="topic-field">Topic</label>` and `<input id="topic-field" name="topic">` as siblings of the first controls. For example, the entries could be draft with “What is a byte?” and topic with “Computers.” Each label's for value matches its input's id.
3. The visibility button could also ask the form to submit. The browser can stop an attempted submission when a required field is empty. The explicit button type avoids initiating that submission.
4. A placeholder can disappear as soon as the user types. The label remains and supplies an accessible name. Use Tab and Shift with Tab to reach the buttons, check the focus indicator and activate each with the keyboard. Try Clear before a successful Check so the dialog stays open for both tests.

[Return to the lesson](#c01.02)


<a id="a01.03"></a>

# 01.03 · Answer key

1. The first paragraph matches only the first p rule and becomes blue. The second matches p, .hint and p.hint. The last selector has one class and one tag, so it wins and makes the hint purple. The weight from .hint remains.
2. Expand to `#00ff88`. Red is zero. Green is fifteen times sixteen plus fifteen, giving 255. Blue is eight times sixteen plus eight, giving 136.
3. The family list can use a generic sans-serif choice. Start at client/src/pages/auth-page.css line 3 and resolve the path to client/src/assets/auth/google-sans.woff2. The existence of a file in source and the browser's ability to load it are separate checks.
4. Three quarters of 24 gives 18 pixels. One rem gives 24 pixels. One tenth of the caption's own 18 pixels gives 1.8 pixels. Rem uses the root size, while em in this declaration uses the element's font size.

[Return to the lesson](#c01.03)


<a id="a01.04"></a>

# 01.04 · Answer key

1. Add ten twice and three twice to 150. The outer width is 176 pixels.
2. Subtract 20 and 6 from 150 to get 124 pixels of content. The border box remains 150 pixels wide. Two margins of five give 160 pixels in total.
3. Check whether the parent still establishes the badge's containing block, for example with position relative. Changing the text changes the contents. The missing reference affects where the browser puts the entire badge.
4. Border-box would keep the diameter at 40 pixels and leave 32 inside the two four-pixel borders. The standalone spinner uses content-box, so its 40-pixel inner width plus the borders gives 48 pixels.

[Return to the lesson](#c01.04)


<a id="a01.05"></a>

# 01.05 · Answer key

1. Subtract 16 from 916 to get 900. The three shares are 300 pixels each. The tracks are 300 and 600 pixels.
2. At 1023 the form comes first and the panel follows below it. At 1024 the panel comes first across five columns and the form region uses seven. At 1280 the panel uses four and the form region uses eight.
3. The div surrounding the section receives the span. The section has a full-width request and the max-w-md limit. At a root font size of 16 pixels, 28 rem is 448 pixels.
4. The grid arranges the aside and article. Inside the article the separate actions container uses flex with wrapping. Its own available width determines whether the buttons fit together.

[Return to the lesson](#c01.05)


<a id="a01.06"></a>

# 01.06 · Answer key

1. The foreground is #e5e7eb and the background is #030712. The descendant selector has two classes, so it outranks the page's single-class selector for those custom properties.
2. The first matches one element with both classes. The second can match the inner paragraph in `<div class="card"><p class="dark">Note</p></div>`. It supplies the dark values on that paragraph. The practice rule applying background and colour still targets the card, so a new rule would be needed to use both values on the inner paragraph.
3. The motion block requires prefers-reduced-motion to be no-preference. A request to reduce motion leaves that block inactive. Check the actual dark class, the selector's ancestor relationship and the custom property values separately.
4. Read the import at glass-menu.tsx 14 and follow styles.trigger at 24 to the .trigger rule in glass-menu.module.css. The mapping comes from processing that local stylesheet. The utility name comes from the project's Tailwind rules.

[Return to the lesson](#c01.06)


<a id="a01.07"></a>

# 01.07 · Answer key

1. The first line becomes `Chat 2 2` because before now receives the incremented value. Neither the draft nor the two final addition expressions depends on before.
2. For example, write `const draft = { text: "First" };`, then `const other = draft;`, then `other.text = "Second";`. Draw both names pointing to one object whose text is Second. Reading draft.text gives Second.
3. Use `console.log(typeof count);` before adding. If the result is string, the plus operator joins the digit to the text. The number 1 becomes the character 1 and the result is the string 11.
4. The model settings keep fixed bindings. The buffer is repeatedly assigned a new string. The constant object name still refers to the original object when one of its properties changes.

[Return to the lesson](#c01.07)


<a id="a01.08"></a>

# 01.08 · Answer key

1. Busy is true, so !busy is false. The program prints Wait. The loop follows the entire conditional and still prints the same pairs.
2. The pairs are `1 1`, `4 2` and `7 3`. The next value is 10, which fails the less-than-eight test.
3. The comparison with the exact label length fails. AND stops at that point, so the count comparison is skipped on that test.
4. There are nine entries. Positions zero through five form one chunk and positions six through eight form the other. Three spaces take up half of the first chunk's six positions.

[Return to the lesson](#c01.08)


<a id="a01.09"></a>

# 01.09 · Answer key

1. In both calls the number and finite checks pass. Zero fails the positive check. The early return is skipped. The final return chooses 6 for false and 12 for true.
2. One solution is `function doubleCount(count = 1) { return count * 2; }`. The three results are 2, 0 and 10. Zero is an explicit argument, so the default is unused.
3. The value is a number, is finite and is greater than zero. The early return hands back 2.5. A whole-number requirement could use Number.isInteger on the input.
4. The callers share the definition. Each call receives its own inputs and returns a result into the particular caller's local name. The two local names can hold different numbers at the same time.

[Return to the lesson](#c01.09)


<a id="a01.10"></a>

# 01.10 · Answer key

1. The positions are 0, 1 and 2. The identifiers are 1, 2 and 3. The last two entries have identifiers 2 and 3.
2. Use `messages.filter(m => m.isUser).map(m => m.id)`. Filter keeps the second and third objects. Map returns the array `[2, 3]`.
3. Find stops at the first user object because its isUser property passes. The guard sees empty content and returns New Conversation. The later question is never considered by that search.
4. Filter builds a new array containing the same object references. Changing a shared property is visible to both arrays. Map previously copied the content strings into labels, so those earlier values remain unchanged.

[Return to the lesson](#c01.10)


<a id="a01.11"></a>

# 01.11 · Answer key

1. Next has reached 2, so it returns 3. Other has reached 11, so its next two calls give 12 and 13.
2. One solution is `function greet(prefix) { return name => prefix + " " + name; }`. The calls `greet("Hello")("Sam")` and `greet("Welcome")("Sam")` give Hello Sam and Welcome Sam. Each returned function can reach its own prefix.
3. The lookup finds an empty string. The two bars treat it as falsy and choose null. A missing property produces undefined, which also selects null. The result combines absence and an empty file.
4. Both instances inherit the label method from Room.prototype. The receiver gives the method its particular name. The counters are separate functions that can each reach a different surrounding total.

[Return to the lesson](#c01.11)


<a id="a01.12"></a>

# 01.12 · Answer key

1. The first line becomes `Draft 1 Draft`. The third remains `true false` because the earlier object is still the first entry and rename still constructs a separate object. Only the order of the copied properties changed.
2. In a module named front.mjs write `export function putFirst(list, note) { return [note, ...list]; }`. A neighbour can use `import { putFirst } from "./front.mjs";`. The first entry is the new note followed by the individual old entries.
3. The new array has length two. The first entry refers to the entire old three-entry array. The second refers to the new message. A renderer expecting a message at the first position would receive a collection instead.
4. Map creates a new array. The callback returns the original object for each nonmatching id. The matching reply receives a new object, leaving the other references intact.

[Return to the lesson](#c01.12)


<a id="a01.13"></a>

# 01.13 · Answer key

1. The first returns One two three with single spaces. The global flag replaces both runs. The second parses successfully but its text property contains a Boolean, so the result is Error.
2. For example, `data: {text:"Hi"}` produces SyntaxError because the property name lacks double quotes. The line `data: {"text":42}` produces Error because the parsed value is a number.
3. The server stores the trimmed line before testing the prefix. The browser uses trim to check for an empty line and tests the original line for its prefix. A leading space prevents that second check from passing.
4. The JSON value null is valid. It supplies no text property. Optional chaining yields undefined, so the reader can report the missing text through its own check.

[Return to the lesson](#c01.13)


<a id="a01.14"></a>

# 01.14 · Answer key

1. The function reads the value and trims it to empty text. The early return runs. The item creation, append and clearing instructions are skipped. The input still contains the three spaces.
2. Add `<button id="clear" type="button">Clear list</button>` before the script. Then add `document.getElementById("clear").addEventListener("click", () => { historyList.textContent = ""; });` after the existing registration. The empty text removes the list's children. The draft input is separate and retains its value.
3. The parentheses call addDraft immediately. Its result is undefined in this example. The registration receives that result instead of the function. Clicking later cannot run the intended action through that registration.
4. The first call creates the element, assigns the identifier and attaches it. The next lookup can find that element under the same identifier. The creation branch is skipped and the existing text is replaced.

[Return to the lesson](#c01.14)


<a id="a01.15"></a>

# 01.15 · Answer key

1. The script is at the base, price is above it and double is at the top. Price is waiting for six so it can add one.
2. The order is start, inside, end, after, microtask, timer. The new print is immediate. Both scheduled jobs wait until the current script finishes.
3. The effect registers a timer. Its callback asks for loading to become false. The comment and the two-second delay support a simulated loading interval.
4. The changes can cancel the earlier pending timers. The last timer becomes eligible at about 950 milliseconds. It starts a save when it runs. The save can settle later, and the result handler must wait for that settlement.

[Return to the lesson](#c01.15)


<a id="a01.16"></a>

# 01.16 · Answer key

1. Started prints first, then Request failed twice. The two calls suspend at their first await. The script finishes its own print before the result handlers run.
2. Use `async function size() { const text = await Promise.resolve("Chat"); return text.length; }` and `size().then(n => console.log(n));`. The eventual number is four.
3. A received 404 makes response.ok false. Lines 393–395 throw the status error. A rejected fetch interrupts the earlier await at line 375 before there is a response to inspect.
4. Positions four through thirteen form the last ten entries. Once the response is available, the stream reader can ask for one piece at a time. Each read has its own result.

[Return to the lesson](#c01.16)


<a id="a01.17"></a>

# 01.17 · Answer key

1. Only false prints. The pending timer is cleared before firing. The signal remains false and the Map still contains the key until the program exits.
2. The ordinary deadline is 60 seconds and the thinking deadline is 120 seconds. The finally block clears timeoutId when the protected work exits. At 12 seconds the ordinary timer should still be pending in this example.
3. The comparison of the current identifier with this run's requestId becomes true. It can stop the old reader when execution reaches the check at the start of a loop iteration.
4. The loader parses the contents, detects the mismatch, removes the entry and returns null. The comparison uses the conversation identifier. The code does not consult the timestamp in that branch.

[Return to the lesson](#c01.17)


<a id="a01.18"></a>

# 01.18 · Answer key

1. The submission appends the two rows and registers a timer. The first delivery adds I read and a trailing space, increments index to 1 and schedules another timer. Active identifies that timer. Status is Replying and the reply contains Practice: I read followed by a space.
2. One option is `["I read ", "your question", " carefully."]`. The loop already checks the array length. It will run three timer callbacks and end with Practice: I read your question carefully.
3. The first callback appends its piece and increments the index. The condition passes, but the next timer is never registered. The program never reaches finish through that path. Stop can still call finish because active holds the earlier timer identifier.
4. The practice callback retains the actual list node through its closure. The project callback uses an identifier to find the matching message in the current array and returns a replacement object. Each method directs new text to the intended reply.

[Return to the lesson](#c01.18)


<a id="a02.01"></a>

# 02.01 · Answer key

1. The assignment supplies a number where the annotation expects a string. The type checker can report the mismatch at line five.
2. Use `let ready: boolean = false;` followed by `ready = true;`. The first line declares the expected type. The second supplies another member of that type.
3. Negative numbers belong to the number type. A check such as `count >= 0` expresses the additional requirement. If the count must also be whole, check Number.isInteger.
4. JavaScript performs the operation using the values it has at that moment. TypeScript reports the earlier assignment that violates the inferred type. The diagnostic can be available before the program is run.

[Return to the lesson](#c02.01)


<a id="a02.02"></a>

# 02.02 · Answer key

1. Add `book.notes.push({ id: "c", text: "Arrays" });` before the prints. The lines become Study: RAM / Storage / Arrays and true 3. The original pinned value stays true.
2. Use `interface Prompt { question: string; answered: boolean; }`, then `type Prompts = Prompt[];` and `const prompts: Prompts = [];`. The empty array now has an expected entry type.
3. The string belongs to the wrong type. Use `isUser: true` with the Boolean value. The spelling is the same but the quotes change the value's type.
4. The stored object satisfies the two required fields and can have more. The Note description promises only id and text. Other entries, such as the second practice note, can satisfy that description without pinned.

[Return to the lesson](#c02.02)


<a id="a02.03"></a>

# 02.03 · Answer key

1. The Side alias allows only left or right. Placed requires that type for side, so centre fails the object's check.
2. Use `type Item = { text: string } & { priority: number; urgent?: boolean };`. An example is `const item: Item = { text: "Review", priority: 2 };`.
3. An empty array has no entry at position zero. Test the result before reading the text, as in the practice program's if statement. A direct property read on undefined would fail.
4. Supply a PositionConfig for the new key in POSITION_MAP. The Record type connects its required keys to StartPosition, so the missing member becomes visible to the checker.

[Return to the lesson](#c02.03)


<a id="a02.04"></a>

# 02.04 · Answer key

1. The object and kind tests pass. The seconds property exists, but typeof seconds gives string. The numeric check fails and the reader returns Invalid.
2. Add the alternative to Update. In isUpdate, check for end after establishing the kind property and return true for that case. In describe, handle end explicitly before the final pause return. Otherwise the remaining possibilities include an event without seconds.
3. An example is `{ name: 5, email: "sample", avatar: null }`. The three names exist and the input is an object. The name and avatar values fail the interface's string expectations.
4. Partial supplies open and tail and replaces the provisional lists. Commit supplies words, appends them to the committed list and clears both provisional lists.

[Return to the lesson](#c02.04)


<a id="a02.05"></a>

# 02.05 · Answer key

1. The first line becomes `[CPU]` and the second remains RAM. The JavaScript implementation in label.js supplies the bracket characters.
2. Use `type ShowCount = (n: number) => string;` followed by `const showCount: ShowCount = n => "Count " + n;`. The number becomes part of the returned string.
3. The JavaScript implementation determines the running result. The declaration supplies the checker's expectation. The mismatch can survive a consumer-only check, so test the operation itself.
4. The failed load clears the stored promise and throws again. The outer catch returns empty text. Clearing the reference allows a later call to attempt a new load.

[Return to the lesson](#c02.05)


<a id="a02.06"></a>

# 02.06 · Answer key

1. The greeting becomes Hello nameText. Quotes supply literal text. The braces in the original read the value Sam from the program name.
2. The login wrapper omits the property, so AuthPage uses false. The sign-up wrapper supplies the Boolean true through the shorthand attribute.
3. False fails the condition used for the body at line 18. The operation selects undefined, so the request has no JSON body from that argument. The type permits a Boolean, but the runtime condition treats false as absence here.
4. Void describes a call whose result the caller need not use. Never describes an impossible ordinary result. The chart configuration uses optional never fields to prevent a concrete colour and a concrete theme mapping from being supplied together.

[Return to the lesson](#c02.06)


<a id="words"></a>

# Vocabulary in reading order

| Lesson | Term | Question it answers |
|---|---|---|
| 00.01 | State | What does the program remember right now? |
| 00.01 | CPU | Which hardware executes basic instructions? |
| 00.01 | RAM | Where can active information be kept temporarily? |
| 00.01 | Persistent storage | Where could information survive a power cycle? |
| 00.02 | Bit | What is a single two-way choice? |
| 00.02 | Byte | What groups eight bits? |
| 00.03 | Encoding | Which rule turns information into a representation? |
| 00.03 | Buffer | Where can unfinished data wait? |
| 00.04 | Compiler | What translates a program to another form? |
| 00.04 | Runtime | What supports a program as it runs? |
| 00.05 | Process | What groups running code and its resources? |
| 00.05 | Thread | What follows a sequence of instructions? |
| 00.05 | Race condition | How can timing change correctness? |
| 00.06 | Directory | Which collection of names contains the next entry? |
| 00.06 | Relative path | Where do I go from this starting directory? |
| 00.06 | Absolute path | How do I reach the file from a fixed root? |
| 00.06 | Extension | Which ending hints at the format? |
| 00.07 | IDE | Which environment combines editing and development tools? |
| 00.07 | Alias | Which longer location does this short name stand for? |
| 00.08 | Terminal | Where do I enter a command and see its output? |
| 00.08 | Shell | Which program interprets the command? |
| 00.08 | Working directory | Where does this process start a relative lookup? |
| 00.08 | Exit status | How does a command report success or failure? |
| 00.08 | Subshell | Where can a group of commands run with its own directory changes? |
| 00.09 | Environment variable | Which named text setting can a process read? |
| 00.09 | Export | Which shell name will be available to future child processes? |
| 00.09 | Port | Which numbered destination identifies the service? |
| 00.09 | Origin | Which scheme, host and port identify a website's origin? |
| 00.10 | Commit | Which snapshot was recorded with its history? |
| 00.10 | Index | Which contents are prepared for the next commit? |
| 00.10 | Diff | What changed between these two versions? |
| 00.10 | Branch | Which movable name identifies the tip of this work? |
| 00.11 | Dependency | Which software does this project rely on? |
| 00.11 | Manifest | What packages and versions does this project request? |
| 00.11 | Lockfile | Which versions were selected? |
| 00.11 | Transitive dependency | Which package is needed through another package? |
| 00.12 | Packet | Which unit of data travels through a network? |
| 00.12 | Protocol | What rules let programs communicate? |
| 00.12 | Loopback | How does a machine address itself? |
| 00.12 | Proxy | Which intermediary forwards a request? |
| 00.12 | API | What operations can another program request? |
| 00.13 | URL | How is a resource addressed? |
| 00.13 | DNS | Which distributed system can resolve names to addresses? |
| 00.13 | Cache | Which result can be reused? |
| 00.13 | Rewrite | Which rule can serve a path from another location? |
| 00.14 | Parser | Which reader turns symbols into a structure? |
| 00.14 | DOM | Which working document can page code inspect and change? |
| 00.14 | Layout | Where do elements get their dimensions and positions? |
| 00.14 | Paint | Which stage prepares drawing instructions? |
| 00.15 | HTTP | How do a web client and server exchange messages? |
| 00.15 | Method | What operation does the client request? |
| 00.15 | Status code | How did the server handle the request? |
| 00.15 | HTTPS | How is web communication protected in transit? |
| 00.15 | Cookie | What small stored data can the browser send back? |
| 00.16 | Build | Which operation prepares output from source? |
| 00.16 | Deployment | How does a selected version become available to users? |
| 00.16 | Bundle | Which output combines modules? |
| 00.16 | Source map | How can a generated position lead back to source? |
| 01.01 | Element | Which part of the document do these tags describe? |
| 01.01 | Attribute | Which setting belongs to the opening tag? |
| 01.01 | Viewport | Which area does the browser use to display the page? |
| 01.01 | Fragment | Which part of an address can identify a location within a document? |
| 01.02 | Form | Which controls work together on this task? |
| 01.02 | Focus | Which control receives keyboard input? |
| 01.02 | Validation | Which requirements does the input meet? |
| 01.02 | Accessible name | Which name can assistive technology use for a control? |
| 01.03 | Selector | Which elements match this rule? |
| 01.03 | Cascade | Which declaration wins for this property? |
| 01.03 | Specificity | How are competing selectors ranked? |
| 01.03 | Inheritance | Which value can a child receive from its parent? |
| 01.04 | Padding | How much space is inside the border? |
| 01.04 | Margin | How much space is outside the border? |
| 01.04 | Box sizing | Which edges does a declared width measure? |
| 01.04 | Containing block | What rectangle supplies the positioning reference? |
| 01.05 | Flexbox | How are direct children arranged along an axis? |
| 01.05 | Grid | How are rows and columns allocated? |
| 01.05 | Breakpoint | At which threshold does a rule start to apply? |
| 01.05 | Media query | Which condition activates a group of styles? |
| 01.06 | Custom property | Which named CSS value supplies this declaration? |
| 01.06 | Transition | Which property changes gradually between two values? |
| 01.06 | Keyframe | Which value is specified at a point in an animation? |
| 01.06 | CSS Module | Which local stylesheet supplies this imported class name? |
| 01.07 | Binding | Which value does this name currently identify? |
| 01.07 | Primitive | Which value has no mutable properties of its own? |
| 01.07 | Object | Which collection of named properties can these names share? |
| 01.07 | Concatenation | How are two strings joined? |
| 01.08 | Boolean | Which yes-or-no value results from the test? |
| 01.08 | Short-circuit evaluation | When does the reader skip the next condition? |
| 01.08 | Loop | Which instructions repeat and when do they stop? |
| 01.09 | Function | Which instructions run when this name is called? |
| 01.09 | Parameter | Which name receives an input in the definition? |
| 01.09 | Argument | What value does this call supply? |
| 01.09 | Return value | What result goes back to the caller? |
| 01.10 | Array | Which collection stores entries in order? |
| 01.10 | Index | Which position selects an entry? |
| 01.10 | Callback | Which function does another operation call? |
| 01.10 | Mutation | Which existing collection or object changed? |
| 01.11 | Scope | Where can this declaration be used? |
| 01.11 | Closure | Which surrounding names can this function still reach? |
| 01.11 | Instance | Which individual object was created from the class? |
| 01.11 | Prototype | Which object supplies inherited properties? |
| 01.12 | Destructuring | Which parts of a value get local names? |
| 01.12 | Rest | Which remaining values are gathered? |
| 01.12 | Spread | Which entries are placed into a new collection? |
| 01.12 | Module | Which file supplies this shared operation? |
| 01.13 | JSON | How can a value be represented as structured text? |
| 01.13 | Exception | What interrupts the usual instruction sequence? |
| 01.13 | Regular expression | Which text sequences match this pattern? |
| 01.13 | Optional chaining | What happens if the value before the property is absent? |
| 01.14 | Event listener | Which function will respond to this event? |
| 01.14 | Target | Which element receives the event? |
| 01.14 | Text content | What text is placed inside the element? |
| 01.15 | Call stack | Which calls are active and where will each return? |
| 01.15 | Microtask | Which follow-up runs at a microtask checkpoint? |
| 01.15 | Event loop | How does the runtime coordinate waiting work? |
| 01.15 | Debouncing | Which pending work is delayed until changes pause? |
| 01.16 | Promise | Which eventual outcome does this value represent? |
| 01.16 | Await | Where does the current call suspend? |
| 01.16 | Fetch | Which operation requests a response from a web service? |
| 01.17 | Cancellation signal | Which operation can observe a stop request? |
| 01.17 | Key | Which name retrieves a stored entry? |
| 01.17 | Browser storage | Which origin and page session can read this value? |
| 01.18 | State transition | Which event changes the current situation? |
| 01.18 | Placeholder | Where can a reply grow while work continues? |
| 02.01 | Type inference | Which expectation can the checker derive from the code? |
| 02.01 | Annotation | Which type did the author explicitly require? |
| 02.01 | Diagnostic | Where did the checker report a problem? |
| 02.02 | Interface | Which properties must an object supply? |
| 02.02 | Type alias | Which type does this name describe? |
| 02.02 | Structural typing | Which members determine compatibility? |
| 02.03 | Union | Which alternatives can a value satisfy? |
| 02.03 | Intersection | Which requirements must hold together? |
| 02.03 | Generic | Which type can change between uses of this definition? |
| 02.03 | Utility type | Which new description can be derived from an existing one? |
| 02.04 | Type guard | Which test establishes evidence for a narrower type? |
| 02.04 | Narrowing | Which alternatives are left on this path? |
| 02.04 | Discriminant | Which field distinguishes the alternatives? |
| 02.05 | Function type | What arguments can the caller provide and what result can it expect? |
| 02.05 | Declaration file | Which description tells the checker about an implementation? |
| 02.05 | Dynamic import | When does the running code request a module? |
| 02.06 | TSX | How can TypeScript express a component description? |
| 02.06 | Transpilation | Which source syntax is translated into another language? |
| 02.06 | Runtime validation | What evidence comes from testing the actual incoming value? |


<a id="pieces"></a>

# Offline example · pieces.py

See [00.03](#c00.03) for the prediction and instructions.

```python
import codecs
reader = codecs.getincrementaldecoder("utf-8")()
print(repr(reader.decode(bytes([195]))))
print(repr(reader.decode(bytes([169]))))
print(repr(reader.decode(b"", final=True)))
```


<a id="shell"></a>

# Offline example · where.sh

See [00.08](#c00.08) for the practice files and instructions.

```bash
cd examples/shell-lab || exit 1
printf 'Start\n'
pwd
ls -1
cat notes.txt
(
  cd .. && pwd
)
printf 'After\n'
pwd
```


<a id="inherit"></a>

# Offline example · inherit.sh

See [00.09](#c00.09) for the prediction and instructions.

```bash
unset LAB_COLOUR
LAB_COLOUR=light
bash -c 'printf "First: %s\n" "${LAB_COLOUR-unset}"'
export LAB_COLOUR
bash -c 'LAB_COLOUR=dark; printf "Child: %s\n" "$LAB_COLOUR"'
printf 'Parent: %s\n' "$LAB_COLOUR"
```


<a id="assessment"></a>

# Volume 0 · Can you trace a request?

Use a pencil, three cards and a blank sheet. The assessment uses invented data. Try it once with the book closed. On the second attempt use the chapter numbers to locate evidence. Write down where your explanation changed.

## Revision notes

- 00.01–03. A program can show one value while another is saved. A byte holds eight bits. A decoder can remember an unfinished character while a separate buffer holds an unfinished line.
- 00.04–05. A source file describes work. Running instructions need a processor and an execution environment. A process can have multiple threads. A worker's creation and its readiness are separate events.
- 00.06–08. Find the reader and its starting directory before following a path. Check an editor's proposed destination against a declaration. A subshell can report a new directory while the caller keeps its own.
- 00.09–11. A child can inherit a setting. A Git commit records a selected state. A manifest requests versions and a lockfile records choices.
- 00.12–16. A host and port locate a service. A browser can change its working document. HTTP status and response data answer different questions. A deployment rule can select another handler for the same path.

## Written assessment

Give yourself one point for the prediction and one for the explanation in each question. Total 16.

1. The current theme is dark and the saved theme is light. The button computes its next value. Which word does it choose? Why could a fresh visit still show a previously saved word?
2. Decode 01000001 as an unsigned number. How many patterns can a single byte represent?
3. Bytes 195 and 169 arrive separately, then a line break arrives. At which step is the character complete? At which step can a line splitter hand it on?
4. A worker has sent ready. A second message about loading a model is pending. What can the caller infer? What must it still establish?
5. Start at client/src/contexts. Write a relative path to client/index.html. Then explain the starting point of /src/main.tsx in that HTML file.
6. A shell exports an invented setting with value light. A child assigns dark to its copy. Predict the parent's value after the child finishes. What happens if the parent's original assignment was never exported?
7. A working file was staged as dark, then edited to blue. Which word enters an ordinary commit? What comparison will still show an edit afterwards?
8. A service returns status 200 with a false authentication flag. Explain the two results and predict the landing page's decision when there is no local evidence and loading has finished.

## Practical project · Investigate a blank page

Draw an imaginary computer with two running services. Use these inputs.

- Page origin `http://localhost:5173`
- Requested path `/api/auth/status`
- Proxy destination `http://localhost:3000`
- API setting PORT contains the text 3100
- The HTML contains an element identified by root
- The startup module asks for an element identified by app
- The working copy contains a corrected lookup, while the served copy still uses app

Make three drawings. First, draw the page's tree and the failed lookup. Second, draw each communication step if the status request is attempted independently. Third, draw the three cards from 00.16 and show where the corrected wording must travel.

For each drawing, identify the first wrong assumption, a check you could make with the given evidence and the outcome you would expect after a correction. Treat the two failures independently. Decide whether the page could actually reach the status check if its initial render fails.

Finally, look up the real files that supply the matching identifier, the proxy target and the API port fallback. Record paths and line numbers. Keep the investigation on paper.

## Oral examination

Explain each answer to someone who has never programmed. Give them a chance to interrupt with a question.

1. Why can a click produce two different results when the button's instruction stays the same?
2. Why can a page change without anyone changing the original HTML file?
3. How could two applications use a package with the same name and have different instructions for it?
4. How could a valid URL and a successful response still lead to a login page?

## Mastery checklist

- [ ] I can trace a state change and identify a separate saved value.
- [ ] I can decode a byte, explain incomplete text and follow a sequence of instructions.
- [ ] I can locate a file from two directories and explain why a browser starts elsewhere.
- [ ] I can predict the outputs of both Bash exercises and the Python decoding exercise.
- [ ] I can distinguish a local edit, a staged change, a commit and a shared version.
- [ ] I can identify the manifest, lockfile, source reference and served output relevant to a question.
- [ ] I can diagram a request and explain its response without assuming a particular deployed revision.

## Choose a topic to revisit

If the byte exercise took several guesses, repeat the place-value table in 00.02. If you mixed up the two buffers, replay 00.03 with one slip per chunk. If you lost your place in a path, repeat the folder walk in 00.06 and the directory lab in 00.08. If the local and deployed answers seemed contradictory, put the diagrams from 00.12, 00.15 and 00.16 side by side and point to the receiving handler in each.

[Check the assessment](#assessment-key) · [Return to the course](#contents)


<a id="assessment-key"></a>

# Volume 0 · Assessment answers

## Written assessment

1. The next choice is light because dark fails the test for light. Until saving succeeds, a later visit can read the previous saved value. Here that value also happens to be light. To see a visible difference, start both cards dark and interrupt the save.
2. The marked positions carry 64 and 1, giving 65. Eight successive doublings starting at one give 256 patterns.
3. The second byte completes é. The line break in the third delivery lets the splitter hand on the line. The decoder and splitter have different waiting conditions.
4. Ready confirms the initialization reply. The caller still needs evidence of the required model being loaded before assuming it is available for recognition.
5. Use `../../index.html`. Climb from contexts to src and then client. The leading slash in the browser path starts at the website root, which the local Vite configuration relates to client.
6. The parent keeps light. Without export, an ordinary new Bash process receives no such setting from that assignment. The child can still set dark locally.
7. The commit records dark. The working copy still says blue, so a comparison between the index and the working file shows a change.
8. The server successfully answered the question and the body reports a signed-out state. The page's check can request the login location once loading finishes and local evidence is absent.

## Practical project

A successful investigation accounts for these three drawings.

    document → html → body → div with id root
    lookup app → missing element → startup cannot mount there

The correct lookup in the real project is root. Compare client/index.html 77 and client/src/main.tsx 6. In the imaginary failure the initial render cannot proceed through the given lookup. A status check inside the application might never start.

    browser → Vite on 5173 → target 3000
                              listener is on 3100

The target has no matching listener in the exercise. Check vite.config.ts 26–29 and api/index.ts 226–227. Align the target and listener in the drawing. That allows the service to receive the request, leaving the response to be determined by its handler.

    SOURCE root → BUILD root → SERVED root

The initial served card says app. The corrected working lookup must be included in the selected build and that build must reach the serving environment. Check the actual served version before investigating the browser's tree again.

## Oral examination

1. The instruction reads current state. Changing the starting value changes which side of the decision is selected.
2. The browser builds a working document in memory. A running program can insert or change elements in that representation.
3. Each application has its own requirements and resolved versions. The landing page selects Tailwind 3.4.17 and the workspace selects 4.1.11. Check each project's own styling instructions.
4. The service can successfully report that the user is signed out. The page uses the answer in the body along with its local state to decide what to display.

If you can produce the right prediction but struggle to explain it, repeat that exercise aloud with the diagram covered. Then check whether each arrow in your explanation has a source and destination.

[Return to the assessment](#assessment)


<a id="note"></a>

# Offline example · note.html

See [01.01](#c01.01) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Chat notes</title>
</head>
<body>
  <main>
    <h1>Chat notes</h1>
    <p id="first">Try <strong>one</strong> question.</p>
    <a href="#first">Back to the note</a>
  </main>
</body>
</html>
```


<a id="question"></a>

# Offline example · question.html

See [01.02](#c01.02) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Question practice</title>
</head>
<body>
  <main>
    <h1>Question practice</h1>
    <dialog open>
      <form method="dialog">
        <label for="question">Question</label>
        <input id="question" name="draft" required>
        <button type="submit">Check</button>
        <button type="reset">Clear</button>
      </form>
    </dialog>
  </main>
</body>
</html>
```


<a id="colour"></a>

# Offline example · colour.html

See [01.03](#c01.03) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Chat colours</title>
  <style>
    body { color: #18324a; font-family: Georgia, serif; }
    p { color: #336699; }
    .hint { color: #006644; font-weight: 700; }
    p { color: #663399; }
  </style>
</head>
<body>
  <main>
    <h1>Chat colours</h1>
    <p>Write a question.</p>
    <p class="hint">Try <strong>one</strong> topic.</p>
  </main>
</body>
</html>
```


<a id="boxes"></a>

# Offline example · boxes.html

See [01.04](#c01.04) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Message box</title>
  <style>
    .card {
      position: relative;
      box-sizing: content-box;
      width: 200px;
      padding: 12px;
      border: 2px solid #336699;
      margin: 16px;
    }
    .badge { position: absolute; top: 0; right: 0; }
  </style>
</head>
<body>
  <article class="card">
    <span class="badge">1</span>
    <p>One question</p>
  </article>
</body>
</html>
```


<a id="layout"></a>

# Offline example · layout.html

See [01.05](#c01.05) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chat layout</title>
  <style>
    main { display: grid; gap: 16px; }
    aside, article { padding: 12px; background: #e5edf5; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    @media (min-width: 640px) {
      main { grid-template-columns: 1fr 2fr; }
    }
  </style>
</head>
<body>
  <main>
    <aside>Topics</aside>
    <article>
      <h1>Questions</h1>
      <div class="actions">
        <button type="button">Save draft</button>
        <button type="button">Clear draft</button>
      </div>
    </article>
  </main>
</body>
</html>
```


<a id="theme"></a>

# Offline example · theme.html

See [01.06](#c01.06) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Theme practice</title>
  <style>
    .card { --paper: #fff; --ink: #162c38; }
    .card.dark { --paper: #162c38; --ink: #fff; }
    .card { color: var(--ink); background: var(--paper); padding: 16px; }
    .card:hover { background: #346178; color: #fff; }
    @media (prefers-reduced-motion: no-preference) {
      .card { transition: background-color 300ms, color 300ms; }
    }
  </style>
</head>
<body>
  <p class="card">Light note</p>
  <p class="card dark">Dark note</p>
</body>
</html>
```


<a id="values"></a>

# Offline example · values.js

See [01.07](#c01.07) for the exercise.

```js
const title = "Chat";
let count = 1;
const before = count;
count = count + 1;
const draft = { text: "Hi" };
const alias = draft;
alias.text = "Hello";
console.log(title, before, count);
console.log(draft.text, alias.text);
console.log("1" + 1, 1 + 1);
```


<a id="decisions"></a>

# Offline example · decisions.js

See [01.08](#c01.08) for the exercise.

```js
const draft = "  Hi  ";
const busy = false;
if (draft.trim().length > 0 && !busy) {
  console.log("Ready");
} else {
  console.log("Wait");
}
let count = 0;
for (let i = 0; i < 5; i += 2) {
  count++;
  console.log(i, count);
}
```


<a id="limits"></a>

# Offline example · limits.js

See [01.09](#c01.09) for the exercise.

```js
function chooseLimit(requested, detailed = false) {
  if (typeof requested === "number" && Number.isFinite(requested) && requested > 0) {
    return requested;
  }
  return detailed ? 12 : 6;
}
const first = chooseLimit(4, true);
console.log(first);
console.log(chooseLimit(0, true));
console.log(chooseLimit("4"));
console.log(chooseLimit());
```


<a id="messages"></a>

# Offline example · messages.js

See [01.10](#c01.10) for the exercise.

```js
const messages = [
  { id: 1, isUser: false, content: "Welcome" },
  { id: 2, isUser: true, content: "What is RAM?" }
];
messages.push({ id: 3, isUser: true, content: "And storage?" });
const first = messages.find(m => m.isUser);
const prompts = messages.filter(m => m.isUser);
const labels = prompts.map(m => m.content);
console.log(first.content);
console.log(labels.join(" | "));
console.log(messages.slice(-2).length, messages.length);
prompts[0].content = "What is memory?";
console.log(messages[1].content, labels[0]);
```


<a id="rooms"></a>

# Offline example · rooms.js

See [01.11](#c01.11) for the exercise.

```js
function makeCounter(start) {
  let total = start;
  return () => {
    total++;
    return total;
  };
}
const next = makeCounter(0);
const other = makeCounter(10);
console.log(next(), next(), other());
class Room {
  constructor(name) {
    this.name = name;
  }
  label() {
    return "Room " + this.name;
  }
}
const a = new Room("A");
const b = new Room("B");
console.log(a.label(), b.label());
console.log(a.label === b.label);
console.log(Object.getPrototypeOf(a) === Room.prototype);
```


<a id="notes"></a>

# Offline example · notes.mjs

See [01.12](#c01.12) for the exercise.

```js
export function addNotes(list, ...items) {
  return [...list, ...items];
}

export default function rename(note, text) {
  return { ...note, text };
}
```


<a id="use-notes"></a>

# Offline example · use-notes.mjs

See [01.12](#c01.12) for the exercise.

```js
import rename, { addNotes } from "./notes.mjs";

const start = [{ id: 1, text: "Draft" }];
const [first] = start;
const changed = rename(first, "Ready");
const { id, text: label } = changed;
const all = addNotes(start, changed, { id: 2, text: "Next" });
console.log(first.text, id, label);
console.log(start.length, all.length);
console.log(all[0] === first, changed === first);
```


<a id="parse"></a>

# Offline example · parse.js

See [01.13](#c01.13) for the exercise.

```js
function readLine(line) {
  if (!line.startsWith("data:")) return "skip";
  const body = line.slice(5).trim();
  if (body === "[DONE]") return "done";
  try {
    const data = JSON.parse(body);
    if (typeof data?.text !== "string") {
      throw new Error("Expected text");
    }
    return data.text.replace(/\s+/g, " ").trim();
  } catch (error) {
    return error.name;
  }
}
console.log(readLine('data: {"text":"Hi   there"}'));
console.log(readLine('data: {bad}'));
console.log(readLine('data: {"text":7}'));
console.log(readLine("data: [DONE]"));
console.log(readLine("comment"));
```


<a id="draft"></a>

# Offline example · draft.html

See [01.14](#c01.14) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Draft practice</title>
</head>
<body>
  <main>
    <h1>Draft practice</h1>
    <label for="draft">Question</label>
    <input id="draft">
    <button id="add" type="button">Add</button>
    <ol id="history"></ol>
  </main>
  <script>
    const draft = document.getElementById("draft");
    const add = document.getElementById("add");
    const historyList = document.getElementById("history");
    function addDraft() {
      const text = draft.value.trim();
      if (!text) return;
      const item = document.createElement("li");
      item.textContent = text;
      historyList.appendChild(item);
      draft.value = "";
    }
    add.addEventListener("click", addDraft);
  </script>
</body>
</html>
```


<a id="order"></a>

# Offline example · order.js

See [01.15](#c01.15) for the exercise.

```js
function announce(text) {
  console.log(text);
}
function prepare() {
  announce("start");
  setTimeout(() => announce("timer"), 0);
  queueMicrotask(() => announce("microtask"));
  announce("end");
}
prepare();
announce("after");
```


<a id="request"></a>

# Offline example · request.js

See [01.16](#c01.16) for the exercise.

```js
async function pretendFetch(ok) {
  return { ok, json: () => Promise.resolve({ text: "Hello" }) };
}
async function read(ok) {
  try {
    const response = await pretendFetch(ok);
    if (!response.ok) throw new Error("Request failed");
    const data = await response.json();
    return data.text;
  } catch (error) {
    return error.message;
  }
}
read(true).then(text => console.log(text));
read(false).then(text => console.log(text));
console.log("Started");
```


<a id="stop"></a>

# Offline example · stop.js

See [01.17](#c01.17) for the exercise.

```js
const store = new Map();
const key = "practice-draft";
const controller = new AbortController();
const signal = controller.signal;
store.set(key, JSON.stringify({ text: "Hello" }));
const timer = setTimeout(() => controller.abort(), 0);
console.log(signal.aborted);
signal.addEventListener("abort", () => {
  const draft = JSON.parse(store.get(key));
  console.log(signal.aborted, draft.text);
  store.delete(key);
  console.log(store.has(key));
});
```


<a id="chat"></a>

# Offline example · chat.html

See [01.18](#c01.18) for the exercise.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Practice chat</title>
  <style>
    body { font: 1rem/1.5 system-ui, sans-serif; color: #18324a; }
    main { max-width: 40rem; margin: 2rem auto; padding: 1rem; }
    ol { padding-left: 1.5rem; overflow-wrap: anywhere; }
    .actions { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    input { flex: 1; min-width: 8rem; }
    button, input { font: inherit; padding: 0.5rem; }
  </style>
</head>
<body>
  <main>
    <h1>Practice chat</h1>
    <p>Replies are simulated. Reloading clears this conversation.</p>
    <ol id="history" aria-live="polite"></ol>
    <form id="composer">
      <label for="draft">Your question</label>
      <div class="actions">
        <input id="draft" required>
        <button id="send" type="submit">Send</button>
        <button id="stop" type="button" disabled>Stop</button>
      </div>
    </form>
    <p id="status" role="status">Ready</p>
  </main>
  <script>
    const form = document.getElementById("composer");
    const draft = document.getElementById("draft");
    const historyList = document.getElementById("history");
    const send = document.getElementById("send");
    const stop = document.getElementById("stop");
    const status = document.getElementById("status");
    let active = null;

    function addLine(text) {
      const item = document.createElement("li");
      item.textContent = text;
      historyList.appendChild(item);
      return item;
    }

    function finish(message) {
      active = null;
      send.disabled = false;
      stop.disabled = true;
      status.textContent = message;
      draft.focus();
    }

    form.addEventListener("submit", event => {
      event.preventDefault();
      const text = draft.value.trim();
      if (!text || active !== null) return;
      addLine("You: " + text);
      draft.value = "";
      const reply = addLine("Practice: ");
      send.disabled = true;
      stop.disabled = false;
      status.textContent = "Replying";
      const pieces = ["I read ", "your question."];
      let index = 0;
      function deliver() {
        reply.textContent += pieces[index];
        index++;
        if (index < pieces.length) {
          active = setTimeout(deliver, 700);
        } else {
          finish("Ready");
        }
      }
      active = setTimeout(deliver, 700);
    });

    stop.addEventListener("click", () => {
      if (active === null) return;
      clearTimeout(active);
      finish("Stopped");
    });
  </script>
</body>
</html>
```


<a id="assessment-01"></a>

# Volume 1 · Build and explain a chat

Use the [practice chat](#chat) and a blank sheet. Work with a copy in the book folder. Use invented questions. Try the written section without opening the answers.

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

[Assessment answers](#assessment-01-key) · [Reading order](#contents)


<a id="assessment-01-key"></a>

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

[Return to the assessment](#assessment-01)


<a id="inference"></a>

# Offline example · inference.ts

See [02.01](#c02.01) for the exercise.

```ts
let count = 1;
const label = "Questions";
let draft: string = "First";
count = count + 1;
draft = "Second";
console.log(label, count, draft);
```


<a id="type-error"></a>

# Diagnostic example · type-error.ts

See [02.01](#c02.01) for the expected diagnostic.

```ts
let count = 1;
count = "2";
console.log(count + 1);
```


<a id="contracts"></a>

# Offline example · contracts.ts

See [02.02](#c02.02) for the exercise.

```ts
interface Note {
  id: string;
  text: string;
}
type Notebook = { title: string; notes: Note[] };
function show(book: Notebook): string {
  return book.title + ": " + book.notes.map(n => n.text).join(" / ");
}
const first = { id: "a", text: "RAM", pinned: true };
const book: Notebook = { title: "Study", notes: [first] };
book.notes.push({ id: "b", text: "Storage" });
console.log(show(book));
console.log(first.pinned, book.notes.length);
```


<a id="choices"></a>

# Offline example · choices.ts

See [02.03](#c02.03) for the exercise.

```ts
type Side = "left" | "right";
type Note = { id: string; text: string };
type Placed = Note & { side: Side; pinned?: boolean };
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const notes: Placed[] = [{ id: "a", text: "RAM", side: "left" }];
const note = first(notes);
if (note) {
  console.log(note.text, note.side, note.pinned ?? false);
}
const names: Record<Side, string> = { left: "Start", right: "End" };
console.log(names.left, first<number>([]));
```


<a id="guards"></a>

# Offline example · guards.ts

See [02.04](#c02.04) for the exercise.

```ts
type Update =
  | { kind: "word"; text: string }
  | { kind: "pause"; seconds: number };

function isUpdate(value: unknown): value is Update {
  if (typeof value !== "object" || value === null) return false;
  if (!("kind" in value)) return false;
  if (value.kind === "word") {
    return "text" in value && typeof value.text === "string";
  }
  return value.kind === "pause" && "seconds" in value &&
    typeof value.seconds === "number" && Number.isFinite(value.seconds);
}

function describe(value: unknown): string {
  if (!isUpdate(value)) return "Invalid";
  if (value.kind === "word") return value.text;
  return "Pause: " + value.seconds;
}

console.log(describe({ kind: "word", text: "Hello" }));
console.log(describe({ kind: "pause", seconds: 2 }));
console.log(describe({ kind: "word", text: 7 }));
console.log(describe(null));
```


<a id="label"></a>

# Offline example · label.js

See [02.05](#c02.05) for the exercise.

```js
export function label(text) {
  return "[" + text + "]";
}
```


<a id="label.d"></a>

# Offline example · label.d.ts

See [02.05](#c02.05) for the exercise.

```ts
export function label(text: string): string;
```


<a id="label-reader"></a>

# Offline example · label-reader.ts

See [02.05](#c02.05) for the exercise.

```ts
import { label } from "./label.js";
type Format = (text: string) => string;
function display(text: string, format: Format): void {
  console.log(format(text));
}
display("RAM", label);
display("RAM", text => text.toUpperCase());
```


<a id="preview"></a>

# Offline example · preview.tsx

See [02.06](#c02.06) for the exercise.

```tsx
type Props = { name: string };
function Badge(props: Props): string {
  return "Hello " + props.name;
}
function render(view: (props: Props) => string, props: Props): string {
  return view(props);
}
const nameText = "Sam";
console.log(<Badge name={nameText} />);
```
