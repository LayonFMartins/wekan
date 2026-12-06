# Checklists

Two management features for a card's checklists: an **automatic reset**
interval that unchecks all of a checklist's items on a recurring schedule,
and a **bulk text edit** that lets you rewrite a whole checklist's items as
one block of plain text instead of editing items one at a time.

## Where to find it

**Card → a checklist's own hamburger menu (⋮)** - reset interval and bulk
text edit are both entries in that menu.

```
┌ Card ────────────────────────────────┐
│ Checklist: Daily routine     [ ⋮ ] <-menu
│  ☑ Water the plants                   │
│  ☐ Check backups                      │
└──────────────────────────────────────────┘

┌ Checklist actions ─────────────────────┐
│ Export / Import ...                     │
│ Edit checklist items as text ...  <-here│
│ ---------------------------------------- │
│ Delete ...   Move ...   Copy ...        │
│ Checklist reset interval ...      <-here│
│ Check all items    Uncheck all items    │
│ Hide checked items [ toggle ]           │
└────────────────────────────────────────────┘

┌ Checklist reset interval ──────────────┐
│ ○ None                                  │
│ ○ Daily                                 │
│ ○ Weekly                                │
│ ○ Monthly                               │
└────────────────────────────────────────────┘

┌ Edit checklist items as text ──────────┐
│ [x] Water the plants                    │
│ [ ] Check backups                       │
│ [ ] Feed the cat                        │
│                                          │
│ [Review changes]                        │
└────────────────────────────────────────────┘
```

## Steps to use automatic reset

1. Open a card, click a checklist's hamburger menu (⋮).
2. Click **Checklist reset interval ...**.
3. Pick **Daily**, **Weekly** or **Monthly** to make the checklist
   automatically uncheck all of its items once that interval is due again
   (counted from the last reset, or from the checklist's creation date if it
   has never reset) - or pick **None** to turn automatic reset off.
4. Nothing else is needed: a server-side job unchecks the items once the
   interval comes due, no matter who is logged in at the time.

## Steps to use bulk text edit

1. Open a card, click a checklist's hamburger menu (⋮).
2. Click **Edit checklist items as text ...**.
3. The textarea shows one line per existing item, `[x]` for a checked item
   and `[ ]` for an unchecked one.
4. Add, remove, reorder or retype lines directly in the textarea - typing,
   pasting, or cutting/pasting lines between two checklists (open the popup
   on each and copy the relevant lines) all work, since it is plain text.
5. Click **Review changes**. The preview counts items that will keep their
   identity, new items, and items to remove. Removed items are listed, with
   warnings when they have a due date or an assignee. No writes happen yet.
6. Choose **Back to editing** to keep editing the same draft, or **Cancel** to
   leave without applying it. Choose **Confirm changes** to apply the reviewed
   plan. A changed checklist requires another review before confirmation.

An exact title match preserves the existing item's identity and metadata;
its order or checked state may still change. Changing a title in this text
editor can instead remove the old item and create a new one. The new item
does not automatically inherit its predecessor's due date or assignee. Use
the individual item editor when you want to rename that same item.

The checklist's items are replaced to match the confirmed text, in the order
the lines appear, with `[x]`/`[ ]` controlling their checked state. Confirmation
does not bypass server permissions. Writes are awaited, but are not a single
transaction: if one fails, some changes may already have succeeded. The editor
shows an error and requires another review before retrying. The stale-review
check is client-side and does not eliminate races during application.

### Preview regression tests

```sh
node --test tests/checklistTextEditPreview.test.cjs
node tests/checklistItemsAsText.test.cjs
```

With a local test/development server and its MongoDB running, the browser
regression creates isolated fixtures and cleans them up. It does not use an
existing person's board. Set the browser path when Puppeteer's default browser
is not installed:

```sh
CHROMIUM_PATH=/path/to/chrome npm run test:e2e:checklist-preview
```

`WEKAN_BASE_URL` and `WEKAN_MONGO_URL` select the app and database. By default
they are `http://localhost:3000` and `mongodb://127.0.0.1:3001/meteor`.

## Prerequisites

- Both actions require the same permission as editing the checklist itself
  (a board member who can modify the card).
- Automatic reset needs no extra setup beyond picking an interval - there is
  no separate cron/service to configure.

### Checklist deadlines

A checklist may have its own optional due date, independent of item due dates.
Use the clock control beneath its title to select a date and time with the
shared calendar popup. Its badge uses the selected member calendar and existing
due-date colors. Open the badge to edit or delete the deadline. Read-only
viewers see the date without editing controls. Checklist and item deadlines
are also readable and writable through the REST API; see [API docs](../../API/Checklists.md).
