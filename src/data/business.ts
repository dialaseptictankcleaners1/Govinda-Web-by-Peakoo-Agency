export const BUSINESS = {
  name: "Govinda Septic Tank Cleaners",
  shortName: "Govinda",
  tagline: "24/7 Septic Tank Cleaning Across Hyderabad & Secunderabad",
  phoneDisplay: "+91 83092 21248",
  phoneHref: "tel:+918309221248",
  whatsappNumber: "918309221248",
  whatsappHref:
    "https://wa.me/918309221248?text=Hello%20Govinda%20Septic%20Tank%20Cleaners%2C%20I%20need%20septic%20tank%20cleaning%20service.",
  baseLocation: "Kokapet, Hyderabad, Telangana",
  experience: "20+ Years",
  availability: "24 Hours · 365 Days",
  serviceScope: "Non-Hazardous Septic & Sewage Pumping",
} as const;

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "residential-septic-cleaning",
    title: "Residential septic tank cleaning",
    shortDesc:
      "Fast, odor-controlled vacuum pumping for independent homes, villas, and duplexes across Hyderabad.",
    fullDesc:
      "Complete mechanized sludge and wastewater extraction for household septic tanks of all depths. Our long-reach hoses park cleanly outside gates or driveways without damaging lawns or paving.",
    highlights: [
      "Long-reach suction hoses for tight lanes & villas",
      "Complete bottom-sludge vacuum removal",
      "Clean site washdown after pumping",
    ],
    idealFor: "Independent houses, gated villas & residential plots",
  },
  {
    id: "apartment-gated-community-pumping",
    title: "Apartment & gated society pumping",
    shortDesc:
      "High-capacity tankers built for multi-block apartments, gated communities, and STP sump pits.",
    fullDesc:
      "Scheduled and emergency pumping for high-volume residential societies. We coordinate smoothly with facility managers and security teams for quiet, spill-free overnight or daytime servicing.",
    highlights: [
      "Heavy-duty 5,000L to 10,000L vacuum tankers",
      "STP equalization & sludge holding tank pumping",
      "Periodic preventive maintenance schedules",
    ],
    idealFor: "Apartments, gated communities & RWAs",
  },
  {
    id: "24-7-emergency-overflow-response",
    title: "24/7 emergency overflow response",
    shortDesc:
      "365-day round-the-clock dispatch from Kokapet for sudden backups, overflows, and urgent pumping.",
    fullDesc:
      "Septic overflows cannot wait until morning. Our emergency crew is stationed in Kokapet with rapid access via ORR and major Hyderabad corridors to resolve backups day or night, including Sundays and holidays.",
    highlights: [
      "Direct dispatch on +91 83092 21248",
      "Available 24 hours a day, 365 days a year",
      "Rapid containment to stop foul odor & pooling",
    ],
    idealFor: "Urgent overflows, monsoon backups & sudden blockages",
  },
  {
    id: "high-pressure-sewer-jetting",
    title: "High-pressure sewer jetting",
    shortDesc:
      "Pressurized water jetting to clear hardened grease, silt, and stubborn underground line blockages.",
    fullDesc:
      "When suction alone isn't enough, our truck-mounted high-pressure jetting reels blast through compacted sludge, scale, and root intrusions inside sewer and stormwater lines without digging.",
    highlights: [
      "No-dig pipeline & drain line unblocking",
      "Clears hardened grease, soap scum & silt",
      "Restores full flow across main sewer connections",
    ],
    idealFor: "Blocked sewer lines, commercial kitchens & campuses",
  },
  {
    id: "drainage-manhole-desilting",
    title: "Drainage & manhole de-silting",
    shortDesc:
      "Mechanized winch and suction de-silting for storm drains, inspection chambers, and manholes.",
    fullDesc:
      "Deep chamber and stormwater drain cleaning using specialized de-silting equipment and trained PPE crews—eliminating stagnant silt before monsoon flooding hits your property.",
    highlights: [
      "Mechanized bucket-winch & vacuum extraction",
      "Storm drain & culvert pre-monsoon clearing",
      "Full PPE-equipped safety crew",
    ],
    idealFor: "Schools, tech parks, societies & commercial campuses",
  },
  {
    id: "commercial-institutional-cleaning",
    title: "Commercial & institutional pumping",
    shortDesc:
      "Dependable septic and drainage service for schools, hospitals, hotels, offices, and malls.",
    fullDesc:
      "Trusted by educational campuses and commercial establishments across Hyderabad and Secunderabad for hygienic, discreet, and timely non-hazardous wastewater removal.",
    highlights: [
      "Off-peak & weekend scheduling available",
      "Grease trap & kitchen wastewater pit cleaning",
      "Consistent multi-tanker support for large sites",
    ],
    idealFor: "Schools, colleges, hotels, hospitals & IT parks",
  },
  {
    id: "non-hazardous-sludge-removal",
    title: "Non-hazardous sludge removal",
    shortDesc:
      "Safe pumping and enclosed transport strictly for domestic and non-hazardous liquid waste.",
    fullDesc:
      "Our enclosed steel vacuum tankers keep odors sealed from pickup through safe disposal at authorized non-hazardous treatment/disposal facilities—never dumping in open residential drains.",
    highlights: [
      "Sealed tankers prevent roadside spills & odor",
      "Strictly non-hazardous domestic & commercial waste",
      "20+ years of responsible Hyderabad operations",
    ],
    idealFor: "All compliant residential & commercial properties",
  },
  {
    id: "preventive-amc-maintenance",
    title: "Preventive maintenance contracts",
    shortDesc:
      "Custom quarterly, half-yearly, or annual pumping plans that stop costly emergency overflows.",
    fullDesc:
      "Avoid unexpected backups and structural damage by putting your apartment complex, school, or commercial building on a predictable preventive cleaning calendar with priority dispatch.",
    highlights: [
      "Tailored cleaning intervals based on occupancy",
      "Priority 24/7 emergency backup coverage",
      "Predictable upkeep for facility managers",
    ],
    idealFor: "Facility managers, societies, hostels & institutions",
  },
];

export interface AreaItem {
  slug: string;
  name: string;
  region: string;
  headline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  landmarks: string[];
  dispatchNote: string;
  image: string;
  imageAlt: string;
  localFaq: { q: string; a: string }[];
}

export const AREAS: AreaItem[] = [
  {
    slug: "kokapet",
    name: "Kokapet",
    region: "West Hyderabad · Primary Dispatch Base",
    headline: "Septic Tank Cleaning in Kokapet",
    summary:
      "Our home dispatch base in Kokapet ensures the fastest response times for luxury villas, high-rise societies, and construction camps along Neopolis & ORR.",
    seoTitle: "Septic Tank Cleaning in Kokapet, Hyderabad | 24/7 Emergency Service",
    seoDescription:
      "Fastest 24/7 septic tank cleaning in Kokapet, Hyderabad. Based locally in Kokapet with vacuum tankers for villas, apartments & commercial sites. Call +91 83092 21248.",
    landmarks: ["Neopolis", "Gandipet Main Road", "ORR Exit 1", "Kokapet Villa Communities"],
    dispatchNote: "Primary Kokapet base — priority rapid dispatch 24/7.",
    image: "/media/area-kokapet.webp",
    imageAlt: "Govinda vacuum tanker cleaning a residential villa septic tank in Kokapet Hyderabad",
    localFaq: [
      {
        q: "How fast can a tanker reach Kokapet?",
        a: "Because our dispatch yard is based right in Kokapet, emergency and scheduled tankers usually reach Kokapet villas and societies rapidly—day or night.",
      },
      {
        q: "Do your hoses reach inside gated villa gardens without damaging lawns?",
        a: "Yes. We park the tanker on the driveway or road and extend long suction hoses straight to your septic chamber cleanly.",
      },
    ],
  },
  {
    slug: "narsingi",
    name: "Narsingi",
    region: "West Hyderabad · ORR Corridor",
    headline: "Septic Tank Cleaning in Narsingi",
    summary:
      "Minutes from our Kokapet base—serving Narsingi gated villas, apartments, and commercial complexes with clean vacuum pumping.",
    seoTitle: "Septic Tank Cleaning in Narsingi, Hyderabad | 24/7 Emergency Tankers",
    seoDescription:
      "24/7 septic tank cleaning services in Narsingi, Hyderabad. Vacuum suction & high-pressure jetting for villas, apartments & schools. Call +91 83092 21248.",
    landmarks: ["Narsingi Circle", "Puppalaguda", "ORR Service Road", "Manikonda Border"],
    dispatchNote: "Adjacent to our Kokapet yard for rapid Narsingi arrival.",
    image: "/media/area-narsingi.webp",
    imageAlt: "Compact septic suction tanker operating at an institutional campus near Narsingi",
    localFaq: [
      {
        q: "Do you service large gated communities near Narsingi and Puppalaguda?",
        a: "Yes, we regularly pump residential septic tanks, STP sumps, and storm drains across Narsingi and Puppalaguda.",
      },
      {
        q: "Are night-time slots available for societies in Narsingi?",
        a: "Yes, we operate 24 hours a day, 365 days a year so societies can schedule quiet late-night or early-morning pumping.",
      },
    ],
  },
  {
    slug: "gachibowli",
    name: "Gachibowli",
    region: "West Hyderabad · Financial & IT Hub",
    headline: "Septic Tank Cleaning in Gachibowli",
    summary:
      "24/7 mechanized septic cleaning, STP sludge pumping, and sewer jetting for Gachibowli IT campuses, hostels, PGs, and gated apartments.",
    seoTitle: "Septic Tank Cleaning in Gachibowli, Hyderabad | 24/7 Vacuum Tankers",
    seoDescription:
      "Reliable 24/7 septic tank cleaners in Gachibowli, Hyderabad. Heavy vacuum tankers & sewer jetting for PGs, apartments, offices & villas. Call +91 83092 21248.",
    landmarks: ["Financial District", "Wipro Circle", "DLF Road", "Nanakramguda"],
    dispatchNote: "Quick ORR & ISB Road access for commercial and residential dispatches.",
    image: "/media/area-gachibowli.webp",
    imageAlt: "Heavy-duty septic vacuum tanker parked for service in Gachibowli Hyderabad",
    localFaq: [
      {
        q: "Do you handle PG hostels and commercial buildings in Gachibowli?",
        a: "Yes. We provide high-capacity vacuum pumping and grease/drain jetting for PGs, hostels, restaurants, and corporate buildings across Gachibowli.",
      },
      {
        q: "Can you clear choked sewer lines without digging up driveways?",
        a: "Yes, our high-pressure jetting unit clears hardened grease and silt inside underground pipes without excavation.",
      },
    ],
  },
  {
    slug: "madhapur",
    name: "Madhapur",
    region: "West Hyderabad · HITEC City",
    headline: "Septic Tank Cleaning in Madhapur",
    summary:
      "Discreet, odor-controlled septic and grease-trap pumping for Madhapur hostels, restaurants, apartments, and commercial hubs.",
    seoTitle: "Septic Tank Cleaning in Madhapur, Hyderabad | 24/7 Vacuum Tankers",
    seoDescription:
      "24/7 septic tank cleaning in Madhapur & HITEC City, Hyderabad. Compact & heavy vacuum tankers for narrow lanes, hostels & offices. Call +91 83092 21248.",
    landmarks: ["HITEC City", "Ayyappa Society", "100 Feet Road", "Kavuri Hills"],
    dispatchNote: "Compact tankers navigate tight Ayyappa Society & residential lanes easily.",
    image: "/media/area-madhapur.webp",
    imageAlt: "Eicher septic tank cleaning vacuum truck ready for Madhapur dispatch",
    localFaq: [
      {
        q: "Can your tankers enter narrow lanes like Ayyappa Society in Madhapur?",
        a: "Yes, we operate both compact mini suction tankers for narrow streets and large tankers for main-road apartments and offices.",
      },
      {
        q: "Do you offer overnight cleaning for Madhapur restaurants and offices?",
        a: "Yes, 24/7 scheduling lets commercial kitchens and offices book low-traffic night hours.",
      },
    ],
  },
  {
    slug: "kondapur",
    name: "Kondapur",
    region: "West Hyderabad",
    headline: "Septic Tank Cleaning in Kondapur",
    summary:
      "Complete septic tank pumping, manhole clearing, and emergency overflow support across Kondapur residential blocks and apartments.",
    seoTitle: "Septic Tank Cleaning in Kondapur, Hyderabad | 24/7 Emergency Service",
    seoDescription:
      "Best septic tank cleaning services in Kondapur, Hyderabad. Fast vacuum pumping for homes, apartments & commercial spaces. Call +91 83092 21248.",
    landmarks: ["Botanical Garden Road", "Raghavendra Colony", "Kothaguda", "Masjid Banda"],
    dispatchNote: "Daily tanker routes serving Kondapur apartments and independent houses.",
    image: "/media/area-kondapur.webp",
    imageAlt: "Septic vacuum tanker pumping wastewater at a commercial facility in Kondapur",
    localFaq: [
      {
        q: "How do I get an instant quote for my apartment or house in Kondapur?",
        a: "Call or WhatsApp +91 83092 21248 with your tank capacity and Kondapur street landmark for an instant transparent estimate.",
      },
      {
        q: "Do you also clean overflowing inspection chambers?",
        a: "Yes, we clean both septic tanks and connected inspection chambers and sewer lines.",
      },
    ],
  },
  {
    slug: "kukatpally",
    name: "Kukatpally",
    region: "North-West Hyderabad · KPHB",
    headline: "Septic Tank Cleaning in Kukatpally",
    summary:
      "Serving KPHB Colony, Kukatpally Housing Board, Moosapet, and Vivekananda Nagar with 24/7 septic pumping and drain jetting.",
    seoTitle: "Septic Tank Cleaning in Kukatpally & KPHB | 24/7 Vacuum Tankers",
    seoDescription:
      "Trusted septic tank cleaning in Kukatpally & KPHB, Hyderabad. 20+ years experience, 24/7 vacuum suction & drain cleaning. Call +91 83092 21248.",
    landmarks: ["KPHB Phases 1–9", "Pragathi Nagar", "Moosapet", "JNTU Corridor"],
    dispatchNote: "Compact and full-size tankers serving KPHB phases and residential lanes.",
    image: "/media/area-kukatpally.webp",
    imageAlt: "High-pressure sewer jetting and septic truck working on a street in Kukatpally",
    localFaq: [
      {
        q: "Do you cover KPHB Colony, Pragathi Nagar, and Moosapet?",
        a: "Yes, all KPHB phases and surrounding Kukatpally neighborhoods are covered 24/7.",
      },
      {
        q: "How long does a standard residential septic tank cleaning take?",
        a: "Most residential septic tanks are completely pumped and washed within 30 to 60 minutes once the tanker arrives.",
      },
    ],
  },
  {
    slug: "miyapur",
    name: "Miyapur",
    region: "North-West Hyderabad",
    headline: "Septic Tank Cleaning in Miyapur",
    summary:
      "Reliable residential, gated community, and commercial septic tank cleaning across Miyapur, Bollaram Road, and Bachupally.",
    seoTitle: "Septic Tank Cleaning in Miyapur, Hyderabad | 24/7 Vacuum Tankers",
    seoDescription:
      "24-hour septic tank cleaning in Miyapur, Hyderabad. Mechanized sludge pumping & high-pressure jetting for homes and apartments. Call +91 83092 21248.",
    landmarks: ["Miyapur Cross Roads", "Allwyn Colony", "Madinaguda", "Bachupally"],
    dispatchNote: "Fast NH-65 & Miyapur corridor dispatch for homes and gated communities.",
    image: "/media/area-miyapur.webp",
    imageAlt: "Technician in safety vest operating vacuum suction hose in Miyapur Hyderabad",
    localFaq: [
      {
        q: "Do you cover Madinaguda and Allwyn Colony near Miyapur?",
        a: "Yes, our tankers serve Miyapur Cross Roads, Madinaguda, Allwyn Colony, and nearby developing layouts.",
      },
      {
        q: "Is non-hazardous sludge removed completely?",
        a: "Yes, our vacuum pumps extract liquid sewage as well as settled bottom sludge.",
      },
    ],
  },
  {
    slug: "lingampally",
    name: "Lingampally",
    region: "West Hyderabad · BHEL & Chandanagar",
    headline: "Septic Tank Cleaning in Lingampally",
    summary:
      "Dedicated septic cleaning, storm drain clearing, and vacuum pumping across Lingampally, Chandanagar, BHEL, and Tellapur.",
    seoTitle: "Septic Tank Cleaning in Lingampally, Hyderabad | 24/7 Septic Service",
    seoDescription:
      "24/7 septic tank cleaning in Lingampally, Chandanagar & Tellapur. Vacuum pumping & sewer jetting by experienced crew. Call +91 83092 21248.",
    landmarks: ["Chandanagar", "BHEL Township", "Nallagandla", "Tellapur"],
    dispatchNote: "Easy ORR & Mumbai Highway access covering Lingampally and Nallagandla.",
    image: "/media/area-lingampally.webp",
    imageAlt: "Safety-equipped sanitation and excavation crew working near Lingampally Hyderabad",
    localFaq: [
      {
        q: "Do you service Nallagandla, Tellapur, and BHEL near Lingampally?",
        a: "Yes, we regularly service villas, apartments, and institutions across Lingampally, Nallagandla, Chandanagar, and Tellapur.",
      },
      {
        q: "Can you clear clogged stormwater drains before rains?",
        a: "Yes, we provide both suction pumping and mechanical de-silting for drains and culverts.",
      },
    ],
  },
  {
    slug: "secunderabad",
    name: "Secunderabad",
    region: "Twin Cities · North & Central",
    headline: "Septic Tank Cleaning in Secunderabad",
    summary:
      "20+ years serving Secunderabad homes, schools, cantonment neighborhoods, Bowenpally, Begumpet, Sainikpuri, and Alwal.",
    seoTitle: "Septic Tank Cleaning in Secunderabad | 24/7 Emergency Vacuum Tankers",
    seoDescription:
      "Best septic tank cleaners in Secunderabad. 24/7 emergency pumping for Bowenpally, Sainikpuri, Alwal, Begumpet & Tarnaka. Call +91 83092 21248.",
    landmarks: ["Begumpet", "Bowenpally", "Sainikpuri", "Alwal & Malkajgiri"],
    dispatchNote: "Full Secunderabad Twin Cities coverage 365 days a year.",
    image: "/media/area-secunderabad.webp",
    imageAlt: "Govinda Septic Tank Cleaners PPE-equipped crew in Secunderabad",
    localFaq: [
      {
        q: "Which Secunderabad areas do you cover?",
        a: "We serve all of Secunderabad including Bowenpally, Begumpet, Sainikpuri, Alwal, Karkhana, Trimulgherry, and Tarnaka.",
      },
      {
        q: "Do you clean septic tanks for older independent bungalows in Secunderabad?",
        a: "Yes, our crew carefully locates and pumps older brick or concrete septic chambers without disturbing surrounding paving.",
      },
    ],
  },
  {
    slug: "lb-nagar",
    name: "LB Nagar",
    region: "East & South-East Hyderabad",
    headline: "Septic Tank Cleaning in LB Nagar",
    summary:
      "Round-the-clock vacuum pumping and sewer block clearing across LB Nagar, Vanasthalipuram, Dilsukhnagar, and Hayathnagar.",
    seoTitle: "Septic Tank Cleaning in LB Nagar, Hyderabad | 24/7 Vacuum Tankers",
    seoDescription:
      "24/7 septic tank cleaning in LB Nagar, Vanasthalipuram & Dilsukhnagar. Rapid vacuum tankers & drain unblocking. Call +91 83092 21248.",
    landmarks: ["LB Nagar Ring Road", "Vanasthalipuram", "Dilsukhnagar", "Nagole"],
    dispatchNote: "Fast ORR and Ring Road tanker access across South-East Hyderabad.",
    image: "/media/area-lb-nagar.webp",
    imageAlt: "Mechanical de-silting and septic maintenance unit deployed for LB Nagar service",
    localFaq: [
      {
        q: "Do you send tankers to Vanasthalipuram and Hayathnagar from LB Nagar?",
        a: "Yes, we cover LB Nagar, Vanasthalipuram, Hastinapuram, Nagole, and Hayathnagar 24/7.",
      },
      {
        q: "What if our tank is overflowing during heavy rain?",
        a: "Call +91 83092 21248 anytime—we operate 24/7 including during monsoon emergencies.",
      },
    ],
  },
  {
    slug: "uppal",
    name: "Uppal",
    region: "East Hyderabad · Industrial & Residential",
    headline: "Septic Tank Cleaning in Uppal",
    summary:
      "Residential, industrial, and institutional septic pumping across Uppal, Habsiguda, Nacharam, Boduppal, and Pocharam.",
    seoTitle: "Septic Tank Cleaning in Uppal, Hyderabad | 24/7 Tanker Services",
    seoDescription:
      "24/7 septic tank cleaning in Uppal, Habsiguda, Nacharam & Boduppal. Vacuum suction & commercial sludge removal. Call +91 83092 21248.",
    landmarks: ["Uppal Ring Road", "Habsiguda", "Nacharam", "Boduppal & Pocharam"],
    dispatchNote: "Serving residential colonies, schools, and non-hazardous industrial units in Uppal.",
    image: "/media/area-uppal.webp",
    imageAlt: "PPE-equipped technician operating suction hose at an Uppal Hyderabad property",
    localFaq: [
      {
        q: "Do you handle non-hazardous septic tanks for offices and factories in Nacharam & Uppal?",
        a: "Yes, we handle non-hazardous domestic and facility septic tanks across Uppal, Habsiguda, and Nacharam.",
      },
      {
        q: "Can we book multiple tanker trips for a very large tank?",
        a: "Yes, we can dispatch high-capacity tankers or schedule back-to-back trips for large institutional sumps.",
      },
    ],
  },
  {
    slug: "telangana",
    name: "Telangana",
    region: "Greater Hyderabad & Outer Ring Belt",
    headline: "Septic Tank Cleaning Across Telangana",
    summary:
      "Beyond core Hyderabad & Secunderabad, we dispatch tankers across ORR growth corridors, Shamshabad, Patancheru, Medchal, and nearby Telangana towns.",
    seoTitle: "Septic Tank Cleaning Services Across Telangana | 24/7 Vacuum Tankers",
    seoDescription:
      "Mechanized septic tank cleaning across Hyderabad, Secunderabad, ORR corridors & Telangana. 20+ years experience, 24/7 service. Call +91 83092 21248.",
    landmarks: ["Outer Ring Road Belt", "Shamshabad", "Patancheru", "Medchal & Ghatkesar"],
    dispatchNote: "Dedicated outskirt & highway dispatch for institutions, farmhouses & layouts.",
    image: "/media/area-telangana.webp",
    imageAlt: "Govinda vacuum tanker cleaning an open-plot septic pit in Telangana",
    localFaq: [
      {
        q: "Do you service farmhouses and resorts outside the Outer Ring Road?",
        a: "Yes, our tankers regularly service farmhouses, resorts, schools, and residential layouts along ORR corridors and surrounding Telangana districts.",
      },
      {
        q: "How is pricing calculated for locations outside city limits?",
        a: "We provide an instant quote over phone or WhatsApp based on tank size and distance from Hyderabad.",
      },
    ],
  },
];

export const FLEET = [
  {
    tag: "HEAVY TANKER",
    title: "High-Capacity Vacuum Tankers",
    subtitle: "5,000L – 10,000L sealed steel tanks for apartments, schools & commercial sites.",
    image: "/media/fleet-1-heavy.webp",
  },
  {
    tag: "CITY COMPACT",
    title: "Narrow-Lane Suction Units",
    subtitle: "Agile mini tankers built to enter tight residential streets without blocking traffic.",
    image: "/media/fleet-2-compact.webp",
  },
  {
    tag: "PRESSURE JETTING",
    title: "High-Pressure Sewer Jetters",
    subtitle: "Powerful water-jet reels that blast hardened grease and blockages inside pipelines.",
    image: "/media/fleet-3-jetter.webp",
  },
  {
    tag: "DE-SILTING RIG",
    title: "Mechanical Winch De-Silters",
    subtitle: "Heavy-duty vertical winches for deep storm drains, sumps, and silt-heavy manholes.",
    image: "/media/fleet-4-winch.webp",
  },
  {
    tag: "EICHER FLEET",
    title: "Long-Reach Hose Pumping",
    subtitle: "Extended suction hoses reach backyard villas and basements cleanly from the road.",
    image: "/media/fleet-5-longreach.webp",
  },
  {
    tag: "SAFETY CREW",
    title: "PPE-Equipped Technicians",
    subtitle: "Experienced staff trained in helmet, glove, high-vis vest & non-entry suction protocols.",
    image: "/media/fleet-6-ppecrew.webp",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Call 24/7",
    description:
      "Call or WhatsApp +91 83092 21248 with your Hyderabad locality and approximate tank size for an instant quote.",
    image: "/media/process-1-call.webp",
  },
  {
    step: "02",
    title: "Fast Dispatch",
    description:
      "We assign the right compact or heavy vacuum tanker from our Kokapet base and share your arrival ETA.",
    image: "/media/process-2-dispatch.webp",
  },
  {
    step: "03",
    title: "Vacuum Pumping",
    description:
      "Long suction hoses connect straight to your septic chamber to pump liquid sewage and heavy bottom sludge.",
    image: "/media/process-3-pumping.webp",
  },
  {
    step: "04",
    title: "Pressure Wash",
    description:
      "Walls, baffles, and inlet/outlet sewer pipes are flushed clean to prevent early re-clogging and foul odors.",
    image: "/media/process-4-wash.webp",
  },
  {
    step: "05",
    title: "Safe Disposal",
    description:
      "All non-hazardous waste stays sealed inside the tanker and is transported to authorized disposal sites.",
    image: "/media/process-5-disposal.webp",
  },
];

export const TRUST_CARDS = [
  {
    id: "safety-ppe",
    eyebrow: "SAFETY FIRST",
    title: "Mechanized suction & PPE-equipped crew",
    description:
      "With 20+ years in Hyderabad, we prioritize mechanized vacuum pumping and high-pressure jetting—supported by trained staff wearing helmets, safety gloves, and high-visibility gear.",
    ctaLabel: "See our safety & fleet standards",
    ctaHref: "/about",
    image: "/media/trust-1-ppe.webp",
    theme: "dark-accent" as const,
  },
  {
    id: "emergency-247",
    eyebrow: "24 HOURS · 365 DAYS",
    title: "Always ready for sudden overflows",
    description:
      "Blocked toilets, monsoon backflow, or overflowing apartment chambers don't wait for business hours. Our Kokapet-dispatched fleet responds 24/7 across Hyderabad and Secunderabad.",
    ctaLabel: "Call +91 83092 21248 now",
    ctaHref: "tel:+918309221248",
    image: "/media/trust-2-247.webp",
    theme: "charcoal" as const,
  },
  {
    id: "eco-disposal",
    eyebrow: "NON-HAZARDOUS COMPLIANCE",
    title: "Clean site finish & sealed transport",
    description:
      "We pump strictly non-hazardous domestic and commercial septic waste into sealed steel tankers, leaving your driveway spotless and free from residual odor.",
    ctaLabel: "Read our service disclaimer",
    ctaHref: "/disclaimer",
    image: "/media/trust-3-stp.webp",
    theme: "light" as const,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "We had an urgent septic overflow at 11 PM in Kokapet. Their tanker reached quickly, pumped the full tank cleanly, and didn't leave a drop on our lawn.",
    author: "Ramesh Reddy",
    meta: "Villa Owner · Kokapet",
    image: "/media/testi-1-kokapet.webp",
  },
  {
    quote:
      "Govinda Septic Tank Cleaners handles our school's drainage and septic pumping every term. Punctual team, proper safety gear, and zero disruption to classes.",
    author: "Srinivas Rao",
    meta: "Campus Admin · Gachibowli",
    image: "/media/testi-2-campus.webp",
  },
  {
    quote:
      "Our apartment association in KPHB switched to their quarterly cleaning plan two years ago. No more foul smells or emergency backups in the basement.",
    author: "Anitha Sharma",
    meta: "RWA Secretary · Kukatpally",
    image: "/media/testi-3-kphb.webp",
  },
  {
    quote:
      "Tight lane in Madhapur where big trucks struggle—their compact suction tanker got right in and cleared both our septic tank and choked drain pipe in 45 minutes.",
    author: "Karthik Varma",
    meta: "Hostel Manager · Madhapur",
    image: "/media/testi-4-madhapur.webp",
  },
  {
    quote:
      "Transparent phone quote, polite workers wearing helmets and gloves, and thorough high-pressure wash of our Secunderabad bungalow tank.",
    author: "Prakash Goud",
    meta: "Homeowner · Secunderabad",
    image: "/media/testi-5-secunderabad.webp",
  },
];

export interface GuideItem {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  content: string[];
  checklist: string[];
}

export const GUIDES: GuideItem[] = [
  {
    id: "cleaning-frequency",
    category: "MAINTENANCE",
    readTime: "3 MIN GUIDE",
    title: "How often should you clean a septic tank in Hyderabad?",
    summary:
      "Recommended pumping intervals for independent homes, gated villas, and high-occupancy apartments.",
    image: "/media/guide-1-frequency.webp",
    content: [
      "For an average independent household of 4–6 people in Hyderabad, a standard septic tank should be pumped every 2 to 3 years. Waiting until drains back up allows heavy sludge to harden at the bottom and overflow into soak pits.",
      "High-occupancy properties—such as apartments in Kukatpally, PG hostels in Madhapur, or commercial kitchens in Gachibowli—fill up much faster and typically need preventive pumping every 6 to 12 months.",
    ],
    checklist: [
      "Independent home (4–6 residents): Every 2–3 years",
      "Joint family / duplex villa: Every 18–24 months",
      "Apartments & PG hostels: Every 6–12 months",
      "Restaurants & commercial kitchens: Every 3–6 months",
    ],
  },
  {
    id: "warning-signs",
    category: "EMERGENCY SIGNS",
    readTime: "3 MIN GUIDE",
    title: "5 early signs your septic tank needs urgent pumping",
    summary:
      "Spot slow drains, gurgling pipes, and yard odors before sewage backs up indoors.",
    image: "/media/guide-2-signs.webp",
    content: [
      "Most septic emergencies give warning signs days or weeks before an overflow. Addressing them early prevents foul odors indoors and avoids costly pipe excavation.",
      "If multiple ground-floor drains slow down at the same time—not just one sink—the septic chamber or main sewer outlet is usually full or blocked.",
    ],
    checklist: [
      "Multiple toilets or floor traps draining slowly at once",
      "Gurgling sounds from pipes after flushing",
      "Persistent sewage odor near the manhole or garden",
      "Soggy patches or unusually green grass above the tank",
      "Water backing up in ground-floor bathrooms during heavy use",
    ],
  },
  {
    id: "vacuum-vs-manual",
    category: "EQUIPMENT & SAFETY",
    readTime: "4 MIN GUIDE",
    title: "Why mechanized vacuum pumping beats manual cleaning",
    summary:
      "Faster extraction, zero human entry hazards, sealed odor control, and proper waste disposal.",
    image: "/media/guide-3-mechanized.webp",
    content: [
      "Manual septic cleaning is hazardous, slow, and leaves hardened sludge behind. Mechanized vacuum tankers generate powerful negative pressure that pulls out both liquid wastewater and dense bottom silt cleanly from outside.",
      "Combined with high-pressure jetting hoses, our 20+ years of mechanized equipment cleans deeper chambers in under an hour with zero spillage.",
    ],
    checklist: [
      "Zero unsafe tank entry—operated safely from ground level",
      "30–60 minute turnaround for most residential tanks",
      "Sealed steel tank holds odors inside during transit",
      "Optional high-pressure jetting clears connected sewer pipes",
    ],
  },
];

export interface ReelItem {
  id: string;
  tag: string;
  title: string;
  src: string;
}

export const REELS: ReelItem[] = [
  {
    id: "vid1",
    tag: "EICHER VACUUM FLEET",
    title: "Heavy Vacuum Tanker Ready for Hyderabad Dispatch",
    src: "/media/reels/vid1.mp4",
  },
  {
    id: "vid2",
    tag: "VILLA SEPTIC PUMPING",
    title: "Clean Long-Hose Suction at Residential Villa",
    src: "/media/reels/vid2.mp4",
  },
  {
    id: "vid3",
    tag: "24/7 FLEET",
    title: "Eicher Pro 2095XP Septic Cleaning Unit Walkaround",
    src: "/media/reels/vid3.mp4",
  },
  {
    id: "vid4",
    tag: "SEWER JETTING",
    title: "High-Pressure Jetting Truck at Apartment Complex",
    src: "/media/reels/vid4.mp4",
  },
  {
    id: "vid5",
    tag: "STP CLEANING",
    title: "Mechanized STP Tank Pumping & Sludge Extraction",
    src: "/media/reels/vid5.mp4",
  },
  {
    id: "vid6",
    tag: "PRESSURE WASH",
    title: "Deep Chamber Washdown by PPE-Equipped Technician",
    src: "/media/reels/vid6.mp4",
  },
  {
    id: "vid7",
    tag: "SAFETY HARNESS",
    title: "Full Safety Gear & Chamber Inspection Protocol",
    src: "/media/reels/vid7.mp4",
  },
];

export const HOME_FAQS = [
  {
    q: "How much does septic tank cleaning cost in Hyderabad?",
    a: "We provide an instant quote based on your tank size, locality, hose distance from the road, and whether high-pressure jetting is needed. Call or WhatsApp +91 83092 21248 for a transparent estimate before dispatch—no hidden charges.",
  },
  {
    q: "Which areas in Hyderabad & Secunderabad do you cover?",
    a: "We serve complete Hyderabad and Secunderabad including Kokapet (our base), Kukatpally, Miyapur, Gachibowli, LB Nagar, Uppal, Lingampally, Kondapur, Narsingi, Madhapur, and surrounding Telangana ORR corridors.",
  },
  {
    q: "Are you really available 24 hours, including Sundays and holidays?",
    a: "Yes. Govinda Septic Tank Cleaners operates 24 hours a day, 365 days a year—including late-night emergencies, weekends, and public holidays.",
  },
  {
    q: "Can your tanker reach inside narrow streets or gated communities?",
    a: "Yes. We operate both compact mini suction tankers for narrow residential lanes and heavy 5,000L–10,000L vacuum tankers equipped with long-reach hoses for apartments and villas.",
  },
  {
    q: "What types of waste do you pump?",
    a: "We strictly handle non-hazardous domestic and commercial septic tank wastewater, sewage, sump sludge, and stormwater drain silt. We do not transport hazardous industrial chemicals or toxic waste.",
  },
];

export function buildWhatsAppUrl(customMessage?: string) {
  const msg =
    customMessage ??
    "Hello Govinda Septic Tank Cleaners, I need septic tank cleaning service in Hyderabad.";
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
