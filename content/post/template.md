+++
title = "Template"
date = 2025-12-02T22:28:46+08:00
author = "Gopal"
keywords = ["first post", "markdown", "hugo"]
cover = ""
summary = "This is a sample blog post to demonstrate Markdown features in Hugo."
draft = true
+++

# Template

This is an example of a blog post written in **Markdown**, that allows you to format plain text.

## Headings

You can create different levels of headings:

### Sub-heading 1
#### Sub-heading 2

## Text Formatting

*   This text is *italic*.
*   This text is **bold**.
*   This text is ***bold and italic***.
*   You can also use `backticks` for `inline code`.

## Lists

### Unordered List

*   Item one
*   Item two
    *   Nested item
*   Item three

### Ordered List

1.  First item
2.  Second item
3.  Third item

## Links

Here's a [link to Google](https://www.google.com).

## Code Blocks

You can include code blocks like this:

```go {open=false}
package main

import "fmt"

func main() {
    fmt.Println("Hello, Hugo!")
}
```

## Blockquotes & Callouts

> This is a standard blockquote.

> 💡 **Note:** This is a note callout.

> 📌 **Tip:** This is a tip callout.

> ⚠️ **Warning:** This is a warning callout.

## Footnotes

Here is a sentence with a footnote reference[^1]. You can also add another footnote[^2].

[^1]: This is the first footnote detail.
[^2]: This is the second footnote detail.
[^3]: This is the third footnote detail.

## Collapsible Details

<details>
  <summary>Click to expand additional notes</summary>

  Here are extra details or longer reference materials that you want to hide by default.
</details>

## Images

![Placeholder Image](/images/github-mark.png "50%")
![Placeholder Image](/images/github-mark.png "A sample placeholder image")

## Tables

Here's an example of a Markdown table:

| Header 1 | Header 2 | Header 3 |
| :------- | :------: | -------: |
| Row 1 Col 1 [^3]| Row 1 Col 2 | Row 1 Col 3 |
| Row 2 Col 1 | Row 2 Col 2 | Row 2 Col 3 |
| Row 3 Col 1 | Row 3 Col 2 | Row 3 Col 3 |

