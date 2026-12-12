# Validation — Wi-Fi Excuse one-liner

`main.ts` sanity-checks the router's excuse before writing
`entry.txt`, collecting every formatting problem and refusing to
write if any check fails.

## Checks

- **One plain-text line:** the line must not be blank, must not span
  more than one row, must have no stray spaces at either end, no
  doubled spaces between words, and no tabs or control characters.
- **No links:** URLs (`http://`, `https://`, `www.`) are rejected so
  the entry stays plain text.
- **Sentence ending:** the line must close with `.`, `!`, or `?`.
- **Length:** between 1 and 200 characters, counted in Unicode code
  points, with the UTF-8 byte length reported in the error message.
- **Router voice:** the excuse is told from the router's own point of
  view — 43 devices on its 2.4GHz band, a microwave screaming on
  channel 6, and its blinking orange light entering witness
  protection.

## Output

After both guards pass, the line is written as UTF-8 to `entry.txt`
in `OUTPUT_DIR` when set (local checks), otherwise to
`/output/entry.txt` for the grading harness, and the character count
is logged.

The current excuse is 143 characters, inside the 200-character cap,
and stays a single sentence in the router's voice.
