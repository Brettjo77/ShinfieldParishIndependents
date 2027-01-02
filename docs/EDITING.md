# Editing the website

You can make every change below on github.com without installing anything: open the file, click the pencil icon, make the change, then choose **Create a new branch for this commit and start a pull request**. The checks run on the pull request; when they are green, merge it and the live site updates a few minutes later.

## Settings and placeholders: `src/_data/site.json`

Every fact that might change is here. Text in `[[double brackets]]` is a placeholder: replace the whole thing, brackets included.

| Setting | What it is |
|---|---|
| `imprint.promoter`, `imprint.address` | The election imprint shown at the foot of every page and on the share image. Required by law. If the promoter's address is different from the group's address, set `sameAddress` to `false` and fill in `spfAddress`. |
| `email` | Contact email (currently contact@shinfieldparishindependents.co.uk). |
| `postalAddress` | Correspondence address shown on Contact and Privacy. |
| `facebook` | Facebook page address. Hidden until set. |
| `surveyUrl`, `surveyProvider` | Survey link and the service's name (for example Tally). The button shows "The survey opens soon" until set. |
| `form.action`, `form.provider`, `form.dataLocation` | The sign-up form service's address, name and where it stores data. The form is built for Forminit: changing to another service also means changing the field names in `signup-form.njk`. |
| `privacy.controller`, `privacy.retainUntil` | Who the data controller is, and the deletion date. |
| `links.ecCandidateGuidance` | The Electoral Commission's guidance page for parish candidates. |
| `candidateContactByText` | The date would-be candidates should get in touch by. Hidden on the live site until set. |
| `wardCount`, `wards`, `wardsConfirmed` | Wards for 2027. Set `wardsConfirmed` to `true` once Wokingham confirms them. |
| `launchMeeting` | Date, venue, and `confirmed`. When `confirmed` is `true`, "(to be confirmed)" disappears and an "Add to your calendar" link appears. Set `isoDate` (YYYY-MM-DD) too: the notice disappears the day after. Set `show` to `false` to hide it. |
| `figures` | Precept and Band D figures, and `lastChecked` (YYYY-MM-DD). Re-check before going live and at least every three months. |
| `ecRegistered` | Set to `true` only when the Electoral Commission has registered SPI. The wording on Home, About, Stand with us and the ballot picture changes automatically. |
| `nominationDeadlineText`, `nominationDeadlineConfirmed` | From Wokingham Borough Council elections. |
| `analytics.enabled` | Leave `false` unless the group agrees to GoatCounter (no cookies). The privacy notice updates itself. |

## Page wording: `src/*.md`

Each page is one file (`index.md` is Home). Plain paragraphs are ordinary text; leave the lines in `<angle brackets>` and `{{ curly braces }}` alone unless you know what they do. The `description:` line at the top is what search engines and link previews show (keep it 120 to 160 characters).

## People: `src/_data/people.json`

Add one block per person once they have agreed in writing:

```json
[
  { "name": "Jane Smith", "ward": "Grazeley", "line": "Runs the village fete committee.", "photo": "", "consent": true }
]
```

Nobody appears on the live site unless `"consent": true` is present. Preview builds show everyone, marked as a draft. Other fields: `initials` (shown in the circle until there is a photo), `role`, `did` (one thing they did, with the meeting date) and `quote`. Photos are shown as circles, so use a square headshot.

## Stories: `src/_data/stories.json`

One block per story on the home page and "What's been done". Fields: `headline`, `tag` (the status in words), `state` (`done`, `doing` or `todo`), `text` (about 30 words, what changed for residents), `who` (only what the public record supports: proposed, seconded, presented), `also`, `next`, `source`, `sourceUrl` and `lastChecked`. A story whose headline is still a `[[placeholder]]` is left off the live site. Never add anything from internal or negotiation papers.

## Committee chairs: `src/_data/committees.json`

A committee is left off the live site until its chair is filled in. Say "No party" only where the council lists no party for that councillor.
