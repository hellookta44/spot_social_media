# Valuation Report Generator

Enter property data and the app builds the bank valuation report: land and building values, forced sale value, photos and maps. You can then download it as an A4 PDF.

## Install (desktop app)
Download the installer from the repository's **Releases** page. Look for the release named "Valuation Report Generator".

- **Windows:** run `Valuation-Report-Generator-…-win-x64.exe`. Windows SmartScreen may say "Windows protected your PC" because the app is not code-signed. Click **More info → Run anyway**.
- **Mac:** open the `.dmg` (`arm64` for Apple Silicon M1–M4, `x64` for Intel) and drag the app into Applications. The first time, right-click the app and choose **Open**, or go to **System Settings → Privacy & Security → Open Anyway**.

The desktop app works fully offline.

## Using it
Most fields are choices you tap (property type, construction quality, utilities, rooms per floor, boundaries, forced-sale factors). Each choice list has a **Custom** option. The app writes the report sentences from your choices, and you can still edit any of them; **Use the automatic text again** switches back. Land area can be entered as Marla + Sft or as feet-and-inches dimensions, and it is converted to Marla automatically.

1. Work through the 14 steps in the left sidebar. The A4 preview on the right updates as you type, and the totals stay visible at the bottom of the sidebar.
2. Click **Download PDF**.
3. **Save** writes a project file (`.json`) that includes the photos. **Open** loads it back. Your work is also saved automatically on your computer.
4. Firm name, signatory, signature or stamp, and letterhead space are set under **Firm & letterhead**. They are kept when you start a **New** report.

## Calculations (same as the Excel sheet in the reference Word file)
| Item | Formula |
|---|---|
| Land value | Land area (Marla) × rate per Marla |
| Each floor | Covered area (sft) × rate per sft |
| Building value | Sum of floors + lump-sum items |
| Forced sale value | Market value × (1 − 15%). The percentage can be changed |
| Totals | Land + building |

**Sample** fills in fictional data that uses the reference report's figures. The totals should come to Rs. 4,706,800 market value and Rs. 4,000,780 forced sale value.

## For developers
- `index.html` is the whole app: plain HTML/JS with no build step. `lib/` holds jsPDF and html2canvas so it works offline.
- `desktop/` wraps it in Electron:
  - `npm install`, then `npm start` to run it.
  - `npm run dist:win` or `npm run dist:mac` to build installers.
- Installers are built by `.github/workflows/valuation-desktop.yml` on GitHub's Windows and macOS runners, and are published to Releases whenever `valuation-report-app/` changes. To release a new version, bump `version` in `desktop/package.json`.
