// Sirf yahi file edit karein. Jo cheez nahi chahiye usay "" ya [] kar dein.
const portfolioData = {
  name: "Malik Khuram",
  roles: ["Video Editor", "Graphic Designer"],
  tagline: "I edit videos and design graphics for small businesses and creators.",
  profileImage: "images/profile.png",
  about: "I’m Malik Khuram, a video editor and graphic designer from Sheikhupura, Pakistan. I have 3 years of video editing experience, and I work with small businesses, brands and content creators who want to look professional online. I edit ads, reels, brand videos and YouTube content, and I design social media posts, thumbnails, logos and banners. I start by understanding your message and your audience, then create videos and designs that are clear, eye-catching and true to your brand. I keep communication simple, take your feedback seriously and deliver on time.",

  info: {
    City: "Sheikhupura, Pakistan",
    Email: "malikking78612345ali@gmail.com",
    Phone: "+92 329 5529228",
    Experience: "3 years",
    Languages: ""
  },

  services: [
    { title: "Video editing", text: "Complete editing for ads, reels, brand promos and YouTube videos. Send me your raw footage and I’ll turn it into a finished video: choosing the best moments, cutting out the extra parts, and adding captions, transitions, music, colour correction and clean sound. Each video is prepared in the right size for its platform, whether that’s Instagram, Facebook, TikTok or YouTube." },
    { title: "Graphic design", text: "Designs that give your business a clear, consistent look: social media posts, YouTube thumbnails, logos, banners, posters and ad creatives. Tell me about your brand and what you need the design to do, and I’ll take care of the layout, colours and text, then refine it with your feedback. You’ll get final files sized for where you plan to use them." }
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
    // Graphic design
    "Social Media Posts",
    "Thumbnail Design",
    "Logo Design",
    "Banners & Posters",
    "Ad Creatives",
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
    { title: "MA English", place: "Govt. Post Graduate College, Sheikhupura", year: "2018 – 2022" }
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

// ===== About ke baad 2 buttons: View Portfolio aur Hire Me =====
// Hire Me ka link upar links > Fiverr se aata hai.
window.addEventListener("load", function () {
  const find = (ids) => ids.map((id) => document.getElementById(id)).find(Boolean);
  const about = find(["about", "about-me", "aboutMe", "about-section"]);
  if (!about || document.getElementById("about-buttons")) return;

  const box = document.createElement("div");
  box.id = "about-buttons";
  box.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;justify-content:center;grid-column:1/-1;flex-basis:100%;margin-top:28px;";

  const addButton = (text, css) => {
    const a = document.createElement("a");
    a.textContent = text;
    a.style.cssText = "display:inline-block;padding:12px 26px;border-radius:8px;font-weight:600;text-decoration:none;" + css;
    box.appendChild(a);
    return a;
  };

  const view = addButton("View Portfolio", "border:2px solid currentColor;color:inherit;");
  view.href = "#projects";
  view.addEventListener("click", function (e) {
    const target = find(["projects", "portfolio", "work", "project"]);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });

  const hire = addButton("Hire Me", "border:2px solid #15803d;background:#15803d;color:#ffffff;");
  hire.href = portfolioData.links.Fiverr;
  hire.target = "_blank";
  hire.rel = "noopener";

  // Agar About ke andar .container ho to buttons usi mein lagte hain
  (about.querySelector(".container") || about).appendChild(box);
});
