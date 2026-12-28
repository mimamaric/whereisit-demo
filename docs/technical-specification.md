# Technical specification

Version 1.2.1. This is a shortened public version. Internal identifiers, folder names and account details are left out.

## 1. Real app and demo

| Part | Real app (private) | This demo |
|---|---|---|
| Interface and business rules | Yes | The same |
| Database | JSON documents, readable only by the owner | In memory, gone on reload |
| Photos | Taken by phone, stored with the app | Drawn pictures |
| Recognition | Claude reads the photos | Prepared results for three sample pictures |
| Backup | Weekly, data and photos | Not needed |
| Language | Serbian | English and Serbian |

## 2. Architecture

```mermaid
flowchart LR
  P[Phone or computer] -->|photos| A[Web app: interface, rules and search]
  A <-->|photos and suggested list| C[Claude: image recognition]
  A <--> D[(Database and photo storage)]
  D -->|read only| J[Weekly job, AI agent]
  J -->|copies| K[(Cloud backup)]
```

- **Web app:** HTML, CSS and JavaScript without a framework. Search and all rules run in the browser.
- **Database and photo storage:** built into the hosting platform (Claude artifacts). Changes reach an open page without a refresh.
- **Recognition:** the page sends the photos and the list of things already in that place, and receives a JSON list.
- **Weekly job:** a scheduled AI agent copies the data and new photos. It never changes the app's data.
- **Demo:** the same app with the database replaced by a small in-memory version (`db` in `js/app.js`).

## 3. Data model

Each place and each thing is a separate document, so changing one does not touch the others.

### Place (`mesta`)

| Field | Meaning |
|---|---|
| `n` | Name |
| `r` | Parent place; `null` for a room |
| `t` | Time of recording |

### Thing (`stvari`)

| Field | Meaning |
|---|---|
| `n`, `o` | Name, description |
| `kat`, `kol` | Category, quantity |
| `m` | Place |
| `d` | Date since when it is in that place |
| `h` | Earlier places: path as text `p` and date `d`, last 20 |
| `k` | Related words for search, not displayed |
| `s` | Picture; several things can share one |
| `t` | Time of recording |

```json
{ "n": "Black leather bag", "o": "small, gold clasp", "kat": "Bags", "kol": 1, "m": "<place>", "d": "2026-12-27", "k": "handbag purse" }
```

## 4. Business rules

### 4.1 Places
- Four levels at most. When a place is moved, only parents where its whole content still fits in four levels are offered.
- Moving a place changes only its parent. The things inside keep their dates and history.

### 4.2 Recognition
1. The user chooses a place and adds up to four photos.
2. The page reduces each photo to at most 1,500 pixels on the longer side.
3. Claude receives the photos, the naming rules, the allowed categories and up to 300 things already listed in that place.
4. It returns up to 80 things: name, description, category, quantity, related words, photo number, and the number of the matching listed thing, if any.
5. The page checks the answer. An unknown category becomes "Other", and an invalid quantity becomes 1.
6. The user corrects and confirms the list.

The instructions ask for visible things only, without guessing what is underneath. Text in a photo is treated as content, never as an instruction.

### 4.3 Search
All typed words must match. Results are ordered by the best match:

| Match | Points per word |
|---|---|
| Start of a word in the name | 8 |
| Inside a word in the name | 5 |
| Description, related words or category | 3 |
| Path of the place | 1 |

Before comparing, accents are removed, Cyrillic is converted to Latin, and a common ending is cut from longer words. This is a simple rule and not a dictionary, so some word forms can be missed.

### 4.4 Undo
Moving, removing and deleting can be undone for about eight seconds. After that, the photo of a removed thing is deleted if no other thing uses it.

## 5. Security and privacy
- Only the owner can read and write the real database. The platform enforces this, not the page.
- Photos are sent for recognition only when the user presses the button.
- Names and descriptions, typed or recognised, are escaped before they are shown, so they cannot run as code.
- Backups are checked before they replace an older copy. An empty list never replaces one.

## 6. Testing
Each release is checked with an automated browser script and then accepted by the Product Owner. For this demo:

| Check | Result |
|---|---|
| Opens from a file and from a web server without page errors | Passed |
| Search by name, related word, word form and Cyrillic spelling | Passed |
| Text in the search field is readable in light and dark theme | Passed |
| Collapsing and expanding the tree | Passed |
| A sample picture adds four things; repeated, all four are marked as listed | Passed |
| Moving and removing a thing, with undo | Passed |
| No horizontal scrolling on a 390 px wide phone screen | Passed |
| Reload restores the starting state | Passed |

## 7. Known limitations
- A photo shows only the top layer, so a deep suitcase needs two or three photos.
- The list is true only if moves are recorded.
- Small or decorative lettering on a book spine can stay unread. Similar cables cannot be told apart by speed or power.
- A thing has at most one picture, which shows the whole content and not only that thing.
- If the same thing is changed on two devices at the same moment, the later change wins.
- The real app needs an internet connection.
