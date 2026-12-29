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
| For Teachers | `teachers/` | Plans, times, what to look for, standards, and the printable student packet |
| Pictures | `pictures/` | Every photograph of the real rooms and objects, with credits |
| Documents | `documents/` | 28 public domain readings, nine of them in Hawaiian, opened from cards in each room |

Working draft and an independent teacher project, not an official Palace website. The Hawaiian audio is a computer voice and will be replaced by a fluent speaker. The Queen's song in the Imprisonment Room is text only until then.

No build step: each folder's `index.html`, `audio/`, `fonts/` and (Grand Hall and Blue Room) `img/` are the whole page. No logins. Progress saves only in the student's own browser. `reset/reset.js` adds the “Start over” button and its warning. It erases only the seven saved names listed at the top of that file, so other projects on the same web address are left alone. If you add a room, add its name there.

The document readers have one home, `documents/`. `documents/index.html` holds every text, word meaning and plain version. `reader.js` opens an article from that page in a pop-up when a student taps a card (`<a class="doc" data-doc="id">`) in a room. To fix a reading, edit it there once.

The photographs of real objects also have one home, `pictures/`. `pictures/pics.js` holds every caption, description, maker, license and source. `<div data-pics="lamps table"></div>` shows a row of them, and each room’s `PX` list says which ones open with each pin. To fix a caption or credit, edit it there once. `pictures/look.js` is the pop-up card that opens when someone taps a painting or a white dot in a room’s drawing. Pictures marked CC BY or CC BY-SA must keep their credit lines, and our cropped versions of CC BY-SA pictures are shared under the same license.

The student packet, `teachers/royal-chronicles-on-paper.pdf`, is a finished PDF. It does not change when a room changes, so if you edit a question in a room, make a new packet too. The teacher page links to it by page number: page 3 is the Grand Hall, and each room after that is two pages later.

The teaching standards are on the teacher page twice: in the tables under “Standards” and in each room’s list. If you change a match, change both. The descriptions are our own short versions, not official wording. If you change a lesson, check that its standards still fit.

Sources are listed at the bottom of each page. Portraits in the Grand Hall, Blue Room and Dining Room are public domain, from Wikimedia Commons. The photo of the whole quilt in the Imprisonment Room is from Wikimedia Commons, which lists it as public domain; it appears to be ʻIolani Palace’s own photograph, so please confirm with the Palace. Quilt close-ups are by Jeff Kern and Jason Raia (CC BY 2.0). Fonts: Old Standard TT and Source Sans 3 (SIL Open Font License).

`upstairs-room/` only forwards old links to `imprisonment-room/`.
