# Rejected and Out-of-Scope Ideas

Read this before proposing any change. It lists ideas that were considered and rejected, features that already exist, design decisions that are deliberate, and work that is already planned. Do not re-propose or redo anything listed here.

## How Electro Parts is used

Electro Parts is a personal inventory of the electronic components one person owns. It is a small tool for one user, not a shared or commercial product. Improvements should fit that: clarity of the inventory, fast and low-friction data entry, trustworthy quantities, and polish. Multi-user, collaboration and public-facing features do not fit.

## Rejected

- **Hint text under the Quantity and Minimum quantity fields in the component form** (PR #60). The owner judged it unnecessary.

When an `auto-improve` PR is closed without merging, add its idea here with the reason.

## Off limits for the automation

- **The database schema and migrations** (`prisma/`). Nothing in an automated run can verify a migration. Do not edit the schema or add a migration.
- **Real inventory data.** This repository is public. Never read, copy or commit real component lists or purchase history, not even as test data or examples. Use obviously fake data instead.

## Deliberate design decisions (do not contradict)

These come from `GLOSSARY.md` and `docs/adr/`. Do not propose changes that go against them.

- **Quantity changes only through Adjustments** (ADR 0002). Quantity is a baseline when a Component is created and read-only afterwards. Do not add free editing of Quantity.
- **Adjustments are immutable.** There is no edit or delete for an Adjustment. A mistake is fixed with a new Adjustment.
- **Adjustments have two kinds only: Purchase and Usage.** Do not add other kinds.
- **No project model.** Usage names the project in its reason text. Do not add allocation, reservation or a projects entity.
- **Categories are a flat list.** They do not nest, and a Component has at most one Category. Do not add nesting, tags or multiple Categories.
- **A Component is identified by name, Manufacturer and Model together.** The same name with another Manufacturer or Model is a different Component. Do not make the name alone unique, and do not merge Components that differ in any of the three.
- **Names, Manufacturers and Models are compared exactly.** "NE555" and "ne555" are two Components. Do not add case-insensitive matching or merging.
- **The Model is kept apart from the name.** Do not put the Model back into the name, and do not make it required.
- **Data access goes through Server Actions** (ADR 0001). Do not add hand-written Route Handlers or a parallel REST layer.

## Already built (do not re-propose)

- Components: list, add, update and delete, with name, manufacturer, optional model, description and quantity
- Categories: a flat list with add, update and delete, and the number of Components in each
- A component details page, reached from the Components table, with stats and the Component's Adjustment history
- A category details page, reached from the Categories table, with stock stats and the Category's Components
- A dashboard with Components and Categories cards, each showing its total and linking to its table
- Minimum Quantity, with low stock and out of stock states
- Adjustments (Purchase and Usage) with a date and a reason
- A read-only Adjustments page listing every Adjustment, newest first
- Table search over Components (name, manufacturer, model, category) and over Adjustments (reason)
- A quantity preview in the adjust dialog, showing the result before saving
- PostgreSQL through Prisma, and a Dockerfile for building the app image
- CI: PR checks, automatic version bumping, and a manual Release workflow that publishes the container image to GHCR

## Already planned (do not duplicate)

- Nothing is planned yet.
