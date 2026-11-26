MUSDA YOUTH SUMMIT APP
======================

FILES
  index.html     the page structure (rarely needs editing)
  style.css      colours and design
  data.js        <<< EDIT THIS ONE: dates, speaker, topics, quotes, moments
  app.js         the app logic (leave alone)
  sw.js          lets the app work offline
  images/        second-coming.jpg, main.jpg, speaker.jpg, moments/
  icons/         app icons

1. TEST ON YOUR COMPUTER
   Open the folder in VS Code, open a terminal and run:
       python -m http.server 8000
   then visit http://localhost:8000
   (Or right-click index.html > "Open with Live Server".)

2. THINGS TO FILL IN (all in data.js)
   - dates and startDate (e.g. "2027-03-15"; this makes "Tonight" and the daily quote correct)
   - speaker name, title, bio, and put speaker.jpg in the images folder
   - the 7 evening topics
   - quotes (7 are already filled in from Steps to Christ)

3. ADDING MOMENTS (no upload page needed)
   Photo:  copy it into images/moments/ then add a line in data.js:
           { day: 1, type: "photo", src: "images/moments/day1-praise.jpg", caption: "Praise and worship" },
   Video:  upload to YouTube as Unlisted, then add:
           { day: 1, type: "video", youtube: "VIDEO_ID", caption: "Opening night" },
   Tip: shrink photos to about 1600 px wide first so the app loads fast on mobile data.

3b. UPLOADING A VIDEO (you never edit index.html; only data.js)
   Option A, YouTube (best, any length, no storage cost):
     1. Upload the video to YouTube (Unlisted is fine).
     2. Copy the ID from the link: youtube.com/watch?v=THIS_PART
     3. In data.js add it under moments (a day's video) or under truthPath > videos.
   Option B, a video file (short clips only, under ~20 MB, .mp4):
     1. Copy clip.mp4 into images/moments/
     2. In data.js add:
        { day: 1, type: "video", file: "images/moments/clip.mp4", caption: "Opening night" },
   Videos in Truth Path: add { title: "...", youtube: "ID", note: "10 min" } under truthPath > videos.

3c. TRUTH PATH PAGE
   In data.js > truthPath: edit "literature" (places and websites to get books)
   and "videos" (YouTube links). Examples are in the file.

4. REGISTRATION (saves to a Google Sheet that you own)
   a. Create a Google Sheet.  Extensions > Apps Script.
   b. Replace the code with:

        function doPost(e) {
          var ss = SpreadsheetApp.getActiveSpreadsheet();
          var sh = ss.getSheetByName("Registrations") || ss.insertSheet("Registrations");
          var p = e.parameter;
          sh.appendRow([new Date(), p.name, p.phone, p.course, p.year, p.church]);
          return ContentService.createTextOutput("ok");
        }

   c. Deploy > New deployment > type "Web app"
        Execute as: Me      Who has access: Anyone
      Copy the Web app URL.
   d. Paste that URL into registerEndpoint in data.js.
   You will see every registration appear as a new row in the sheet.

5. EVERY TIME YOU CHANGE ANY FILE
   Open sw.js and change VERSION ("v2" to "v3" ...) before uploading,
   so phones replace their old copy.

6. PUBLISHING
   Host over HTTPS (GitHub Pages, Netlify or Cloudflare Pages are free)
   so phones can install it from the browser ("Install the app" on the Share page).
