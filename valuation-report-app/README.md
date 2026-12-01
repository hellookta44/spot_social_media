# Valuation Report Generator

A single-file web app (`index.html`) that turns the data you type into a property valuation report and downloads it as an A4 PDF. Its layout follows the bank valuation report format used as the reference.

## How to use
1. Open `index.html` in Chrome or Edge by double-clicking it. There is nothing to install. Internet is needed for the PDF button, because it loads two small libraries.
2. Fill in the sections on the left. The A4 preview on the right updates as you type.
3. Click **⬇ Download PDF**. **Print** also works: choose "Save as PDF" in the print dialog to get selectable text.

## Calculations (same formulas as the Excel sheet in the Word file)
| Item | Formula |
|---|---|
| Land value | Land area (Marla) × Rate per Marla |
| Each floor | Covered area (Sft) × Rate per Sft |
| Building value | Sum of all floors + lump-sum items (gate, development, civil works) |
| Forced sale value | Market value × (1 − 15%). The percentage can be changed |
| Total market value | Land + Building |
| Total forced sale value | FSV of land + FSV of building |

You can add or remove floors, lump-sum items, dealers, utility bills, FSV factors and photo rows.

## Saving your work
- The current report is auto-saved in the browser.
- **Save project** downloads a `.json` file that includes the photos. **Open project** loads it back, so you can edit a report later or use an old one as a template.
- Firm name, signatory, letterhead space and signature or stamp are set under **⚙ Firm details** and are kept when you start a **New report**.
- **Load sample** fills in fictional data that uses the reference report's figures. The totals should come to Rs. 4,706,800 market value and Rs. 4,000,780 forced sale value.
