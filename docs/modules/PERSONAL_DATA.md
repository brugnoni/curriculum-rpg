# Project module: personal data

For projects that store, process or publish facts about people. It adds to `docs/SECURITY.md`, which always applies.

## Know what there is

The inventory under "This project" lists every personal fact: about whom, why it is needed, where it lives, who sees it and when it is deleted. Data that is not in it must not exist in the product.

## Rules

1. **A purpose for each fact.** Without one, do not ask for it, store it or publish it.
2. **Other people.** A fact about someone else needs a legal reason or their permission. Names of colleagues, clients and contacts are left out by default.
3. **Publishing is permanent.** Copies survive deletion. The user approves the exact text before it goes public.
4. **A way out.** A person can ask what is stored about them, correct it and have it deleted. Write the steps before storing the first real record.
5. **Invented data everywhere else.** Tests, examples, screenshots, issues and commits never contain real people's data, except where the inventory says it lives.
6. **Third parties count.** Fonts, maps, videos and analytics loaded from another server send it the visitor's IP address. Serve files from the project itself, or list the third party in the inventory.
7. **The law.** The user decides which laws apply and asks a professional when other people's data is at stake. Under the EU's GDPR, for example, some breaches must be reported to the authority within 72 hours.

## Verify

- Compare what the product stores, sends and shows with the inventory.
- Open it with the browser's network panel: no request goes to a server the inventory does not name.

## This project

It publishes the data of one person, the user, and stores nothing about visitors.

| Data | About whom | Why it is needed | Where it lives | Who sees it | Deleted when |
|---|---|---|---|---|---|
| Name, email, LinkedIn, GitHub | The user | To be contacted | Page, PDF, repository | Anyone, also through a search that finds the repository | The user asks |
| Jobs, skills, certifications, languages | The user | It is the CV | Page, PDF, repository | Anyone, also through a search that finds the repository | The user asks |
| Looks: the illustration and its description | The user | It is the character | Page, repository | Anyone, also through a search that finds the repository | The user asks |
| IP address of visitors | Visitors | The host needs it to answer | The host's own logs | The host | The host decides |

Never published: phone, address, birth date, salary, references, client names or internal details of an employer.
