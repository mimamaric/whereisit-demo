# Requirements

Version 1.2.1 · Product Owner: Mirjana Marić

## 1. Goal

Make it possible to find any rarely used thing at home without opening suitcases and boxes, with a list that takes little effort to create and to keep true.

**User:** one person, one flat.

### In scope
- Clothes, documents, books, cables and other things that are not used every day
- Places in a hierarchy, like folders on a disk
- Creating the list from photos
- Search, moving and history of places

### Out of scope
- Other homes and several users
- QR or barcode labels
- Lending records, values and insurance
- Things in daily use, which change place too often to be worth recording

## 2. User stories and acceptance criteria

### US-1 Describe the home
*As a user, I want to arrange places like folders, so that the path tells me exactly where to look.*

- Places nest up to four levels, for example room, furniture, shelf, suitcase.
- A thing can be on any level.
- Two places with the same name cannot be in the same parent place.
- Only an empty place can be deleted.

### US-2 List contents from a photo
*As a user, I want to photograph an open box and get a list, so that I do not type everything in.*

- Up to four photos of one place can be read at once.
- Each suggested thing has a name, description, category and quantity, and all but the description can be corrected before saving.
- Nothing is saved until the user confirms.
- If recognition is not available, things can be added by hand.

### US-3 Recognise special things
*As a user, I want books and cables named in a useful way, so that I can find the right one.*

- A book is listed as "Title – Author". An unreadable title is not guessed.
- A cable is named by the connectors on both ends. An end that is not visible is reported as such.
- For documents only the type is recorded, without names or numbers.

### US-4 Find a thing
*As a user, I want to type a word and see the place, so that I open only one box.*

- A result shows the picture, the full path and the date since when the thing is there.
- Accents, letter case, Cyrillic or Latin script and common word endings do not matter.
- Related words also work, for example "charger" for a USB cable.
- A place can be found by its name too.

### US-5 Keep the list true
*As a user, I want moving a thing to be quick, so that I really do record it.*

- Recently used places are offered first when the list of places is long.
- Moving a suitcase takes everything in it along.
- Moving, removing a thing and deleting a place can be undone.
- Earlier places of a thing stay visible.

### US-6 Check a place again
*As a user, I want to photograph a place again, so that I can compare it with the list.*

- Things that are already listed are marked and not added twice.
- Listed things that are not in the photo are named, but not removed, because they may be under something else.

## 3. Quality requirements

| Area | Requirement |
|---|---|
| Privacy | Only the owner can open the real app. The demo uses invented data only. |
| Safety | A document's content is not copied into the list, and saving photos can be switched off. |
| Reliability | Data and photos are backed up regularly. An empty list must not replace a good copy. |
| Usability | Works on a computer and a phone, in light and dark theme |
| Language | The demo is available in English and Serbian |

## 4. Key product decisions

| Decision | Alternative | Reason |
|---|---|---|
| Photo recognition | QR labels on boxes | Labels have to be printed and attached, and still do not say what is inside |
| Four fixed levels | Unlimited nesting | Enough even for a box inside a box in a kitchen cupboard, and the path stays readable |
| The user confirms every suggested list | Save automatically | One wrong name makes a thing impossible to find |
| Things missing from a new photo are only reported | Remove them | A photo shows the top layer, not everything in the box |
| One flat | Several homes from the start | Solves the actual problem and keeps the paths short |
| The public demo is separate from the real app | Hide the data in the real app | A list of what is kept where in a home must never be public |
