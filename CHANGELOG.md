# Changelog

Release notes for Resell Studio on the Mac. `scripts/release.sh` publishes each version's section with its release,
and the website shows this file.

## Unreleased

## 0.5.4 (2026-12-12)

- Details and listings written with Claude ask for their fields in the same order every time, as they do with Gemini.

## 0.5.3 (2026-12-12)

- With two library windows open, Edit ▸ Undo (⌘Z) undoes the changes and deletes made in the window you're in.
- Listing descriptions no longer mention the price, which belongs in the marketplace's own price field. Drafts
  written before keep their text until they are written again.

## 0.5.2 (2026-12-11)

- Details and listings can run on Anthropic's Claude models: add an Anthropic API key in Settings ▸ AI and pick the
  provider and model for each task under AI Models. Price search and photos keep using Gemini, and nothing switches
  until you pick it.

## 0.5.1 (2026-12-11)

- Deleted items can be brought back with Edit ▸ Undo (⌘Z), with their photos, details, listings and history; deleting a
  project can be undone too. Deleting still asks first.
- Undoing the delete of an item whose photos were generating lists those photos under Generated as "Cancelled when the
  item was deleted", with Try Again; its AI Requests show them as cancelled. Nothing restarts or is charged on its own.

## 0.5.0 (2026-12-10)

- Deleting an item while its photos are generating no longer crashes, and its queued and running jobs stop instead of
  generating paid photos nobody keeps.
- Deleting items now asks first ("Delete 3 Items?"), because a delete can't be undone for now: ⌘Z after deleting an
  item could crash the app.
- Deleting an item while photos are still importing into it, or while their shots are being recognised, no longer
  crashes; the import is dropped. An item deleted in one window, or with its project, no longer stays selected in
  another.
- When Gemini's rate limit is reached, every queued request now waits for Gemini's retry time instead of only the one
  that hit it, so a big batch of Full Sets finishes instead of ending in "rate limit" failures.
- You choose which original photos Share sends: an original's context menu has Include in Share, and a share mark on
  the tile shows which ones go out. Unchanged photos still follow the old rule.
- With every photo left out of Share, the Listings tab's Share Photos button stays, disabled, and its tooltip says
  why. The history names the photo each Include in Share change was for ("Brand Label left out of Share").
- While Gemini requests run, the toolbar shows Activity with the batch's progress. It opens a list of every waiting and
  running request by item, says when a rate limit has paused the queue and for how long, and cancels one item's
  requests or all of them.
- When Gemini's quota is used up for longer than 10 minutes (such as the daily quota), requests now fail right away
  with the rate-limit message instead of waiting for hours, and one rate limit never pauses the queue longer than 10
  minutes.
- Window ▸ Activity opens the same list from the menu bar while requests run. The list is only as tall as its rows, and
  its header no longer says "0 running" or "0 waiting".
- A rate limit whose retry time Gemini sends as something unreadable (such as "inf") no longer crashes the app; the
  queue pauses for a minute instead.
- A request that fails because Gemini's quota is used up for longer than 10 minutes now says "Gemini's quota is used
  up. Try again later." instead of telling you to try again in a minute.

## 0.4.0 (2026-12-09)

- Finance now opens wide enough to show Profit without scrolling (a window you've sized before keeps its size). To
  List, To Sell and To Ship are now one Duration column, from the day an item was added; hover it for the split.
- Mark as Shipped… asks for Fees & Shipping while the item has none, so the posting cost is recorded with the
  shipment.
- The Photos tab's Rejected section has Delete All: it deletes every rejected photo at once, in one undo step.
- A generation the Image Key is rejected for now says "Gemini rejected the Image Key" instead of blaming the API key.
- Re-reviewing rejected photos in the compare sheet moves on to the next rejected one instead of closing, so several
  can be rescued in one go.
- Settings ▸ Gemini takes an optional Image Key. Photos and backgrounds are generated with it, so their cost and quota
  go to their own Google Cloud project; text work keeps the main key. Without it, nothing changes.
- Mark as Sold… and a sold item's inspector ask where it sold (Sold Via: Vinted, eBay or Elsewhere). Picking a platform
  ends the item's listing there, so "Still listed on …" warns only about the others, and the export carries `sold_platform`.
- A sold item's inspector has a Fees & Shipping field for what the sale cost you. Finance takes it off Profit,
  shows it as a column and in the totals, and the export carries it as `fees_shipping`.
- With All Items showing, the library lists drafts first, then listed, sold and shipped items, each group in the
  order picked under Sort.
- Rejected generated photos move out of the Photos tab's Generated grid into a collapsed "Rejected" section below
  it, which shows how many there are. Opened, its photos can still be compared, reviewed again or deleted.

## 0.3.0 (2026-12-09)

- Undoing an import of several photos takes them all back, with their History entry, in one step.
- A tracking link typed into the Tracking field by hand, instead of pasted, no longer leaves its half-typed beginning
  stored as the tracking number.
- The Generate menus' Use Hero Quality item says that holding ⌥ gives the other quality for one photo.
- The sale summary under a sold item's header shows only while the inspector is hidden, so its values no longer appear twice.
- Photos added one after another show as one History entry ("Added 3 Photos") instead of one per photo.
- A sold item's inspector lists Sold For, Sold On, then Paid, in Mark as Sold…'s order, and the empty Tracking field's
  placeholder is no longer monospaced.
- A sold item shows its sale under the header: what it sold for and when, and its tracking number, carrier and Open link
  once shipped. Its Photos tab folds the shot checklist away.
- Try Again on a failed generation and Generate Background in Studio ▸ Shots show ≈ their cost, like the Generate menu.
  Kids' items' Generate menu says Mannequin and On Model are "Not available for kids’ clothes", and a batch Full Set
  names that reason for the kids' items it skips.
- Empty fields say "Not set" everywhere (Details, Paid, Sold For). An unset carrier is "Automatic" in the inspector as
  in Mark as Shipped…, naming the carrier read from the number, and dates (Added, Finance's Sold) are numeric like Sold On.
- Choosing Sold or Shipped for one item (in a Status picker or a card's Set Status) opens Mark as Sold… or Mark as
  Shipped…, so a sale is always recorded with its price and date. Moving an item back still changes it at once.
- Sold items' cards say "Needs Shipping", like a draft's next step, so the "N to ship" filter shows why each is there.
- A listed item's header offers Mark as Sold…, and a sold one's Mark as Shipped…, where a draft shows its next step.
  Sold and shipped items no longer show the department hint on Photos.
- Small grey text (dates, costs, SKUs, the history and AI requests in the inspector) is darker in light mode and
  lighter in dark mode, so it reads at 4.5:1 on every background.
- Sort, New Item and the search field stay put when you select or deselect items.
- The menu bar has the item's on-screen commands: Item ▸ Add Photos…, Generate, Review Photos, Copy Listing, Write
  Listings Manually and Share Photos. View ▸ Sort By, Filter and Ready to List do the same as the toolbar's Sort, the
  status filter and "N ready to list".
- Mark as Sold… asks for the sale price (the asking price filled in), the date and, if missing, what you paid. Mark as
  Shipped… asks for the tracking number or link and the carrier. Both are in the item's status menu, the Item menu
  and the grid's context menu (for one item), and each is one ⌘Z.
- Every Generate item shows about what it costs before you click it ("Full Set · 5 Photos · ≈ €0.47"), from the
  prices in Settings ▸ Costs. A Full Set for several selected items shows the batch total and asks first when it's
  over €2.
- Generate menus start with a "Use Hero Quality" checkmark that stays as you set it. Holding ⌥ picks the other
  quality for a single photo. An item's On Model person is now chosen in Details, beside Department, and each preset
  ends with "Edit Angles…", which opens Studio ▸ Shots on that preset.
- An item's header shows the draft's next step, worded as on its card ("Needs Price"). Click it to open the tab
  where that step is done. The Photos tab says when Mannequin and On Model need a department, with a link to Details.
- Each draft in the library says what it needs next: Needs Photos, Needs Back Photo, Needs Details, Needs Price,
  Needs Listing, or Ready to List. "2 ready to list" beside the status filter shows only the drafts that are ready.
- A draft's header has a Prepare Listing button: one click extracts the details, estimates the price and writes the
  listings, the same as ⇧⌘L. In a narrow window it shrinks to its symbol.
- When generated photos wait for review, the Photos tab shows "Review 2" beside the approved count. Click it to
  approve or reject them one by one, starting with the first one waiting.
- A long listing title wraps onto a second line instead of being cut off at the field's edge, so a full 80-character
  eBay title is readable. Line breaks pasted into a title become spaces.
- The Athletic Women's Model has a fitter, stronger build: muscular shoulders and arms, a small waist, round glutes
  and strong thighs, so sportswear and fitted pieces show as they look on a trained body. Photos made before keep
  the earlier model.

## 0.2.0 (2026-11-27)

- The first launch of this version updates the library for purchase prices, measurements and where items are
  listed; after that, earlier versions can no longer open it.
- Mark each listing draft "Listed on Vinted" or "Listed on eBay" and paste its link. Once the item is sold, Item
  Info warns "Still listed on eBay" with Open and Ended, so it doesn't sell twice.
- Enter what you paid for an item in its Item Info. Finance subtracts it, so Profit is sold price minus purchase price
  and AI cost, with a Paid column and total. The export has a purchase_price column.
- With several items selected, run Extract Details, Estimate Prices, Write Listings or a Full Set for all of them, and
  move or export them. The items stay selected, and a line says how many ran and why the others were skipped.
- Finance: "2 items without a sold price" lists those items, Sold For can be entered right in the table, the
  columns sort, and double-clicking a row shows the item in the library.
- The item grid works from the keyboard: the arrow keys move the selection, Shift with an arrow extends it, and Space
  opens Quick Look. Shift-click now extends from the item you clicked last.
- The library shows "3 to ship" beside the status filter while sold items wait to go out. Click it to list them.
- "Models" now always means the people your clothes are shown on. The Studio row is Models & Mannequins, Gemini's
  models are AI Models in Settings, and the model behind an estimate shows when you hover over it.
- Settings has a General tab with Price Tracking and Open at Login, which were under Costs. Removing the Gemini API
  key now asks first.
- Review a whole set in one compare sheet: Approve and Reject move on to the next photo to review, ← and → step
  through the photos, and Approve All approves the rest.
- The Generate menu lists each preset once. Hold ⌥ to turn every entry into its Hero Quality version.
- Error messages show in full when you hover over them and can be selected to copy. A missing or rejected API key,
  or an unavailable model, offers Open Settings… beside the message.
- Menus acting on several items name them in full: "Set Status of 4 Items", "Move 4 Items to Project".
- Share sends the approved front first, then the other approved views and poses, then the label, detail and defect
  originals. Make Cover, on an approved photo's menu, puts it first and on the item's card.
- The window narrows to half a 13-inch screen, to sit beside the browser you paste listings into. Narrowing hides
  the inspector first, then the sidebar, and widening brings back what it hid.
- Item ▸ Prepare Listing (⇧⌘L) reads the details, estimates the price and writes the listings in one go, and the
  item's header shows which step is running. Extract Details, Estimate Price and Write Listings now work on any tab.
- Studio ▸ Shots: clicking an angle on the dial only previews it. The switch under the preview puts it in the
  Generate menu and Full Set, so looking around never changes a set's photo count.
- Prices read the same everywhere: whole euros as "59 €", others with two decimals ("59,50 €"). The listing's Copy
  button copies the price exactly as shown, in the listing's language.
- Details has a Measurements section: add chest, length, sleeve and others in centimetres, and they go into the
  written listings and the export. The inspector's notes are now Private Notes, which never reach a listing.
- A photo that fails to generate now says so in the Photos tab, with the reason, Try Again and Dismiss. When a
  Full Set's front fails, it also says how many other views weren't made, and Try Again makes the whole set.

## 0.1.1 (2026-11-27)

- Each photo is stored once instead of twice, which frees about half of the space your library takes on disk. The
  first launch of this version converts the library; after that, earlier versions can no longer open it.
- Two new On Model people: a curvy women's model and a fuller men's model. Every model, the standard ones
  included, can now be shot in the four poses.

## 0.1.0 (2026-11-27)

The first release of Resell Studio: prepare used clothing for resale on Vinted and eBay, from photos to a finished
listing.

- Photograph or import an item, and Resell Studio reads its brand, size and materials from the labels.
- Generate listing photos: flat lay, studio, ghost mannequin, mannequin and On Model, from any angle, in a full set
  that shares one look and background, or in poses on the athletic model.
- Get a price estimate from comparable listings, and listing texts in German or English for Vinted and eBay.
- Track listings, sales, shipping and your finances. Take photos with your iPhone straight into an item with File ▸
  Import from iPhone.
- Installs from a signed installer into Applications, and updates itself (Resell Studio ▸ Check for Updates…).
