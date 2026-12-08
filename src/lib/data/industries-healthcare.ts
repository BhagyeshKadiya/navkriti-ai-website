import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

const CLINICAL_SAFETY_NOTE = {
  heading: "Clinical Oversight & Patient Safety",
  body: "All clinic and healthcare software developed by Navkriti AI supports administration, scheduling, record organisation, practitioner-reviewed reference lookup and approved patient communication. Software and AI features never perform autonomous diagnosis, prescribing or clinical decision-making, and always operate under qualified professional oversight.",
};

export const HEALTHCARE_INDUSTRY_PAGES: Record<string, SolutionPageData> = {
  "ivf-fertility-centres": {
    slug: "ivf-fertility-centres",
    routePath: "/industries/ivf-fertility-centres",
    category: "Industries",
    categoryHref: "/industries",
    title: "IVF & Fertility Centres",
    seoTitle: "IVF Clinic Software & AI Solutions",
    seoDescription:
      "Explore custom IVF clinic software, patient management, appointment coordination, knowledge assistants and administrative automation.",
    eyebrow: "Industries · IVF & Fertility Centres",
    headline: "Thoughtful Software and Administrative Support for Fertility Centres",
    subheadline:
      "Fertility care involves sensitive multi-stage coordination between patients, counsellors, doctors and clinic administrators. We develop custom clinic software and administrative AI assistants around how your centre cares for patients.",
    overviewParagraphs: [
      "Unlike single-visit outpatient clinics, IVF and fertility centres coordinate detailed consultation schedules, diagnostic checklists, cycle calendars and frequent administrative questions from anxious families.",
      "Navkriti AI works with clinic directors and care coordinators to streamline appointment management, registration, cycle schedule tracking, enquiry handling and clinician-approved educational communication—keeping every medical decision firmly with your qualified specialists.",
    ],
    oversightCallout: CLINICAL_SAFETY_NOTE,
    diagram: {
      title: "Fertility Centre Coordination Flow",
      subtitle:
        "Supporting reception, counsellors and care teams across multi-stage clinic visits.",
      highlights: [
        {
          label: "Enquiry & Booking",
          detail: "Organised consultation requests, registration and counsellor handovers.",
        },
        {
          label: "Cycle Calendars",
          detail: "Structured administrative schedules for scans, visits and reminders.",
        },
        {
          label: "Approved Guidance",
          detail: "Shares only clinic-approved administrative and preparation information.",
        },
      ],
      stages: [
        {
          label: "Initial Enquiry & First Consultation",
          summary: "Prospective patients enquire, receive general clinic details and book a consultation.",
          tag: "INTAKE",
        },
        {
          label: "Registration & Visit Coordination",
          summary: "Care coordinators organise schedules, checklists and internal handover notes.",
          tag: "COORDINATION",
        },
        {
          label: "Approved Reminders & Follow-Ups",
          summary: "Patients receive clear visit reminders while clinical queries escalate to staff.",
          tag: "CARE SUPPORT",
        },
      ],
      oversightNote:
        "Administrative and educational support only; all clinical guidance remains with qualified medical staff.",
    },
    challenges: [
      "Care coordinators juggling complex multi-visit schedules and manual reminder calls across spreadsheets.",
      "Prospective families asking repetitive introductory questions about clinic timings, locations and consultation steps.",
      "Disconnected handovers between front-desk reception, fertility counsellors and doctors.",
      "Multi-branch centres needing consistent administrative records and appointment visibility.",
    ],
    capabilities: [
      {
        title: "Appointment & Multi-Doctor Scheduling",
        description: "Coordinate consultations, scan windows and counsellor sessions clearly across rooms and specialists.",
      },
      {
        title: "Patient Registration & Admin Records",
        description: "Structured digital registration, visit history and role-based access for authorised clinic staff.",
      },
      {
        title: "Cycle Schedule & Visit Reminders",
        description: "Organise administrative milestone calendars and send approved appointment reminders.",
      },
      {
        title: "Enquiry & Counsellor CRM",
        description: "Track initial enquiries, callback requests and consultation follow-ups sensitively.",
      },
      {
        title: "Approved Administrative FAQ Assistant",
        description: "Answer general questions on clinic locations, booking steps and visit preparation—escalating any medical question immediately to staff.",
      },
      {
        title: "Internal Protocol Knowledge Lookup",
        description: "Help clinic administrators and counsellors look up internal SOPs and clinic-approved information sheets.",
      },
    ],
    applicationsTitle: "Illustrative fertility clinic workflows",
    applications: [
      {
        title: "First-Visit Enquiry to Counsellor Handover",
        detail: "Capture basic contact preferences politely and schedule a call or visit with a human fertility counsellor.",
      },
      {
        title: "Multi-Visit Administrative Coordination",
        detail: "Keep upcoming appointment slots, document checklists and coordinator tasks organised in one calendar.",
      },
      {
        title: "Multi-Centre Clinic Administration",
        detail: "Manage doctor availability and operational summaries across multiple clinic branches.",
      },
    ],
    integrationNotes: [
      "Designed with strict role-based permissions so reception, counsellors and doctors each see only authorised screens.",
      "Public website enquiry forms collect general business contact details only—never patient medical records.",
    ],
    approachSteps: [
      {
        title: "Understand Your Clinic's Care Flow",
        detail: "Speak with your medical director, counsellors and reception team to map administrative steps.",
      },
      {
        title: "Define Clear Clinical & Admin Boundaries",
        detail: "Ensure software workflows and any AI assistance stay strictly within approved administrative scope.",
      },
      {
        title: "Build & Review with Clinic Staff",
        detail: "Develop clean, calm interfaces for coordinators and patients, testing thoroughly before use.",
      },
      {
        title: "Support & Ongoing Care",
        detail: "Assist with staff onboarding and ongoing software maintenance.",
      },
    ],
    faqs: [
      {
        question: "Does the software or AI provide medical advice to fertility patients?",
        answer: "No. Any assistant or automated message is restricted strictly to clinic-approved administrative information such as timings, booking steps and appointment reminders. All medical questions and clinical decisions are handled by your doctors and clinical team.",
      },
      {
        question: "Can custom IVF clinic software work alongside our existing billing or lab system?",
        answer: "Yes. During consultation we review what software your centre already uses and plan whether to integrate via structured data exchange or build focused administrative modules around it.",
      },
    ],
    relatedLinks: [
      {
        label: "Healthcare & Medical Practices",
        href: "/industries/healthcare-medical-practices",
        description: "Explore broader clinic and medical practice management software.",
      },
      {
        label: "Products & Solutions — Healthcare",
        href: "/products-solutions",
        description: "View customisable clinic and patient coordination blueprints.",
      },
      {
        label: "Contact Navkriti AI",
        href: "/contact",
        description: "Discuss your clinic's software requirements with us.",
      },
    ],
  },

  "homeopathy-clinics": {
    slug: "homeopathy-clinics",
    routePath: "/industries/homeopathy-clinics",
    category: "Industries",
    categoryHref: "/industries",
    title: "Homeopathy Clinics",
    seoTitle: "Homeopathy Clinic Management Software & AI Solutions",
    seoDescription:
      "Custom software for homeopathy and homoeopathy clinics covering patient records, structured case documentation, appointments, follow-ups and practitioner-reviewed knowledge retrieval.",
    eyebrow: "Industries · Homeopathy Clinics",
    headline: "Organised Case Records, Scheduling and Practice Software for Homeopathy Clinics",
    subheadline:
      "Homeopathic and homoeopathy consultations rely on detailed case histories and long-term follow-up continuity. We build custom clinic software that keeps patient records, appointments and practitioner reference notes neatly organised under qualified doctor oversight.",
    overviewParagraphs: [
      "Paper files and generic outpatient software rarely accommodate the thorough initial case-taking and periodic follow-up notes that homeopathy practitioners maintain over months of care.",
      "Navkriti AI develops clean web and mobile clinic systems tailored to single-doctor practices and multi-branch homeopathy (homoeopathy) clinics—supporting structured intake forms, longitudinal visit history, appointment reminders and practitioner-reviewed reference search.",
    ],
    oversightCallout: CLINICAL_SAFETY_NOTE,
    diagram: {
      title: "Homeopathy Practice Workflow",
      subtitle:
        "Supporting structured case documentation, practitioner lookup and follow-up scheduling.",
      highlights: [
        {
          label: "Case Organisation",
          detail: "Structured pre-visit intake and chronological follow-up notes.",
        },
        {
          label: "Practitioner Control",
          detail: "Reference search assists the doctor; every clinical judgement stays human.",
        },
        {
          label: "Clinic Continuity",
          detail: "Smooth appointment booking, reminders and tele-consultation scheduling.",
        },
      ],
      stages: [
        {
          label: "Appointment & Pre-Visit Intake",
          summary: "Patients book an appointment and optionally complete a clinic-designed intake questionnaire.",
          tag: "BOOKING",
        },
        {
          label: "Consultation & Case Documentation",
          summary: "Practitioner reviews history, consults approved reference texts and records visit notes.",
          tag: "PRACTITIONER",
        },
        {
          label: "Follow-Up Scheduling & Clinic Admin",
          summary: "Reception coordinates next follow-up dates, dispatch notes and reminders.",
          tag: "FOLLOW-UP",
        },
      ],
    },
    challenges: [
      "Searching through thick paper files or unindexed documents to review a returning patient's earlier visits.",
      "Time spent re-entering basic demographic and questionnaire details during busy clinic hours.",
      "Patients forgetting scheduled chronic-care follow-up consultations without timely reminders.",
      "Coordinating schedules across in-clinic visits, online consultations and multiple branches.",
    ],
    capabilities: [
      {
        title: "Structured Case Documentation",
        description: "Customisable case-taking templates matched to the way your doctors organise initial and follow-up notes.",
      },
      {
        title: "Appointment & Tele-Consultation Scheduling",
        description: "Manage walk-in slots, scheduled visits and remote consultations in one clear calendar.",
      },
      {
        title: "Practitioner-Reviewed Reference Lookup",
        description: "Private RAG search across clinic-approved reference texts and internal notes—strictly as a lookup aid for qualified doctors.",
      },
      {
        title: "Follow-Up & Appointment Reminders",
        description: "Automated administrative reminders helping patients remember upcoming review dates.",
      },
      {
        title: "Dispensing & Branch Coordination",
        description: "Track internal clinic inventory, prescription handover notes for dispensary staff and courier dispatches.",
      },
      {
        title: "Informative Clinic Website",
        description: "Clear, responsible clinic web pages explaining consultation steps, doctor profiles and booking options.",
      },
    ],
    applicationsTitle: "Illustrative homeopathy clinic workflows",
    applications: [
      {
        title: "Digital Pre-Consultation Questionnaire",
        detail: "Allow booked patients to fill out clinic-approved background forms calmly before arriving.",
      },
      {
        title: "Longitudinal Case History View",
        detail: "Give doctors a clean timeline of previous visits and notes during follow-up appointments.",
      },
      {
        title: "Multi-Branch Practice Management",
        detail: "Keep schedules, staff roles and administrative records coordinated across clinic locations.",
      },
    ],
    integrationNotes: [
      "Practitioner reference search never suggests remedies autonomously to patients; it is restricted to logged-in doctors.",
      "Case templates and fields can be customised to match your clinic's preferred documentation style.",
    ],
    approachSteps: [
      {
        title: "Consult with Your Practitioners",
        detail: "Understand how your doctors take cases, review follow-ups and run reception.",
      },
      {
        title: "Design Calm, Fast Clinic Screens",
        detail: "Ensure note-taking feels natural on desktop or tablet without distracting from patient conversation.",
      },
      {
        title: "Develop & Verify Permissions",
        detail: "Separate reception scheduling access from confidential doctor case notes.",
      },
      {
        title: "Onboarding & Ongoing Support",
        detail: "Help clinic staff transition comfortably and refine templates over time.",
      },
    ],
    faqs: [
      {
        question: "Does the system select or prescribe homeopathic remedies automatically?",
        answer: "Never. All clinical assessment and prescribing remain completely with qualified practitioners. Software and search features simply organise case notes and help doctors search approved reference material faster.",
      },
      {
        question: "Can we customise the case-taking form fields for our clinic?",
        answer: "Yes. Every clinic structures case histories slightly differently, so we tailor sections and fields around your practitioners' preferences.",
      },
    ],
    relatedLinks: [
      {
        label: "RAG & Business Knowledge Assistants",
        href: "/ai-solutions/rag-knowledge-assistants",
        description: "Learn how source-referenced document lookup works.",
      },
      {
        label: "Healthcare & Medical Practices",
        href: "/industries/healthcare-medical-practices",
        description: "Explore general clinic administration solutions.",
      },
      {
        label: "How Clinics Manage Appointments & Communication",
        href: "/insights/what-businesses-should-consider-before-adopting-ai",
        description: "Read practical considerations for adopting software and AI.",
      },
    ],
  },

  "dental-clinics": {
    slug: "dental-clinics",
    routePath: "/industries/dental-clinics",
    category: "Industries",
    categoryHref: "/industries",
    title: "Dental Clinics",
    seoTitle: "Dental Clinic Management Software & AI Solutions",
    seoDescription:
      "Custom dental practice management software for appointments, multi-chair scheduling, treatment documentation and patient follow-up coordination.",
    eyebrow: "Industries · Dental Clinics",
    headline: "Smooth Chair Scheduling, Treatment Records and Follow-Ups for Dental Practices",
    subheadline:
      "Busy dental clinics balance routine check-ups, multi-sitting procedures, specialist visits and chair availability. We develop custom dental practice software and administrative assistants that keep reception and clinical schedules organised.",
    overviewParagraphs: [
      "When a dental practice coordinates multiple chairs, visiting specialists and multi-stage restorative or orthodontic visits, paper diaries and scattered chat reminders quickly create scheduling gaps.",
      "Navkriti AI builds straightforward dental clinic software covering appointment booking, chair and doctor calendars, structured treatment documentation, recall reminders and polite administrative enquiry support.",
    ],
    oversightCallout: CLINICAL_SAFETY_NOTE,
    diagram: {
      title: "Dental Practice Administration Flow",
      subtitle:
        "Coordinating enquiries, chair calendars, visit records and recall reminders.",
      highlights: [
        {
          label: "Multi-Chair Calendars",
          detail: "Match dentists, visiting specialists, chairs and procedure durations.",
        },
        {
          label: "Structured Records",
          detail: "Organise visit notes, multi-sitting plans and billing handovers.",
        },
        {
          label: "Routine Recalls",
          detail: "Keep upcoming sitting reminders and periodic check-up lists tidy.",
        },
      ],
      stages: [
        {
          label: "Patient Booking or Walk-In Registration",
          summary: "Reception or online booking assigns an appropriate chair and dentist slot.",
          tag: "SCHEDULING",
        },
        {
          label: "Visit Documentation & Multi-Sitting Plan",
          summary: "Dentist records treatment notes and reception schedules the next sitting.",
          tag: "PRACTICE OPS",
        },
        {
          label: "Reminders & Periodic Check-Up Recall",
          summary: "Patients receive clear appointment confirmations and scheduled recall prompts.",
          tag: "FOLLOW-UP",
        },
      ],
    },
    challenges: [
      "Double-booked chairs or idle gaps when multi-sitting procedures and visiting specialists overlap.",
      "Patients losing track of upcoming root-canal, crown, aligner or routine hygiene check-up dates.",
      "Front-desk teams interrupted constantly by phone calls asking about clinic hours, location and slot availability.",
      "Difficulty viewing consolidated schedules across multiple dental clinic branches.",
    ],
    capabilities: [
      {
        title: "Chair, Doctor & Specialist Scheduling",
        description: "Visual calendars designed around dental chairs, procedure durations and visiting consultant days.",
      },
      {
        title: "Patient Administration & Treatment Notes",
        description: "Clean digital patient profiles, visit histories, consent forms and multi-sitting schedules.",
      },
      {
        title: "Multi-Sitting & Check-Up Recall Queues",
        description: "Automated reminder lists for next sittings and periodic dental check-ups.",
      },
      {
        title: "Clear Treatment Schedule Summaries",
        description: "Print or share dentist-approved visit schedules and general post-visit care instructions.",
      },
      {
        title: "Administrative Enquiry & Booking Assistant",
        description: "Answer general questions on timings and services while flagging urgent pain/emergency enquiries for immediate reception attention.",
      },
      {
        title: "Consumables & Lab Order Tracking",
        description: "Track crown/aligner dental lab dispatches and clinic material stock alongside upcoming appointments.",
      },
    ],
    applicationsTitle: "Illustrative dental practice workflows",
    applications: [
      {
        title: "Dental Lab & Next-Sitting Coordination",
        detail: "Confirm that lab work has arrived before reminding the patient of their fitting appointment.",
      },
      {
        title: "Routine Check-Up Recall Management",
        detail: "Give receptionists a tidy list of patients due for periodic check-ups.",
      },
      {
        title: "Multi-Location Dental Practice View",
        detail: "Help clinic owners oversee appointments, specialist rosters and branch administration.",
      },
    ],
    integrationNotes: [
      "Urgent dental pain or clinical symptom enquiries are never triaged autonomously by AI; they route straight to clinic staff.",
      "Designed for fast, clutter-free use by receptionists and dentists between appointments.",
    ],
    approachSteps: [
      {
        title: "Map Chairs, Doctors & Reception Flow",
        detail: "Understand how your clinic schedules routine visits, emergencies and multi-sitting cases.",
      },
      {
        title: "Design Clean Calendar & Record Views",
        detail: "Keep everyday booking and note-taking quick on clinic desktops and tablets.",
      },
      {
        title: "Configure Reminders & Lab Tracking",
        detail: "Set up practical notification rules and administrative checklists.",
      },
      {
        title: "Launch & Ongoing Clinic Support",
        detail: "Assist your front desk during rollout and maintain the system as your practice grows.",
      },
    ],
    faqs: [
      {
        question: "Can the system track dental lab cases alongside patient appointments?",
        answer: "Yes. Linking lab dispatch and receipt statuses to appointment calendars helps reception avoid scheduling a fitting before lab work is ready.",
      },
      {
        question: "Will an AI booking assistant replace our clinic receptionist?",
        answer: "No. It simply handles basic administrative FAQs and captures booking requests so your receptionist can focus on welcoming patients in the clinic.",
      },
    ],
    relatedLinks: [
      {
        label: "Healthcare & Medical Practices",
        href: "/industries/healthcare-medical-practices",
        description: "Explore multi-specialty clinic management solutions.",
      },
      {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
        description: "Tailored software built around your clinic's exact needs.",
      },
      {
        label: "Contact Navkriti AI",
        href: "/contact",
        description: "Call +91 92135 60608 to discuss your dental clinic software.",
      },
    ],
  },

  "dermatology-skincare-clinics": {
    slug: "dermatology-skincare-clinics",
    routePath: "/industries/dermatology-skincare-clinics",
    category: "Industries",
    categoryHref: "/industries",
    title: "Dermatology & Skincare Clinics",
    seoTitle: "Dermatology & Skincare Clinic Software Solutions",
    seoDescription:
      "Custom software for dermatology and skincare clinics supporting appointments, room/device scheduling, consent-based progress documentation and communication.",
    eyebrow: "Industries · Dermatology & Skincare",
    headline: "Organised Scheduling and Consent-Based Records for Dermatology Clinics",
    subheadline:
      "Dermatology and skincare practices coordinate doctor consultations, procedure rooms, multi-session schedules and structured progress records. We build custom clinic software around your clinical team's daily workflow.",
    overviewParagraphs: [
      "Running a modern dermatology or aesthetic practice involves coordinating doctors, therapists, shared procedure equipment and multi-session treatment calendars—while handling patient records and photographs with care and explicit consent.",
      "Navkriti AI develops custom clinic software for scheduling, consent-logged progress documentation, approved aftercare instructions and polite administrative enquiry management.",
    ],
    oversightCallout: CLINICAL_SAFETY_NOTE,
    diagram: {
      title: "Dermatology Clinic Operations Flow",
      subtitle:
        "Coordinating consultations, procedure rooms, consent records and session schedules.",
      highlights: [
        {
          label: "Room & Device Slots",
          detail: "Prevent scheduling overlaps across doctors, rooms and shared equipment.",
        },
        {
          label: "Consent-Logged Records",
          detail: "Organise visit notes and practitioner-captured progress photos responsibly.",
        },
        {
          label: "Session Schedules",
          detail: "Track multi-session intervals and send doctor-approved care reminders.",
        },
      ],
      stages: [
        {
          label: "Enquiry & Consultation Booking",
          summary: "Patients enquire about clinic timings or services and book a doctor consultation.",
          tag: "BOOKING",
        },
        {
          label: "Consent & Visit Documentation",
          summary: "Authorised staff record explicit consent, clinical notes and session schedules.",
          tag: "DOCUMENTATION",
        },
        {
          label: "Approved Aftercare & Next-Session Reminders",
          summary: "Patients receive doctor-approved general care notes and next-visit reminders.",
          tag: "CONTINUITY",
        },
      ],
    },
    challenges: [
      "Scheduling conflicts when both a doctor/therapist and a specific treatment room or machine are needed together.",
      "Patient progress photographs stored loosely on clinic phones without structured consent logs or visit dates.",
      "Manual effort tracking when patients are due for their next scheduled session.",
      "Repetitive front-desk enquiries about clinic location, consultation slots and general services offered.",
    ],
    capabilities: [
      {
        title: "Doctor, Room & Equipment Scheduling",
        description: "Book consultations and procedures only when both the clinician and required room/equipment are free.",
      },
      {
        title: "Consent-Based Progress Documentation",
        description: "Attach explicit digital consent records and date-stamped visit photographs to authorised patient files.",
      },
      {
        title: "Multi-Session Treatment Calendars",
        description: "Track planned session intervals and help reception schedule upcoming visits smoothly.",
      },
      {
        title: "Doctor-Approved Care Instruction Dispatch",
        description: "Share pre-visit preparation checklists and post-visit general care sheets approved by your dermatologists.",
      },
      {
        title: "Administrative Enquiry & Booking Support",
        description: "Handle general website or portal booking requests and route clinical questions directly to staff.",
      },
      {
        title: "Clinic Inventory & Consumable Tracking",
        description: "Monitor clinic consumables and retail skincare stock across reception and procedure rooms.",
      },
    ],
    applicationsTitle: "Illustrative dermatology clinic workflows",
    applications: [
      {
        title: "Conflict-Free Procedure Scheduling",
        detail: "Match doctor availability with procedure room calendars automatically at the reception desk.",
      },
      {
        title: "Structured Visit & Consent Archive",
        detail: "Keep signed consent forms and chronological clinical documentation organised with role permissions.",
      },
      {
        title: "Session Interval Reminders",
        detail: "Notify coordinators and patients politely when the next scheduled session window approaches.",
      },
    ],
    integrationNotes: [
      "Visual software never performs automated skin diagnosis; all assessment and treatment planning stay with qualified dermatologists.",
      "Access to clinical notes and consent-logged photographs is restricted strictly by staff role.",
    ],
    approachSteps: [
      {
        title: "Review Clinic Rooms, Roles & Protocols",
        detail: "Understand how consultations, procedures and consents flow in your clinic.",
      },
      {
        title: "Design Clean Reception & Doctor Views",
        detail: "Create intuitive tablet and desktop screens for scheduling and documentation.",
      },
      {
        title: "Implement Permissions & Reminder Rules",
        detail: "Configure role access controls and doctor-approved communication templates.",
      },
      {
        title: "Onboarding & Ongoing Support",
        detail: "Train clinic staff and support your practice as services expand.",
      },
    ],
    faqs: [
      {
        question: "Does the software analyse patient skin photos to suggest treatments?",
        answer: "No. We do not offer automated skin diagnosis or autonomous treatment recommendations. Progress photo tools are strictly for organised, consent-based clinical documentation reviewed by your doctors.",
      },
      {
        question: "Can reception staff book appointments without seeing private doctor notes?",
        answer: "Yes. Role-based permissions allow receptionists to manage calendars, registrations and billing handovers while keeping clinical notes restricted to authorised practitioners.",
      },
    ],
    relatedLinks: [
      {
        label: "Salons & Beauty Solutions",
        href: "/industries/salons-beauty",
        description: "Explore booking and membership software for wellness and beauty studios.",
      },
      {
        label: "Dental Clinics Solutions",
        href: "/industries/dental-clinics",
        description: "Chair scheduling and recall workflows for dental practices.",
      },
      {
        label: "Website Development",
        href: "/services/website-development",
        description: "Build a trustworthy, mobile-friendly website for your clinic.",
      },
    ],
  },

  "healthcare-medical-practices": {
    slug: "healthcare-medical-practices",
    routePath: "/industries/healthcare-medical-practices",
    category: "Industries",
    categoryHref: "/industries",
    title: "Healthcare & Medical Practices",
    seoTitle: "Clinic & Medical Practice Management Software",
    seoDescription:
      "Custom clinic management software, patient registration, multi-doctor scheduling and administrative workflow tools for healthcare practices by Navkriti AI.",
    eyebrow: "Industries · Healthcare Practices",
    headline: "Dependable Administrative and Practice Software for Healthcare Teams",
    subheadline:
      "Outpatient clinics, diagnostic centres and multi-doctor medical practices need calm, uncluttered software for appointments, registration, visit records and administrative coordination.",
    overviewParagraphs: [
      "Doctors and clinic administrators want software that gets out of the way—making patient registration quick at the front desk, keeping schedules clear across doctors, and organising records responsibly.",
      "Navkriti AI consults with practice owners and administrators to build custom clinic software, patient portals and administrative assistants tailored to your clinic's specialties and daily rhythm.",
    ],
    oversightCallout: CLINICAL_SAFETY_NOTE,
    diagram: {
      title: "Medical Practice Coordination Flow",
      subtitle:
        "Connecting front-desk registration, doctor schedules and follow-up administration.",
      highlights: [
        {
          label: "Queue & Slot Clarity",
          detail: "Manage booked slots alongside walk-in outpatient queues.",
        },
        {
          label: "Role Separation",
          detail: "Clear access boundaries between reception, nursing/admin and doctors.",
        },
        {
          label: "Admin Assistance",
          detail: "Supports scheduling, SOP lookup and approved patient reminders.",
        },
      ],
      stages: [
        {
          label: "Appointment & Front-Desk Registration",
          summary: "Patients book ahead or register smoothly at reception.",
          tag: "RECEPTION",
        },
        {
          label: "Consultation & Visit Record",
          summary: "Doctors access visit history and record structured notes.",
          tag: "CLINICAL DOCS",
        },
        {
          label: "Billing Handover & Follow-Up Reminder",
          summary: "Reception completes visit administration and schedules review dates.",
          tag: "ADMINISTRATION",
        },
      ],
    },
    challenges: [
      "Long reception queues when walk-in registrations and booked appointments clash.",
      "Rigid clinic software that cannot adapt to multi-doctor rosters or specialty-specific forms.",
      "Administrative staff answering repetitive calls about doctor availability, clinic timings and preparation steps.",
    ],
    capabilities: [
      {
        title: "Outpatient Appointment & Queue Management",
        description: "Handle scheduled slots, walk-in tokens and visiting consultant calendars cleanly.",
      },
      {
        title: "Customisable Clinical Forms & Records",
        description: "Tailor intake questionnaires and visit note layouts around your doctors' workflow.",
      },
      {
        title: "Multi-Branch Practice Administration",
        description: "Coordinate doctor schedules, reception teams and operational summaries across locations.",
      },
      {
        title: "Approved Patient Communication",
        description: "Send clear booking confirmations, doctor-approved preparation instructions and review reminders.",
      },
      {
        title: "Internal Administrative Knowledge Assistant",
        description: "Help staff look up internal clinic SOPs, insurance/desk checklists and operational guidelines.",
      },
      {
        title: "Accessible Practice Website & Portal",
        description: "Present doctor schedules, specialties and verified contact details clearly online.",
      },
    ],
    applicationsTitle: "Healthcare practice types we support",
    applications: [
      {
        title: "Single & Multi-Doctor Polyclinics",
        detail: "Coordinate consulting rooms, visiting specialists and reception queues smoothly.",
      },
      {
        title: "Specialty Care Centres",
        detail: "Adapt intake forms, multi-visit schedules and care coordinator tasks around specialty workflows.",
      },
      {
        title: "Multi-Location Clinic Groups",
        detail: "Standardise administrative workflows and management visibility across branches.",
      },
    ],
    integrationNotes: [
      "We do not claim regulatory certifications unverified for a specific deployment; data security, hosting and compliance requirements are reviewed explicitly during project planning.",
      "Public contact forms on this website must never be used to submit patient health information.",
    ],
    approachSteps: [
      {
        title: "Understand Reception & Doctor Workflows",
        detail: "Observe how appointments, walk-ins and records are handled in your practice.",
      },
      {
        title: "Design Fast, Uncluttered Screens",
        detail: "Keep clicks minimal for busy doctors and front-desk coordinators.",
      },
      {
        title: "Build with Role Permissions",
        detail: "Ensure clean separation of administrative and clinical access.",
      },
      {
        title: "Support Onboarding & Maintenance",
        detail: "Guide your staff through adoption and provide dependable ongoing care.",
      },
    ],
    faqs: [
      {
        question: "Can the software handle both prior appointments and walk-in patients?",
        answer: "Yes. Outpatient clinics in India and many international settings serve a mix of scheduled bookings and walk-ins, so we design calendars and token queues to accommodate both.",
      },
      {
        question: "Where does AI fit safely inside a medical practice?",
        answer: "Safely inside non-clinical tasks—such as answering general clinic timing FAQs, helping staff search internal administrative SOPs, or organising structured appointment requests under staff supervision.",
      },
    ],
    relatedLinks: [
      {
        label: "IVF & Fertility Centres",
        href: "/industries/ivf-fertility-centres",
        description: "Multi-stage coordination software for fertility centres.",
      },
      {
        label: "Homeopathy Clinics",
        href: "/industries/homeopathy-clinics",
        description: "Longitudinal case documentation and follow-up systems.",
      },
      {
        label: "Dental Clinics",
        href: "/industries/dental-clinics",
        description: "Multi-chair scheduling and dental practice administration.",
      },
    ],
  },

  "salons-beauty": {
    slug: "salons-beauty",
    routePath: "/industries/salons-beauty",
    category: "Industries",
    categoryHref: "/industries",
    title: "Salons & Beauty",
    seoTitle: "Salon Management Software, Booking & Membership Solutions",
    seoDescription:
      "Explore custom salon management software for appointment booking, staff scheduling, customer profiles, memberships, inventory and follow-up automation.",
    eyebrow: "Industries · Salons & Beauty",
    headline: "Simple Booking, Membership and Staff Software for Salons and Studios",
    subheadline:
      "Salons, spas and grooming studios thrive on repeat client relationships and well-coordinated stylist calendars. We build custom salon software that keeps appointments, memberships, packages and stock organised effortlessly.",
    overviewParagraphs: [
      "Between walk-in clients, preferred stylist requests, multi-service bridal or grooming packages and prepaid memberships, salon reception desks juggle a lot at once.",
      "Navkriti AI develops clean, mobile-friendly salon management platforms, online booking portals and polite customer follow-up tools tailored to single studios and multi-branch salon brands.",
    ],
    diagram: {
      title: "Salon Booking & Client Care Flow",
      subtitle:
        "Coordinating online bookings, stylist schedules, memberships and repeat visits.",
      highlights: [
        {
          label: "Stylist Calendars",
          detail: "Match service durations, rooms and preferred stylists cleanly.",
        },
        {
          label: "Memberships & Packages",
          detail: "Track prepaid wallet balances, package sittings and renewals.",
        },
        {
          label: "Polite Reminders",
          detail: "Send booking confirmations and gentle rebooking reminders.",
        },
      ],
      stages: [
        {
          label: "Online, Phone or Walk-In Booking",
          summary: "Clients choose services, preferred staff and convenient appointment slots.",
          tag: "BOOKING",
        },
        {
          label: "Service Delivery & Profile Update",
          summary: "Reception updates service history, preferences, package balances and retail items used.",
          tag: "STUDIO OPS",
        },
        {
          label: "Follow-Up & Repeat Visit Prompt",
          summary: "Clients receive thank-you notes, feedback links or timely rebooking reminders.",
          tag: "RETENTION",
        },
      ],
    },
    challenges: [
      "Clashing bookings when two services need the same stylist or treatment room at the same time.",
      "Tracking prepaid memberships, bridal packages and remaining sittings in manual registers.",
      "Salon products and back-bar consumables running low without timely reorder visibility.",
      "Clients forgetting to rebook regular haircuts, colour touch-ups or skincare sessions.",
    ],
    capabilities: [
      {
        title: "Appointment Booking & Reception Calendar",
        description: "Easy drag-and-view daily schedules supporting multi-service bookings and walk-ins.",
      },
      {
        title: "Staff Rosters & Service Management",
        description: "Configure stylist working hours, week-offs, skill categories and service durations.",
      },
      {
        title: "Customer Profiles & Preferences",
        description: "Remember client service history, preferred stylists and non-sensitive styling notes.",
      },
      {
        title: "Memberships, Packages & Gift Cards",
        description: "Track prepaid balances, sitting redemptions and expiry dates clearly for both clients and reception.",
      },
      {
        title: "Retail & Back-Bar Inventory",
        description: "Keep track of retail beauty products and internal salon consumables across branches.",
      },
      {
        title: "Automated Reminders & Enquiry Chat",
        description: "Send appointment reminders and answer common service menu or timing enquiries politely.",
      },
    ],
    applicationsTitle: "Illustrative salon and studio workflows",
    applications: [
      {
        title: "Multi-Service Appointment Coordination",
        detail: "Sequence hair, nail and skincare services smoothly across different specialists in a single client visit.",
      },
      {
        title: "Prepaid Membership & Package Tracking",
        detail: "Give clients and receptionists instant clarity on remaining package sessions at checkout.",
      },
      {
        title: "Multi-Branch Salon Administration",
        detail: "Manage central service menus, cross-branch memberships and branch summaries from one dashboard.",
      },
    ],
    integrationNotes: [
      "Designed to run smoothly on reception tablets, phones and desktop screens.",
      "Can start with booking and membership management, then expand into mobile client apps or inventory modules.",
    ],
    approachSteps: [
      {
        title: "Understand Your Service Menu & Team",
        detail: "Review how your salon structures services, packages, stylists and walk-in traffic.",
      },
      {
        title: "Design Fast Reception & Client Screens",
        detail: "Keep booking and checkout quick during busy weekend and festival hours.",
      },
      {
        title: "Build & Connect Reminders",
        detail: "Implement calendars, membership ledgers and polite notification workflows.",
      },
      {
        title: "Team Training & Ongoing Support",
        detail: "Help receptionists and managers adopt the system smoothly.",
      },
    ],
    faqs: [
      {
        question: "Can clients use their membership across multiple branches of our salon?",
        answer: "Yes. Because a custom salon platform uses one central database, you can allow cross-branch membership redemption while still tracking branch-level service activity.",
      },
      {
        question: "Can we customise how packages and combo services are structured?",
        answer: "Yes. Whether you offer wallet-value memberships, fixed-session packages or seasonal combos, rules are configured around your salon's actual menu.",
      },
    ],
    relatedLinks: [
      {
        label: "Products & Solutions — Salons & Beauty",
        href: "/products-solutions",
        description: "Explore salon booking, membership and staff solution blueprints.",
      },
      {
        label: "Mobile Application Development",
        href: "/services/mobile-application-development",
        description: "Build a branded client booking and membership app.",
      },
      {
        label: "Contact Navkriti AI",
        href: "/contact",
        description: "Discuss software for your salon or beauty brand.",
      },
    ],
  },
};
