// Sirf yahi file edit karein. Jo cheez nahi chahiye usay "" ya [] kar dein.
const portfolioData = {
  name: "Malik Khuram",
  roles: ["Video Editor"],
  tagline: "I edit videos for small businesses and creators.",
  profileImage: "images/profile.png",
  about: "I’m Malik Khuram, a video editor from Sheikhupura, Pakistan, with 3 years of experience. I work with small businesses, brands and content creators who want their videos to look professional and hold people’s attention. My work includes ads, reels, brand videos and YouTube content. I start by understanding your message and your audience, then shape the footage around them with clean cuts, smooth pacing, clear captions and balanced sound. I keep communication simple, take your feedback seriously and deliver on time.",

  info: {
    City: "Sheikhupura, Pakistan",
    Email: "malikking78612345ali@gmail.com",
    Phone: "+92 329 5529228",
    Experience: "3 years",
    Languages: ""
  },

  services: [
    { title: "Video editing", text: "Complete editing for ads, reels, brand promos and YouTube videos. Send me your raw footage and I’ll turn it into a finished video: choosing the best moments, cutting out the extra parts, and adding captions, transitions, music, colour correction and clean sound. Each video is prepared in the right size for its platform, whether that’s Instagram, Facebook, TikTok or YouTube." }
  ],

  // Jo tool aap use nahi karte usay list se hata dein
  skills: [
    // Video editing
    "Video Ads",
    "Instagram Reels",
    "Brand Reels",
    "Promo Videos",
    "YouTube Videos",
    "YouTube Shorts",
    "Captions & Subtitles",
    "Colour Correction",
    "Sound Editing",
    // Tools
    "Premiere Pro",
    "CapCut"
  ],

  // category se filter buttons khud bante hain
  // Apna project add karne ke liye neeche wali line [ ] ke andar likhein (shuru ke // hata kar):
  // { title: "Video ka naam", category: "Video", image: "images/project1.jpg", text: "Choti si detail.", link: "https://youtube.com/..." }
  projects: [],

  // Misaal: { title: "Degree ka naam", place: "College ka naam", year: "2020 – 2024" }
  education: [
    { title: "BS English", place: "Govt. Post Graduate College, Sheikhupura", year: "2018 – 2022" }
  ],

  // link mein certificate ki image ya PDF ka path dein
  // Misaal: { title: "Course ka naam", place: "Institute ka naam", year: "2024", link: "" }
  certificates: [],

  links: {
    Facebook: "",
    Instagram: "",
    Fiverr: "https://www.fiverr.com/users/khuram_malik37/",
    Upwork: "https://www.upwork.com/freelancers/~015f553eb628523017",
    WhatsApp: "https://wa.me/923295529228"
  }
};
