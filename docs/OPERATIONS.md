# Operations

How the product runs once delivered. How it is built and released is in `CI_CD.md`.

Fill in each section before the first release. A script or library may not need them all: write "does not apply" and why.

## Environments

| Environment | Purpose | Where | Who can access |
|---|---|---|---|

Real data stays in production. Other environments use invented data, except an isolated restore test: same access limits as production, deleted when it ends.

## Deployment and rollback

<!-- The command or pipeline that deploys, how to confirm it worked, and the steps to go back. Date of the last rehearsed rollback. -->

Rehearse the rollback before the first release to real users.

## Data migrations

- A migration is tested on a copy of realistic data, and a backup exists before it runs.
- Change stored data in steps that keep the previous version working: add the new form, move the data, then remove the old form in a later release.

## Monitoring

<!-- Where errors, availability and the success metric are seen, and how the user is alerted. -->

A failure should raise an alert before a product user reports it.

## Backups

<!-- What is copied, how often, where, how long it is kept. Date of the last rehearsed restore. -->

A backup counts only after a restore from it has worked.

## Incidents

An incident is a failure that is harming product users or data now. "The user" below is the person who steers the project.

1. Tell the user what is failing, since when and who is affected.
2. Restore the service first, usually by going back to the last version that worked without touching stored data. That, turning a feature off for now and restricting access need no approval.
3. Open a bug ticket and fix the cause with a regression test. When the fix meets the conditions of the short path in `WORKFLOW.md`, an agent other than the author reviewed it, `check` is green and `main` holds nothing else unreleased, merge and deploy it without waiting. Otherwise stay on the restored version.
4. Wait for the user only when the way out deletes or changes stored data, weakens security, costs money or changes agreed behavior for good. Such a fix may still go straight to Build. Meanwhile keep the service in its safest state.
5. When it cannot be solved, follow "When something does not work" in `WORKFLOW.md`.
6. Record it under Reviews: what happened, why it was not caught earlier and what changes.

When a secret or personal data may be exposed, follow `SECURITY.md` first.

## Reviews

Each release and each review adds a row with the date of the next review, so there is always one ahead. Every incident gets its own review. Each lesson becomes an issue or a change to a document; a lesson that holds for any project goes back to the foundation.

| Date | Increment or incident | Metric: target and result | Lessons and where they went |
|---|---|---|---|
