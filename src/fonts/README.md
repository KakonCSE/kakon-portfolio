# Fonts

`JetBrainsMono-*.subset.woff2` are subsets of **JetBrains Mono 2.304**
(Copyright 2020 The JetBrains Mono Project Authors, https://github.com/JetBrains/JetBrainsMono),
licensed under the **SIL Open Font License 1.1** (https://openfontlicense.org).
The licence and copyright records are kept in each file's `name` table.

They are self-hosted, rather than loaded from Google Fonts, because Google's `latin`
subset omits box-drawing (U+2500–257F), block elements (U+2580–259F) and geometric
shapes (U+25A0–25FF). The ASCII diagrams and the figlet heading need those glyphs at
the same advance width as the text, or the columns stop lining up.

Regenerate with fonttools:

    pyftsubset JetBrainsMono-Regular.ttf \
      --unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-21FF,U+2212,U+2215,U+2300-23FF,U+2500-257F,U+2580-259F,U+25A0-25FF,U+2713,U+2714" \
      --layout-features='kern' --name-IDs='*' --flavor=woff2 \
      --output-file=JetBrainsMono-Regular.subset.woff2
