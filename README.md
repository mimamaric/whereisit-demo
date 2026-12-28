# WhereIsIt (demo)

A home inventory web app that answers one question: **where did I put that?** It works like a file catalogue, only for real things. Rooms, furniture, shelves and boxes are the folders, and the things inside are the files.

This repository holds the **demo version** with an invented flat, in English and Serbian, together with the product documentation. The real app is private and is not part of this repository.

**[Open the live demo](https://mimamaric.github.io/whereisit-demo/)**

![Search results showing where each thing is](docs/img/search.png)

## The problem

Things that are rarely used, such as a winter bag, a contract or a spare cable, get put in a "safe place", and then the safe place is forgotten. The app started after a search for one document folder went through two shelves and three boxes.

## What the app does

| Need | Solution |
|---|---|
| Find a thing without opening boxes | Search shows a photo, the full path to the place and the date it was put there |
| List contents without typing | Photograph the open box; AI suggests the list, and the user corrects and confirms it |
| Describe any home | Places nest up to four levels, from a room down to a box inside a cupboard |
| Keep the list true | A thing or a whole suitcase is moved in a few taps, with undo and a history of earlier places |
| Repeat a check | Photographing the same place again marks what is already listed and what is not visible |

<table>
<tr>
<td><img src="docs/img/places.png" alt="Tree of places with the contents of a suitcase"></td>
<td><img src="docs/img/recognition.png" alt="List suggested from a sample picture"></td>
</tr>
<tr>
<td><img src="docs/img/thing.png" alt="One thing with its picture, place and earlier places"></td>
<td align="center"><img src="docs/img/phone.png" alt="The app on a phone in dark theme" width="230"></td>
</tr>
</table>

## Try it in two minutes

1. **Search:** type `phone charger`, then `christmas`. The words do not have to be in the name of the thing.
2. **Places:** open *Bedroom › Wardrobe › Top shelf › Blue suitcase*, and collapse a branch with its triangle.
3. **Photograph here:** in *Pantry › Toolbox*, choose the sample picture *Tools* and press *Recognise things*. Save, then repeat it: all four are marked as already listed.
4. **Move:** send the black leather bag to another place, open it to see *Earlier places*, or press *Undo*.
5. **SR:** switch to Serbian and search for `tašnu`, `tasna` or `ташна`. All three find the same bag.

## Documentation

| Document | Content |
|---|---|
| [Requirements](docs/requirements.md) | Scope, user stories with acceptance criteria, key product decisions |
| [Technical specification](docs/technical-specification.md) | Architecture, data model, business rules, privacy, testing, limitations |
| [Changelog](CHANGELOG.md) | What changed in each version |

## Roles

| Role | Who |
|---|---|
| Product Owner and Business Analyst: problem, requirements, business rules, priorities, acceptance testing | Mirjana Marić |
| Development, automated checks and drafting of the documentation | Claude (Anthropic), directed by the Product Owner |

## Run it locally

Download the repository and open `index.html` in a browser. There is nothing to install or build. An internet connection is needed only for the web fonts.

```
index.html              page
css/styles.css          styles, light and dark theme
js/texts.js             interface texts in both languages
js/pictures.js          drawn pictures used instead of photos
js/demo-data.js         the invented flat and the prepared recognition results
js/app.js               the app and its in-memory database
docs/                   requirements, technical specification, screenshots
```

Names in the code are in Serbian, because the app was first made for a Serbian-speaking user. The [data model](docs/technical-specification.md#3-data-model) explains the fields in English.

## Privacy

The flat, the things and the pictures in the demo are invented. The demo has no server, sends no pictures anywhere and has no link to the real app. Changes live in the memory of the page and disappear on reload; only the chosen language is remembered.

## About the name

The app is named in memory of WhereIsIt, a disk cataloguing program for Windows. This is a personal project and is not connected with that program or its author.
