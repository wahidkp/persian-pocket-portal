# Roadmap

## Admin user transactions, blocking and direct message (Dec 16, 2026)
- [x] Profile back row, transaction grid with detail and receipt image, one-tap block/unblock with the blocked-customer notice, and the direct message steps (targeted checks pass; live Telegram not exercised)

## Admin user profile and balance changes (Dec 16, 2026)
- [x] Supplied profile text and four button rows, add/deduct prompts, admin confirmations and customer notices; amount applied without a confirm step (targeted checks pass; live Telegram not exercised)

## Empty «سرویس‌های من» and unavailable «خرید سرویس» (Dec 16, 2026)
- [x] Supplied texts, check-again | support row and the still-unavailable toast (targeted checks pass; live Telegram not exercised)

## Remove the receipt photo once an admin acts (Dec 16, 2026)
- [x] Reject and approve replace the photo with a text-only message; back re-sends the photo (targeted checks pass; live Telegram not exercised)

## Receipt rejection steps on the admin alert (Dec 15, 2026)
- [x] Reason list, custom reason, rejected caption and customer notice with the supplied texts and buttons (targeted checks pass; live Telegram not exercised)

## Receipt photo as the admin alert (Dec 15, 2026)
- [x] Send the receipt image with the new caption and a single approve/reject row; approve/reject rewrite the caption (targeted checks pass; live Telegram not exercised)

## Uploaded 4-step Buy Service flow (Dec 13, 2026)
- [x] Apply the four step texts with progress bars, the button rows, and cancel → main menu
- [x] Order summary shows ready / short-of-funds status and swaps pay for add funds (targeted checks pass; live Telegram not exercised)
- [x] Discount button after a code is applied — owner chose the remove-code button on step 4

## Purchase creation failure (Dec 12, 2026)
- [x] Reproduced missing gen_random_bytes in the service trigger; applied schema-qualified extension fix
- [x] Live rollback check passed: service identity, wallet debit, paid order and duplicate prevention; 11 targeted tests and lint passed. Full panel creation/delivery in Telegram remains unverified.

## Customer Main Menu buttons (Dec 12, 2026)
- [x] Apply the requested trial-unavailable, guide, support and account rows using the existing menu:home action
- [x] Verify all four buttons clear active input and show the welcome menu (38 targeted checks and lint pass; live Telegram not exercised)

## Receipt message spacing (Dec 11, 2026)
- [x] Collapse the user confirmation and admin receipt alert to single newlines inside blocks, one blank line between the four sections
- [x] Verify both layouts with exact-string tests (29 targeted checks; live Telegram not exercised)

## New top-up receipt alert (Dec 11, 2026)
- [x] Apply exact alert text and two-row keyboard, with receipt viewing as a reply
- [x] Verify approval, rejection, wallet safety and customer notifications (64 targeted checks; live Telegram not exercised)

## Uploaded wallet top-up flow (Dec 11, 2026)
- [x] Separate preset selection from custom amount input and apply the supplied messages and button rows
- [x] Verify custom-input navigation, limits, receipt deadline and administrator notification (31 targeted checks; live Telegram not exercised)

## Transactions home message and menu (Dec 3, 2026)
- [x] Apply the requested text, live period counts and exact keyboard rows
- [x] Connect date ranges, existing filters/search and CSV export without changing financial mutations
- [x] Verify targeted tests and regenerate the bot message reference (live Telegram display not exercised)

## Finance home message and menu (Dec 3, 2026)
- [x] Apply the requested summary and seven-button menu, keeping existing financial actions and using live totals
- [x] Verify finance callbacks and regenerate the bot message reference (49 targeted tests pass; live Telegram display not exercised)

## Bring the uploaded ApexNet bot online in this project (Nov 30, 2026)
- [x] Copy bot code, install the Telegram library, enable the database and rebuild all bot tables and actions with their settings rows
- [x] Save the bot token and an encryption key
- [x] Register the Telegram webhook on the stable dev address; a signed test message was processed and real messages arrive
- [x] Admin main menu as a Telegram reply keyboard (like the customer menu)
- [ ] One-minute scheduler timer is created but only runs once the app is published; after publishing, move the webhook to the published address
- [ ] Existing data (users, servers, services) from the old project — waits on the owner's export
- [ ] 53 older tests that came failing with the upload (stale expected texts) — not caused by this import

## Admin menu per the owner's written spec (Nov 30, 2026)
- [x] Five-row admin reply keyboard, console message wording, support button → support-contact settings, back buttons return to the console
- [x] Dashboard and ticket list removed from the menus (owner's choice)

## Remix bring-up (Dec 1, 2026)
- [x] Bot token and encryption key replaced with the owner's new values
- [x] Singleton settings rows re-inserted: scheduler, support contact, forced membership, referrals, free trial, card payments, thank-you message, admin marker
- [x] One-minute scheduler timer recreated
- [x] Telegram webhook registered on the stable dev address; a signed update was accepted, an unsigned one rejected
- [ ] Scheduler only starts writing once the app is published (ticks call the published URL); after publishing, move the webhook to the published address
- [ ] Existing data (users, servers, services) from the old project — waits on the owner's export
- [ ] Older tests that came failing with the upload (stale expected texts) — not caused by this import

## Migration to this project (Dec 2026)
- [x] Bot code, database and Telegram connection moved here
- [x] Apply «💰 مالی» design doc (all levels, success/error states): payments and review, ledger, wallet totals, refunds, comparative reports and single-card settings; 71 targeted tests pass (live Telegram display not exercised)
- [ ] Apply «🎯 تشویقی» design doc (discounts, trial, referrals)
- [ ] Publish, then point the webhook and one-minute scheduler at the published URL
