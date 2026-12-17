# Skills

The only document that names skills. To add, change or remove one, edit this file. The phases and rules in the other documents work without any of them: when a skill is missing, follow the document.

**The foundation wins.** When a skill says something different from these documents, follow the documents and use the rest of the skill. Known differences are listed below.

## By phase

Several of these start only when the user types them. Suggest the skill when its phase begins.

| Phase | Skills |
|---|---|
| 1. Discover | `/grill-with-docs` to settle the idea; `/wayfinder` when it is too large for one session; `research` for facts from primary sources |
| 2. Plan | `/grill-with-docs` when the order or the goal is in doubt |
| 3. Specify | `/to-spec` |
| 4. Design | `codebase-design` for a module's interface; `prototype` for a question only running code answers; `domain-modeling` for a term or an ADR |
| 5. Slice | `/to-tickets` |
| 6. Build | `/implement`, which uses `tdd`; `diagnosing-bugs` for a hard bug or a slowdown |
| 7. Verify | `mattpocock-skills:code-review` for the independent review; built-in `/code-review medium` for the bug pass; built-in `/security-review` when it touches data, access or external input |
| 8. Deliver | `pr` for the PR body; `wizard` for steps only a person can do |
| 9. Operate and learn | `/triage` for incoming issues; `/retro` for lessons; `/improve-codebase-architecture` for a periodic survey |

Any phase: `/grill-me` for a decision outside the repository, `writing-for-agents` to edit `AGENTS.md`, a skill or these documents.

## Known differences

| Skill | What it says | What to do here |
|---|---|---|
| `/to-spec` | Labels the spec `ready-for-agent` and uses its own template | Label it `spec`, use `.github/ISSUE_TEMPLATE/SPEC.md`, and publish after the user approves the text |
| `/to-tickets` | Uses its own issue template and sets no milestone | Use `.github/ISSUE_TEMPLATE/TICKET.md` and the increment's milestone |
| `pr` | Imposes its own body | Use the headings of `.github/PULL_REQUEST_TEMPLATE.md` |
| `/implement` | Commits, then reviews | Follow "Building a ticket" in `WORKFLOW.md` |
| `/implement-spec` | Builds every ticket on one integration branch | Use it only when the user asks for it |
| `/setup-matt-pocock-skills` | Configures tracker, labels and domain documents | Do not run it: `docs/agents/` is already configured |

Where Ponytail is installed, it governs how much code gets written.

Turn a task into a project skill when you have explained the same procedure twice.
