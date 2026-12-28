# RootsKit — Your Family Tree, Kept at Home

**Live:** https://abhiramunni.github.io/rootskit/

Draw your family tree generation by generation, work out exactly how two
relatives are related, never miss a family birthday, and keep the stories
elders tell — all on your device. No account, no server, nothing uploaded.

## What it does

- **The tree** — generation columns, oldest on the left, newest leaves on the
  right. Partners who married in sit in their partner's generation. Tap any
  person for their page: parents, partner, children, siblings, age, place and
  a one-line memory. Search dims everyone who does not match.
- **Relationship finder** — pick any two people; RootsKit walks up both lines
  to the shared ancestor and names it in plain words: first cousin, great-aunt,
  once removed, and the shared ancestor behind the answer.
- **The next five candles** — upcoming birthdays of living relatives, soonest
  first, with the age each person will turn.
- **Ask the elders** — eight questions to ask while you still can, with a
  progress ring. Tick each off as you ask.
- **Story keeper** — short family stories with who they are about. Add your
  own in two minutes; remove any story with one tap.
- **Add a person** — name is the only required field. Link a parent and the
  other parent is added automatically; the new person lands in the right
  generation. Link a partner and both pages update.
- **Family words quiz** — six questions on cousin/aunt/removed vocabulary,
  best score saved.
- **Copy family summary** — plain-text tree + stories for a family group chat.
  Remove-sample and two-tap erase-all included.
- Cinematic branch-growing intro (tap to skip, quick on return) and a 3-step
  onboarding coach. Warm editorial palette, Fraunces + Inter, Ken Burns
  photography, localStorage only (`rootskit_v1`).

## Hand-checked examples

Seeded sample family (fictional): 11 people, 4 generations (2 + 4 + 4 + 1),
10 living, 3 stories. Oldest living: Lakshmi Amma, born 6 Jan 1942.

- Arun & Kavya → first cousins (shared grandparents Raman & Lakshmi, both
  2 generations below them).
- Priya & Arun → aunt / nephew. Raman & Arun → grandfather / grandson.
- Lakshmi & Aarav → great-grandmother / great-grandchild.
- Aarav & Kavya → first cousins once removed (3 vs 2 generations below the
  shared ancestors).
- Anita & Kavya → no blood link found (correct: Anita married into the line).

## Run it

Open `index.html` in any browser, or visit the live link. Everything is
stored in your browser's localStorage — clearing site data erases the tree,
so copy the family summary somewhere safe now and then.

## Privacy

No analytics, no network calls for your data, no account. The only external
requests are Google Fonts and the two photos in this repo.
