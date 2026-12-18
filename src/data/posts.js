import bt9 from "../assets/posts/between-tides-9.jpg";
import bt8 from "../assets/posts/between-tides-8.jpg";
import bt7 from "../assets/posts/between-tides-7.jpg";
import bt6 from "../assets/posts/between-tides-6.jpg";
import bt5 from "../assets/posts/between-tides-5.jpg";

// Between Tides issues, listed in the Newsletter section on home. Issues so far
// live on LinkedIn; the cards link out to them. Case studies are separate (see
// caseStudies.js), and outside coverage belongs in Press.
//
// Keep only the five most recent issues. Add new entries at the top (newest
// first), then delete the oldest entry, its import, and its image:
//
// {
//   date: "October 1, 2026",
//   title: "Post title as it appears on LinkedIn",
//   excerpt: "One or two sentences on what the post covers.",
//   url: "https://www.linkedin.com/pulse/...",
//   image: coverImport,
// },
//
// `image` is the post's cover (its og:image), saved into src/assets/posts and
// imported above. Save a copy rather than linking LinkedIn's media URLs, which
// are signed and can expire. Resize to ~800px wide JPEG; cards show it at 16:9.
export const POSTS = [
  {
    date: "December 16, 2026",
    title: "Between Tides #9: Shrimp in Iowa cornfields, hackers in your freezer",
    excerpt:
      "Why Midwest farmers are raising shrimp indoors and whether the numbers add up, how hackers spoiled supermarket freezers across Europe, and why AI may end up helping defenders more than attackers. Plus how Crocker & Winsor uses our CRM.",
    url: "https://www.linkedin.com/pulse/between-tides-9-shrimp-iowa-cornfields-hackers-your-freezer-zywsc",
    image: bt9,
  },
  {
    date: "December 2, 2026",
    title: "Between Tides #8: 146 pages of paperwork to ship fish?",
    excerpt:
      "How the EU's catch-certification rules turn one seafood export into a 146-page package, what happens to brands when AI agents pick the shrimp in your grocery cart, and what Claude's proof of the Riemann hypothesis means for learning to ask the right questions. Plus our direct order portal with Greenhead Lobster.",
    url: "https://www.linkedin.com/pulse/between-tides-8-146-pages-paperwork-ship-fish-nammu-ai-gapje",
    image: bt8,
  },
  {
    date: "November 18, 2026",
    title: "Between Tides #7: Seafood without fish?",
    excerpt:
      "Why cultivated seafood is so hard to scale, where plant-based seafood has a better shot (and why texture is the sticking point), and what Beyond Meat's slump says about demand. Plus a look inside Nemo with Todd Rushing of Stavis Seafoods.",
    url: "https://www.linkedin.com/pulse/between-tides-7-seafood-without-fish-nammu-ai-wwujc",
    image: bt7,
  },
  {
    date: "November 4, 2026",
    title: "Between Tides #6: What an AI bust could mean for seafood",
    excerpt:
      "Cracks in the AI boom, how AI suppliers are financing their own customers, and what a bust would mean for seafood: customer spending, access to credit, and the software tools you rely on. Plus a Topgolf get-together with Colorado seafood folks.",
    url: "https://www.linkedin.com/pulse/between-tides-6-what-ai-bust-could-mean-seafood-nammu-ai-w8tlc",
    image: bt6,
  },
  {
    date: "October 21, 2026",
    title: "Between Tides #5: AI is changing mathematics. What's next?",
    excerpt:
      "What OpenAI's proposed Navier-Stokes solution and 700+ new papers mean for mathematics, why the same shift is coming for seafood buyers, and what a study of 1,000 students says about learning when AI does the work.",
    url: "https://www.linkedin.com/pulse/between-tides-5-ai-changing-mathematics-whats-next-nammu-ai-lmrhe",
    image: bt5,
  },
];

export const NEWSLETTER_NAME = "Between Tides";
export const LINKEDIN_URL = "https://www.linkedin.com/company/nammu-ai";

