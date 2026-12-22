# bilde-quiz

A phone quiz where players guess the year each photo was taken. No build step.

## Change the pictures

Everything about a quiz lives in `quizer/<name>/`:

- `bilder/` holds the image files
- `quiz.js` holds the title, intro, year range, points and picture list

Each picture is one line in `quiz.js`:

    { fil: "01.jpg", aar: 1967, tekst: "Caption shown with the answer" },

The order of the lines is the order in the quiz, and numbering is automatic. File names can be anything, but avoid putting the year in them. Use JPG, PNG or WebP. iPhone HEIC files don't work in every browser. To convert one and shrink it on a Mac:

    sips -s format jpeg -Z 1400 IMG_1234.HEIC --out 13.jpg

## Make another quiz

1. Copy `quizer/runde1` to `quizer/<new-name>`.
2. Replace the pictures and edit `quiz.js`.
3. Open `index.html?quiz=<new-name>`.

To link one quiz to the next, set `neste: "<name>"` in its `quiz.js`. The result page then gets a button to it.

The rounds shown on the start page are listed at the top of `last.js`. Add yours there.

## Start over

The quiz remembers each player's progress on their own device. Add `?ny` to the address (or `&ny` after `?quiz=<name>`) to start from the beginning.

## Print

Open `utskrift.html` (or `utskrift.html?quiz=<name>`) and print. The answer sheet and answer key come last.
