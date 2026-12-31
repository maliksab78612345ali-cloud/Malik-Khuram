// Sirf yahi file edit karein. Jo cheez nahi chahiye usay "" ya [] kar dein.
const portfolioData = {
  name: "Malik Khuram",
  roles: ["Video Editor"],
  tagline: "I edit videos for small businesses and creators.",
  profileImage: "images/profile.png",
  about: "I’m a video editor from Sheikhupura with 3 years of experience. I help businesses and creators look good online with engaging, well-edited videos. I focus on clean cuts, clear communication and timely delivery.",

  info: {
    City: "Sheikhupura, Pakistan",
    Email: "malikking78612345ali@gmail.com",
    Phone: "+92 329 5529228",
    Experience: "3 years",
    Languages: ""
  },

  services: [
    { title: "Video editing", text: "Reels, promos and YouTube videos with clean cuts, captions, colour and sound." }
  ],

  // Apne software bhi likh sakte hain, misaal: ["Video Editing", "Premiere Pro", "CapCut"]
  skills: ["Video Editing"],

  // category se filter buttons khud bante hain
  // Apna project add karne ke liye neeche wali line [ ] ke andar likhein (shuru ke // hata kar):
  // { title: "Video ka naam", category: "Video", image: "images/project1.jpg", text: "Choti si detail.", link: "https://youtube.com/..." }
  projects: [],

  // Misaal: { title: "Degree ka naam", place: "College ka naam", year: "2020 – 2024" }
  education: [],

  // link mein certificate ki image ya PDF ka path dein
  // Misaal: { title: "Course ka naam", place: "Institute ka naam", year: "2024", link: "" }
  certificates: [],

  links: {
    Facebook: "",
    Instagram: "",
    Fiverr: "https://www.fiverr.com/users/khuram_malik37",
    YouTube: "",
    WhatsApp: "https://wa.me/923295529228"
  }
};
