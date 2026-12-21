export const projectsData = [
  {
    id: "nawaz-sons",
    index: "01",
    title: "Nawaz & Sons",
    subtitle: "Industrial Compressor Spare Parts E-Commerce",
    category: "Industrial E-Commerce",
    layout: "lead",
    status: "Live",
    screenshot: "/images/projects/nawaz-sons.jpg",
    screenshotAlt: "Nawaz & Sons industrial spare parts e-commerce storefront",
    domainLabel: "nawaz-sons-industrials.vercel.app",
    description:
      "A storefront built for Nawaz & Sons Industrial (N&S Spare Parts) to present compressor spare parts online instead of relying solely on manual catalogs. Visitors can browse 8 OEM-spec parts across four categories, compare size variants, add items to a shopping cart, read the founder's story, and jump straight to WhatsApp ordering.",
    highlights: [
      "Category-filtered catalog (/products) covering Filters & Separators, Piston & Cylinder, Seals & Gaskets, and Bearings & Drive",
      "Size/variant selector pills, stock status badges, strikethrough pricing, and multi-image part carousels",
      "Client-side shopping cart, dark-mode toggle, founder story page (/our-story) with FAQs, and WhatsApp order link"
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    links: [
      {
        label: "Visit Live Store",
        url: "https://nawaz-sons-industrials.vercel.app/",
        primary: true
      }
    ]
  },
  {
    id: "bhaitak",
    index: "02",
    title: "Bhaitak",
    subtitle: "Live brand: Baithak — Authentic Pakistani Restaurant",
    category: "Full-Stack Restaurant Platform",
    layout: "dark-feature",
    status: "Frontend Live",
    statusNote:
      "Railway backend and /menu API currently return HTTP 404 (Application not found). Frontend home and client-side menu navigation load cleanly.",
    screenshot: "/images/projects/bhaitak.jpg",
    screenshotAlt: "Bhaitak restaurant ordering web application landing page",
    domainLabel: "research-ai-based-restaurant-manage.vercel.app",
    description:
      "A restaurant ordering web application presenting traditional Pakistani cuisine in a dark charcoal and warm gold editorial theme. Includes a full-menu experience with six cuisine categories, dish search, cart and authentication entry points, a signature Royal Dum Biryani showcase, and an AI Order Agent callout button.",
    highlights: [
      "Client-side menu view organized across Biryani, Karahi, BBQ, Sajji, Desserts, and Drinks",
      "Header search input, login/register flow, shopping cart drawer entry, and Royal Dum Biryani feature page",
      "Separate backend service and /menu API endpoint configured on Railway (currently inactive/404 during live verification)"
    ],
    tech: ["React", "JavaScript", "Node.js", "Express.js", "Tailwind CSS"],
    links: [
      {
        label: "Live Frontend",
        url: "https://research-ai-based-restaurant-manage.vercel.app/",
        primary: true
      },
      {
        label: "Backend",
        url: "https://research-ai-based-restaurant-management-system-a-production.up.railway.app/",
        primary: false
      },
      {
        label: "Menu API",
        url: "https://research-ai-based-restaurant-management-system-a-production.up.railway.app/menu",
        primary: false
      }
    ]
  },
  {
    id: "keithston-bakery",
    index: "03",
    title: "Keithston Bakery",
    subtitle: "Artisanal Bakery Storefront — Two Deployed Builds",
    category: "Frontend Storefront",
    layout: "dual",
    status: "Live (2 URLs)",
    statusNote:
      "Live inspection confirmed both URLs currently serve the exact same Vite + React build, stylesheet, and assets.",
    screenshot: "/images/projects/keithston-bakery.jpg",
    screenshotAlt: "Keithston Bakery landing page with chalkboard hero and baked goods",
    domainLabel: "keithston-bakery-cr7u.vercel.app",
    description:
      "A chalkboard-inspired bakery and café storefront pairing baked-goods photography with display typography, a Top Products grid, promotional banner, Explore More category tabs, About Us block, and Featured Treats row.",
    highlights: [
      "Grouped here with separate links to both the Original Version and React Version deployments",
      "Includes hero showcase, 8-card Top Products section, 20% promo section, tabbed Explore More gallery, and footer",
      "Verification note: several secondary image slots and interactive Add buttons remain static in the current live build"
    ],
    tech: ["React", "JavaScript", "Bootstrap", "HTML", "CSS"],
    links: [
      {
        label: "Original Version",
        url: "https://keithston-bakery-five.vercel.app/",
        primary: false
      },
      {
        label: "React Version",
        url: "https://keithston-bakery-cr7u.vercel.app/",
        primary: true
      }
    ]
  },
  {
    id: "qr-vehicle-alert",
    index: "04",
    title: "QR Vehicle Alert",
    subtitle: "Privacy-First Vehicle Decal Alert Platform",
    category: "Full-Stack / Utility Web App",
    layout: "split-left",
    status: "Live",
    screenshot: "/images/projects/qr-vehicle-alert.jpg",
    screenshotAlt: "QR Vehicle Alert privacy-first decal scanner landing page",
    domainLabel: "qr-vehicle-alert.vercel.app",
    description:
      "A privacy-focused web app designed so passersby can alert a vehicle owner without exposing a phone number on the windshield. Pairs a minimalist public scanner page with an Owner Portal (/dashboard) for tracking vehicles, incidents, and decal settings.",
    highlights: [
      "Client-side QR scanner supporting both camera permission requests and image file uploads",
      "Alert categories covering anonymous contact, incident reports, driveway clearing, and urgent SOS broadcasts",
      "Owner Portal (/dashboard) with sign-in/up entry, fleet search table, telemetry overview cards, and dark-mode toggle"
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JavaScript"],
    links: [
      {
        label: "Launch App",
        url: "https://qr-vehicle-alert.vercel.app/",
        primary: true
      }
    ]
  },
  {
    id: "skye",
    index: "05",
    title: "SKYE",
    subtitle: "Live brand: SkyeTech — Software Agency Website",
    category: "Agency / Brand Website",
    layout: "split-right",
    status: "Landing Live",
    statusNote:
      "Main landing page (/) loads live; direct navigation to secondary sub-routes currently returns 404.",
    screenshot: "/images/projects/skye-tech.jpg",
    screenshotAlt: "SkyeTech software engineering agency landing page",
    domainLabel: "skye-tech.vercel.app",
    description:
      "A warm editorial landing page concept for a software engineering studio named SkyeTech ('Build Higher. Ship Faster.'). Organizes services, industries served, featured client work, a 5-step delivery workflow, technology capabilities, and contact calls to action.",
    highlights: [
      "Structured landing layout: Services, Industries, Our Work cards (N&S Spare Parts, QR Vehicle Alert, Baithak), and Why SkyeTech",
      "5-step delivery process showcase covering Discover, Design, Develop, Test, and Launch",
      "Technology stack overview highlighting HTML, CSS, Tailwind, JavaScript, React, Node.js, Express, MongoDB, Next.js, and SQL"
    ],
    tech: ["React", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    links: [
      {
        label: "Visit Website",
        url: "https://skye-tech.vercel.app/",
        primary: true
      }
    ]
  },
  {
    id: "scientific-calculator",
    index: "06",
    title: "Scientific Calculator",
    subtitle: "Interactive Math & Numerical Calculus App",
    category: "Streamlit Web App",
    layout: "compact",
    status: "Live",
    screenshot: "/images/projects/scientific-calculator.jpg",
    screenshotAlt: "Scientific Calculator Streamlit application interface",
    domainLabel: "scientific-calculator-nabeel.streamlit.app",
    description:
      "A Python Streamlit application combining a standard/scientific expression keypad with dedicated Trigonometry and Numerical Calculus views. Built for quick browser-based evaluation with keyboard support and a DEG/RAD angle toggle.",
    highlights: [
      "Calculator tab with trig, inverse trig, hyperbolic, log/ln, √, exp, factorial, floor/ceil, pow, π, and e",
      "Trigonometry tab with full ratio table (sin, cos, tan, cot, sec, csc) and inverse trig input",
      "Calculus tab supporting numerical derivatives f'(x) and interval bounds with Enter/= and Esc shortcuts"
    ],
    tech: ["Python", "Streamlit"],
    links: [
      {
        label: "Open App",
        url: "https://scientific-calculator-nabeel.streamlit.app/",
        primary: true
      }
    ]
  },
  {
    id: "modal",
    index: "07",
    title: "Modal",
    subtitle: "Streamlit AI Application Deployment",
    category: "AI / Streamlit",
    layout: "compact-unavailable",
    status: "Unavailable",
    statusNote:
      "Live inspection redirected to Streamlit Cloud's 'Not found' page (app may be private, paused, or removed). No AI capabilities are listed until publicly verifiable.",
    screenshot: null,
    screenshotAlt: "",
    domainLabel: "lerh85mskxnehy6eoqfplx7.streamlit.app",
    description:
      "An AI-focused Streamlit Cloud deployment listed in this portfolio. During verification, the hosted URL returned Streamlit Cloud's access/not-found screen, so its implemented model behavior and interface could not be confirmed publicly.",
    highlights: [
      "Hosted on Streamlit Community Cloud under the linked deployment URL",
      "Public access is currently unavailable—no unverified AI features or outputs are claimed here",
      "Direct link is kept below so you can check availability if access is restored"
    ],
    tech: ["Python", "Streamlit"],
    links: [
      {
        label: "Check Deployment",
        url: "https://lerh85mskxnehy6eoqfplx7.streamlit.app/",
        primary: false
      }
    ]
  }
];
