# Changelog

Release notes for Resell Studio on the Mac. `scripts/release.sh` publishes each version's section with its release,
and the website shows this file.

## Unreleased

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
