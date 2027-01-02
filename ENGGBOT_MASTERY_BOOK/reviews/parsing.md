# 01.13

## A · Technical review

Ran the five fictional inputs and compared each output. Checked both prefix filters, marker guards and parsing locations. The two readers differ in their use of trim before the prefix test. Repeated the predefined question normalization in Node and confirmed the returned lowercase text.

## B · Educational review

Walked the application-level type failure separately from the JSON grammar failure. Checked the marker and prefix exits before the try block. Traced the whitespace match and punctuation class. The null and empty-string tests distinguish two inputs that both look blank to a casual reader.
