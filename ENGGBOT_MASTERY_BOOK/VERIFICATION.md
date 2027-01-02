# Verification record

[Technical audit](reviews/AUDIT.md) · [Separate technical and educational reviews](reviews/first-pass.md) · [Coverage](coverage/coverage-report.md)

The 40 reviewed chapters have separate technical and educational checks. The individual review files are listed in tools/reviews.json, with the first five recorded in reviews/first-pass.md. The Python, Bash, JavaScript, TypeScript and TSX exercises were tested locally. The two browser interaction tests use simulated document objects and a controlled clock for the chat. The draft theme journey remains outside chapter sign-off.

From this directory, python3 tools/check.py compares the working tree with the baseline, checks excerpt strings, interval bounds and continuity, chapter order, link destinations, exercise files and a limited set of secret patterns. It runs the isolated educational examples, including an intentionally invalid TypeScript file with an expected diagnostic. These checks cannot identify every secret, certify semantic accuracy or judge a diagram. Private file checks use size and modification time.

The 117-section working Markdown and HTML editions were built with python3 tools/edition.py. The builder checks internal targets, table markup and article count. node tools/search-test.cjs tests the search handler against simulated page elements, including mixed case, empty input and no results. Browser layout and printing have not been tested. No PDF has been built. Full publication checks remain in phase 9.
