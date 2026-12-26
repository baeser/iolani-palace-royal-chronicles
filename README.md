# ʻIolani Palace: Royal Chronicles

https://baeser.github.io/iolani-palace-royal-chronicles/

Short interactive history lessons for grade 9, each set in one room of ʻIolani Palace in Honolulu.

| Page | Folder | Lesson |
|---|---|---|
| Front Door | `/` | Welcome page with a way into every room |
| Grand Hall | `grand-hall/` | Ahead of its time? (1840) |
| Gold Room | `gold-room/` | The song list on trial (1883) |
| State Dining Room | `dining-room/` | A seat in the middle (1880s) |
| Library | `library/` | Whose book is it? (1888) |
| Blue Room | `blue-room/` | The paper no one would sign (1893) |
| Throne Room | `throne-room/` | Struck from the record (1895) |
| Imprisonment Room | `imprisonment-room/` | The Queen's riddle (1895) |
| For Teachers | `teachers/` | Plans, times, what to look for |
| Documents | `documents/` | 27 public domain readings, nine of them in Hawaiian, opened from cards in each room |

Working draft and an independent teacher project, not an official Palace website. The Hawaiian audio is a computer voice and will be replaced by a fluent speaker. The Queen's song in the Imprisonment Room is text only until then.

No build step: each folder's `index.html`, `audio/`, `fonts/` and (Grand Hall and Blue Room) `img/` are the whole page. No logins. Progress saves only in the student's own browser.

The document readers have one home, `documents/`. `documents/index.html` holds every text, word meaning and plain version. `reader.js` opens an article from that page in a pop-up when a student taps a card (`<a class="doc" data-doc="id">`) in a room. To fix a reading, edit it there once.

Sources are listed at the bottom of each page. Portraits in the Grand Hall, Blue Room and Dining Room are public domain, from Wikimedia Commons. The photo of the whole quilt in the Imprisonment Room is from Wikimedia Commons, which lists it as public domain; it appears to be ʻIolani Palace’s own photograph, so please confirm with the Palace. Quilt close-ups are by Jeff Kern and Jason Raia (CC BY 2.0). Fonts: Old Standard TT and Source Sans 3 (SIL Open Font License).

`upstairs-room/` only forwards old links to `imprisonment-room/`.
