/* =====================================================================
   MUSDA YOUTH SUMMIT — everything you need to edit is in THIS file.
   Change the text between the quotation marks, save, and refresh.
   ===================================================================== */

window.SUMMIT = {

  /* ---------- Basic details ---------- */
  year: "2027",
  tagline: "One week of worship, word and fellowship",

  // Text shown to people (write it however you like):
  dates: "00 – 11 Month",

  // First evening of the summit as YYYY-MM-DD, e.g. "2027-03-15".
  // This makes the app show the RIGHT daily quote and highlight TONIGHT.
  // Leave it as "" until you know the date (the app will then show Day 1).
  startDate: "",

  time: "5:00 – 9:00 PM",
  venue: "Nkrumah Reading Hall",
  venueNote: "Makerere University, Kampala",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Nkrumah+Hall+Makerere+University+Kampala",

  /* ---------- The one speaker for the whole week ---------- */
  speaker: {
    name: "Speaker Name",
    title: "Guest Speaker",
    bio: "Write a short introduction of the speaker here (2 or 3 sentences).",
    photo: "images/speaker.jpg"      // put the photo in the images folder; if missing, initials are shown
  },

  /* ---------- The 7 evenings (topic for each) ---------- */
  days: [
    { topic: "Topic for evening 1" },
    { topic: "Topic for evening 2" },
    { topic: "Topic for evening 3" },
    { topic: "Topic for evening 4" },
    { topic: "Topic for evening 5" },
    { topic: "Topic for evening 6" },
    { topic: "Topic for evening 7" }
  ],

  /* ---------- Daily quotes (one per day, Day 1 → Day 7) ----------
     These are taken word-for-word from "Steps to Christ" by Ellen G. White (1892).
     Replace any of them with your own favourites. */
  quotes: [
    { text: "Nature and revelation alike testify of God’s love.",
      source: "Ellen G. White — Steps to Christ, “God’s Love for Man”" },
    { text: "None are so sinful that they cannot find strength, purity, and righteousness in Jesus, who died for them.",
      source: "Ellen G. White — Steps to Christ, “Faith and Acceptance”" },
    { text: "Prayer is the opening of the heart to God as to a friend.",
      source: "Ellen G. White — Steps to Christ, “The Privilege of Prayer”" },
    { text: "Your weakness is united to His strength, your ignorance to His wisdom, your frailty to His enduring might.",
      source: "Ellen G. White — Steps to Christ, “Growing Up Into Christ”" },
    { text: "You cannot change your heart, you cannot of yourself give to God its affections; but you can choose to serve Him.",
      source: "Ellen G. White — Steps to Christ, “Consecration”" },
    { text: "Commit the keeping of your soul to God, and trust in Him.",
      source: "Ellen G. White — Steps to Christ, “Growing Up Into Christ”" },
    { text: "We have not to reconcile God to us, but—O wondrous love!—God in Christ is “reconciling the world unto Himself.”",
      source: "Ellen G. White — Steps to Christ, “Repentance”" }
  ],

  /* ---------- MOMENTS (photos & videos) ----------
     HOW TO ADD A PHOTO:
       1. Put the picture in  images/moments/   (e.g. day1-praise.jpg)
          Tip: make photos about 1600 px wide so the app stays fast.
       2. Add a line below.  day = 1 to 7
     HOW TO ADD A VIDEO (two ways):
       A) YouTube (best for long videos): upload as Unlisted, copy the ID from the link
          (youtube.com/watch?v=THIS_PART) and add:  { day: 1, type: "video", youtube: "ID", caption: "..." },
       B) A video file (short clips only, keep under ~20 MB, .mp4): copy it into
          images/moments/ and add:  { day: 1, type: "video", file: "images/moments/clip.mp4", caption: "..." },

     Examples (remove the // at the start of a line to use it):
  */
  moments: [
  { day: 1, type: "video", file: "images/moments/trials.mp4", caption: "Trials in our lives" },
],

  /* ---------- TRUTH PATH (side menu page) ----------
     Where people can get literature, and videos to watch.

     LITERATURE: one block per place or website. Fields (all optional except title):
        place   small label above the title (e.g. "Adventist Book Centre")
        title   main heading
        text    short description
        address where to find it
        phone   shows a "Call" button
        link    shows an "Open website" button
        button  your own text for the link button
     VIDEOS: upload to YouTube (Unlisted or Public), copy the ID from the link
        (youtube.com/watch?v=THIS_PART) and add a line. */
  truthPath: {
    intro: "Keep walking after the summit. Find books, Bible studies and sermons you can trust.",
    literature: [
      { place: "Free online", title: "Ellen G. White Writings",
        text: "Steps to Christ and many other books, free to read on your phone.",
        link: "https://egwwritings.org", button: "Open website" },
      { place: "Video & TV", title: "Hope Channel",
        text: "Sermons, Bible studies and programmes for every age.",
        link: "https://www.hopetv.org", button: "Open website" }
      // Example for a shop or church table (remove the // to use it):
      // , { place: "Adventist Book Centre", title: "Books & Bibles", text: "Affordable Christian books.",
      //     address: "Street, Kampala", phone: "0700 000 000" }
    ],
    videos: [
      // { title: "Why Jesus is coming again", youtube: "VIDEO_ID", note: "10 min" },
    ]
  },

  /* ---------- Registration ----------
     Paste the Google Apps Script web-app address here (see README.txt, step 4).
     While it is empty, the Register page says "Registration opens soon". */
  registerEndpoint: ""
};
