/**
 * Single Source of Truth for Kuan-Ying Huang (Kerwin)'s Personal Website.
 *
 * Edit ONLY this file to update your profile, career timeline, projects, or certifications.
 *
 * Adding a new project automatically updates:
 *   1. The 3D Exhibition Ring & Vertical 3D DNA Helix (any even or odd count)
 *   2. The colored DNA spine beads & era swatches/counts (matched by `category`)
 *   3. The searchable 4-column Swiss Poster Gallery & category filter tabs
 *
 * Zero-config project template (no SVG, preset, or theme required):
 *   {
 *     category: "Experiments", kind: "GitHub", stack: "Rust · AI",
 *     title: "My New Project",
 *     url: "https://github.com/magikerwin/my-new-project",
 *   }
 *
 * Optional visual overrides:
 *   - label / badge: short tile text (auto-derived if omitted)
 *   - preset: "nightsight" | "zoom" | "guided" | "palm" | "dna" | "splats" | "curve" | "matrix" |
 *             "camera" | "map" | "helmet" | "face" | "pedestrian" | "vehicle" | "robot" |
 *             "graph" | "nodes" | "blocks" | "trio" | "bars" | "type"
 *   - theme:  "space" | "crimson" | "cream" | "forest" | "orange" | "cobalt" | "obsidian" |
 *             "gold" | "paper" | "blush" | "slate" | "sand" | "indigo" | "stone" | "teal"
 *   - image:  "./images/my_demo.png" (real photo/screenshot with Swiss footer overlay)
 *   - art:    "<svg ...>...</svg>" (raw custom SVG override)
 */
export const SITE_DATA = {
  profile: {
    brand: "KERWIN",
    fullName: "Kuan-Ying Huang",
    nickname: "Kerwin",
    roleLine: "Senior Software Engineer at Google · Pixel Camera",
    specialty: "On-Device ML & 3D Computer Vision",
    location: "Taipei, Taiwan",
    email: "qwerzxcv98@gmail.com",
    portrait: "./images/head_shot.png",
    yearsExp: "8+ yrs",
    bioHtml:
      'Turning <strong>research</strong> into reliable software by day—training for <strong>triathlons</strong> by night.',
    avatarQuotes: [
      {
        leg: "swim",
        tag: "SWIM",
        color: "#0B7A75",
        text: "Open-water sighting: swallowed lake water. Fatal: unhandled input stream.",
      },
      {
        leg: "bike",
        tag: "BIKE",
        color: "#C43211",
        text: "Max wattage on climbs. CPU throttling, legs overfitting.",
      },
      {
        leg: "run",
        tag: "RUN",
        color: "#D99B00",
        text: "Final kilometers: battery 10%. Executing banana_gel.sh to avoid meltdown.",
      },
    ],
    links: {
      github: "https://github.com/magikerwin",
      linkedin: "https://www.linkedin.com/in/kuan-ying-huang-1993-magiclover/",
    },
  },

  /**
   * 01 · Career × Foundations paired rows rendered along the continuous DNA spine.
   * Each `era.category` automatically binds matching project swatches, counts, and DNA bead highlights.
   */
  journey: [
    {
      pin: "NOW",
      categories: ["Pixel Camera", "Web3D & WASM"],
      swatchCategory: "Pixel Camera",
      career: {
        variant: "obsidian",
        live: true,
        date: "2021 – Present",
        location: "New Taipei, TW",
        org: "Google · Pixel Camera",
        role: "Senior Software Engineer",
        desc: "Optimizing on-device ML models (distillation, quantization, pruning) for computational photography—denoising, deblurring, and super-resolution—contributing to Instant Night Sight (Pixel 11 Pro), 100× Zoom / Zoom Enhance, Multiple Cameras Fusion, Guided Frame (Super Bowl '24), and Palm Timer.",
        filterCategory: "Pixel Camera",
        chipLabel: "Pixel Works",
      },
      foundation: {
        type: "focus",
        variant: "warm",
        kickerLeft: "Highlights",
        kickerRight: "Snapshot",
        items: [
          {
            label: "Focus",
            value: "On-device ML compression (distillation, quantization, pruning) for denoising, deblurring & super-resolution",
          },
          { label: "Side Lab", value: "WebGL2 biophysical simulations & Rust-Burn neural nets on WebGPU / WASM" },
        ],
      },
    },
    {
      pin: "2017–21",
      categories: ["3D & Vision"],
      career: {
        date: "2017 – 2021",
        location: "Taipei, TW",
        org: "LIPS Corp.",
        role: "Algorithm Engineer",
        desc: "Shipped 3D Time-of-Flight hand gesture controls, LIPSFace™ 3D facial recognition terminal, PPE safety detection, and RGB/ToF pedestrian tracking.",
        filterCategory: "3D & Vision",
        chipLabel: "Vision Works",
      },
      foundation: {
        type: "spec",
        kickerLeft: "Core Stack",
        kickerRight: "Spec",
        specs: [
          { label: "Languages", value: "Python · C++ · Rust" },
          { label: "Specialties", value: "On-Device ML · Comp. Photo · 3D CV" },
          { label: "Runtimes", value: "TensorFlow · Burn · WASM" },
          { label: "Edge & Cloud", value: "Mobile AI · GCP · Embedded CV" },
        ],
      },
    },
    {
      pin: "2011–17",
      categories: ["Research", "Experiments"],
      swatchCategory: "Research",
      career: {
        date: "2015 – 2016",
        location: "Taoyuan, TW",
        org: "Symtek Automation Asia",
        role: "Robotics Vision Coop",
        desc: "Built automated visual detection of copper clad laminates to guide an industrial robotic arm on the factory floor.",
        filterCategory: "Research",
        chipLabel: "Research Works",
      },
      foundation: {
        type: "education",
        variant: "warm",
        kickerLeft: "Education",
        kickerRight: "EE",
        degrees: [
          {
            degree: "M.S. Electrical Engineering",
            school: "National Central University · DL Vehicle CV & Skeletonization",
            years: "2015–17",
          },
          {
            degree: "B.S. Electrical Engineering",
            school: "National University of Kaohsiung · Algorithms & EE",
            years: "2011–15",
          },
        ],
      },
    },
  ],

  /**
   * 02 · Unified Projects List — drives the 3D Ring, Vertical 3D DNA,
   * DNA spine beads, Career era swatches, and 4-column Poster Gallery.
   */
  projects: [
    {
      label: "NIGHT SIGHT", badge: "P11", preset: "nightsight", theme: "indigo",
      category: "Pixel Camera", kind: "Launch", stack: "Pixel · AI",
      title: "Google Pixel 11 Pro · Instant Night Sight (4.5× Faster)",
      url: "https://blog.google/products-and-platforms/devices/pixel/pixel-11-features/#instant-night-sight",
    },
    {
      label: "100× ZOOM", badge: "P10", preset: "zoom", theme: "obsidian",
      category: "Pixel Camera", kind: "Launch", stack: "Pixel · AI",
      title: "Google Pixel 10 Pro · 100× Zoom / Zoom Enhance",
      url: "https://www.youtube.com/watch?v=reNuCsQwqUE",
    },
    {
      label: "GUIDED FRAME", badge: "P8", preset: "guided", theme: "teal",
      category: "Pixel Camera", kind: "Launch", stack: "Pixel · AI",
      title: "Google Pixel 8 · Guided Frame (Super Bowl '24)",
      url: "https://www.youtube.com/watch?v=o4a92FmcWMM",
    },
    {
      label: "PALM TIMER", badge: "P6+", preset: "palm", theme: "cobalt",
      category: "Pixel Camera", kind: "Launch", stack: "Pixel · CV",
      title: "Google Pixel · Palm Timer (Hands-Free Capture)",
      url: "https://blog.google/products-and-platforms/devices/pixel/pixel-fold-camera-selfie-tips/",
    },
    {
      label: "INSIDE DNA", badge: "WGL2", preset: "dna", theme: "slate",
      category: "Web3D & WASM", kind: "GitHub", stack: "WebGL2 · 3D",
      title: "Inside DNA · Playable 3D Molecular Documentary (WebGL2)",
      url: "https://github.com/magikerwin/inside-dna",
    },
    {
      label: "BURN 3DGS", badge: "WGPU", preset: "splats", theme: "space",
      category: "Web3D & WASM", kind: "GitHub", stack: "Rust · WebGPU",
      title: "NeRF-Guided 3D Gaussian Splatting (Rust-Burn & WebGPU)",
      url: "https://github.com/magikerwin/burn-nerf-guided-splats",
    },
    {
      label: "BURN GEN", badge: "WASM", preset: "curve", theme: "crimson",
      category: "Web3D & WASM", kind: "GitHub", stack: "Rust · WASM",
      title: "Interactive Drawing Generator (Rust-Burn & WebAssembly)",
      url: "https://github.com/magikerwin/burn-drawing-generator",
    },
    {
      label: "BURN CLS", badge: "WASM", preset: "matrix", theme: "cream",
      category: "Web3D & WASM", kind: "GitHub", stack: "Rust · WASM",
      title: "Interactive Drawing Classifier (Rust-Burn & WebAssembly)",
      url: "https://github.com/magikerwin/burn-drawing-classifier",
    },
    {
      label: "TOF VIDEO", badge: "3D", preset: "camera", theme: "forest",
      category: "3D & Vision", kind: "Video", stack: "3D ToF · C++",
      title: "Hand Gesture Recognition using ToF Camera (Video Player)",
      url: "https://www.youtube.com/watch?v=C_zeHXi9gJM",
    },
    {
      label: "TOF MAPS", badge: "3D", preset: "map", theme: "orange",
      category: "3D & Vision", kind: "Video", stack: "3D ToF · C++",
      title: "Hand Gesture Recognition using ToF Camera (Map Searching)",
      url: "https://www.youtube.com/watch?v=CXBR0g1-gug",
    },
    {
      label: "PPE AI", badge: "CV", preset: "helmet", theme: "cobalt",
      category: "3D & Vision", kind: "Video", stack: "DL · CV",
      title: "Personal Protective Equipment (PPE) Detection",
      url: "https://www.youtube.com/watch?v=XWBRbA1G6Sw",
    },
    {
      label: "LIPSFACE™", badge: "3D", preset: "face", theme: "obsidian",
      category: "3D & Vision", kind: "Video", stack: "3D AI · Edge",
      title: "Face Detection for LIPSFace™ 3D AI Facial Recognition Terminal",
      url: "https://www.youtube.com/watch?v=4TDUnNWRbF0",
    },
    {
      label: "TRACKING", badge: "RGB+D", preset: "pedestrian", theme: "gold",
      category: "3D & Vision", kind: "Video", stack: "RGB+ToF · CV",
      title: "Pedestrian Detection for Surveillance Systems (RGB/ToF)",
      url: "https://youtu.be/vJ69LKp1iNY?t=60",
    },
    {
      label: "VEHICLE", badge: "DL", preset: "vehicle", theme: "paper",
      category: "Research", kind: "Paper", stack: "NCU · DL",
      title: "Deep Learning Based Stolen Vehicle Detection",
      url: "https://drive.google.com/file/d/17X7rKNIqJrMb0sX8pnUVxCsLh52pLDJY/view?usp=sharing",
    },
    {
      label: "ROBOT ARM", badge: "CV", preset: "robot", theme: "blush",
      category: "Research", kind: "Paper", stack: "Robotics · CV",
      title: "Copper Clad Laminates Detection for Industrial Robot Arm",
      url: "https://drive.google.com/file/d/1rmmacJn-knPDKPIkiOFxk-T3vpRnbW4s/view?usp=sharing",
    },
    {
      label: "LINE CV", badge: "PY", preset: "graph", theme: "slate",
      category: "Research", kind: "GitHub", stack: "Python · CV",
      title: "Line Thinning by Line Following in Python",
      url: "https://github.com/magikerwin/Line-Following-Python",
    },
    {
      label: "C++ ML", badge: "CORE", preset: "nodes", theme: "sand",
      category: "Experiments", kind: "GitHub", stack: "C++17 · WASM",
      title: "Machine Learning From Scratch with C++ (Header-Only & WebAssembly)",
      url: "https://github.com/magikerwin/ml-from-scratch-cpp",
    },
    {
      label: "RECSYS", badge: "TF2", preset: "blocks", theme: "indigo",
      category: "Experiments", kind: "GitHub", stack: "Python · TF2",
      title: "Recommender System Algorithms in TensorFlow 2.0+",
      url: "https://github.com/magikerwin/RecSys-tf2",
    },
    {
      label: "JULIA CV", badge: "FLUX", preset: "trio", theme: "stone",
      category: "Experiments", kind: "GitHub", stack: "Julia · Flux",
      title: "Monkey Classification with Julia and Flux",
      url: "https://github.com/magikerwin/1st-Julia-DL-CV-Marathon/tree/master/homework/Day-034_036",
    },
    {
      label: "WORDCLOUD", badge: "PY", preset: "bars", theme: "teal",
      category: "Experiments", kind: "GitHub", stack: "Python · Web",
      title: "Scraping a Wordcloud with Python",
      url: "https://github.com/magikerwin/1st-PyCrawlerMarathon/tree/master/homework/Day-038_040",
    },
  ],

  /** 03 · Verified Certifications (tab labels read directly from `tab`) */
  certifications: [
    {
      tab: "Deep Learning",
      items: [
        { title: "TensorFlow Developer Certificate", issuer: "TensorFlow", url: "https://www.credential.net/f67fb353-2cd8-46da-832b-68f8840ec3f2" },
        { title: "DeepLearning.AI TensorFlow Developer", issuer: "DeepLearning.AI", url: "https://www.coursera.org/account/accomplishments/specialization/certificate/WCJR2V4EZU6J" },
        { title: "Deep Learning Specialization", issuer: "Coursera", url: "https://www.coursera.org/account/accomplishments/specialization/certificate/WR5DFV4A6RY4" },
        { title: "Machine Learning (Stanford)", issuer: "Coursera", url: "https://www.coursera.org/account/accomplishments/certificate/QLK7L2AWAJZP" },
        { title: "100-Day Machine Learning in Python", issuer: "Cupoy Marathon", url: "https://github.com/magikerwin/100Day-ML-Marathon/blob/master/Certificate.pdf" },
      ],
    },
    {
      tab: "Cloud & Vision",
      items: [
        { title: "Advanced ML with TensorFlow on GCP", issuer: "Google Cloud", url: "https://www.coursera.org/account/accomplishments/specialization/certificate/BPSUYGJ7WCGB" },
        { title: "ML with TensorFlow on GCP", issuer: "Google Cloud", url: "https://www.coursera.org/account/accomplishments/specialization/certificate/FD7GSV62PUPX" },
        { title: "Cloud Service Hands-On Training", issuer: "Qwiklabs", url: "https://www.qwiklabs.com/public_profiles/c0a529f5-aff7-473c-917c-dbbfd3a8c5ca" },
        { title: "Deep Learning & CV in Julia", issuer: "Cupoy Marathon", url: "https://github.com/magikerwin/1st-DL-CVMarathon/blob/master/Certificate.pdf" },
      ],
    },
    {
      tab: "Algorithms & Web",
      items: [
        { title: "AlgoExpert Certificate", issuer: "AlgoExpert", url: "https://certificate.algoexpert.io/AE-463b601e71" },
        { title: "JS Algorithms & Data Structures", issuer: "freeCodeCamp", url: "https://www.freecodecamp.org/certification/fcc5e80ebfc-c862-45d1-a576-f419a0f828b4/javascript-algorithms-and-data-structures" },
        { title: "Responsive Web Design (HTML & CSS)", issuer: "freeCodeCamp", url: "https://www.freecodecamp.org/certification/fcc5e80ebfc-c862-45d1-a576-f419a0f828b4/responsive-web-design" },
        { title: "Web Crawling Marathon in Python", issuer: "Cupoy Marathon", url: "https://github.com/magikerwin/1st-PyCrawlerMarathon/blob/master/Certificate.pdf" },
      ],
    },
  ],

  /**
   * 04 · Unlockable Triathlon Race Log (triggered via the top-left Avatar Triathlon Stopwatch).
   * Adding a new race automatically updates total count, Distance Filter tabs, and Best (PB) times per distance.
   *
   * Minimal race template:
   *   { event: "Race Name", distance: "113K", date: "2027/04/11", location: "Penghu", time: "06:30:00", url: "https://..." }
   * Optional fields: `status: "upcoming"`, `splits: { swim, t1, bike, t2, run }`, `note`, `portalUrl`
   */
  triathlonLog: [
    {
      event: "2027 IRONMAN Penghu",
      distance: "226K",
      date: "2027/04/11",
      location: "Penghu",
      status: "upcoming",
      note: "Full IRONMAN · Registered",
    },
    {
      event: "2026 IRONMAN 70.3 Kenting",
      distance: "113K",
      date: "2026/11/01",
      location: "Kenting",
      time: "07:19:56",
      splits: { swim: "0:52:18", t1: "18:51", bike: "3:24:38", t2: "10:09", run: "2:34:01" },
      note: "M30-34 · Overall 772 · AG 61",
      url: "https://www.ironman.com/races/im703-kenting/results",
    },
    {
      event: "2026 Force Aquathlon",
      distance: "Aquathlon",
      date: "2026/06/28",
      location: "NTPU Sanxia",
      time: "01:01:05",
      splits: { swim: "0:20:56", t1: "2:14", run: "0:37:53" },
      note: "1st M30 · Overall 10 · 750m Swim + 6.5km Run",
      url: "https://fun3sport.com/match/",
    },
    {
      event: "2026 tSt Breeze Triathlon",
      distance: "51.5K",
      date: "2026/05/10",
      location: "New Taipei",
      time: "03:29:08",
      splits: { swim: "0:43:22", t1: "10:23", bike: "1:32:52", t2: "5:24", run: "0:57:08" },
      note: "M30 · Overall 215 · AG 20",
      url: "https://tstgroup.com.tw/?p=52400",
    },
    {
      event: "2026 Taitung Puyuma Triathlon",
      distance: "226K",
      date: "2026/03/28",
      location: "Taitung",
      time: "16:37:10",
      splits: { swim: "2:25:53", t1: "24:25", bike: "7:33:08", t2: "11:19", run: "6:02:24" },
      note: "M30-34 · Overall 621/650 · AG 37/38",
      portalUrl: "https://www.global100triathlon.com/",
    },
    {
      event: "2025 IRONMAN 70.3 Kenting",
      distance: "113K",
      date: "2025/11/02",
      location: "Kenting",
      time: "07:46:28",
      splits: { swim: "0:51:33", t1: "14:55", bike: "3:51:26", t2: "10:25", run: "2:38:08" },
      note: "M30-34 · Overall 676 · AG 50/59",
      url: "https://www.ironman.com/races/im703-kenting/results",
    },
    {
      event: "2025 World Masters Games (3km Swim)",
      distance: "Other",
      date: "2025/05/26",
      location: "New Taipei",
      note: "3rd M30+ Rec · 3km Open Water Swim",
    },
    {
      event: "2025 Taitung Puyuma Triathlon",
      distance: "226K",
      date: "2025/03/29",
      location: "Taitung",
      time: "16:27:39",
      splits: { swim: "1:44:45", t1: "11:18", bike: "7:54:16", t2: "3:49", run: "6:33:31" },
      note: "M30 · Overall 238/324 · AG 18/22",
      url: "https://atsport.com.tw/race_result/60133",
      portalUrl: "https://www.global100triathlon.com/",
    },
    {
      event: "2024 LAVA TRI Dapeng Bay",
      distance: "51.5K",
      date: "2024/12/01",
      location: "Dapeng Bay",
      time: "03:09:23",
      splits: { swim: "0:34:56", t1: "9:48", bike: "1:22:57", t2: "6:14", run: "0:55:24" },
      note: "M30-34 · Overall 620/1258 · AG 62/101",
      url: "https://bravelog.tw/contest/rank/2024120102",
    },
    {
      event: "2024 Taitung Puyuma Triathlon",
      distance: "113K",
      date: "2024/03/23",
      location: "Taitung",
      note: "Finisher",
      portalUrl: "https://www.soonnet.org/eventview/8285",
    },
    {
      event: "2023 Taitung Puyuma Triathlon",
      distance: "51.5K",
      date: "2023/03/19",
      location: "Taitung",
      time: "03:36:04",
      splits: { swim: "0:36:58", t1: "1:08", bike: "1:37:28", t2: "10:54", run: "1:09:36" },
      note: "51.5K Challenge · First Triathlon",
      url: "https://bravelog.tw/athlete/certificate/456/001431/tw",
    },
  ],
};
