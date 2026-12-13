# Borderless Learn Countries

Play [farflung.game/learn-countries](https://farflung.game/learn-countries) with country borders hidden, the same idea as the daily expedition's "Borders off" option. It also hides the hover outline, which would otherwise show a country's shape before you click. When you miss, the correct country is still highlighted.

Toggle borders with the button in the bottom-right corner or the **B** key. Your choice is remembered.

## Install

**Option A: userscript (runs automatically, updates itself)**
1. Install [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey.
2. Open **[farflung-borderless-learn.user.js](https://raw.githubusercontent.com/NavG-24/borderless-learn-countries/main/farflung-borderless-learn.user.js)** and click **Install**.

**Option B: bookmarklet (no extension)**
Open the [install page](https://navg-24.github.io/borderless-learn-countries/) and drag the button to your bookmarks bar. Click it on the learn-countries page (again after a full reload).

Desktop browsers only.

## What it does
The script runs only on `farflung.game` and only changes anything on `/learn-countries`. It makes no network requests, collects no data, and needs no special permissions (`@grant none`). It stores one setting (borders on/off) in the site's localStorage. Read the source: it's about 100 lines.

Not affiliated with Farflung. If the site changes its code, the script may stop working until it's updated.

## License
MIT
