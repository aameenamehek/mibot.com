MiBOT V5 - Clean Solutions Visual Update

Changes in this build:
- Solutions MiRiS, MiNAV and MiBOXX now use one clean full solution image per slide.
- Removed decorative terminal/HUD/telemetry mockups and floating dashboard-style overlays from solution visuals.
- Removed colored location dots from Global Presence/footer chips.
- Shared MiBOT logo asset is used consistently in the floating header and footer.
- Existing page functions, navigation, cursor behavior and overall layout are preserved.

----------------------------------------------------------------------
PAGE ADDRESSES (URLs)
----------------------------------------------------------------------
  domain/                    Home
  domain/solutions           Solutions
  domain/solutions/miris     MiRiS
  domain/solutions/minav     MiNAV
  domain/solutions/miboxx    MiBOXX
  domain/outcomes            Outcomes
  domain/Usecases           Usecases   (was usecases.html)
  domain/about               About Us
  domain/contact             Contact
  (also used by footer links: /solutions/indoor-amr, /solutions/outdoor-amr,
   /solutions/dashboard)

How it works:
- Each page is a folder with an index.html inside (about/index.html, ...).
  Works on any static host with no server configuration.
- On the Solutions page the address bar follows the slide you are on.
- ALL Solutions content is in ONE file: solutions/index.html.
  The small folders solutions/miris/, solutions/minav/, ... only open that
  page at the right slide. Do not put content in them.
- Old links (about.html, solutions.html#miris, usecases.html ...) redirect
  to the new addresses.

Upload the whole folder as-is, keeping the folder structure.
Local preview: run  python -m http.server 8000  in this folder and open
http://localhost:8000/

To rename a Solutions section (example: miris -> miris-ai):
  1. Rename folder  solutions/miris  ->  solutions/miris-ai
  2. solutions/index.html:  id="miris"  ->  id="miris-ai"
  3. nav.js:  url('solutions/miris')  ->  url('solutions/miris-ai')  (3 places)
  4. index.html:  href="solutions/miris/"  ->  href="solutions/miris-ai/"

To rename a main page (example: Usecases -> use-cases):
  1. Rename folder  Usecases  ->  use-cases
  2. nav.js: change 'Usecases' -> 'use-cases' in url(...) and isActive(...)
  3. index.html: change href="Usecases/" -> href="use-cases/"
  4. usecases.html (old-link redirect): change Usecases/ -> use-cases/
