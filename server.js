const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const services = [
  {
    id: 1,
    category: "Rental Services",
    icon: "🚐",
    items: [
      {
        name: "RV Rental",
        phone: "1-800-782-7368",
        description: "Recreational vehicle rentals for your adventures",
      },
      {
        name: "Moving Truck Rental",
        phone: "1-800-668-3729",
        description: "Trucks for all your moving needs",
      },
    ],
  },
  {
    id: 2,
    category: "Home Services",
    icon: "🏠",
    items: [
      {
        name: "Plumber",
        phone: "1-800-758-6273",
        description: "Emergency plumbing repairs & installations",
      },
      {
        name: "HVAC Services",
        phone: "1-800-482-2176",
        description: "Heating & cooling system services",
      },
      {
        name: "Electrician",
        phone: "1-800-353-2769",
        description: "Electrical repairs & installations",
      },
      {
        name: "Garage Door Repair",
        phone: "1-800-427-4337",
        description: "Garage door installation & repair",
      },
      {
        name: "Appliance Repair",
        phone: "1-800-275-8273",
        description: "All major appliance repairs",
      },
      {
        name: "Handyman Services",
        phone: "1-800-326-3926",
        description: "General home repairs & maintenance",
      },
      {
        name: "Roofing Contractor",
        phone: "1-800-766-3376",
        description: "Roofing repairs & replacements",
      },
      {
        name: "Gutter Cleaning",
        phone: "1-800-488-8375",
        description: "Gutter cleaning & maintenance",
      },
      {
        name: "Pest Control",
        phone: "1-800-737-8256",
        description: "Pest extermination services",
      },
      {
        name: "Locksmith",
        phone: "1-800-562-5769",
        description: "Lock repairs & emergency services",
      },
      {
        name: "Lawn Care",
        phone: "1-800-529-6227",
        description: "Lawn maintenance & landscaping",
      },
      {
        name: "Pool Services",
        phone: "1-800-766-5279",
        description: "Pool cleaning & maintenance",
      },
      {
        name: "Carpet Cleaning",
        phone: "1-800-227-7378",
        description: "Professional carpet cleaning",
      },
      {
        name: "Cleaning Services",
        phone: "1-800-253-2767",
        description: "Residential & commercial cleaning",
      },
      {
        name: "Water Damage Restoration",
        phone: "1-800-928-2734",
        description: "Water damage cleanup & restoration",
      },
      {
        name: "Fire Damage Restoration",
        phone: "1-800-347-3364",
        description: "Fire damage repair & restoration",
      },
      {
        name: "Solar Panel Installation",
        phone: "1-800-765-2776",
        description: "Solar panel installation services",
      },
      {
        name: "Window Installation & Repair",
        phone: "1-800-946-6279",
        description: "Window installation & repairs",
      },
      {
        name: "Painting Contractor",
        phone: "1-800-724-6825",
        description: "Interior & exterior painting",
      },
      {
        name: "Flooring Services",
        phone: "1-800-356-7378",
        description: "Flooring installation & repair",
      },
      {
        name: "Remodeling Contractor",
        phone: "1-800-736-3365",
        description: "Home remodeling services",
      },
      {
        name: "Bathroom Remodeling",
        phone: "1-800-228-4769",
        description: "Bathroom renovation experts",
      },
      {
        name: "Concrete Contractor",
        phone: "1-800-266-3285",
        description: "Concrete work & installations",
      },
    ],
  },
  {
    id: 3,
    category: "Utility Providers",
    icon: "⚡",
    items: [
      {
        name: "Gas Provider",
        phone: "1-800-427-7768",
        description: "Natural gas services",
      },
      {
        name: "Water Utility",
        phone: "1-800-928-2751",
        description: "Water supply services",
      },
      {
        name: "Trash Pickup",
        phone: "1-800-872-7449",
        description: "Waste management services",
      },
      {
        name: "Internet Providers",
        phone: "1-800-633-6376",
        description: "High-speed internet services",
      },
      {
        name: "Cable TV Providers",
        phone: "1-800-225-3827",
        description: "Cable television services",
      },
      {
        name: "Mobile Phone Carrier",
        phone: "1-800-662-5453",
        description: "Mobile phone services",
      },
    ],
  },
  {
    id: 4,
    category: "Health & Medical Services",
    icon: "🏥",
    items: [
      {
        name: "Primary Care Physicians",
        phone: "1-800-336-2477",
        description: "General health consultations",
      },
      {
        name: "Urgent Care",
        phone: "1-800-874-2283",
        description: "Immediate medical attention",
      },
      {
        name: "Dental Services",
        phone: "1-800-336-8478",
        description: "Dental care & emergencies",
      },
      {
        name: "Mental Health Services",
        phone: "1-800-636-8237",
        description: "Counseling & therapy",
      },
      {
        name: "Pharmacy Services",
        phone: "1-800-732-6279",
        description: "Prescription services",
      },
      {
        name: "Home Health Care",
        phone: "1-800-466-3328",
        description: "In-home medical care",
      },
      {
        name: "Physical Therapy",
        phone: "1-800-782-3678",
        description: "Rehabilitation services",
      },
      {
        name: "Chiropractic Services",
        phone: "1-800-524-6747",
        description: "Spine & joint care",
      },
    ],
  },
  {
    id: 5,
    category: "Finance & Insurance",
    icon: "💰",
    items: [
      {
        name: "Loan Services",
        phone: "1-800-556-2767",
        description: "Personal & business loans",
      },
      {
        name: "Auto Loan Services",
        phone: "1-800-289-5626",
        description: "Vehicle financing",
      },
      {
        name: "Insurance Companies",
        phone: "1-800-467-8373",
        description: "Various insurance coverage",
      },
      {
        name: "Health Insurance",
        phone: "1-800-423-6734",
        description: "Health insurance plans",
      },
      {
        name: "Home Insurance",
        phone: "1-800-466-3473",
        description: "Homeowners insurance",
      },
      {
        name: "Auto Insurance",
        phone: "1-800-268-4537",
        description: "Vehicle insurance coverage",
      },
      {
        name: "Life Insurance",
        phone: "1-800-543-3762",
        description: "Life insurance policies",
      },
    ],
  },
];

app.get("/api/services", (req, res) => {
  res.json(services);
});

app.get("/api/services/:category", (req, res) => {
  const category = req.params.category.toLowerCase();
  const service = services.find(
    (s) => s.category.toLowerCase().replace(/\s+/g, "-") === category,
  );
  if (service) {
    res.json(service);
  } else {
    res.status(404).json({ error: "Category not found" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
