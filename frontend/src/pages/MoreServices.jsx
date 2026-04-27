import React from "react";
import HomeCleaning from "../components/homeServices/HomeCleaning";
import HomeInstallationServices from "../components/homeServices/HomeInstallationServices";
import Plumber from "../components/homeServices/Plumber";
import AcServices from "../components/homeServices/AcServices";
import ElectricianServices from "../components/homeServices/ElectricianServices";
import Men from "../components/menServices/Men";
import Women from "../components/womenServices/Women";
import {
  LayoutGrid,
  Sparkles,
  Wind,
  Wrench,
  Zap,
  Scissors,
  Hammer,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

const CATEGORY_TABS = [
  { label: "All", Icon: LayoutGrid },
  { label: "Cleaning", Icon: Sparkles },
  { label: "AC", Icon: Wind },
  { label: "Plumbing", Icon: Wrench },
  { label: "Electrical", Icon: Zap },
  { label: "Salon", Icon: Scissors },
  { label: "Installation", Icon: Hammer },
];

const SERVICES = [
  {
    category: "Cleaning",
    keywords: ["cleaning", "home cleaning", "maid", "house cleaning"],
    component: <HomeCleaning />,
  },
  {
    category: "Installation",
    keywords: ["installation", "tv install", "fan install"],
    component: <HomeInstallationServices />,
  },
  {
    category: "Plumbing",
    keywords: ["plumbing", "plumber", "pipe", "water leak", "tap", "bathroom", "toilet"],
    component: <Plumber />,
  },
  {
    category: "AC",
    keywords: ["ac", "air conditioner", "cooling"],
    component: <AcServices />,
  },
  {
    category: "Electrical",
    keywords: ["electrician", "wiring", "switch", "light"],
    component: <ElectricianServices />,
  },
  {
    category: "Salon",
    keywords: ["salon", "hair", "men salon"],
    component: <Men />,
  },
  {
    category: "Salon",
    keywords: ["salon", "beauty", "women salon"],
    component: <Women />,
  },
];

const MoreServices = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const categoryFromURL = searchParams.get("category");
  const searchQuery = searchParams.get("search")?.toLowerCase().trim() || "";

  const [activeTab, setActiveTab] = React.useState(
    categoryFromURL || "All"
  );

  console.log("SearchQuery:", searchQuery);


  // React.useEffect(() => {
  //   if (categoryFromURL) {
  //     setActiveTab(categoryFromURL);
  //   }
  // }, [categoryFromURL]);

  // React.useEffect(() => {
  //   if (searchQuery) {
  //     setActiveTab("All");
  //   }
  // }, [searchQuery]);

  return (
    <div className="min-h-screen bg-[#0D1117] pb-12">
      {/* Header */}
      <div className="bg-[#0D1117] border-b border-white/5 px-4 sm:px-6 md:px-8 pt-7 pb-5">
        <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1">
          Browse
        </p>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">
          All Services
        </h2>
        <p className="text-white/35 text-sm mt-0.5">
          Explore and book the service you need
        </p>

        {/* Category Tabs */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORY_TABS.map(({ label, Icon }) => (
            <button
              key={label}
              onClick={() => {
                setActiveTab(label);
                navigate("/services"); // search param hata dega
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 shrink-0
                ${activeTab === label
                  ? "bg-[#FF6B00] text-white shadow-md shadow-orange-900/30"
                  : "bg-white/5 border border-white/8 text-white/40 hover:border-[#FF6B00]/30 hover:text-[#FF6B00]"
                }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="divide-y divide-white/5">
        {SERVICES.filter((service) => {
          const matchesCategory =
            activeTab === "All" || service.category === activeTab;

          const matchesSearch =
            !searchQuery ||
            service.keywords.some((keyword) =>
              keyword.toLowerCase().includes(searchQuery)
            );

          return matchesCategory && matchesSearch;
        }).map((service, index) => (
          <div key={index}>{service.component}</div>
        ))}
      </div>
    </div>
  );
};

export default MoreServices;