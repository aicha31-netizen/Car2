window.APP_DATA = {
  wilayas: [
    "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Bejaia", "Biskra", "Bechar", "Blida", "Bouira",
    "Tamanrasset", "Tebessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Setif", "Saida",
    "Skikda", "Sidi Bel Abbes", "Annaba", "Guelma", "Constantine", "Medea", "Mostaganem", "M'Sila", "Mascara",
    "Ouargla", "Oran", "El Bayadh", "Illizi", "Bordj Bou Arreridj", "Boumerdes", "El Tarf", "Tindouf", "Tissemsilt",
    "El Oued", "Khenchela", "Souk Ahras", "Tipaza", "Mila", "Ain Defla", "Naama", "Ain Temouchent", "Ghardaia",
    "Relizane", "Timimoun", "Bordj Badji Mokhtar", "Ouled Djellal", "Beni Abbes", "In Salah", "In Guezzam",
    "Touggourt", "Djanet", "El M'Ghair", "El Meniaa"
  ],
  agencies: [
    {
      id: "ag-alger-1",
      name: "AutoRent DZ",
      wilaya: "Alger",
      description: "Premium city cars and airport transfer fleet in Algiers.",
      phone: "+213 21 000 111",
      email: "contact@autorentdz.dz",
      advantages: ["insurance", "delivery", "airport", "economy"],
      services: ["24/7 customer support", "Airport pickup", "Daily and weekly plans"],
      conditions: ["Valid driver's license", "National ID or passport", "Security deposit required"],
      cars: [
        { id: "c1", name: "Renault Clio 4", seats: 5, transmission: "Manual", available: true, pricePerDay: 6500, insurancePrice: 1800, image: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80" },
        { id: "c2", name: "Peugeot 208", seats: 5, transmission: "Automatic", available: true, pricePerDay: 7800, insurancePrice: 2200, image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-alger-2",
      name: "BlueLine Mobility",
      wilaya: "Alger",
      description: "Modern fleet with insurance-ready replacement support.",
      phone: "+213 21 000 222",
      email: "hello@bluelinemobility.dz",
      advantages: ["insurance", "luxury", "business"],
      services: ["Corporate plans", "Full insurance packs", "Priority replacement car"],
      conditions: ["Minimum age 23", "Valid payment card", "Signed rental agreement"],
      cars: [
        { id: "c4", name: "Volkswagen Golf 8", seats: 5, transmission: "Automatic", available: true, pricePerDay: 9800, insurancePrice: 2900, image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80" },
        { id: "c5", name: "Kia Sportage", seats: 5, transmission: "Automatic", available: true, pricePerDay: 12500, insurancePrice: 3600, image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-alger-3",
      name: "Capital Ride",
      wilaya: "Alger",
      description: "Affordable city mobility with fast downtown delivery.",
      phone: "+213 21 000 223",
      email: "booking@capitalride.dz",
      advantages: ["price", "delivery", "economy"],
      services: ["Doorstep delivery", "Economy cars", "Flexible return points"],
      conditions: ["License older than 1 year", "Fuel policy applies"],
      cars: [
        { id: "c12", name: "Hyundai i20", seats: 5, transmission: "Manual", available: true, pricePerDay: 6200, insurancePrice: 1700, image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-alger-4",
      name: "Elite Auto Club",
      wilaya: "Alger",
      description: "Luxury rental solutions for business and VIP clients.",
      phone: "+213 21 000 224",
      email: "vip@eliteautoclub.dz",
      advantages: ["luxury", "chauffeur", "insurance"],
      services: ["Premium sedans", "Private chauffeur", "Concierge support"],
      conditions: ["Advance booking required", "Premium deposit required"],
      cars: [
        { id: "c13", name: "Mercedes C-Class", seats: 5, transmission: "Automatic", available: true, pricePerDay: 18000, insurancePrice: 4200, image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=80", chauffeur: true }
      ]
    },
    {
      id: "ag-alger-5",
      name: "Harbor Drive",
      wilaya: "Alger",
      description: "Quick bookings near port and airport terminals.",
      phone: "+213 21 000 225",
      email: "info@harbordrive.dz",
      advantages: ["airport", "delivery", "price"],
      services: ["Airport desk", "Free cancellation under 24h", "Short-term rentals"],
      conditions: ["Return with same fuel level", "Late fee after grace period"],
      cars: [
        { id: "c14", name: "Seat Arona", seats: 5, transmission: "Automatic", available: true, pricePerDay: 8600, insurancePrice: 2300, image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-oran-1",
      name: "Oran Fast Cars",
      wilaya: "Oran",
      description: "Fast booking and coastal city pickup points.",
      phone: "+213 41 000 333",
      email: "support@oranfastcars.dz",
      advantages: ["delivery", "price", "economy"],
      services: ["City pickup points", "Budget-friendly plans", "Fast confirmation"],
      conditions: ["Driver must be 21+", "Official ID required"],
      cars: [
        { id: "c6", name: "Seat Ibiza", seats: 5, transmission: "Manual", available: true, pricePerDay: 6800, insurancePrice: 1900, image: "https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-oran-2",
      name: "West Coast Mobility",
      wilaya: "Oran",
      description: "Coastal rentals with strong insurance coverage.",
      phone: "+213 41 000 334",
      email: "hello@westcoastmobility.dz",
      advantages: ["insurance", "delivery"],
      services: ["Accident replacement support", "Home delivery", "Monthly plans"],
      conditions: ["Insurance terms must be accepted", "Late return penalties apply"],
      cars: [
        { id: "c15", name: "Dacia Duster", seats: 5, transmission: "Manual", available: true, pricePerDay: 9300, insurancePrice: 2500, image: "https://images.unsplash.com/photo-1614026480204-8431441f3e6e?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-oran-3",
      name: "Oran Business Drive",
      wilaya: "Oran",
      description: "Business-class cars for professional travel.",
      phone: "+213 41 000 335",
      email: "business@orandrive.dz",
      advantages: ["business", "luxury"],
      services: ["Business invoices", "Long-distance plans", "Priority support"],
      conditions: ["Business ID for enterprise plans", "Card pre-authorization required"],
      cars: [
        { id: "c16", name: "Skoda Superb", seats: 5, transmission: "Automatic", available: true, pricePerDay: 14200, insurancePrice: 3600, image: "https://images.unsplash.com/photo-1549925862-9907ea261e76?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-oran-4",
      name: "Nour Rent",
      wilaya: "Oran",
      description: "Reliable daily rentals with transparent pricing.",
      phone: "+213 41 000 336",
      email: "contact@nourrent.dz",
      advantages: ["price", "economy"],
      services: ["No hidden fees", "Daily packages", "Weekend deals"],
      conditions: ["Payment before pickup", "Standard mileage limit applies"],
      cars: [
        { id: "c17", name: "Renault Symbol", seats: 5, transmission: "Manual", available: true, pricePerDay: 5900, insurancePrice: 1600, image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-oran-5",
      name: "Mediterranean Auto",
      wilaya: "Oran",
      description: "Premium and SUV rentals across western Algeria.",
      phone: "+213 41 000 337",
      email: "team@medautodz.dz",
      advantages: ["luxury", "insurance", "delivery"],
      services: ["SUV fleet", "Hotel delivery", "Premium protection plans"],
      conditions: ["Additional driver declaration required"],
      cars: [
        { id: "c18", name: "Hyundai Tucson", seats: 5, transmission: "Automatic", available: true, pricePerDay: 13200, insurancePrice: 3400, image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-constantine-1",
      name: "Bridge Car Rental",
      wilaya: "Constantine",
      description: "Trusted local agency for family and business rentals.",
      phone: "+213 31 000 444",
      email: "contact@bridgecar.dz",
      advantages: ["insurance", "family"],
      services: ["Family car packages", "Child seat options", "24/7 hotline"],
      conditions: ["Driver documents mandatory", "Inspection at return"],
      cars: [
        { id: "c8", name: "Toyota Yaris", seats: 5, transmission: "Automatic", available: true, pricePerDay: 8200, insurancePrice: 2100, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-constantine-2",
      name: "EastLine Rentals",
      wilaya: "Constantine",
      description: "Comfort-focused rentals for city and intercity trips.",
      phone: "+213 31 000 445",
      email: "booking@eastline.dz",
      advantages: ["delivery", "price", "insurance"],
      services: ["Intercity authorization", "Hotel pickup", "Extended insurance"],
      conditions: ["Deposit varies by vehicle category"],
      cars: [
        { id: "c19", name: "Skoda Octavia", seats: 5, transmission: "Automatic", available: true, pricePerDay: 9900, insurancePrice: 2800, image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-annaba-1",
      name: "Annaba Rent Pro",
      wilaya: "Annaba",
      description: "Affordable compact cars and long-stay discounts.",
      phone: "+213 38 000 555",
      email: "booking@annabarentpro.dz",
      advantages: ["price", "economy"],
      services: ["Long-stay offers", "Compact fleet", "Quick pickup"],
      conditions: ["Minimum rental period 1 day"],
      cars: [
        { id: "c10", name: "Fiat 500", seats: 4, transmission: "Automatic", available: true, pricePerDay: 7300, insurancePrice: 2000, image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80" }
      ]
    },
    {
      id: "ag-annaba-2",
      name: "Annaba Premium Wheels",
      wilaya: "Annaba",
      description: "Balanced fleet with delivery and protection options.",
      phone: "+213 38 000 556",
      email: "premium@annabawheels.dz",
      advantages: ["insurance", "delivery", "luxury"],
      services: ["Home delivery", "Premium hatchbacks", "Damage waiver plans"],
      conditions: ["Advance booking recommended during weekends"],
      cars: [
        { id: "c20", name: "Renault Megane", seats: 5, transmission: "Manual", available: true, pricePerDay: 8000, insurancePrice: 2100, image: "https://images.unsplash.com/photo-1584345604320-7d5028bd5f98?auto=format&fit=crop&w=900&q=80" }
      ]
    }
  ],
  insurancePartners: ["SAA", "CAAT", "Alliance Assurance", "AXA Algeria"],
  owner: {
    name: "Quickly Rent Owner Office",
    email: "locationcontact00@gmail.com",
    phone: "0558307158"
  }
};
