# Scope

What is left for later, and what is out of scope. This began as the section "Later, not planned yet" of the old plan,
`plan.md` in this folder; the plan and its `tasks/` folder were removed on 2026-12-09 and git history keeps both. The
task list lives on GitHub, Project #2: each card is an issue of https://github.com/peoples-chat/client. The decisions
behind this list, with dates and reasons, are in [designs/DECISIONS.md](designs/DECISIONS.md).

Changes since:

- On 2026-12-09 Brian brought invite links and note to self into the UI spec's first cards (#389). Both are built, see
  [invite-links.md](invite-links.md) and [invite-protocol.md](invite-protocol.md).
- On 2026-12-22 the list was brought up to date. Taken out because they are in the app: radio, linking without keys, calls
  for up to four people, remote signers (NIP-46), forwarding, link previews, actions on notifications, threads, the
  updater's code, releases and the store accounts. Chat folders moved to "Dropped" (Brian, 2026-12-06).

## Later, not planned yet

- From White Noise: backups, audit log.
- After a review or an answer: guardian recovery (after the security review), group links, receipts and typing.
- Radio: Meshtastic, and radio in groups.
- Calls: groups larger than four, and an "always relay calls" setting.
- Needs an outside service or a key: push server and keys, TURN, the updater's signing key, GIF search.
- Dropped: verifying a contact, group permissions, chat folders.
