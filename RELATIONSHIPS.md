# How the relationship finder works

For each of the two people, RootsKit walks up the parent links and records
every ancestor with its distance in generations (parent = 1, grandparent = 2).
The shared ancestor with the smallest combined distance wins.

- One person is the shared ancestor → parent / grandparent / great-grandparent
  (or child / grandchild from the other side).
- Both 1 generation below → siblings.
- One 1 below, the other 2 → aunt/uncle and niece/nephew.
- Both 2 or more below → cousins. Degree = smaller distance − 1; the
  difference in distances is the 'removed' count.

Partners are reported as husband/wife/spouse before any blood calculation.
