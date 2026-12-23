// SPDX-License-Identifier: AGPL-3.0-only
// No White Noise source: checks #387. The task list moved to GitHub; docs/scope.md keeps what is later or out of scope,
// and nothing in the repository points at the removed plan any more. #390 took invite links and note to self out of the
// "later" list, and on 2026-12-22 the rest of the list was brought in line with docs/designs/DECISIONS.md.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** The section "Later, not planned yet", as it was brought up to date on 2026-12-22. */
const later = `## Later, not planned yet

- From White Noise: backups, audit log.
- After a review or an answer: guardian recovery (after the security review), group links, receipts and typing.
- Radio: Meshtastic, and radio in groups.
- Calls: groups larger than four, and an "always relay calls" setting.
- Needs an outside service or a key: push server and keys, TURN, the updater's signing key, GIF search.
- Dropped: verifying a contact, group permissions, chat folders.
`;

describe("docs/scope.md", () => {
  const scope = readFileSync("docs/scope.md", "utf8");
  const section = scope.slice(scope.indexOf("## Later, not planned yet")).toLowerCase();

  it("ends with the section 'Later, not planned yet', as last decided", () => {
    expect(scope.endsWith(`\n${later}`)).toBe(true);
  });

  it("no longer has invite links or note to self as later (#390)", () => {
    expect(section).not.toContain("invite links");
    expect(section).not.toContain("note to self");
  });

  it("no longer has what is in the app as later", () => {
    for (const built of ["keyless linking", "nip-46", "forwarding", "link previews", "actions on notifications", "threads"]) {
      expect(section).not.toContain(built);
    }
  });

  it("says where it came from, when that was removed, and what changed since", () => {
    const head = scope.slice(0, scope.indexOf(later));
    expect(head).toContain("`plan.md` in this folder");
    expect(head).toContain("removed on 2026-12-09");
    expect(head).toContain("On 2026-12-09 Brian brought invite links and note to self into the UI spec's first cards (#389)");
    expect(head).toContain("[invite-protocol.md](invite-protocol.md)");
    expect(head).toContain("[designs/DECISIONS.md](designs/DECISIONS.md)");
  });
});

// The removed paths are built from parts, so that this file does not name them itself.
describe("the old plan and task files", () => {
  it("are gone", () => {
    expect(existsSync(["docs", "plan.md"].join("/"))).toBe(false);
    expect(existsSync(["docs", "tasks"].join("/"))).toBe(false);
  });

  it("are named by no tracked file", () => {
    const needles = [["docs", "plan.md"].join("/"), ["docs", "tasks"].join("/"), ["](plan", "md)"].join(".")];
    const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean);
    const hits = files
      .filter((file) => existsSync(file) && !/\.(png|jpe?g|gif|webp|ico|icns|ttf|otf|woff2?|mp3|ogg|wasm|so|a|jar)$/i.test(file))
      .flatMap((file) =>
        readFileSync(file, "utf8")
          .split("\n")
          .flatMap((line, index) => (needles.some((needle) => line.includes(needle)) ? [`${file}:${index + 1}`] : [])),
      );
    expect(hits).toEqual([]);
  });
});
