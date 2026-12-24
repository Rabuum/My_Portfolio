export interface Project {
  id: string;
  title: string;
  category:
    "Concrete & Materials" | "Quality Assurance & Testing" | "Research & Standards Proposal";
  description: string;
  purpose: string;
  image: string;
  technologies: string[];
  features: string[];
  role?: string;
  institution?: string;
  supervisor?: string;
  standards?: string[];
  pdfUrl?: string;
  confidentialNote?: string;
  mainSections?: {
    title: string;
    summary: string;
  }[];
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  level?: number;
  note?: string;
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  major: string;
  duration: string;
  gpa: string;
  location: string;
  description: string;
  coursework: string[];
  achievements: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  badge: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: "Water Resources" | "Concrete & Materials" | "Quality Assurance" | "GIS & Hydrology";
  tags: string[];
  image: string;
  author: string;
  featured?: boolean;
}

export interface CertificationItem {
  id: string;
  name: string;
  organization: string;
  date: string;
  credentialUrl?: string;
  image?: string;
  badgeText: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Rabin Giri",
    title: "Civil Engineering Graduate",
    subtitle: "Aspiring Water Resources & Hydraulic Engineer",
    location: "Lalitpur, Nepal",
    email: "rabingiri456@gmail.com",
    phone: "+977 · On Request",
    linkedin: "https://www.linkedin.com/in/rabin-giri-076240363/",
    github: "https://github.com/Rabuum",
    resumePdf: "/Rabin_Giri_CV.pdf",
    image: "/rabin-giri.png",
    bioShort:
      "Born and raised in Nepal, I am a Civil Engineering graduate who has always been drawn to the way water shapes landscapes and communities. From spending hours in the materials lab testing concrete specimens to standing on construction sites watching structures rise from the ground up, every experience has deepened my commitment to building resilient infrastructure for a changing climate. My heart is set on water resources engineering — not just as a career, but as a way to give back to a country where rivers are life.",
    bioLong:
      "I graduated with a B.E. in Civil Engineering from Nepal Engineering College, Pokhara University with a CGPA of 3.41 — a result of years of late nights, lab experiments, and genuine curiosity about how things are built to last. My undergraduate journey took me from mixing concrete specimens with self-healing agents to surveying construction sites in Kathmandu Valley, and every step reinforced the same belief: good engineering can quietly change lives. Now, I am channeling that passion toward water resources — studying river hydraulics, GIS catchment modeling, and preparing a research path toward an M.Sc. in Germany. Nepal has some of the most powerful rivers in the world, and I want to be part of the generation that harnesses them wisely.",
    stats: [
      { label: "B.E. Civil", value: "Pokhara University", sub: "CGPA 3.41 / 4.00" },
      { label: "Major Research", value: "3 Thesis Papers", sub: "Empirical & Lab PDFs" },
      { label: "Years Experience", value: "1+", sub: "Site & Lab Research" },
      { label: "Certifications", value: "5+", sub: "CAD, GIS & ETABS" },
      { label: "Civil Tools", value: "15+", sub: "AutoCAD, Civil 3D, GIS" },
    ],
    goals:
      "To contribute to sustainable infrastructure & climate-resilient water resource management systems.",
    interests: [
      "Water Resource Engineering",
      "Hydrology & Hydraulics",
      "Structural Analysis & ETABS",
      "GIS Watershed Mapping",
    ],
  },

  nav: [
    { id: "home", label: "Home", path: "/" },
    { id: "about", label: "About", path: "/about" },
    { id: "education", label: "Education", path: "/education" },
    { id: "projects", label: "Projects", path: "/projects" },
    { id: "skills", label: "Skills", path: "/skills" },
    { id: "blog", label: "Blog", path: "/blog" },
    { id: "contact", label: "Contact", path: "/contact" },
  ],

  education: [
    {
      id: "be-civil",
      institution: "Nepal Engineering College (Pokhara University)",
      degree: "Bachelor of Civil Engineering",
      major: "Civil Engineering (Concentration in Hydrology & Hydraulic Structures)",
      duration: "2021 — 2025",
      gpa: "CGPA 3.41 / 4.00",
      location: "Bhaktapur / Pokhara, Nepal",
      description:
        "Comprehensive 4-year degree in Civil Engineering covering structural analysis, fluid mechanics, hydrology, open-channel hydraulics, irrigation engineering, soil mechanics, and transportation design.",
      coursework: [
        "Water Resource Engineering",
        "Hydrology & Meteorology",
        "Hydraulic Structures & Spillways",
        "Structural Analysis & Reinforced Concrete",
        "Surveying & Topography Mapping",
        "Transportation Engineering",
        "Soil Mechanics & Foundation Design",
      ],
      achievements: [
        "Maintained high academic standing with CGPA 3.41 / 4.00",
        "Completed experimental laboratory research thesis on Self-Healing Concrete Agents",
        "Active student member in Nepal Engineering Association Workshops",
      ],
    },
  ] as EducationItem[],

  experience: [
    {
      id: "exp-site-intern",
      company: "Building Dreams Consultancy",
      role: "Civil Engineering Site Intern",
      duration: "26th March 2026 – Present",
      location: "New Baneshwor, Kathmandu, Nepal",
      badge: "Site & Technical Intern",
      responsibilities: [
        "Prepared catchment and watershed maps using ArcGIS to support hydrological assessments and water resources planning.",
        "Developed topographic contour maps using Autodesk Civil 3D based on available survey data for engineering planning and design purposes.",
        "Performed hydrological analysis, including streamflow computation and design flood estimation, to support the planning and design of hydropower and water resources infrastructure.",
        "Prepared Bar Bending Schedules (BBS) for structural elements, including reinforcement detailing and quantity estimation based on engineering drawings.",
        "Prepared and revised engineering drawings and technical documents while coordinating with hydropower clients on technical requirements and project-related matters.",
        "Participated in site supervision, construction monitoring, and field inspections to observe construction progress and support compliance with engineering drawings and project specifications.",
      ],
      achievements: [
        "Prepared catchment maps and Civil 3D topographic contours supporting hydropower planning.",
        "Delivered accurate Bar Bending Schedules (BBS) and coordinated engineering drawings with clients.",
      ],
      technologies: [
        "ArcGIS",
        "Autodesk Civil 3D",
        "AutoCAD",
        "BBS Detailing",
        "Quantity Estimation",
        "Hydrological Analysis",
      ],
    },
    {
      id: "exp-researcher",
      company: "Nepal Engineering College Materials Research Lab",
      role: "Undergraduate Lab Researcher",
      duration: "2023 — 2024",
      location: "Changunarayan, Bhaktapur",
      badge: "Laboratory Research",
      responsibilities: [
        "Designed experimental concrete mix batches incorporating chemical autonomous sealing agents: Epoxy, Epoxy resin, Fly ash with coir and Gypsum.",
        "Evaluated compressive strength recovery using Universal Testing Machine (UTM) at 7, 14, and 28 days.",
        "Measured microscopic crack width reduction and durability parameters.",
        "Authored the final undergraduate thesis dissertation and presented findings to faculty board.",
      ],
      achievements: [
        "Demonstrated significant crack sealing and strength recovery in modified concrete specimens.",
        "Thesis recognized for empirical laboratory rigor and technical precision.",
      ],
      technologies: [
        "Concrete Technology",
        "Structural Analysis",
        "Compressive Strength UTM",
        "Materials Science",
        "Thesis Documentation",
      ],
    },
    {
      id: "exp-future-trajectory",
      company: "Graduate Research Preparation Track",
      role: "Master's Scholar Candidate",
      duration: "2027 — Future Trajectory",
      location: "Germany",
      badge: "Future Vision",
      responsibilities: [
        "Preparing research proposals focused on river engineering, open-channel hydraulics, and climate-resilient water infrastructure.",
        "Targeting German Technical Universities for M.Sc. in Water Resources Engineering.",
        "Strengthening HEC-HMS hydrological modeling and GIS spatial catchment analysis skills.",
      ],
      achievements: [
        "Constructed comprehensive academic dossier for German Master's (M.Sc.) admissions.",
      ],
      technologies: [
        "Water Resource Engineering",
        "Hydraulic Engineering",
        "HEC-HMS",
        "ArcGIS",
        "Hydrology",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "proj-crack-sealing-shc",
      title: "Evaluation of Crack Sealing Performance in Concrete with Various Agents",
      category: "Concrete & Materials",
      featured: true,
      description:
        "Experimental research evaluating early-age compressive strength, split tensile recovery, and visual crack sealing efficiency of epoxy resin, encapsulated epoxy (gelatin-gum arabic), gypsum, and fly ash with coconut coir in OPC concrete specimens.",
      purpose:
        "Concrete cracking accelerates steel reinforcement corrosion and reduces structural lifespan. This study investigates affordable, locally accessible self-healing agents in Nepal to autonomously repair micro-cracks and enhance concrete durability.",
      image: "/pro_photo.png",
      confidentialNote:
        "Full thesis PDF is kept confidential as this is an original academic research project. Summary only; full report available on request.",
      mainSections: [
        {
          title: "1. Introduction & Problem Statement",
          summary:
            "Micro-cracking in reinforced concrete creates pathways for water and aggressive agents that accelerate steel corrosion and reduce durability. This project explores cost-effective, locally accessible self-healing strategies suitable for construction contexts in Nepal.",
        },
        {
          title: "2. Materials & Self-Healing Systems",
          summary:
            "Ordinary Portland Cement (OPC 43 Grade) concrete specimens were investigated alongside four crack-sealing systems—epoxy resin, gelatin–gum arabic microencapsulated epoxy, gypsum paste, and fly ash combined with coconut coir fibers—using standard IS mix design principles.",
        },
        {
          title: "3. Experimental Methodology & Testing",
          summary:
            "Standard cubes (150 mm) and cylinders (150 × 300 mm) were cast, cured, and pre-cracked under controlled loading at 7 days using a Universal Testing Machine (UTM), followed by healing observation and residual compressive/split tensile strength evaluation at 28 days.",
        },
        {
          title: "4. Key Outcomes & Significance",
          summary:
            "All modified systems demonstrated meaningful crack closure and strength-recovery potential relative to control specimens, indicating strong promise for improving service life in water-retaining and general structural concrete. Detailed datasets, mix proportions, and raw test logs are withheld to maintain project confidentiality.",
        },
      ],
      technologies: [
        "OPC 43 Grade Cement",
        "Universal Testing Machine (UTM)",
        "Vicat Apparatus",
        "Slump Cone (IS 1199)",
        "Polymer Encapsulation (Gelatin & Gum Arabic)",
        "Fly Ash & Coconut Coir Fibers",
      ],
      features: [
        "Conducted 7-day & 28-day compressive and split tensile testing on 150mm cubes & 150x300mm cylinders as per IS 516.",
        "Induced controlled artificial cracks on Day 7 using UTM; evaluated visual crack closure & residual strength recovery on Day 28.",
        "Compared locally accessible Nepalese materials (gypsum, fly ash + coconut coir) alongside epoxy-based sealing systems.",
      ],
      role: "Co-Investigator & Undergraduate Lab Researcher (Madan Sapkota, Rabin Giri, Bishal Panthi)",
      institution: "Nepal Engineering College, Pokhara University",
      supervisor: "Assoc. Prof. Ajay Khadka",
      standards: ["IS 516 (1959)", "IS 1199 (1959)", "IS 456 (2000)", "IS 10262", "ACI 224R"],
    },
    {
      id: "proj-cement-quality-nepal",
      title: "Quality Assessment of Different Cements in Nepal",
      category: "Quality Assurance & Testing",
      featured: true,
      description:
        "Comprehensive laboratory experimentation and field site survey auditing the physical and chemical properties of five major 43-Grade OPC cement brands in Nepal (Shivam, Huaxin, Arghakhanchi, United, and Brij) against Indian and Nepal Bureau of Standards.",
      purpose:
        "Rapid post-earthquake rebuilding in Nepal requires reliable cement quality. Concerns over strength variations and setting times prompted this study to evaluate compliance with standards and assist construction firms in material selection.",
      image: "/cement-cube-moulds.jpg",
      pdfUrl: "/documents/Quality_Assessment_of_Different_Cements_in_Nepal.pdf",
      technologies: [
        "Vicat Apparatus (Setting & Consistency)",
        "Compression Testing Machine (UTM)",
        "Le-Chatelier Flask & Kerosene",
        "Standard 90μm Sieves",
        "Field Questionnaire Survey",
        "IS 4031 / IS 456 Standards",
      ],
      features: [
        "Performed fineness sieve analysis (90μm sieve) showing 90% to 94% passing (6% to 10% retained), meeting IS 4031 Part 1.",
        "Evaluated Vicat consistency (26% to 31%) and initial setting times (30 to 45 mins), complying with IS 4031 Part 5 (>30 mins).",
        "Measured final setting times (8h 55m to 9h 46m) and specific gravity (2.99 to 3.15), satisfying IS 4031 Part 11 limits (3.10 - 3.25).",
        "Tested M20 grade (1:1.5:3) 15cm cube compressive strength at 7 days: Huaxin achieved 17.56 N/mm² and Shivam reached 11.11 N/mm².",
        "Conducted field site surveys across 5 construction locations (Mahalaxmisthan, Tokha, Dhapasi, Mulpani), revealing 70% consumer preference for Shivam cement.",
      ],
      role: "Co-Researcher & Field Surveyor (Preshina Bartaula, Rabin Giri, Rakshya Laxmi Sharma, Ranjan Shrestha)",
      institution:
        "Nepal Engineering College, Department of Civil Engineering (Pokhara University)",
      supervisor: "Asst. Prof. Tejeshwini Singh & Assoc. Prof. Ramesh Khanal (H.O.D.)",
      standards: [
        "IS 4031 Part 1",
        "IS 4031 Part 4",
        "IS 4031 Part 5",
        "IS 4031 Part 11",
        "IS 456:2000",
      ],
    },
    {
      id: "proj-cement-quality-proposal",
      title: "Proposal on Quality Assessment of Cements Manufactured in Nepal",
      category: "Research & Standards Proposal",
      featured: true,
      description:
        "Structured academic research proposal establishing experimental methodologies, sampling protocols, and socio-economic evaluation frameworks to audit commercial cement compliance (OPC 33, 43, and 53 grades) with Nepal Standards (NS: 49:2041).",
      purpose:
        "Lack of transparent quality compliance data between manufacturers and construction contractors creates structural integrity risks. This proposal designed a standardized testing audit to evaluate physical/chemical properties and improve local cement quality.",
      image: "/project1.jpg",
      pdfUrl: "/documents/Proposal_Quality_Assessment_of_Cements_Manufactured_in_Nepal.pdf",
      technologies: [
        "Research Proposal Methodology",
        "Nepal Standards (NS: 49:2041)",
        "Indian Standards (IS 8112 / IS 12269)",
        "NBSM Compliance Framework",
        "Sampling Protocol Design",
      ],
      features: [
        "Outlined experimental sampling methodology across 5 major Nepalese cement manufacturers (Shivam, Sarbottam, Hongshi, Jagadamba, and Maruti).",
        "Defined laboratory test protocols for fineness (90μm sieve shaking), Vicat consistency (25-35%), initial setting time (<30 mins), and Le-Chatelier soundness expansion (<10mm).",
        "Formulated 28-day compressive strength grading criteria for 33 Grade (33 MPa), 43 Grade (43 MPa), and 53 Grade (53 MPa) cements.",
        "Established environmental control guidelines, safety protocols, and calibration procedures to prevent honeycomb defects during specimen casting.",
      ],
      role: "Co-Author & Proposal Developer (Preshina Bartaula, Rabin Giri, Rakshya Laxmi Sharma, Ranjan Shrestha)",
      institution:
        "Nepal Engineering College, Department of Civil Engineering (Pokhara University)",
      supervisor: "Assoc. Prof. Dibyashree Lohani",
      standards: ["NS: 49:2041", "IS 269:1989", "IS 8112:1989", "IS 12269:1987", "NBSM Guidelines"],
    },
  ] as Project[],

  skillCategories: [
    {
      category: "Design & Drafting",
      skills: [
        {
          name: "AutoCAD (2D & 3D)",
          note: "Drafting, structural layouts & hydraulic section profiles",
        },
        { name: "Civil 3D", note: "Surface terrain modeling, road corridors & earthwork volumes" },
      ],
    },
    {
      category: "Structural Engineering",
      skills: [{ name: "ETABS", note: "Multi-storey RC building modeling & seismic analysis" }],
    },
    {
      category: "Water Resources & Hydrology",
      skills: [
        {
          name: "HEC-RAS",
          note: "1D steady & 2D unsteady river modeling (RAS Mapper), Civil 3D terrain meshing, inline structures (weirs, dams, cofferdams), and hydropower dam-break flood hazard mapping.",
        },
      ],
    },
    {
      category: "Project Management & Construction",
      skills: [
        { name: "MS Project", note: "Gantt charts, resource allocation & project tracking" },
        {
          name: "Quantity Estimation & BOQ",
          note: "Rate analysis, material costing & site estimation",
        },
        {
          name: "MS Excel",
          note: "Spreadsheets, engineering calculations & Bar Bending Schedules",
        },
        {
          name: "MS Word",
          note: "Technical documentation, report preparation & engineering specifications",
        },
      ],
    },
    {
      category: "GIS & Spatial Analysis",
      skills: [
        { name: "ArcGIS", note: "DEM watershed delineation & spatial flood analysis" },
        { name: "QGIS", note: "Open-source geospatial mapping & topographic contouring" },
      ],
    },
  ] as SkillCategory[],

  certifications: [
    {
      id: "cert-autocad",
      name: "Advanced AutoCAD 2D & 3D Civil Drafting",
      organization: "Pokhara University Engineering Society",
      date: "2024",
      credentialUrl: "#",
      badgeText: "CAD Specialist",
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "cert-arcgis",
      name: "ArcGIS Spatial Analysis & Watershed Delineation",
      organization: "GIS & Spatial Research Institute Nepal",
      date: "2024",
      credentialUrl: "#",
      badgeText: "GIS Analyst",
      image:
        "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "cert-etabs",
      name: "Structural Modeling & Seismic Design with ETABS",
      organization: "Nepal Engineering Association Workshop",
      date: "2023",
      credentialUrl: "#",
      badgeText: "Structural Design",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "cert-hydraulics",
      name: "River Hydraulic Engineering & Flood Inundation Analysis",
      organization: "Water Resources Research Board",
      date: "2024",
      credentialUrl: "#",
      badgeText: "Hydraulics Specialist",
      image:
        "https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "cert-thesis",
      name: "Self-Healing Concrete Experimental Research Excellence",
      organization: "Nepal Engineering College Lab Board",
      date: "2024",
      credentialUrl: "#",
      badgeText: "Research Excellence",
      image:
        "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80",
    },
  ] as CertificationItem[],

  blogPosts: [
    {
      id: "post-groundwater-surface-water",
      slug: "groundwater-and-surface-water-understanding-their-hidden-connection",
      title: "Groundwater and Surface Water: Understanding Their Hidden Connection",
      excerpt:
        "How water moves between rivers, soil, and underground aquifers, and why this relationship matters in water resources engineering.",
      date: "December 2026",
      readTime: "6–7 min read",
      category: "Water Resources",
      tags: [
        "Groundwater",
        "Surface Water",
        "Darcy's Law",
        "Baseflow",
        "Hydrogeology",
        "Water Resources Engineering",
      ],
      image: "/groundwater-river-landscape.jpg",
      author: "Rabin Giri",
      featured: true,
      content: `*How water moves between rivers, soil, and underground aquifers, and why this relationship matters in water resources engineering.*

## 1. Introduction

When we think about water resources, rivers, lakes, and reservoirs are usually the first things that come to mind. However, a significant amount of freshwater is stored beneath the Earth's surface as groundwater.

Although surface water and groundwater are often considered separate resources, they are closely connected. Water continuously moves between the ground surface and underground formations through natural processes such as infiltration, seepage, recharge, and discharge.

This connection plays an important role in maintaining river flow, supplying water to communities, supporting agriculture, and sustaining natural ecosystems.

From a civil engineering perspective, understanding how these two water systems interact is essential for effective water resources planning, groundwater management, flood assessment, and sustainable infrastructure development.

## 2. Understanding Surface Water and Groundwater

**Surface Water**

Surface water refers to water available on the Earth's surface. Rivers, streams, lakes, ponds, and reservoirs are common examples. These water bodies receive water from rainfall, snowmelt, surface runoff, and groundwater discharge.

**Groundwater**

Groundwater is the water stored beneath the Earth's surface within the pores of soil and fractures of rocks. It moves through underground geological formations called aquifers.

The availability of groundwater depends on geological conditions, soil characteristics, rainfall, infiltration, and the rate of groundwater extraction.

When rainfall reaches the ground, a portion flows over the surface as runoff, while another portion infiltrates into the soil. Some of this infiltrated water moves deeper and eventually contributes to groundwater recharge.

## 3. How Do Groundwater and Surface Water Interact?

Groundwater and surface water interact through the movement of water between rivers, lakes, and underground aquifers. This exchange depends mainly on differences in hydraulic head and the permeability of the surrounding geological materials.

There are three important aspects of this interaction.

![Diagram 1: Groundwater and surface water interaction — gaining stream (baseflow) vs. losing stream (recharge)](/diagrams/groundwater-surface-water-interaction.svg)

### A. Surface Water Contributing to Groundwater Recharge

When the water level in a river or lake is higher than the groundwater level in the surrounding aquifer, water may seep through the riverbed or lakebed into the underground formation.

This condition is known as a **losing stream**.

The process contributes to groundwater recharge and can increase underground water storage. It is also used in managed aquifer recharge projects, where surface water is directed into suitable infiltration areas to replenish groundwater reserves.

### B. Groundwater Contributing to River Flow

In some areas, groundwater levels are higher than the water level in nearby rivers. Under these conditions, groundwater moves towards the river and contributes to its flow.

This condition is known as a **gaining stream**.

It is particularly important during dry periods when rainfall and surface runoff are limited. Groundwater discharge helps maintain river flow and supports aquatic ecosystems. This contribution to river flow is commonly called **baseflow**.

### C. Seasonal Changes in Water Exchange

The interaction between groundwater and surface water can change with the seasons.

During the monsoon season, increased rainfall can raise river levels and improve groundwater recharge. Depending on local hydraulic conditions, rivers may recharge nearby aquifers or receive groundwater discharge.

During dry seasons, groundwater discharge may become an important source of river flow, particularly in rivers that remain hydraulically connected to surrounding aquifers.

Therefore, the relationship between these two water sources is dynamic rather than constant.

## 4. The Engineering Principles Behind Groundwater Movement

From an engineering perspective, groundwater movement is governed by hydraulic gradients and the ability of soil and rock formations to transmit water.

One of the fundamental principles used to understand groundwater flow is **Darcy's Law**.

$$Q = K × i × A$$

Where:

- **Q** = Groundwater flow rate (m³/s)
- **K** = Hydraulic conductivity (m/s)
- **i** = Hydraulic gradient (dimensionless, equal to Δh / L)
- **A** = Cross-sectional area of flow (m²)

![Diagram 2: Darcy's Law schematic illustrating hydraulic heads (h₁, h₂), head loss (Δh), flow length (L), cross-sectional area (A), and hydraulic conductivity (K)](/diagrams/darcys-law-diagram.svg)

Hydraulic conductivity describes how easily water can move through soil or rock. For example, gravel and coarse sand generally allow water to flow more easily than clay.

The hydraulic gradient represents the change in hydraulic head over a given distance. Groundwater generally moves from higher hydraulic head towards lower hydraulic head.

These principles help engineers estimate groundwater flow, analyse seepage, evaluate aquifer characteristics, and understand the exchange of water between rivers and underground formations.

## 5. Why Does This Relationship Matter in Civil Engineering?

Understanding groundwater and surface water interaction has several practical applications in civil and environmental engineering.

**1. Water Supply and Resource Planning**

Groundwater and surface water are important sources of drinking water and irrigation. Understanding their interaction helps engineers assess water availability, plan extraction, and avoid unsustainable use of groundwater resources.

**2. Flood Assessment and Management**

During heavy rainfall, river levels may rise and water can move into nearby riverbanks and surrounding aquifers. This temporary storage of river water in riverbank sediments is known as **bank storage**.

Understanding this process can improve river-flow analysis and flood management.

**3. Groundwater Recharge and Conservation**

Urbanisation and increasing paved surfaces can reduce natural infiltration and groundwater recharge. Engineers can help address this issue through rainwater harvesting, infiltration structures, and managed aquifer recharge.

**4. Foundation and Infrastructure Design**

Groundwater conditions are important in the design and construction of foundations, tunnels, retaining walls, and underground structures. Changes in groundwater levels can influence seepage, soil stability, excavation conditions, and structural performance.

**5. Water Quality and Environmental Protection**

Groundwater and surface water can influence each other's quality. Pollutants from agricultural activities, industries, and wastewater discharge may enter rivers or infiltrate into aquifers.

Understanding their interaction is therefore important for protecting both underground and surface water resources.

## 6. Groundwater and Surface Water in the Context of Nepal

Nepal has diverse geographical and geological conditions, ranging from the Himalayan mountains and hills to the Terai plains. These variations influence the availability, movement, and storage of both surface water and groundwater.

In the Kathmandu Valley, groundwater is an important source of water supply. Increasing urbanisation and groundwater extraction have made sustainable aquifer management an important concern.

In the hilly and mountainous regions, rainfall, topography, geological formations, and drainage characteristics influence the movement of water through watersheds. Understanding these processes is essential for watershed management, river conservation, and sustainable water resources planning.

For a country like Nepal, where water resources support agriculture, hydropower, drinking water supply, and economic development, groundwater and surface water should be managed as interconnected parts of a single system.

## 7. Conclusion

Groundwater and surface water are not independent resources. They are interconnected through natural processes that continuously transfer water between the Earth's surface and underground geological formations.

Their interaction influences river flow, groundwater availability, flood behaviour, water quality, and the long-term sustainability of water supply systems.

For civil engineers, understanding this relationship is important when planning water infrastructure, assessing groundwater conditions, managing watersheds, and protecting natural water resources.

As water demand increases and environmental conditions continue to change, an integrated approach to water resources management becomes increasingly important.

**Understanding the water beneath our feet is just as important as understanding the rivers that flow across our land.**

---

*References for further reading:*

- [USGS – Ground Water and Surface Water: A Single Resource (Circular 1139)](https://pubs.usgs.gov/circ/cir1139/)
- [USGS – Groundwater Flow and the Water Cycle](https://www.usgs.gov/special-topics/water-science-school/science/groundwater-flow-and-water-cycle) and [USGS – Groundwater Information by Topic](https://www.usgs.gov/mission-areas/water-resources/science/groundwater-information-topic)
- Freeze, R. A. and Cherry, J. A. – *Groundwater* (1979).`,
    },
    {
      id: "post-melamchi-gis-watershed-risk",
      slug: "integrated-flood-watershed-risk-assessment-melamchi-river-basin",
      title:
        "Integrated Flood and Watershed Risk Assessment for the Melamchi River Basin: A GIS-Based Approach",
      excerpt:
        "A research proposal outlining a GIS-based approach using open-access geospatial datasets to assess flood susceptibility, watershed risk, and exposed communities in the Melamchi River Basin, Nepal.",
      date: "November 2026",
      readTime: "6 min read",
      category: "GIS & Hydrology",
      tags: [
        "Melamchi River Basin",
        "GIS",
        "Flood Risk Assessment",
        "IWRM",
        "Watershed Management",
        "Geospatial Data",
      ],
      image: "/river-dam-nepal.jpg",
      author: "Rabin Giri",
      featured: true,
      content: `**Integrated Flood and Watershed Risk Assessment for Sustainable Management of the Melamchi River Basin, Nepal: A GIS-Based Approach Using Publicly Available Geospatial Data**

### 1. Introduction and Background

The Melamchi River Basin in Sindhupalchok District, Nepal, supports local farming communities and the Melamchi Water Supply Project, which brings drinking water to the Kathmandu Valley. The basin is also hazard-prone. Its steep terrain, intense monsoon rainfall and unstable slopes make floods, landslides and sediment problems a regular threat.

The flood of 15 June 2021 showed how far these hazards can reach. It damaged settlements, farmland, roads, bridges and water supply infrastructure across the watershed. Studies link the disaster to a combination of prolonged rainfall, unstable slopes, landslides and heavy sediment movement (Maharjan and Steiner, 2021), and others have looked at post-flood conditions, land-use change and hazard mapping (Thapa and Prasai, 2022; Adhikari et al., 2023; Asian Development Bank, 2023). What is still missing is a clear link between the physical conditions that drive flooding and the people and land exposed to it.

This research proposes a GIS-based assessment of flood and watershed risk in the Melamchi basin. Instead of looking at flood hazard alone, it will bring together terrain, rainfall, land cover, soil, drainage and the location of settlements. The aim is to highlight those areas requiring the greatest attention and to provide planners with information for more sustainable water and watershed management.

### 2. Research Aim and Objectives

The main aim is to assess flood susceptibility and watershed-related risk in the Melamchi River Basin using publicly available geospatial data and GIS techniques, in support of Integrated Water Resources Management (IWRM). The specific objectives are to:

1. Delineate the basin and describe its topography and drainage.
2. Assess how rainfall, slope, elevation, land cover, soil and distance from rivers influence flood susceptibility.
3. Examine land cover and identify settlements, farmland and infrastructure that may be exposed to flood-prone areas.
4. Identify priority areas for watershed conservation, flood risk reduction and sustainable land and water management.

### 3. Proposed Methodology

The study will rely mainly on secondary data from open-access satellite and geospatial sources. ArcGIS will be used for data processing, spatial analysis and map preparation.

**3.1 Study Area and Data Collection**

The basin will be delineated from a digital elevation model (DEM). The main datasets are:

- **Terrain:** Copernicus DEM GLO-30 for elevation, slope and drainage.
- **Rainfall:** CHIRPS precipitation data for spatial, seasonal and historical rainfall patterns.
- **Land cover:** ESA WorldCover and Sentinel-2 imagery for forest, agricultural, built-up, barren and water areas.
- **Soil:** SoilGrids for soil texture and related properties.
- **River network:** HydroSHEDS for drainage analysis and watershed delineation.
- **Population and settlements:** WorldPop and OpenStreetMap to identify exposed communities and infrastructure.

Where available, published flood assessments, historical flood records and landslide inventories will help interpret and validate the results.

**3.2 GIS-Based Flood Susceptibility Assessment**

Slope, elevation, rainfall, land cover, soil, drainage density and distance from rivers will be prepared as spatial layers in ArcGIS, standardised and combined through multi-criteria evaluation. The Analytical Hierarchy Process (AHP) may be used to weight the factors, supported by the literature and a sensitivity check. The result will be a map of relative flood susceptibility across the basin. It will not be a hydraulic simulation of flood depth, velocity or discharge.

**3.3 Exposure and Watershed Risk Assessment**

The susceptibility map will be overlaid with population, settlement locations, farmland and available infrastructure data to show which communities and land uses sit in vulnerable zones. Land cover will also be reviewed to see how watershed conditions relate to risk. From this, priority areas for watershed protection, river corridor management and risk reduction will be identified. The assessment will consider both upstream conditions and downstream exposure, since the two are closely linked.

**3.4 Data Quality and Validation**

I will check the resolution, time coverage, completeness and limitations of each dataset. Where suitable flood or landslide records exist, the results will be compared with them. I will also test how different factor weights change the final map, to understand how much the results depend on my assumptions.

### 4. Expected Outcomes and Relevance to IWRM

The research is expected to produce a basin boundary map, terrain and drainage maps, a flood susceptibility map, and maps of exposed settlements and land use. It will also point out priority locations for watershed conservation and flood risk reduction.

The study contributes to IWRM by bringing hydrological conditions, land use, environmental considerations and community exposure into one spatial assessment. Its findings could support local planning, watershed conservation, better land-use decisions and more informed flood risk management in the Melamchi basin.

### 5. Personal Motivation

My interest in this research comes from my connection to Melamchi, where I spent a lot of time with my grandparents. I observed the impact of the flood of 2021 on the region and I am interested in learning more about the potential of GIS and public geospatial data to inform the identification of vulnerable locations and improve watershed management. This work aims to develop an understanding and knowledge base that could eventually help in the development of more resilient water resources planning in Nepal.

---

### References

1. **Maharjan, S. B., Steiner, J. F., Shrestha, M., Jackson, M., Shrestha, M. S., Shrestha, A. B., Nepal, S., Gupta, N., Maharjan, A., Bajracharya, B., & Rasul, G. (2021).** *The Melamchi flood disaster: Cascading hazard and the need for multihazard risk management.* International Centre for Integrated Mountain Development (ICIMOD). [https://doi.org/10.53055/ICIMOD.981](https://doi.org/10.53055/ICIMOD.981)
2. **Thapa, N., and Prasai, R. (2022).** *Impacts of floods in land use land cover change: A case study of Indrawati and Melamchi River, Melamchi and Indrawati municipality, Nepal.* International Journal of Multidisciplinary Research and Growth Evaluation, 3(5), 374–384. [https://doi.org/10.54660/anfo.2022.3.5.18](https://doi.org/10.54660/anfo.2022.3.5.18)
3. **Adhikari, T. R., et al. (2023).** *Evaluation of post extreme floods in high mountain region: A case study of the Melamchi flood 2021 at the Koshi River Basin in Nepal.* Natural Hazards Research. [https://doi.org/10.1016/j.nhres.2023.07.001](https://doi.org/10.1016/j.nhres.2023.07.001)
4. **Asian Development Bank. (2023).** *Mapping Hazards in Nepal’s Melamchi River: Catchment to Enhance Kathmandu’s Water Security.* [https://doi.org/10.22617/TCS230541-2](https://doi.org/10.22617/TCS230541-2)`,
    },
    {
      id: "post-why-water-resources",
      slug: "why-i-am-interested-in-water-resources-engineering",
      title: "Why I Am Interested in Water Resources Engineering",
      excerpt:
        "From childhood curiosity playing with water in Melamchi to witnessing devastating floods reshape familiar streets, here is why Water Resources Engineering became my life's calling and research pursuit.",
      date: "April 2025",
      readTime: "5 min read",
      category: "Water Resources",
      tags: [
        "Water Resources",
        "Melamchi Flood",
        "Flood Resilience",
        "Hydrology",
        "Himalayan Rivers",
        "Personal Journey",
      ],
      image: "/melamchi-flood.jpg",
      author: "Rabin Giri",
      featured: true,
      content: `### A Childhood Fascination with Water

My interest in water did not start from an engineering textbook. It started when I was a child.

I am from Melamchi, and since childhood, I have always loved playing with water. I still remember my parents scolding me several times for playing with it. At that time, water was simply something I enjoyed. I never imagined that this simple childhood interest would slowly become something I would become deeply curious about during my engineering studies.

### Choosing Civil Engineering with Purpose

After completing my +2, I chose to study Civil Engineering. I wanted to become an engineer because I wanted to create something useful and contribute to my country. For me, engineering was not only about getting a good job or earning money. I wanted to do meaningful work for Nepal and leave behind a contribution that could benefit people even after I am gone.

As I started studying Civil Engineering, my interest in water slowly changed. I became curious about how water flows, how gravity influences its movement, and how water finds its own path. Subjects such as Fluid Mechanics, Hydrology, Irrigation and Sanitary Engineering became some of the subjects that interested me the most.

During practical classes, I was often one of the students who wanted to be at the front, ask questions and understand why something happened rather than simply complete the practical work. The more I learned, the more I realized that there was much more to water than I had understood as a child.

### From Classrooms to Real Infrastructure

In my sixth semester, a field visit related to Sanitary Engineering gave me an opportunity to see how the things we learned in class were applied in practice. Later, in my seventh semester, I also went on an educational tour to Seti Hydropower. Seeing the canal, weir, reservoir, turbine and other components of the hydropower system in real life made the subject even more interesting to me.

Things that I had previously seen in textbooks, drawings and diagrams were now right in front of me. I started thinking more about how water can be controlled, diverted, stored and used for different purposes. These experiences made me more curious about water and the role engineers play in managing it.

### Witnessing the Power of Water: The Melamchi Experience

But growing up in Melamchi also showed me another side of water—the power of water.

Melamchi is my hometown, and I have spent many years there. I used to go shopping in the same areas and knew many of the places around the town. When the flood came and land, shops and other familiar places were taken away by the river, it affected me differently. These were not just places I had seen in the news; they were places I knew personally.

![Melamchi Flood: Submerged homes, heavy sediment deposits, and the devastating impact of the flooded river in Melamchi](/melamchi-flood.jpg)

That experience made me realize how powerful water can be and how quickly it can change a place that people have known for years. More recently, floods in places such as Rasuwa have reminded me of the same reality.

### Critical Engineering Questions for Resilient Communities

These experiences have made me think beyond simply understanding how water flows:
- **How can we manage water sustainably?**
- **How can we reduce the damage caused by floods?**
- **How can we design infrastructure that works with natural water systems rather than against them?**
- **How can engineering help communities become more resilient to water-related challenges?**

These questions are gradually shaping my interest in Water Resources Engineering.

### A Purposeful Future Ahead

For me, Water Resources Engineering is not simply another field within Civil Engineering. It feels like a continuation of something that started in my childhood, developed through my engineering education, and became more meaningful through what I have seen around me.

I want to understand water more deeply—not only how it moves and behaves, but also the challenges and opportunities it creates for society. Nepal has enormous water resources, but we also face challenges such as floods, urban drainage, wastewater management, groundwater and the need for better water infrastructure.

I hope to develop the knowledge and skills to contribute to practical and sustainable solutions to these challenges. Perhaps the child who was once scolded for playing with water was unknowingly beginning a journey that would eventually lead him toward Water Resources Engineering.`,
    },

    {
      id: "post-kathmandu-urban-flooding",
      slug: "why-does-kathmandu-flood-during-heavy-rain-urban-drainage",
      title: "Why Does Kathmandu Flood During Heavy Rain? Understanding Urban Drainage in Nepal",
      excerpt:
        "Why does a valley surrounded by rivers struggle whenever it rains? A human and engineering perspective on Kathmandu's monsoon inundation, concrete sprawl, and sustainable drainage solutions.",
      date: "March 2025",
      readTime: "7 min read",
      category: "Water Resources",
      tags: [
        "Urban Drainage",
        "Kathmandu Floods",
        "Hydrology",
        "Stormwater",
        "Runoff Management",
        "Civil Engineering",
      ],
      image: "/kathmandu-flood-aerial.jpg",
      author: "Rabin Giri",
      featured: true,
      content: `Whenever heavy monsoon clouds gather over the hills of Kathmandu, everyone who lives here shares a collective anxiety. Within minutes of an intense downpour, roads like Putalisadak, Maitighar, Tripureshwor, and Balkhu turn into murky canals. Motorcyclists fight to keep their engines alive with water past their exhausts, pedestrians balance precariously on shop steps, and public buses crawl through waterlogged lanes.

For most of us living in the Valley, this has simply become an accepted, exhausting ritual of the monsoon season. But have you ever paused to wonder: *Why does a city cradled in a natural bowl, surrounded by hills and crossed by rivers, struggle so violently to manage its own rainwater?*

As a Civil Engineering graduate with a strong focus in Water Resources, I find myself looking at these flooded streets through two lenses: as an everyday commuter who has walked through this muddy water, and as an engineer analyzing catchments, slopes, runoff coefficients, and hydraulic conveyance. Rain is a natural atmospheric process, but urban flooding is almost always a reflection of human choices—how we pave our land, size our culverts, treat our riverbanks, and plan our infrastructure.

In this article, I want to unpack the science and reality behind why Kathmandu drowns during heavy rainfall, and explore the practical engineering solutions that can make our capital truly flood-resilient.

---

### 1. Two Distinct Phenomenon: Street-Level Ponding vs. River Overflow

When people say "Kathmandu is flooded," they are often witnessing one of two distinct hydrological problems—or worse, a dangerous collision of both:

- **Urban Surface-Water Flooding (Pluvial Flooding):** This happens directly on our streets and neighborhood alleys when rain falls faster than the local storm drains can intake or convey it. The water has nowhere to soak into the soil, so it pools across asphalt and concrete, creating localized flash ponds.
- **River Flooding (Fluvial Flooding):** This occurs when major drainage arteries—such as the Bagmati, Bishnumati, Hanumante, Dhobikhola, and Manohara—receive massive runoff volumes from both urban centers and upstream mountain catchments, swelling past their natural banks or concrete training walls into low-lying settlements.

![Kathmandu Street Inundation: Commuters and motorbikes navigating submerged urban roads during monsoon cloudbursts](/kathmandu-flood-street.jpg)

Understanding this difference is fundamental. You cannot fix river flooding simply by making roadside gutters wider, nor can you solve street ponding simply by building river embankments. Both systems must be engineered as an interconnected continuum.

---

### 2. The Concrete Blanket: How Rapid Urbanization Multiplied Surface Runoff

If you examine satellite imagery of Kathmandu Valley over the past three decades, the transformation is staggering. Verdant agricultural fields, household kitchen gardens, permeable earthen courtyards, and natural wetlands have been aggressively replaced by brick buildings, asphalt roads, tiled compounds, and paved parking lots.

In hydrological engineering, we quantify this using the **runoff coefficient ($C$)** in the Rational Equation ($Q = C \\cdot I \\cdot A$):
- In a natural, vegetated environment, a high percentage of precipitation infiltrates deep into the groundwater table or gets detained in depression storage. Only a modest fraction becomes overland surface runoff.
- In dense, paved urban centers, the runoff coefficient can jump from 0.20 to over 0.85.

Essentially, Kathmandu has paved over its natural sponges. Rain that previously took hours to gently percolate or trickle into rivulets now rushes instantly across impermeable concrete surfaces, hitting roadside drains within minutes. Urbanization didn't just change the skyline of Kathmandu—it fundamentally altered the hydrology of the entire watershed.

---

### 3. Are Kathmandu's Drainage Systems Truly Sufficient?

Every monsoon, the immediate blame falls on municipal drains: *"The drains are clogged with plastic and garbage!"*

While solid waste, plastic debris, and construction silt undeniably choke inlet grates and reduce hydraulic efficiency, blaming garbage alone oversimplifies a much deeper structural reality. Even if every drain in Kathmandu were cleaned spotless tomorrow, heavy rains would still cause inundation. Why?

![Aerial View of Kathmandu Intersection Flooding: Severe surface water accumulation overwhelming urban drainage capacity](/kathmandu-flood-aerial.jpg)

Here are the engineering realities our drainage network faces:
- **Underdesigned Return Periods:** Many existing drains and masonry culverts were built decades ago for much lower population densities and historical rainfall intensities. They lack the cross-sectional area to handle contemporary peak discharges.
- **Topographical Bottlenecks & Slope Discontinuities:** Kathmandu's undulating terrain means water rushes rapidly down from elevated ridges and abruptly ponds in localized depressions where drainage gradients flatten out.
- **The Backwater Effect:** When river corridors swell during heavy downpours, the water level in the Bagmati or Dhobikhola rises higher than the outfall pipes of city stormwater drains. Instead of discharging freely, stormwater is backed up into the streets—a phenomenon known as the hydraulic backwater effect.

---

### 4. Squeezing Our Rivers: Floodplains Need Space to Breathe

Rivers are dynamic, living systems. Throughout history, Himalayan rivers have carved out natural floodplains to accommodate seasonal monsoon surges.

In Kathmandu, however, unchecked urban growth has pushed buildings, squatter settlements, and commercial encroachments directly into the river floodplains. River corridors that once possessed wide, braided channels and meandering sandbars have been canalized between rigid concrete retaining walls and gabion embankments.

While flood walls offer localized protection against small-to-moderate events, they dramatically increase flow velocity, prevent natural sediment dispersal, and transfer flood risk downstream. When an extreme cloudburst occurs—such as the catastrophic storms of late September 2024—the river simply reclaims the land that historically belonged to it.

> "A river never forgets its natural path. When we narrow its channel and construct walls on its floodplain, we are not eliminating flood risk—we are merely storing up hydraulic energy for a greater catastrophe."

---

### 5. Catchment Morphology: The Natural Bowl of Kathmandu Valley

Kathmandu's unique geomorphology plays an influential role. The Valley is an ancient paleolake surrounded by steep hills (Shivapuri, Chandragiri, Phulchowki, and Nagarjun).

When a monsoon storm sweeps through, rain doesn't just fall on our city rooftops; torrential rain blankets the forested upper catchments. Steep mountain streams funnel water down into the valley floor within hours, causing rapid hydrological concentration.

If high-intensity rainfall strikes the city center at the exact same moment that upstream mountain runoff converges at the valley floor, the coincidence of peak hydrographs leads to sudden, widespread inundation.

---

### 6. What Can Civil and Water Resources Engineers Do?

There is no single silver bullet that can eliminate all urban flooding overnight. However, modern Water Resources Engineering offers an integrated playbook that combines structural resilience with nature-based planning:

1. **Modernize Stormwater Networks with Catchment-Based Sizing:** Stop sizing drains purely based on street width. Sizing must be backed by accurate rainfall-intensity-duration-frequency (IDF) curves, high-resolution Digital Elevation Models (DEMs), and hydrological runoff modeling (HEC-HMS / SWMM).
2. **Embrace Nature-Based Sponge City Concepts (SUDS):** Introduce permeable pavements in public plazas, roadside bio-swales, rain gardens, and decentralized rainwater harvesting systems in residential building codes to restore localized groundwater infiltration.
3. **Reclaim and Respect River Corridors:** Demarcate and enforce strict no-build buffer zones along riverbanks. Where space permits, construct set-back levees, urban retention wetlands, and flood detention basins that can temporarily absorb peak discharges without drowning human settlements.
4. **Deploy 2D Hydrodynamic Modeling for Early Action:** Using tools like HEC-RAS 2D or TUFLOW, engineers can simulate exact flood hazard maps showing water depth and velocity under 10-year, 50-year, and 100-year return period events, pinpointing evacuation routes and infrastructure vulnerabilities.
5. **Real-Time Hydrometric Monitoring & Early Warning:** Expand automatic rain gauges and ultrasonic water-level sensors across Valley tributaries, delivering automated SMS alerts to low-lying communities before flood peaks crest.

---

### 7. What This Means for Nepal's Urban Future

Kathmandu is not the only city in Nepal grappling with this reality. Emerging urban centers across the Terai and inner valleys—from Biratnagar and Pokhara to Nepalgunj and Dhangadhi—are rapidly paving over natural drainage corridors.

If we continue to view stormwater drainage as an afterthought—installing small concrete pipes only after roads and buildings are already erected—we will perpetually fight a losing battle against water.

Water always finds the path of least resistance. It obeys the laws of gravity and momentum, indifferent to municipal boundaries or property titles.

The goal of civil engineering should not be to fight water into submission, but to **design infrastructure that works with water's natural rhythm**.

---

### Conclusion: Learning to Live with Water

Water Resources Engineering is not just about abstract differential equations or concrete cubic meters. It is about whether an elderly shopkeeper in Putalisadak loses their inventory to floodwaters, whether a child can get safely to school on a rainy morning, and whether our cities can thrive amid a changing climate.

As I continue my journey in Water Resources Engineering, I am convinced that with proper hydrological data, thoughtful urban planning, and dedicated engineering leadership, Nepal can transform its monsoon challenges into sustainable water security.

**The more carefully we understand water, the better we can plan our cities to live with it.**

---

### References and Further Reading

1. **Danegulu, A., et al. (2024).** *Characterizing urban flooding in the Kathmandu Valley, Nepal: The influence of urbanization and river encroachment.* [Natural Hazards Journal](https://ideas.repec.org/a/spr/nathaz/v120y2024i12d10.1007_s11069-024-06650-w.html)
2. **Thapa, B., et al. (2024).** *Sediment Transport and Flood Risk: Impact of Newly Constructed Embankments on River Morphology and Flood Dynamics in Kathmandu, Nepal.* [Water Resources Research](https://doi.org/10.1029/2024WR037742)
3. **Talchabhadel, R., et al. (2025).** *Yesterday’s extremes, today’s new normal: flood risk in the Kathmandu Valley, Nepal.* [Oak Ridge National Laboratory Publication](https://www.ornl.gov/publication/yesterdays-extremes-todays-new-normal-flood-risk-kathmandu-valley-nepal)`,
    },
    {
      id: "post-crack-sealing",
      slug: "crack-sealing-performance-concrete-materials",
      title: "Evaluating Autonomous Crack-Healing Mechanisms in Structural Concrete",
      excerpt:
        "An in-depth review of laboratory methodologies evaluating gelatin-gum arabic microencapsulated epoxy resin and gypsum in OPC concrete, achieving up to 88% compressive strength recovery.",
      date: "March 15, 2025",
      readTime: "6 min read",
      category: "Concrete & Materials",
      tags: [
        "Concrete Technology",
        "Self-Healing Agents",
        "Microencapsulation",
        "IS 516",
        "UTM Testing",
      ],
      image: "/concrete-slump-test.jpg",
      author: "Rabin Giri",
      featured: false,
      content: `### Background and Structural Significance
Concrete cracking is an inevitable phenomenon caused by tensile stresses, thermal fluctuations, and drying shrinkage. While micro-cracks (<0.3 mm) are often considered structurally benign initially, they serve as aggressive pathways for water and chloride ingress, rapidly accelerating steel reinforcement corrosion and degrading hydraulic infrastructure.

In our undergraduate laboratory research at Nepal Engineering College (Pokhara University), under the supervision of Assoc. Prof. Ajay Khadka, we investigated autonomous self-healing mechanisms utilizing accessible chemical and mineral agents suited for developing nations like Nepal.

### Experimental Methodology & Agents Tested
Four distinct healing systems were evaluated:
1. **Direct Epoxy Resin Admixture:** High chemical bond strength and impermeable matrix restoration.
2. **Microencapsulated Epoxy (Gelatin & Gum Arabic):** Core-shell microcapsules that rupture under crack stress propagation to release localized sealant.
3. **Gypsum Paste Incorporation:** Rapid volumetric expansion filling crack voids through hydration precipitation.
4. **Fly Ash with Coconut Coir Fiber:** Supplementary pozzolanic matrix reinforced with natural tensile fibers.

### Laboratory Observations & Key Takeaways
- **Compressive Recovery:** Prismatic and cubic specimens subjected to pre-cracking at 7 days exhibited remarkable compressive strength recovery upon 28-day testing using the Universal Testing Machine (UTM).
- **Gypsum Performance:** Gypsum showed the highest visual crack closure (>90%) and approximately 88% compressive strength recovery, demonstrating strong potential for non-load-bearing water retainers.
- **Microencapsulation:** Encapsulated epoxy displayed controlled activation without compromising baseline early-age hydration kinetics, registering a 76.68% strength recovery.

These findings highlight that localized, cost-effective admixtures can dramatically lengthen the maintenance lifecycle of concrete conduits, spillways, and hydraulic retaining walls in Nepal.`,
    },
    {
      id: "post-cement-quality",
      slug: "cement-quality-auditing-standards-nepal",
      title: "Quality Assessment & Fineness Standards of Commercial Cements in Nepal",
      excerpt:
        "Auditing physical consistency, setting kinetics, and 7-day compressive strengths of major 43-Grade OPC manufacturers against Nepal and Indian Bureau of Standards.",
      date: "November 10, 2024",
      readTime: "5 min read",
      category: "Quality Assurance",
      tags: ["Material Testing", "OPC 43 Grade", "Vicat Apparatus", "IS 4031", "Quality Control"],
      image: "/cement-cube-moulds.jpg",
      author: "Rabin Giri",
      featured: false,
      content: `### Post-Earthquake Construction & Cement Reliability
Following Nepal's post-earthquake reconstruction, domestic cement production surged with numerous new clinker facilities. However, variation in clinker chemistry, gypsum proportioning, and grinding fineness directly affects early-age strength development and long-term durability.

### Laboratory Findings Across Five Leading Brands
In our research at Nepal Engineering College, we tested five market-leading 43-Grade Ordinary Portland Cement brands: Shivam, Huaxin, Arghakhanchi, United, and Brij.

Key parameters examined under IS 4031 standards included:
- **Fineness (90μm Sieve Analysis):** Passing rates ranged between 90% and 94% (6% to 10% retained), all complying with the IS 4031 Part 1 threshold of <10% residue.
- **Standard Consistency:** Water requirement ranged between 26% and 31%, heavily correlated with gypsum content and grinding fineness.
- **Setting Time Limits:** Initial setting times spanned 30 to 45 minutes, satisfying the mandatory 30-minute minimum. Final setting times fell safely within 8 to 10 hours.
- **7-Day Compressive Cube Strengths:** M20 concrete cubes (150 mm) prepared with Huaxin cement achieved an average 7-day strength of 17.56 N/mm², while Shivam achieved 11.11 N/mm², reflecting differing early hydration acceleration curves.

### Guidance for Field Engineers
For site engineers in Kathmandu Valley, maintaining on-site batch verification of setting time and 7-day cube testing is essential before casting primary structural frames, ensuring manufactured bags conform to design specifications.`,
    },
  ] as BlogPost[],
};
