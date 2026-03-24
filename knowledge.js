const knowledge = {

  agent: {
    name: "Marcus Webb",
    business: "Marcus Webb Real Estate",
    location: "Atlanta, Georgia",
    license: "Licensed Georgia Real Estate Agent",
    experience: "6 years specialising in residential sales and purchases across Atlanta",
    phone: "(404) 555-0192",
    email: "marcus@marcuswebbhomes.com",
    website: "www.marcuswebbhomes.com",
    workingHours: "Monday to Saturday, 8am to 7pm EST",
    description:
      "Marcus is a solo residential real estate agent based in Atlanta. He works directly with buyers and sellers without a team, which means every client gets his personal attention from first conversation to closing day.",
  },

  services: {
    buyerRepresentation: {
      description:
        "Marcus represents buyers throughout the entire purchase process. From identifying the right neighbourhoods to negotiating the offer and navigating closing, he handles everything.",
      fee: "As a buyer's agent, Marcus is compensated by the seller in most transactions. In most cases, buyers pay nothing out of pocket for his representation.",
      outOfStateBuyers:
        "Marcus regularly works with relocating buyers from cities like Chicago, New York, and Washington DC. He offers virtual tours, video walkthroughs, and can manage the entire process remotely until closing.",
    },
    sellerRepresentation: {
      description:
        "Marcus lists and markets residential properties across Atlanta. He handles professional photography, MLS listing, open houses, and negotiation.",
      commission: "Standard listing commission is discussed during the initial consultation and depends on property type and price range.",
    },
    rentalAssistance: {
      description:
        "Marcus can assist with locating rental properties and connecting clients with trusted property management contacts, though his primary focus is sales.",
    },
  },

  listings: [
    {
      id: "ATL001",
      address: "142 Peachtree Hills Ave",
      neighbourhood: "Buckhead",
      type: "Single Family Home",
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2800,
      price: 649000,
      status: "Active",
      highlights: "Updated kitchen, private backyard, top-rated school district, two-car garage",
      yearBuilt: 2008,
    },
    {
      id: "ATL002",
      address: "87 Moreland Ave SE",
      neighbourhood: "Grant Park",
      type: "Craftsman Bungalow",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1650,
      price: 389000,
      status: "Active",
      highlights: "Historic charm, walkable neighbourhood, original hardwood floors, large front porch",
      yearBuilt: 1924,
    },
    {
      id: "ATL003",
      address: "310 West Paces Ferry Rd",
      neighbourhood: "Buckhead",
      type: "Townhouse",
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 2100,
      price: 525000,
      status: "Active",
      highlights: "Gated community, rooftop terrace, walking distance to Buckhead Village shops and dining",
      yearBuilt: 2017,
    },
    {
      id: "ATL004",
      address: "55 Clairemont Ave",
      neighbourhood: "Decatur",
      type: "Single Family Home",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1900,
      price: 415000,
      status: "Active",
      highlights: "Award-winning Decatur City Schools, walkable to downtown Decatur, renovated bathrooms",
      yearBuilt: 1985,
    },
    {
      id: "ATL005",
      address: "920 Piedmont Ave NE",
      neighbourhood: "Midtown",
      type: "Condominium",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1150,
      price: 345000,
      status: "Active",
      highlights: "High-rise with city views, concierge, gym, steps from Piedmont Park and the BeltLine",
      yearBuilt: 2004,
    },
    {
      id: "ATL006",
      address: "203 Roswell Rd",
      neighbourhood: "Sandy Springs",
      type: "Single Family Home",
      bedrooms: 5,
      bathrooms: 4,
      sqft: 3600,
      price: 785000,
      status: "Active",
      highlights:
        "Large lot, three-car garage, finished basement, excellent Sandy Springs schools, close to top private schools",
      yearBuilt: 2001,
    },
  ],

  neighbourhoods: {
    Buckhead: {
      character:
        "Atlanta's most upscale neighbourhood, known for luxury shopping, fine dining, and high-end residential streets. A mix of grand estates, gated townhome communities, and luxury condos.",
      idealFor: "Professionals, executives, empty nesters, and buyers seeking prestige and proximity to top amenities",
      priceRange: "$400k condos to multi-million dollar estates",
      schools: "Served by Atlanta Public Schools and home to several of Atlanta's top private schools including Westminster and Pace Academy",
      commute: "Close to Buckhead's employment corridor and roughly 20 minutes from Downtown Atlanta",
      highlights: "Phipps Plaza, Lenox Square, top restaurants, nightlife, and the Path400 trail",
    },
    Midtown: {
      character:
        "Atlanta's cultural and creative heartbeat. Dense, walkable, and full of art galleries, restaurants, and green space. Heavily condo and apartment-based.",
      idealFor: "Young professionals, remote workers, arts lovers, and those who want to walk everywhere",
      priceRange: "$250k studio condos to $700k+ penthouses",
      schools: "Midtown High School is well-regarded; many families also use private or charter options nearby",
      commute: "Excellent. Walking, cycling, and MARTA access make car-optional living realistic here",
      highlights: "Piedmont Park, the BeltLine Eastside Trail, Fox Theatre, High Museum of Art, Georgia Tech nearby",
    },
    Decatur: {
      character:
        "An independent city within metro Atlanta with a strong small-town feel, award-winning schools, and a thriving downtown restaurant scene. Very popular with families.",
      idealFor: "Families, educators, people who value walkability and community over gloss",
      priceRange: "$350k starter homes to $700k+ larger family homes",
      schools:
        "Decatur City Schools are consistently ranked among the best in Georgia, separate from Atlanta Public Schools",
      commute: "MARTA rail access makes Midtown and Downtown commutes straightforward, roughly 25 minutes",
      highlights: "Decatur Square, Avondale Estates border, strong farmers market culture, excellent dining",
    },
    SandySprings: {
      character:
        "A well-established northern suburb with a strong job market, top schools, and a quieter residential feel. Larger lots and more space than closer-in neighbourhoods.",
      idealFor: "Families relocating from out of state, executives near Perimeter employment corridor, buyers wanting space",
      priceRange: "$350k townhomes to $900k+ single family homes",
      schools: "Fulton County Schools with several top-rated elementary and high schools",
      commute: "Easy access to the Perimeter employment corridor (GA-400 and I-285) and about 30 minutes to downtown",
      highlights: "City Springs performing arts centre, parks, Chattahoochee River access, strong retail",
    },
    GrantPark: {
      character:
        "One of Atlanta's oldest and most characterful neighbourhoods. Historic Craftsman bungalows, a strong neighbourhood association, and a growing food and drink scene.",
      idealFor: "First-time buyers, people who love character homes, younger families, history enthusiasts",
      priceRange: "$300k fixer-uppers to $550k fully renovated bungalows",
      schools: "Within Atlanta Public Schools zone; many families supplement with charter or private options",
      commute: "Close to Downtown and easy I-20 access, roughly 15 minutes from the city centre",
      highlights: "Zoo Atlanta, Grant Park itself, the BeltLine Southside Trail, Oakland Cemetery",
    },
  },

  buyingProcess: {
    overview:
      "Buying a home in Georgia typically takes 30 to 60 days from accepted offer to closing, though the full search process varies by buyer.",
    steps: [
      {
        step: 1,
        name: "Get Pre-Approved",
        description:
          "Before touring homes seriously, a mortgage pre-approval letter is essential. It tells sellers you are a credible buyer and helps define your real budget. Marcus can connect you with trusted Atlanta-area lenders.",
      },
      {
        step: 2,
        name: "Define Your Criteria",
        description:
          "Marcus meets with you to understand your must-haves, budget, timeline, and preferred neighbourhoods. For out-of-state buyers, this is often done via video call.",
      },
      {
        step: 3,
        name: "Tour Properties",
        description:
          "Marcus schedules and accompanies you on all showings. Remote buyers can do virtual walkthroughs via video call with Marcus on-site.",
      },
      {
        step: 4,
        name: "Make an Offer",
        description:
          "Marcus prepares a competitive offer based on comparable sales, market conditions, and your goals. Atlanta is a competitive market and Marcus knows how to write offers that win.",
      },
      {
        step: 5,
        name: "Due Diligence Period",
        description:
          "Georgia provides a due diligence period (typically 10 days) during which you can have inspections done and exit the contract without penalty if needed.",
      },
      {
        step: 6,
        name: "Closing",
        description:
          "Georgia closings are handled by a real estate attorney (required by state law). The attorney manages the title search, closing documents, and fund transfer. Marcus coordinates all parties.",
      },
    ],
    closingCosts:
      "Buyers in Georgia typically pay 2 to 4 percent of the purchase price in closing costs, covering attorney fees, lender fees, title insurance, and prepaid items like homeowners insurance.",
    georgiaSpecific:
      "Georgia requires a licensed real estate attorney to conduct the closing. This is different from many other states. The attorney is selected by the buyer and adds a layer of legal protection to the transaction.",
  },

  faqs: [
    {
      question: "How long has Marcus been in real estate?",
      answer:
        "Marcus has been a licensed Georgia real estate agent for six years, specialising in residential properties across Atlanta and the surrounding suburbs.",
    },
    {
      question: "Does it cost anything to use Marcus as a buyer's agent?",
      answer:
        "In most transactions, the seller pays the buyer's agent commission, so buyer representation costs you nothing out of pocket. Marcus will explain exactly how this works for your specific situation in your first conversation.",
    },
    {
      question: "Can Marcus help me buy a home remotely?",
      answer:
        "Yes. Marcus regularly works with relocating buyers from across the US. He conducts video walkthroughs, communicates via call, text, and email, and can manage the entire process until you arrive for closing. Many out-of-state buyers have successfully closed with Marcus without visiting Atlanta until closing day.",
    },
    {
      question: "What areas does Marcus cover?",
      answer:
        "Marcus focuses on Atlanta intown neighbourhoods and the surrounding suburbs including Buckhead, Midtown, Decatur, Sandy Springs, Grant Park, Inman Park, Virginia-Highland, East Atlanta Village, and Smyrna.",
    },
    {
      question: "How quickly can I schedule a viewing?",
      answer:
        "Marcus can typically arrange viewings within 24 to 48 hours of a request. For active listings, same-day viewings are sometimes possible. You can request a viewing through this chat and Marcus will confirm by phone or email.",
    },
    {
      question: "What is the Atlanta market like right now?",
      answer:
        "Atlanta remains one of the strongest real estate markets in the Southeast. Inventory is competitive, particularly in popular neighbourhoods like Decatur and Grant Park. Buyers who are pre-approved and move quickly have a significant advantage. Marcus can give you a current market briefing specific to your target area.",
    },
    {
      question: "How long does it take to close on a home in Georgia?",
      answer:
        "From accepted offer to closing, the process typically takes 30 to 45 days when financing is involved, or as few as 14 days for cash buyers. Georgia requires a licensed real estate attorney to handle the closing.",
    },
    {
      question: "What is a due diligence period?",
      answer:
        "Georgia contracts include a due diligence period, usually 7 to 14 days, during which you can have inspections completed and withdraw from the contract without losing your earnest money deposit if anything unsatisfactory is found.",
    },
  ],

};

module.exports = knowledge;
