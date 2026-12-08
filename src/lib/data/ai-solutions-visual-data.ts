import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const AI_SOLUTIONS_VISUAL_DATA_PAGES: Record<string, SolutionPageData> = {
  "ai-visualizers": {
    slug: "ai-visualizers",
    routePath: "/ai-solutions/ai-visualizers",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Visualizers",
    seoTitle: "AI Surface & Room Visualizer Development",
    seoDescription:
      "Explore custom AI visualizers for marble, natural stone, tiles, flooring, countertops, walls and interior materials developed by Navkriti AI.",
    eyebrow: "AI Solutions · AI Visualizers",
    headline: "Help Customers Explore Marble, Tiles and Surfaces in Application Spaces",
    subheadline:
      "Choosing a stone slab, floor tile or wall finish from a small sample photo is difficult for homeowners, architects and buyers. Custom AI visualizers help customers preview how catalogue materials could look across floors, walls and countertops during product exploration.",
    overviewParagraphs: [
      "In marble, natural stone, tile and interior product businesses, customers often hesitate because they cannot picture how veining, patterns or tones will feel across an entire living room, kitchen countertop, bathroom wall or commercial lobby.",
      "Navkriti AI develops browser-friendly AI visualizers (often searched as a tile or stone visualiser) connected to your digital product catalogue—helping showroom visitors, architects and online buyers compare options, shortlist favourites and share selections with your sales team for physical sample inspection.",
    ],
    oversightCallout: {
      heading: "Visual Exploration Aid — Important Representation Note",
      body: "Digital visualisations are intended to support early product exploration and shortlisting. Natural stone veining, physical slab dimensions, room lighting, screen calibration and installation finishes vary in real life, so visualizers do not guarantee exact colour representation, scale or final installed appearance. Final selection should always be confirmed with physical samples or slab inspection.",
    },
    diagram: {
      title: "Interactive Surface Exploration Flow",
      subtitle:
        "Helping buyers and designers preview catalogue materials and share shortlisted options.",
      highlights: [
        {
          label: "Room & Surface Views",
          detail: "Explore materials across floors, walls, countertops and curated room scenes.",
        },
        {
          label: "Catalogue Linked",
          detail: "Connects visual previews directly to product names, finishes and enquiry forms.",
        },
        {
          label: "Showroom & Web",
          detail: "Accessible on showroom tablets, desktop screens and customer phones.",
        },
      ],
      stages: [
        {
          label: "Choose Room Scene or Upload Space Photo",
          summary: "Select a sample interior setting or upload an appropriate room photograph.",
          tag: "SPACE",
        },
        {
          label: "Select Marble, Stone, Tile or Finish",
          summary: "Preview different catalogue materials, patterns or bookmatch layouts.",
          tag: "EXPLORATION",
        },
        {
          label: "Shortlist & Discuss with Sales",
          summary: "Save preferred combinations and send an enquiry for physical sample or slab review.",
          tag: "SHORTLIST",
        },
      ],
    },
    challenges: [
      "Showroom visitors feeling overwhelmed when viewing hundreds of vertical slabs or small tile boards.",
      "Architects and homeowners waiting days for manual mockups just to compare two or three stone options.",
      "Online catalogue visitors leaving without enquiring because flat swatch photos lack spatial context.",
      "Disconnected conversations when buyers cannot easily show sales staff which surface combinations they liked.",
    ],
    capabilities: [
      {
        title: "Floor, Wall & Countertop Previews",
        description: "Explore how marble, granite, quartzite, quartz, porcelain tiles, wood or wall finishes appear in interior spaces, paired with physical sample verification.",
      },
      {
        title: "Curated Sample Rooms & Photo Upload",
        description: "Provide ready-made living, kitchen, bath and lobby scenes alongside optional customer room photo uploads.",
      },
      {
        title: "Bookmatch & Layout Exploration",
        description: "Help buyers and designers explore mirrored vein arrangements and tile orientation concepts.",
      },
      {
        title: "Side-by-Side Material Comparison",
        description: "Compare alternative tones and finishes quickly during showroom or studio discussions.",
      },
      {
        title: "Shortlist & Enquiry Handover",
        description: "Attach selected product codes and preview references directly to a customer or dealer enquiry.",
      },
      {
        title: "Showroom Tablet & QR Integration",
        description: "Allow visitors in physical yards or showrooms to scan a product code and view application scenes.",
      },
    ],
    applicationsTitle: "Industries that use AI visualizers",
    applications: [
      {
        title: "Marble, Natural Stone, Quartzite & Quartz",
        detail: "Support slab exploration, bookmatch concepts and trade discussions with dealers and architects before physical sample or slab inspection.",
      },
      {
        title: "Ceramic, Porcelain & Surface Tiles",
        detail: "Let retail shoppers and project specifiers compare floor and wall tile combinations.",
      },
      {
        title: "Architecture & Interior Design",
        detail: "Help studios discuss early material directions with clients before commissioning detailed renders.",
      },
    ],
    integrationNotes: [
      "Visual quality depends on clean, consistent product photography and well-maintained catalogue metadata.",
      "Includes clear on-screen disclaimers reminding buyers to verify physical samples, lighting and dimensions before ordering.",
      "Can connect with AI Visual Similarity Search, digital catalogues and custom CRM systems.",
    ],
    approachSteps: [
      {
        title: "Review Your Material Catalogue & Images",
        detail: "Assess your existing slab or tile photographs, surface categories and buyer workflows.",
      },
      {
        title: "Design Showroom & Web Experience",
        detail: "Create an intuitive selection, preview and comparison interface suited to buyers and designers.",
      },
      {
        title: "Connect Catalogue & Enquiry Workflow",
        detail: "Link visualised products to product pages, shortlist boards and sales enquiry forms.",
      },
      {
        title: "Test Across Real Spaces & Devices",
        detail: "Review visual behaviour on mobile phones, tablets and varied room photos before launch.",
      },
    ],
    faqs: [
      {
        question: "Does an AI visualizer replace checking physical marble slabs or tile samples?",
        answer: "No. Visualizers are an exploration and shortlisting tool. Because natural stone lots vary and screens display colours differently, customers and architects should always inspect actual slabs or physical samples before final purchase.",
      },
      {
        question: "Can the visualizer connect to our product catalogue and enquiry team?",
        answer: "Yes. Visitors can view product details alongside the preview and send their shortlisted items directly to your sales team to discuss availability and samples.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Let buyers and architects upload reference photos to find similar catalogue items.",
      },
      {
        label: "Marble, Stone & Tiles Industry",
        href: "/industries/marble-stone-tiles",
        description: "Explore complete software and AI solutions for stone businesses.",
      },
      {
        label: "How AI Supports Marble & Stone Companies (Guide)",
        href: "/insights/ai-visualizers-and-visual-search-for-marble-and-stone",
        description: "Read our practical guide on visualizers and visual search.",
      },
    ],
  },

  "ai-visual-similarity-search": {
    slug: "ai-visual-similarity-search",
    routePath: "/ai-solutions/ai-visual-similarity-search",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Visual Similarity Search",
    seoTitle: "AI Visual Similarity Search & Image Catalogue Discovery",
    seoDescription:
      "Help customers, architects and interior designers upload reference images to explore visually similar products from your catalogue with Navkriti AI.",
    eyebrow: "AI Solutions · Visual Similarity Search",
    headline: "Find Visually Similar Products in Your Catalogue from a Reference Photo",
    subheadline:
      "Customers, architects and interior designers frequently arrive with a moodboard image, site photograph or sample picture without knowing your internal product names. AI visual similarity search helps them explore matching items in your catalogue.",
    overviewParagraphs: [
      "Keyword search only works when the buyer knows what to type. In visual industries—such as natural stone, tiles, home decor, furnishings and fashion—two people may describe the exact same veining pattern, warm beige tone or surface texture in completely different words.",
      "With AI visual similarity search, a user uploads or snaps a reference image, optionally narrows results using catalogue filters like finish, size or category, and explores visually close options from your actual product range.",
    ],
    oversightCallout: {
      heading: "Catalogue & Image Quality Considerations",
      body: "Search relevance depends on the quality, lighting and completeness of your catalogue photographs and product attributes, as well as the clarity of the uploaded reference photo. Results present visually related options for exploration rather than exact physical matches.",
    },
    diagram: {
      title: "Reference Image to Catalogue Discovery",
      subtitle:
        "Turning inspiration photos into relevant, filterable product options from your catalogue.",
      highlights: [
        {
          label: "Image-Based Search",
          detail: "Upload a moodboard clip, sample snap or interior reference photo.",
        },
        {
          label: "Pattern & Tone Matching",
          detail: "Explores colour warmth, veining character, texture and visual style.",
        },
        {
          label: "Attribute Filters",
          detail: "Combine visual matching with category, finish, material or application filters.",
        },
      ],
      stages: [
        {
          label: "Upload Reference Image",
          summary: "Customer, architect or sales rep uploads a photo from phone or desktop.",
          tag: "IMAGE INPUT",
        },
        {
          label: "Visual Similarity + Catalogue Filters",
          summary: "Compares visual characteristics against indexed catalogue images and selected filters.",
          tag: "MATCHING",
        },
        {
          label: "Explore Product Details & Shortlist",
          summary: "Displays relevant catalogue items with product specs, visualizer links or enquiry options.",
          tag: "RESULTS",
        },
      ],
    },
    challenges: [
      "Architects and interior designers messaging moodboard screenshots and waiting hours for staff to hunt down matching slabs or tiles manually.",
      "Online visitors unable to search by veining movement, colour undertone or pattern style using text boxes.",
      "Showroom executives struggling to remember every similar option across a large warehouse or catalogue.",
    ],
    capabilities: [
      {
        title: "Reference Image Upload & Camera Capture",
        description: "Let users upload inspiration images or take a quick photo of a physical sample from their phone.",
      },
      {
        title: "Colour, Pattern & Veining Similarity",
        description: "Surface products with comparable colour palettes, veining density, grain or geometric character.",
      },
      {
        title: "Combined Catalogue Filtering",
        description: "Refine visual search results by material type, surface finish, thickness, application area or availability status.",
      },
      {
        title: "Rich Product Result Cards",
        description: "Display clear product photos, specifications, application notes and direct links to enquire or visualise.",
      },
      {
        title: "Architect & Designer Project Boards",
        description: "Allow trade professionals to save matched options into project folders for client presentations.",
      },
      {
        title: "Catalogue Indexing Management",
        description: "Keep visual search updated automatically as your team adds new collections or retires discontinued items.",
      },
    ],
    applicationsTitle: "Who benefits from visual similarity search",
    applications: [
      {
        title: "Marble, Stone & Tile Companies",
        detail: "Match architect moodboards and sample photos against your marble, quartzite, granite, quartz and tile collections, then confirm selections with physical sample inspection.",
      },
      {
        title: "Architecture & Interior Studios",
        detail: "Search internal material libraries and supplier catalogues quickly during concept development.",
      },
      {
        title: "E-commerce, Home Decor & Retail",
        detail: "Help shoppers discover visually similar furnishings, lighting, textiles or lifestyle products.",
      },
    ],
    integrationNotes: [
      "Works best when catalogue photographs are taken under consistent lighting and paired with accurate category tags.",
      "Pairs naturally with AI Visualizers, digital product catalogues and B2B dealer or architect portals.",
    ],
    approachSteps: [
      {
        title: "Audit Catalogue Photography & Tags",
        detail: "Review existing product images and structured attributes such as material, colour family and finish.",
      },
      {
        title: "Configure Visual Indexing & Filters",
        detail: "Set up visual feature indexing alongside practical business filters.",
      },
      {
        title: "Design Upload & Results Experience",
        detail: "Build a fast, straightforward upload, cropping and filterable results view.",
      },
      {
        title: "Review Relevance with Domain Staff",
        detail: "Test with real architect references and showroom photos to fine-tune filtering.",
      },
    ],
    faqs: [
      {
        question: "What happens if an uploaded photo is blurry or taken in dark lighting?",
        answer: "Poor lighting or heavy shadows can affect colour and pattern matching. We design clear upload tips—such as cropping onto the surface area—and let users refine results with colour or material filters.",
      },
      {
        question: "Can sales staff also use visual similarity search internally?",
        answer: "Yes. Many showroom and sales teams use it on tablets or phones to quickly suggest available alternatives when a requested item is unavailable.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Visualizers",
        href: "/ai-solutions/ai-visualizers",
        description: "Preview shortlisted stone, tiles and surfaces inside room spaces.",
      },
      {
        label: "Architecture & Interior Design",
        href: "/industries/architecture-interior-design",
        description: "Explore material discovery and specification workflows for studios.",
      },
      {
        label: "E-commerce & Retail",
        href: "/industries/ecommerce-retail",
        description: "Visual product search for online retail catalogues.",
      },
    ],
  },

  "computer-vision-visual-intelligence": {
    slug: "computer-vision-visual-intelligence",
    routePath: "/ai-solutions/computer-vision-visual-intelligence",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Computer Vision & Visual Intelligence",
    seoTitle: "Computer Vision & Business Visual AI Solutions",
    seoDescription:
      "Practical computer vision and visual intelligence solutions for catalogue organisation, image tagging, site photo workflows and inspection support.",
    eyebrow: "AI Solutions · Computer Vision",
    headline: "Practical Visual Intelligence for Images, Catalogues and Operations",
    subheadline:
      "Businesses capture thousands of photographs across warehouses, showrooms, property sites and product catalogues. Computer vision helps organise, tag, compare and review visual information systematically.",
    overviewParagraphs: [
      "Sorting site photos manually, tagging product attributes across large image folders, or checking whether uploaded photos meet basic clarity standards takes tedious manual effort.",
      "Navkriti AI develops tailored visual intelligence features that assist your staff in classifying images, organising visual catalogues and flagging items that need human inspection.",
    ],
    diagram: {
      title: "Assisted Visual Processing Workflow",
      subtitle:
        "Organising and reviewing business photographs with human verification.",
      highlights: [
        {
          label: "Image Organisation",
          detail: "Group and tag product, property or operational photos consistently.",
        },
        {
          label: "Quality Checks",
          detail: "Spot blurry, incomplete or mislabelled uploads before publishing.",
        },
        {
          label: "Human Verification",
          detail: "Assists staff review rather than making unsupervised physical judgements.",
        },
      ],
      stages: [
        {
          label: "Photo Upload from Yard, Site or Studio",
          summary: "Images enter your catalogue, CRM or operational portal.",
          tag: "CAPTURE",
        },
        {
          label: "Visual Analysis & Tagging",
          summary: "Suggests categories, visual attributes or flags items needing closer review.",
          tag: "ANALYSIS",
        },
        {
          label: "Staff Confirmation & Publishing",
          summary: "Operators confirm tags or inspection notes in a clean review screen.",
          tag: "VERIFIED",
        },
      ],
    },
    challenges: [
      "Large folders of untagged slab, product or property photographs that are hard to search later.",
      "Inconsistent image quality when multiple branches, dealers or field staff upload photos.",
      "Time-consuming visual checks across incoming goods, packaging photos or project progress updates.",
    ],
    capabilities: [
      {
        title: "Automated Catalogue Tagging Support",
        description: "Suggest colour families, pattern styles, room types or category tags when product photos are uploaded.",
      },
      {
        title: "Upload Clarity & Framing Checks",
        description: "Alert users when an uploaded catalogue or site photo is too dark, cropped poorly or unreadable.",
      },
      {
        title: "Visual Cataloguing for Yards & Warehouses",
        description: "Link slab, bundle or batch photographs cleanly to structured inventory records.",
      },
      {
        title: "Site & Project Photo Organisation",
        description: "Group property, construction or interior progress photographs by room, stage or category.",
      },
      {
        title: "Assisted Visual Inspection Workflows",
        description: "Highlight areas of interest on operational images to support—not replace—qualified human inspectors.",
      },
      {
        title: "Duplicate & Near-Duplicate Detection",
        description: "Identify repeated product or listing images across large catalogues.",
      },
    ],
    applicationsTitle: "Where visual intelligence supports teams",
    applications: [
      {
        title: "Stone, Tile & Manufacturing Yards",
        detail: "Organise lot photographs and connect visual records with inventory management.",
      },
      {
        title: "Real Estate & Interior Projects",
        detail: "Keep property listing photos and site progress documentation neatly categorised.",
      },
      {
        title: "E-commerce Merchandising",
        detail: "Standardise image quality checks and visual attribute tags across product listings.",
      },
    ],
    integrationNotes: [
      "Reliability depends on consistent camera framing, lighting conditions and domain-specific review.",
      "In healthcare or clinical photography contexts, tools are restricted strictly to consent-logged organisation and never perform autonomous clinical diagnosis.",
    ],
    approachSteps: [
      {
        title: "Inspect Real Sample Images",
        detail: "Review actual photographs from your showroom, warehouse or field team to assess feasibility honestly.",
      },
      {
        title: "Define Tags & Review Workflow",
        detail: "Agree which visual attributes matter and how staff confirm or correct suggestions.",
      },
      {
        title: "Integrate into Your Application",
        detail: "Embed visual processing directly into your upload or inventory screens.",
      },
      {
        title: "Test Under Real Lighting & Devices",
        detail: "Validate performance across typical phone cameras and operational conditions.",
      },
    ],
    faqs: [
      {
        question: "Do we need special industrial cameras to use computer vision features?",
        answer: "For catalogue tagging, visual search and site-photo organisation, standard smartphone or studio photographs usually work well when basic lighting guidelines are followed. Specialised factory inspection may have stricter camera requirements, which we assess upfront.",
      },
      {
        question: "Can computer vision diagnose skin or dental conditions on clinic websites?",
        answer: "We do not build autonomous diagnostic tools. In clinical settings, visual software is limited to consent-based photo organisation and timeline documentation for qualified practitioners.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Search catalogues using uploaded reference images.",
      },
      {
        label: "AI Visualizers",
        href: "/ai-solutions/ai-visualizers",
        description: "Preview surfaces and materials in application spaces.",
      },
      {
        label: "Marble, Stone & Tiles",
        href: "/industries/marble-stone-tiles",
        description: "Visual and inventory solutions for stone businesses.",
      },
    ],
  },

  "intelligent-document-processing": {
    slug: "intelligent-document-processing",
    routePath: "/ai-solutions/intelligent-document-processing",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Intelligent Document Processing",
    seoTitle: "Intelligent Document Processing & Data Extraction",
    seoDescription:
      "Extract, classify, summarise and organise business documents such as purchase orders, invoices and forms with human verification by Navkriti AI.",
    eyebrow: "AI Solutions · Document Processing",
    headline: "Turn Invoices, Purchase Orders and Forms into Structured Records",
    subheadline:
      "Businesses receive critical information locked inside PDFs, scanned forms, spreadsheets and email attachments. Intelligent document processing extracts and organises key fields while highlighting anything uncertain for human verification.",
    overviewParagraphs: [
      "Re-typing supplier invoices, customer purchase orders, registration forms or property documents line by line into internal software is slow and tiring.",
      "We build document processing workflows that classify incoming files, extract relevant fields and tables into a side-by-side review screen, and pass confirmed records cleanly into your ERP, CRM or management system.",
    ],
    oversightCallout: {
      heading: "Human Verification for Financial & Sensitive Fields",
      body: "Handwriting, faint scans and unfamiliar supplier layouts can introduce ambiguity. Our document workflows always provide a side-by-side original-vs-extracted review view so staff verify sensitive, financial or uncertain fields before saving final records.",
    },
    diagram: {
      title: "Document Extraction & Verification Flow",
      subtitle:
        "From uploaded PDF or scan to side-by-side human verification and structured record.",
      highlights: [
        {
          label: "Classification",
          detail: "Sorts invoices, purchase orders, enquiries and supporting documents.",
        },
        {
          label: "Field & Table Extraction",
          detail: "Pulls dates, parties, item codes, quantities and notes into clean fields.",
        },
        {
          label: "Side-by-Side Review",
          detail: "Staff verify highlighted fields against the original document before approval.",
        },
      ],
      stages: [
        {
          label: "Document Upload or Inbox Intake",
          summary: "PDFs, scans or structured attachments enter the intake queue.",
          tag: "UPLOAD",
        },
        {
          label: "Extraction & Format Validation",
          summary: "Extracts structured fields and flags missing values or unusual totals.",
          tag: "EXTRACTION",
        },
        {
          label: "Human Check & System Save",
          summary: "An operator confirms accuracy in one screen and saves to your business system.",
          tag: "VERIFIED SAVE",
        },
      ],
    },
    challenges: [
      "Operations and accounts staff manually typing line items from distributor PDFs and supplier bills.",
      "Varying document layouts from dozens of different vendors breaking rigid template scanners.",
      "Long PDF specifications or agreements taking ages to summarise for internal review.",
    ],
    capabilities: [
      {
        title: "Purchase Order & Invoice Extraction",
        description: "Extract party details, item descriptions, quantities and totals into draft operational records.",
      },
      {
        title: "Document Classification & Routing",
        description: "Automatically sort mixed incoming attachments and route each document type to the right desk.",
      },
      {
        title: "Long-Document Summarisation",
        description: "Generate structured plain-English summaries of lengthy RFQs, reports or policy documents with section references.",
      },
      {
        title: "Catalogue & Price-List Ingestion",
        description: "Help merchandising teams convert supplier specification PDFs into structured catalogue drafts.",
      },
      {
        title: "Validation Rules & Cross-Checks",
        description: "Check extracted item codes against your product master and verify arithmetic totals using deterministic code.",
      },
      {
        title: "Side-by-Side Operator Verification UI",
        description: "Show the original PDF page right next to editable extracted fields for quick, confident confirmation.",
      },
    ],
    applicationsTitle: "Industries using document processing",
    applications: [
      {
        title: "Manufacturing, Trading & Distribution",
        detail: "Process dealer purchase orders, packing lists, transport documents and supplier invoices.",
      },
      {
        title: "Enterprises & Back-Office Teams",
        detail: "Organise vendor onboarding documents, RFQs and internal approval paperwork.",
      },
      {
        title: "Real Estate & Architecture",
        detail: "Structure specification schedules, vendor quotations and project documentation.",
      },
    ],
    integrationNotes: [
      "Connects cleanly with custom ERP modules, CRMs or accounting export formats.",
      "Public enquiry forms should never collect confidential documents without proper authenticated portals and access controls.",
    ],
    approachSteps: [
      {
        title: "Sample Document Assessment",
        detail: "Inspect representative examples of the documents your team handles day to day.",
      },
      {
        title: "Define Target Schema & Checks",
        detail: "Specify exact fields, master-data lookups and arithmetic validation rules.",
      },
      {
        title: "Build Extraction & Review Screen",
        detail: "Create the intake pipeline and side-by-side human verification interface.",
      },
      {
        title: "Connect Downstream Records",
        detail: "Pass verified records into your inventory, order or management database.",
      },
    ],
    faqs: [
      {
        question: "Can it handle documents from different suppliers that use different layouts?",
        answer: "Yes—modern AI-assisted extraction handles varied layouts much better than old fixed-box OCR, and our side-by-side review screen ensures your team confirms any unfamiliar layout safely.",
      },
      {
        question: "Are arithmetic totals checked properly?",
        answer: "Yes. Standard software code—never AI—verifies that extracted quantities and unit prices match document totals, flagging any mismatch immediately for human review.",
      },
    ],
    relatedLinks: [
      {
        label: "ERP & Business Management Solutions",
        href: "/services/erp-business-management-solutions",
        description: "Manage verified orders, stock and procurement workflows.",
      },
      {
        label: "Manufacturing & Distribution",
        href: "/industries/manufacturing-distribution",
        description: "Explore document and order workflows for industrial teams.",
      },
      {
        label: "AI Workflow Automation",
        href: "/ai-solutions/ai-workflow-automation",
        description: "Route extracted document data through business approval chains.",
      },
    ],
  },

  "multimodal-ai-solutions": {
    slug: "multimodal-ai-solutions",
    routePath: "/ai-solutions/multimodal-ai-solutions",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Multimodal AI Solutions",
    seoTitle: "Multimodal AI Application Development",
    seoDescription:
      "Develop practical multimodal AI applications that work across combinations of text, images, documents and audio for real business workflows.",
    eyebrow: "AI Solutions · Multimodal AI",
    headline: "AI Applications That Work Across Text, Images, Documents and Audio",
    subheadline:
      "Real business enquiries rarely arrive as neat text alone. Customers send a reference photo alongside a written question, or field staff record a voice note with a site picture and PDF sheet. Multimodal AI brings these inputs together naturally.",
    overviewParagraphs: [
      "Historically, businesses needed separate disconnected tools for text search, image matching, PDF reading and voice notes.",
      "Multimodal AI allows a single well-designed business application to interpret combined inputs—for example, an architect uploading a room sketch plus written dimension notes to explore suitable stone and tile options.",
    ],
    diagram: {
      title: "Combined Input Business Workflow",
      subtitle:
        "Processing photos, documents, voice notes and text together in one application.",
      highlights: [
        {
          label: "Combined Inputs",
          detail: "Accept photos, PDFs, text notes and audio within a single workflow.",
        },
        {
          label: "Unified Context",
          detail: "Connects visual details with written specifications or catalogue data.",
        },
        {
          label: "Structured Output",
          detail: "Produces organised records, search matches or summaries for your team.",
        },
      ],
      stages: [
        {
          label: "Multi-Format Submission",
          summary: "User shares an image, document or voice note alongside brief instructions.",
          tag: "INPUTS",
        },
        {
          label: "Combined Interpretation & Lookup",
          summary: "Matches visual and written context against approved catalogues or workflows.",
          tag: "MULTIMODAL",
        },
        {
          label: "Organised Result & Review",
          summary: "Delivers relevant catalogue options or a structured brief for staff follow-up.",
          tag: "OUTPUT",
        },
      ],
    },
    challenges: [
      "Field teams capturing site photos, voice notes and written measurements in separate places that never get linked.",
      "Buyers wanting to search products using both a reference photo and written constraints like finish or indoor/outdoor use.",
      "Technical manuals containing diagrams and tables alongside text explanations.",
    ],
    capabilities: [
      {
        title: "Image + Text Product Discovery",
        description: "Upload an inspiration photo and refine it with natural-language preferences such as matte finish or wall use.",
      },
      {
        title: "Field Visit Capture (Photo + Voice + Notes)",
        description: "Let site executives log photos and spoken observations that turn into structured CRM visit notes for review.",
      },
      {
        title: "Visual & Diagram-Aware Knowledge Lookup",
        description: "Retrieve information from product sheets and manuals that include both text and visual layouts.",
      },
      {
        title: "Multi-Attachment Enquiry Triage",
        description: "Organise incoming customer requests that combine written requirements, reference images and PDF schedules.",
      },
      {
        title: "Permission & Consent Controls",
        description: "Apply clear storage, privacy and role-access rules across uploaded media and audio.",
      },
      {
        title: "Editable Staff Review Views",
        description: "Allow staff to inspect original photos, audio transcripts and extracted summaries side by side.",
      },
    ],
    applicationsTitle: "Practical multimodal scenarios",
    applications: [
      {
        title: "Marble, Tiles & Interior Design",
        detail: "Combine moodboard images with written room requirements to shortlist suitable catalogue materials.",
      },
      {
        title: "Real Estate & Field Operations",
        detail: "Capture property visit photos and voice summaries into organised CRM records.",
      },
      {
        title: "E-commerce & Catalogue Teams",
        detail: "Enrich product listings using both product photography and supplier specification sheets.",
      },
    ],
    integrationNotes: [
      "Media storage, file-size limits and privacy permissions are planned carefully as part of application architecture.",
      "Outputs derived from audio or images are presented for staff confirmation wherever accuracy matters.",
    ],
    approachSteps: [
      {
        title: "Understand Real Input Combinations",
        detail: "See what mix of photos, files and notes your customers or staff naturally use.",
      },
      {
        title: "Design Simple Upload & Capture UX",
        detail: "Make submitting a photo or note effortless on mobile and desktop.",
      },
      {
        title: "Connect Catalogue or CRM Logic",
        detail: "Link multimodal understanding to structured business filters and records.",
      },
      {
        title: "Validate Across Varied Media",
        detail: "Test with real-world photos, documents and spoken accents.",
      },
    ],
    faqs: [
      {
        question: "What does multimodal AI mean in simple words?",
        answer: "Multimodal simply means the software can work with more than one type of input at the same time—such as looking at a product photo while also reading your written question or PDF specification.",
      },
      {
        question: "Do we need multimodal AI if text search or forms already solve our problem?",
        answer: "No. We only introduce multimodal features when your customers or field staff naturally work with images, documents or audio alongside text.",
      },
    ],
    relatedLinks: [
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Explore image-based product discovery in detail.",
      },
      {
        label: "Intelligent Document Processing",
        href: "/ai-solutions/intelligent-document-processing",
        description: "Extract structured data from PDFs and scanned files.",
      },
      {
        label: "Mobile Application Development",
        href: "/services/mobile-application-development",
        description: "Capture camera and voice inputs smoothly on mobile.",
      },
    ],
  },

  "ai-commerce-shopping-assistants": {
    slug: "ai-commerce-shopping-assistants",
    routePath: "/ai-solutions/ai-commerce-shopping-assistants",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Commerce & Shopping Assistants",
    seoTitle: "AI Shopping Assistant & Catalogue Discovery Solutions",
    seoDescription:
      "Conversational shopping assistants, visual product discovery, catalogue guidance and customer support for e-commerce and catalogue businesses.",
    eyebrow: "AI Solutions · AI Commerce",
    headline: "Guided Product Discovery and Customer Assistance for Online Catalogues",
    subheadline:
      "Help online shoppers and trade buyers navigate large product catalogues through natural questions, visual matching and helpful product comparisons grounded in your real inventory data.",
    overviewParagraphs: [
      "In a physical store or showroom, an experienced salesperson asks a few simple questions—where the product will be used, preferred style, size requirements—and points the buyer to suitable options.",
      "AI commerce assistants bring that helpful consultative guidance to digital catalogues and online storefronts, answering product questions from verified catalogue attributes without pushy popups or invented claims.",
    ],
    diagram: {
      title: "Consultative Digital Catalogue Assistant",
      subtitle:
        "Helping shoppers explore suitable catalogue items using verified product attributes.",
      highlights: [
        {
          label: "Guided Discovery",
          detail: "Narrows choices based on intended use, style, dimensions or category.",
        },
        {
          label: "Catalogue Grounded",
          detail: "Recommends only real items and attributes present in your catalogue.",
        },
        {
          label: "Support & Handover",
          detail: "Answers policy FAQs or connects buyers with your human team.",
        },
      ],
      stages: [
        {
          label: "Shopper Describes Need or Uploads Photo",
          summary: "Buyer asks for options suited to a room, occasion, size or reference look.",
          tag: "INTENT",
        },
        {
          label: "Catalogue & Availability Lookup",
          summary: "Filters structured product attributes, stock status and visual similarity.",
          tag: "CATALOGUE",
        },
        {
          label: "Product Options, Comparison or Enquiry",
          summary: "Presents relevant products with honest specs and cart or quote options.",
          tag: "EXPLORATION",
        },
      ],
    },
    challenges: [
      "Shoppers abandoning large catalogues when standard keyword search returns empty or irrelevant results.",
      "Customers unsure which product variant, finish or size suits their practical use case.",
      "Repetitive pre-purchase questions about dimensions, care instructions, shipping or bulk availability.",
    ],
    capabilities: [
      {
        title: "Conversational Product Finder",
        description: "Let buyers describe what they are looking for in everyday language and view matching catalogue items.",
      },
      {
        title: "Visual Product Discovery",
        description: "Pair conversational guidance with reference-photo similarity search and surface visualizers.",
      },
      {
        title: "Product Specification Q&A",
        description: "Answer buyer questions on materials, care, sizing and usage strictly from approved product data.",
      },
      {
        title: "Side-by-Side Comparison Helper",
        description: "Summarise factual differences between shortlisted catalogue items clearly.",
      },
      {
        title: "Order & Policy Customer Assistance",
        description: "Help customers check order status or read approved delivery and return policies.",
      },
      {
        title: "Trade & Bulk Enquiry Handover",
        description: "Recognise wholesale, architect or custom-order requests and pass them cleanly to your sales team.",
      },
    ],
    applicationsTitle: "Commerce businesses we build for",
    applications: [
      {
        title: "Retail & D2C Online Stores",
        detail: "Support shoppers across lifestyle, home decor, apparel and specialty product ranges.",
      },
      {
        title: "Stone, Tile & Architectural Catalogues",
        detail: "Guide homeowners and designers from application requirements to shortlisted materials.",
      },
      {
        title: "B2B Wholesale Portals",
        detail: "Help dealers locate compatible parts, finishes or repeat-order items quickly.",
      },
    ],
    integrationNotes: [
      "Assistant usefulness depends on accurate product attributes and up-to-date stock statuses in your catalogue.",
      "Never promises unverified product performance or fabricates missing specifications.",
    ],
    approachSteps: [
      {
        title: "Catalogue & Buyer Question Audit",
        detail: "Review your product data structure and common pre-purchase questions.",
      },
      {
        title: "Search, Filter & Assistant Design",
        detail: "Design an unobtrusive discovery experience integrated with your storefront.",
      },
      {
        title: "Inventory & Policy Grounding",
        detail: "Connect live catalogue data and approved customer support policies.",
      },
      {
        title: "Testing & Merchandising Controls",
        detail: "Verify recommendations across varied buyer queries before launch.",
      },
    ],
    faqs: [
      {
        question: "Will the shopping assistant recommend items that are out of stock?",
        answer: "When connected to your live inventory status, the assistant filters for available items—or clearly marks made-to-order and enquiry-only products according to your rules.",
      },
      {
        question: "Can we use this on a catalogue website that collects enquiries instead of online payments?",
        answer: "Yes. It works equally well for enquiry-led B2B/showroom catalogues and direct checkout online stores.",
      },
    ],
    relatedLinks: [
      {
        label: "E-commerce Development",
        href: "/services/ecommerce-development",
        description: "Build custom online storefronts and trade ordering portals.",
      },
      {
        label: "E-commerce & Retail Industry",
        href: "/industries/ecommerce-retail",
        description: "See complete software and AI options for retail businesses.",
      },
      {
        label: "AI Visual Similarity Search",
        href: "/ai-solutions/ai-visual-similarity-search",
        description: "Add photo-based catalogue discovery.",
      },
    ],
  },

  "ai-analytics-business-intelligence": {
    slug: "ai-analytics-business-intelligence",
    routePath: "/ai-solutions/ai-analytics-business-intelligence",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Analytics & Business Intelligence",
    seoTitle: "AI Business Intelligence & Natural-Language Reporting",
    seoDescription:
      "Explore operational data, reports and business summaries using natural-language queries and structured dashboards developed by Navkriti AI.",
    eyebrow: "AI Solutions · Business Intelligence",
    headline: "Clear Operational Reporting and Plain-English Data Exploration",
    subheadline:
      "Business owners and managers should not have to wait days for someone to build a custom spreadsheet pivot just to check enquiry trends, branch activity or stock movement. We pair clean dashboards with controlled natural-language data lookup.",
    overviewParagraphs: [
      "Valuable operational insights are often already sitting inside your CRM, order ledger or appointment system, yet non-technical managers cannot easily filter or explore them.",
      "We build clear management dashboards first, and where helpful add controlled natural-language query interfaces—where deterministic database queries perform all actual calculations and show exact filters used so numbers remain transparent and verifiable.",
    ],
    oversightCallout: {
      heading: "Data Availability & Verifiable Calculations",
      body: "Analytics and AI queries are only as reliable as the underlying business records available in your system. All totals, counts and averages are computed by structured database queries—not guessed by a language model—and display the exact date range and filters applied.",
    },
    diagram: {
      title: "Verifiable Business Data Exploration",
      subtitle:
        "Translating plain-English questions into transparent, structured report views.",
      highlights: [
        {
          label: "Structured Dashboards",
          detail: "Dependable daily views of enquiries, bookings, orders and stock.",
        },
        {
          label: "Plain-English Filters",
          detail: "Ask operational questions without writing formulas or database queries.",
        },
        {
          label: "Transparent Logic",
          detail: "Shows exact filters and date ranges behind every number displayed.",
        },
      ],
      stages: [
        {
          label: "Manager Question or Dashboard View",
          summary: "Owner asks about pending follow-ups by branch or slow-moving product categories.",
          tag: "QUERY",
        },
        {
          label: "Permission-Checked Database Query",
          summary: "Runs an authorised, deterministic query against structured business tables.",
          tag: "CALCULATION",
        },
        {
          label: "Chart, Table & Plain-English Summary",
          summary: "Displays verifiable records alongside a concise summary.",
          tag: "INSIGHT",
        },
      ],
    },
    challenges: [
      "Directors waiting for manual weekly spreadsheet compilations across branches or sales executives.",
      "Standard reports showing static totals without an easy way to drill into specific categories or dates.",
      "Disconnected records across enquiries, orders and inventory hiding simple operational patterns.",
    ],
    capabilities: [
      {
        title: "Role-Based Management Dashboards",
        description: "Clear visual summaries of enquiries, appointments, orders, inventory and pending approvals.",
      },
      {
        title: "Natural-Language Report Filtering",
        description: "Allow authorised managers to ask everyday questions and view filtered tables and charts.",
      },
      {
        title: "Scheduled Operational Digests",
        description: "Compile clean daily or weekly operational summaries highlighting items needing attention.",
      },
      {
        title: "Catalogue & Enquiry Trend Discovery",
        description: "See which products, services or locations customers ask about most frequently.",
      },
      {
        title: "Transparent Filter & Source Display",
        description: "Show the exact underlying rows and filter criteria behind every summary view.",
      },
      {
        title: "Strict Role-Based Data Access",
        description: "Ensure branch managers and department heads only query data within their authorised scope.",
      },
    ],
    applicationsTitle: "Where operational intelligence helps decision-makers",
    applications: [
      {
        title: "Multi-Branch Clinics & Salons",
        detail: "Review appointment demand, repeat bookings and service utilisation across locations.",
      },
      {
        title: "Trading, Stone & Distribution Firms",
        detail: "Explore stock movement, dealer enquiry patterns and pending quotation pipelines.",
      },
      {
        title: "Real Estate & Enterprise Sales",
        detail: "Understand enquiry sources, site-visit progress and follow-up backlogs clearly.",
      },
    ],
    integrationNotes: [
      "Requires structured, clean operational data—if data currently lives in messy spreadsheets, we help organise the core system first.",
      "Focuses on descriptive operational clarity rather than speculative financial promises.",
    ],
    approachSteps: [
      {
        title: "Review Key Management Questions",
        detail: "Understand which numbers and operational lists you check weekly to run your business.",
      },
      {
        title: "Audit Data Cleanliness & Definitions",
        detail: "Ensure terms like 'active lead', 'reserved stock' or 'completed visit' are defined consistently.",
      },
      {
        title: "Build Core Dashboards & Query Helper",
        detail: "Deliver clear standard views alongside safe, permission-checked natural-language filtering.",
      },
      {
        title: "Verify Calculations with Your Team",
        detail: "Cross-check report outputs against known operational records.",
      },
    ],
    faqs: [
      {
        question: "Does the AI calculate financial or stock numbers on its own?",
        answer: "No. Language models should never do mental arithmetic on your business records. Instead, the assistant translates your question into a structured filter or database query, and your database calculates the exact numbers.",
      },
      {
        question: "What if our business data is still spread across disconnected files?",
        answer: "We first help centralise or integrate those records into a clean database—because reliable reporting starts with organised underlying data.",
      },
    ],
    relatedLinks: [
      {
        label: "ERP & Business Management Solutions",
        href: "/services/erp-business-management-solutions",
        description: "Organise core operational records for reliable reporting.",
      },
      {
        label: "Custom CRM Development",
        href: "/services/custom-crm-development",
        description: "Track enquiry and sales pipeline data cleanly.",
      },
      {
        label: "API & System Integration",
        href: "/services/api-system-integration",
        description: "Bring data together from separate business tools.",
      },
    ],
  },

  "ai-computer-use-task-automation": {
    slug: "ai-computer-use-task-automation",
    routePath: "/ai-solutions/ai-computer-use-task-automation",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "AI Computer-Use & Task Automation",
    seoTitle: "Supervised AI Interface & Task Automation Solutions",
    seoDescription:
      "Explore supervised AI assistants that interact with approved software interfaces when APIs are unavailable, governed by strict permissions and human review.",
    eyebrow: "AI Solutions · Supervised Interface Automation",
    headline: "Supervised Task Assistants for Approved Software Workflows",
    subheadline:
      "Direct API integration is always the cleanest way to connect software. When an older portal or external tool offers no API, supervised interface automation can assist repetitive screen tasks under strict permissions, validation and human review.",
    overviewParagraphs: [
      "Sometimes staff spend hours copying validated records into an older web portal or legacy application that cannot be modified directly.",
      "AI computer-use and interface automation allows a tightly scoped assistant to prepare forms or navigate approved screens—always operating inside an isolated environment with step limits, validation rules and human confirmation before final submission.",
    ],
    oversightCallout: {
      heading: "API-First Principle & Strict Supervision",
      body: "Whenever an API or structured import exists, we use that instead of screen-level automation because APIs are faster and far more predictable. Where supervised interface automation is explored, it must use dedicated least-privilege accounts, respect third-party terms of service, and pause before irreversible submissions.",
    },
    diagram: {
      title: "Supervised Interface Assistance",
      subtitle:
        "Preparing repetitive screen entries inside isolated, human-confirmed boundaries.",
      highlights: [
        {
          label: "API Checked First",
          detail: "Used only where clean APIs or structured file imports are unavailable.",
        },
        {
          label: "Isolated Environment",
          detail: "Runs with restricted permissions, step caps and full screen/action logs.",
        },
        {
          label: "Human Submission",
          detail: "Pauses for operator verification before final save or submission.",
        },
      ],
      stages: [
        {
          label: "Validated Internal Record",
          summary: "Starts from clean, approved data inside your internal system.",
          tag: "SOURCE",
        },
        {
          label: "Supervised Form Preparation",
          summary: "Navigates approved fields and populates draft entries with logging.",
          tag: "ASSISTED UI",
        },
        {
          label: "Operator Inspection & Confirm",
          summary: "A staff member reviews the prepared screen and confirms completion.",
          tag: "HUMAN GATE",
        },
      ],
    },
    challenges: [
      "Legacy internal tools that lack APIs or bulk import options for routine data entry.",
      "Brittle screen-macro scripts that fail completely whenever a form layout shifts slightly.",
      "Staff spending repetitive hours re-entering already-approved internal records.",
    ],
    capabilities: [
      {
        title: "Feasibility & API Alternative Assessment",
        description: "Check first whether an API, database bridge or modernised screen can solve the problem more cleanly.",
      },
      {
        title: "Scoped Form-Preparation Assistants",
        description: "Populate repetitive multi-field screens from validated internal records for operator review.",
      },
      {
        title: "Step Limits & Allow-Listed Screens",
        description: "Restrict assistants strictly to approved internal URLs/screens and bounded action counts.",
      },
      {
        title: "Visual & Action Audit Logs",
        description: "Record every step prepared by the assistant so administrators have complete visibility.",
      },
      {
        title: "Mandatory Human Confirmation Gates",
        description: "Pause before any final save, dispatch or financial action so a person verifies accuracy.",
      },
      {
        title: "Graceful Pause on Unexpected Screens",
        description: "Stop immediately and notify an operator whenever an unfamiliar dialog or error appears.",
      },
    ],
    applicationsTitle: "When businesses explore supervised task assistants",
    applications: [
      {
        title: "Legacy Internal Software Bridges",
        detail: "Reduce manual re-keying while planning a longer-term application modernisation.",
      },
      {
        title: "Back-Office Data Preparation",
        detail: "Assist operators in preparing repetitive administrative entries for review.",
      },
      {
        title: "Structured Testing & Verification",
        detail: "Support internal operational checks across multi-screen business applications.",
      },
    ],
    integrationNotes: [
      "Never used to bypass access controls, security gates, authentication checks or third-party platform terms.",
      "Always paired with dedicated credentials, restricted environments and operator supervision.",
    ],
    approachSteps: [
      {
        title: "Verify API & Modernisation Options First",
        detail: "Confirm whether direct integration or a small software upgrade is a better fit.",
      },
      {
        title: "Define Strict Screen & Permission Boundaries",
        detail: "Specify exact allowed screens, read/write limits and mandatory pause points.",
      },
      {
        title: "Build Isolated Supervised Workflow",
        detail: "Implement step logging, field validation and operator review controls.",
      },
      {
        title: "Pilot Side by Side with Operators",
        detail: "Test thoroughly under real staff supervision before regular operational use.",
      },
    ],
    faqs: [
      {
        question: "Why do you recommend API integration before computer-use automation?",
        answer: "APIs exchange structured data directly between systems, making them faster, cleaner and easier to maintain. Computer-use automation is reserved for cases where an older tool genuinely has no API or import mechanism.",
      },
      {
        question: "Does the assistant click 'submit' on important forms by itself?",
        answer: "No. For important business records, the assistant prepares the fields and pauses so a human operator can verify the screen and confirm submission.",
      },
    ],
    relatedLinks: [
      {
        label: "API & System Integration",
        href: "/services/api-system-integration",
        description: "Connect software directly via clean APIs wherever possible.",
      },
      {
        label: "Application Modernisation",
        href: "/services/application-modernisation",
        description: "Upgrade legacy software so manual workarounds are no longer needed.",
      },
      {
        label: "AI Evaluation & Governance",
        href: "/ai-solutions/ai-evaluation-governance",
        description: "Permissions, audit logs and risk controls for AI workflows.",
      },
    ],
  },

  "custom-ai-development-integration": {
    slug: "custom-ai-development-integration",
    routePath: "/ai-solutions/custom-ai-development-integration",
    category: "AI Solutions",
    categoryHref: "/ai-solutions",
    title: "Custom AI Development & Integration",
    seoTitle: "Custom AI Development & Business Software Integration",
    seoDescription:
      "Consult with Navkriti AI to explore your specific business problem statement and develop tailored AI capabilities integrated into your workflows.",
    eyebrow: "AI Solutions · Custom AI Development",
    headline: "Tailored AI Capabilities Built Around Your Specific Problem Statement",
    subheadline:
      "Not every business challenge fits neatly under a single label. We start with your problem statement, evaluate whether AI is genuinely the right tool, and design custom functionality that fits into your existing software or a new application.",
    overviewParagraphs: [
      "Business owners often come to us with a practical question: 'Our team spends too much time doing X—can software or AI help?' Sometimes the honest answer is a straightforward custom web tool; other times, combining software with targeted AI unlocks real convenience.",
      "Whether you want to embed AI into an application your company already uses or build a new industry-specific tool from scratch, our consultancy-led process keeps the focus squarely on usability, safety and business value.",
    ],
    diagram: {
      title: "Problem-First Custom AI Delivery",
      subtitle:
        "Starting from your operational challenge rather than a pre-packaged tool.",
      highlights: [
        {
          label: "Consultancy First",
          detail: "Understand workflows, data availability and whether AI is truly needed.",
        },
        {
          label: "Existing App Fit",
          detail: "Integrate with current CRMs, portals or ERPs—or build a clean new app.",
        },
        {
          label: "Responsible Design",
          detail: "Built with role permissions, clear boundaries and human oversight.",
        },
      ],
      stages: [
        {
          label: "Problem & Data Discovery",
          summary: "Discuss your business challenge, inspect sample inputs and define success criteria.",
          tag: "DISCOVERY",
        },
        {
          label: "Focused Prototype & Review",
          summary: "Validate the concept on realistic business scenarios with your team.",
          tag: "VALIDATION",
        },
        {
          label: "Application Integration & Support",
          summary: "Embed into daily workflows with permissions, training and ongoing care.",
          tag: "INTEGRATION",
        },
      ],
    },
    challenges: [
      "Unique industry workflows where generic AI plugins fail to understand your terminology or rules.",
      "Wanting to add smart capabilities to an existing portal or CRM without rebuilding everything.",
      "Needing an honest technical partner to clarify what is practical today versus what is unrealistic hype.",
    ],
    capabilities: [
      {
        title: "Problem & Feasibility Consultation",
        description: "Assess whether your idea is best solved by standard software, rule-based automation, AI or a combination.",
      },
      {
        title: "AI Integration into Existing Software",
        description: "Add knowledge assistants, document helpers, visual search or agent workflows to your current systems via APIs.",
      },
      {
        title: "Bespoke Domain AI Applications",
        description: "Design end-to-end applications tailored to niche commercial, clinical-admin or industrial workflows.",
      },
      {
        title: "Data Preparation & Structuring",
        description: "Help organise catalogues, documents and database schemas so AI features have clean context.",
      },
      {
        title: "Permission & Oversight Architecture",
        description: "Ensure user roles, audit logs and human approval steps match your organisation's standards.",
      },
      {
        title: "Iterative Refinement & Support",
        description: "Support your team after launch as real-world usage reveals new questions or opportunities.",
      },
    ],
    applicationsTitle: "How businesses engage us for custom AI",
    applications: [
      {
        title: "Enhancing an Existing Business Platform",
        detail: "Add search, summarisation, visual matching or workflow assistance to software your staff already use.",
      },
      {
        title: "Exploring a New Product or Industry Idea",
        detail: "Turn a domain-specific concept—such as a dealer tool or studio workspace—into a working solution.",
      },
      {
        title: "Step-by-Step Operational Adoption",
        detail: "Start with one well-bounded internal assistant before expanding to customer-facing features.",
      },
    ],
    integrationNotes: [
      "Project scope, data requirements and integration steps depend on the specific problem statement and existing software landscape.",
      "We explain every step in plain business language so leadership and operational staff stay aligned.",
    ],
    approachSteps: [
      {
        title: "Listen & Understand Your Business",
        detail: "Discuss your operations, current software and the specific bottleneck you want to address.",
      },
      {
        title: "Recommend a Practical Approach",
        detail: "Outline options clearly—including where standard software is simpler than AI.",
      },
      {
        title: "Design, Build & Validate",
        detail: "Develop the agreed solution iteratively and test against real day-to-day scenarios.",
      },
      {
        title: "Integrate, Train & Support",
        detail: "Connect with your team's workflow and provide ongoing maintenance as needed.",
      },
    ],
    faqs: [
      {
        question: "Can AI be integrated into our existing business software?",
        answer: "In many cases, yes. If your current software supports APIs, webhooks or structured data exchange, we can connect AI capabilities cleanly—or build a companion workspace alongside it.",
      },
      {
        question: "What if after discussing our idea, AI turns out not to be necessary?",
        answer: "We will tell you openly. Because Navkriti AI builds both custom business software and AI solutions, we recommend whichever approach solves your problem most simply and reliably.",
      },
    ],
    relatedLinks: [
      {
        label: "When Should Businesses Consider Custom AI? (Guide)",
        href: "/insights/what-businesses-should-consider-before-adopting-ai",
        description: "Read our guide on evaluating AI opportunities practically.",
      },
      {
        label: "AI & Business Technology Consulting",
        href: "/ai-consulting",
        description: "Start with a consultation around your business requirements.",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "Explore full-lifecycle custom business software.",
      },
    ],
  },
};
