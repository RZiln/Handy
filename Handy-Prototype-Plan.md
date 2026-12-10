# Handy | Website prototype plan

## What the prototype should prove

A homeowner can describe a repair once, receive several understandable quotes and book someone with confidence. A successful walkthrough ends when the customer can say who is coming, when they are coming, what work they agreed to and how much it will cost.

## One job to design around

A customer in Vilnius has bought a new mixer tap and needs it installed. They take a photo of the sink and another of the cupboard underneath. They know the cupboard is 60 cm wide, but they do not know the pipe diameter. They want someone this week and are willing to pay a little more for an earlier visit. Build this complete interaction first, then test the same screens with a different trade.

## Customer journey

| Screen | What the customer sees and does | What carries forward |
|---|---|---|
| 1. Choose the work | Open directly on “What do you need help with?” Choose Plumbing, Electrical, Painting, Carpentry, Assembly or Other. Picking Plumbing reveals jobs such as replace a tap, fix a leak or other plumbing work. | Category and job type determine the next questions and eligible demo contractors. |
| 2. Describe the job | Add a short description, neighbourhood and preferred timing. Pick photos from the device, preview them and remove any mistaken selection. Offer sample photos for a presenter using a school computer. | Keep the description, photos and timing when the customer goes back to edit. |
| 3. Add measurements and review | Show fields relevant to the job. Painting asks for wall width and height in metres and previews area. Tap installation offers under-sink clearance in centimetres. Electrical work can ask for fixture count. Allow “I don’t know” and show the request summary before submission. | “Get demo quotes” submits one snapshot of the request. Require a category, job description, area and timing. Photos and dimensions are optional. |
| 4. Compare quotes | Reveal three matching contractors one at a time. Each card shows a name, trade, rating with review count, total in euros, earliest slot and what the price includes. Let the customer sort by price or rating and inspect an offer immediately. | Selecting an offer carries its contractor, scope, total and available slots into checkout. |
| 5. Book and confirm | Pick an available time, review the job and price together, then press “Confirm demo booking”. Show a receipt with booking reference, contractor, appointment, scope and agreed total. | Keep the receipt on refresh. “Start another request” resets the walkthrough. |

## Make the quotes worth comparing

Use fictional profiles and fixed demo prices. Give each contractor a reason someone might pick them. For the tap replacement, all three include labour, travel and leak testing, and the customer supplies the new tap.

| Contractor | Total | Availability | Rating |
|---|---:|---|---|
| Jonas K. | €55 | Friday afternoon | 4.7 (28 reviews) |
| Rūta M. | €68 | Wednesday morning | 4.9 (46 reviews) |
| Tomas B. | €80 | Tuesday afternoon | 4.8 (63 reviews) |

For a repeatable presentation, anchor these sample slots to a fictional demo week and show the same weekday and date through checkout. For Painting, use a small category-specific fixture with a base charge and a per-square-metre rate. Changing a 3 × 2 m wall to 4 × 2 m should update the area from 6 to 8 m² and change those quotes. If the area is unknown, offer a clearly priced assessment visit and carry that scope to the receipt.

## Visual and motion direction

Use a warm off-white background, charcoal text, a deep green primary button and real repair photos. Give category tiles a simple icon and plain-language label. On desktop, keep the request form on the left and a compact job summary on the right. On mobile, put the summary behind “View request” and stack quote cards vertically so the prices and dates line up.

When the customer submits, open the offers screen immediately with their job title at the top. After roughly half a second, fade and slide the first card up slightly. Append the next two about a second apart. Reserve space so a new card never moves the button someone is about to press. Keep keyboard focus steady. With reduced motion enabled, show all three immediately. Label the screen “Demo offers” and use locally bundled photos so the animation is dependable during a presentation.

## Implementation milestones

Suggested stack for a solo build: React, Vite and plain CSS. Store categories, contractors and availability in local fixtures. Use component state for the active request and browser storage for the final receipt. Display selected photos using local preview URLs and release them when removed. The demo can run entirely in the browser.

| Order | Work package | Completion check | Estimated effort |
|---|---|---|---:|
| 1 | Sketch the five screens at phone and desktop widths. Prepare the tap scenario, photos and contractor fixtures. | The entire sample booking can be walked through on paper. | 2–3 h |
| 2 | Build category selection, request inputs, photo previews, measurements and review. | A tester can correct a photo, skip an unknown measurement and edit the request without losing other entries. | 4–6 h |
| 3 | Build matching, category-specific quote fixtures, staggered arrivals, sorting and offer details. | Electrical requests show electricians. Sorting preserves the selected contractor. Painting dimensions affect pricing. | 3–5 h |
| 4 | Build slot selection, final review, confirmation and restart. | The chosen slot and exact quote appear on the receipt. Double-clicking confirm creates one booking. | 2–3 h |
| 5 | Test phone layout, keyboard access, reduced motion and the presentation flow. Publish a static build and keep a local copy for class. | A classmate can complete a booking unaided on a phone and explain why they chose their contractor. | 2–3 h |

Estimated total: 13–20 hours for one developer, assuming prepared sample images and straightforward styling. If time gets tight, finish Plumbing and Painting end to end and show only the working categories for the presentation.

## Presentation walkthrough

1. Ask the audience whether they would take a cheaper appointment or pay more to get the repair done sooner.
2. Select Plumbing → Replace a tap. Add the two sample photos and enter the 60 cm cupboard width.
3. Submit the request and let the offers arrive. Point out the €55 Friday option and the €68 Wednesday option. Book the Wednesday appointment to demonstrate the trade-off.
4. Open the receipt and verify the contractor, slot and total. If time allows, start a painting request and change a wall dimension to demonstrate how the information changes the quote.

Accounts, live contractor bidding, messaging and payments are follow-up work after the customer flow has been tested. The prototype succeeds if customers can make and verify a meaningful booking decision using simulated offers.
