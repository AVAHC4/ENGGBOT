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

[Check the assessment](../solutions/volume-00.md) · [Return to the course](../TABLE_OF_CONTENTS.md)
