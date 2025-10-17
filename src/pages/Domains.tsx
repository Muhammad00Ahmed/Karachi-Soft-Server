// import { useState, useEffect } from "react";
// import { Search, CheckCircle, XCircle, ShoppingCart, Loader, Globe } from "lucide-react";

// interface DomainsProps {
//   onNavigate: (page: string) => void;
//   initialQuery?: string;
//   onAddToCart: (domain: string, price: number) => void;
// }

// interface DomainResult {
//   name: string;
//   extension: string;
//   available: boolean;
//   price: number;
//   isPremium: boolean;
// }

// export default function Domains({
//   onNavigate,
//   initialQuery = "",
//   onAddToCart,
// }: DomainsProps) {
//   const [searchQuery, setSearchQuery] = useState(initialQuery);
//   const [results, setResults] = useState<DomainResult[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [searched, setSearched] = useState(false);

//   const extensions = [
//     { ext: ".com", price: 9.99 },
//     { ext: ".pk", price: 12.99 },
//     { ext: ".net", price: 11.99 },
//     { ext: ".org", price: 10.99 },
//     { ext: ".io", price: 39.99 },
//     { ext: ".co", price: 19.99 },
//   ];

//   useEffect(() => {
//     if (initialQuery) performSearch(initialQuery);
//   }, [initialQuery]);

//   const performSearch = async (query: string) => {
//     if (!query.trim()) return;
//     setLoading(true);
//     setSearched(true);
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     const cleanQuery = query.toLowerCase().replace(/[^a-z0-9-]/g, "");
//     const mockResults: DomainResult[] = extensions.map(({ ext, price }) => ({
//       name: cleanQuery + ext,
//       extension: ext,
//       available: Math.random() > 0.3,
//       price,
//       isPremium: Math.random() > 0.8,
//     }));
//     setResults(mockResults);
//     setLoading(false);
//   };

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     performSearch(searchQuery);
//   };

//   const handleAddToCart = (domain: DomainResult) => {
//     onAddToCart(domain.name, domain.price);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-white to-[#E8FFFA]">
//       {/* HEADER */}
//       <header className="bg-gradient-to-br from-[#00BFA6] to-[#009688] text-white py-20 relative overflow-hidden">
//         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
//         <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
//           <div className="flex justify-center mb-6">
//             <div className="bg-white/20 rounded-full p-3">
//               <Globe className="w-10 h-10 text-white" />
//             </div>
//           </div>
//           <h1 className="text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
//             Find Your Perfect Domain with <span className="text-yellow-200">KarachiSoft</span>
//           </h1>
//           <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
//             Secure your online presence with a name that stands out. Fast, simple, and affordable.
//           </p>

//           <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
//             <div className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl p-3 shadow-lg border border-teal-100 hover:shadow-2xl transition-all">
//               <div className="flex-1 flex items-center px-4">
//                 <Search className="w-5 h-5 text-gray-400 mr-3" />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search your dream domain..."
//                   className="flex-1 outline-none text-gray-900 text-lg"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50"
//               >
//                 {loading ? "Searching..." : "Search Domain"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </header>

//       {/* RESULTS */}
//       <section className="max-w-5xl mx-auto px-4 py-16">
//         {loading && (
//           <div className="flex flex-col items-center py-20">
//             <Loader className="w-12 h-12 text-[#00BFA6] animate-spin mb-4" />
//             <p className="text-gray-600 text-lg">Searching across domain networks...</p>
//           </div>
//         )}

//         {!loading && searched && results.length > 0 && (
//           <div className="space-y-10">
//             <div>
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">Search Results</h2>
//               <p className="text-gray-600">
//                 Found {results.filter((r) => r.available).length} available domains
//               </p>
//             </div>

//             <div className="space-y-4">
//               {results.map((domain, i) => (
//                 <div
//                   key={i}
//                   className={`bg-white rounded-2xl p-6 shadow-md border transition-all ${
//                     domain.available
//                       ? "border-teal-200 hover:border-[#00BFA6] hover:shadow-xl"
//                       : "border-gray-200 opacity-70"
//                   }`}
//                 >
//                   <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                     <div className="flex-1">
//                       <div className="flex items-center gap-3 mb-2">
//                         {domain.available ? (
//                           <CheckCircle className="w-6 h-6 text-[#00BFA6]" />
//                         ) : (
//                           <XCircle className="w-6 h-6 text-red-500" />
//                         )}
//                         <h3 className="text-xl font-bold text-gray-900">{domain.name}</h3>
//                         {domain.isPremium && domain.available && (
//                           <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
//                             Premium
//                           </span>
//                         )}
//                       </div>
//                       <p className="text-gray-600 ml-9">
//                         {domain.available
//                           ? "Available now! Register instantly."
//                           : "Sorry, this domain is already taken."}
//                       </p>
//                     </div>
//                     <div className="flex items-center gap-4">
//                       <div className="text-right">
//                         <p className="text-2xl font-bold text-gray-900">${domain.price}</p>
//                         <p className="text-sm text-gray-500">/year</p>
//                       </div>
//                       {domain.available && (
//                         <button
//                           onClick={() => handleAddToCart(domain)}
//                           className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
//                         >
//                           <ShoppingCart className="w-5 h-5" />
//                           Add
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {!loading && searched && results.length === 0 && (
//           <div className="text-center py-20 text-gray-600">
//             <p className="text-lg">No results found. Try another search!</p>
//           </div>
//         )}

//         {!loading && !searched && (
//           <div className="text-center py-20 text-gray-600">
//             <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//             <p className="text-lg">Start by searching your dream domain above.</p>
//           </div>
//         )}
//       </section>

//       {/* WHY CHOOSE */}
//       <section className="bg-gradient-to-b from-[#F9FFFD] to-white border-t border-gray-100 py-20">
//         <div className="max-w-5xl mx-auto text-center px-4">
//           <h2 className="text-3xl font-bold text-gray-900 mb-10">
//             Why Choose <span className="text-[#00BFA6]">KarachiSoft</span>?
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {[
//               {
//                 title: "Free Privacy Protection",
//                 desc: "Keep your identity safe with complimentary WHOIS privacy for every domain.",
//               },
//               {
//                 title: "Easy Management Dashboard",
//                 desc: "Control all your domains in one clean, intuitive interface.",
//               },
//               {
//                 title: "24/7 Expert Support",
//                 desc: "Our global support team is available around the clock, every day.",
//               },
//             ].map((item, idx) => (
//               <div
//                 key={idx}
//                 className="bg-white rounded-2xl p-8 shadow-sm border border-teal-100 hover:shadow-lg hover:border-[#00BFA6] transition-all"
//               >
//                 <h4 className="font-semibold text-gray-900 mb-3 text-lg">
//                   {item.title}
//                 </h4>
//                 <p className="text-gray-600 text-sm">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA SECTION */}
//       <section className="bg-gradient-to-r from-[#00BFA6] to-[#009688] py-16 text-white text-center">
//         <h2 className="text-3xl font-bold mb-4">Ready to Register Your Domain?</h2>
//         <p className="text-white/90 mb-8">
//           Secure your name today and build your digital brand with confidence.
//         </p>
//         <button
//           onClick={() => onNavigate("cart")}
//           className="bg-white text-[#009688] px-10 py-4 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
//         >
//           Go to Cart →
//         </button>
//       </section>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import {
  Search,
  CheckCircle,
  XCircle,
  ShoppingCart,
  Loader,
  Globe,
} from "lucide-react";

interface DomainsProps {
  onNavigate: (page: string) => void;
  initialQuery?: string;
  onAddToCart: (domain: string, price: number) => void;
}

interface DomainResult {
  name: string;
  extension: string;
  available: boolean;
  price: number;
  isPremium: boolean;
}

export default function Domains({
  onNavigate,
  initialQuery = "",
  onAddToCart,
}: DomainsProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [results, setResults] = useState<DomainResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const extensions = [
    { ext: ".com", price: 9.99 },
    { ext: ".pk", price: 12.99 },
    { ext: ".net", price: 11.99 },
    { ext: ".org", price: 10.99 },
    { ext: ".io", price: 39.99 },
    { ext: ".co", price: 19.99 },
  ];

  useEffect(() => {
    if (initialQuery) performSearch(initialQuery);
  }, [initialQuery]);

  const performSearch = async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);

    const cleanQuery = query.toLowerCase().replace(/[^a-z0-9-]/g, "");
    const searchResults: DomainResult[] = [];

    for (const { ext, price } of extensions) {
      const fullDomain = `${cleanQuery}${ext}`;
      try {
        const res = await fetch("http://localhost:5000/api/check-domain", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ domain: fullDomain }),
        });

        const result = await res.json();
        console.log("OnlineNIC Response:", result);

        const responseText = JSON.stringify(result.data).toLowerCase();
        const available =
          responseText.includes("available") ||
          responseText.includes('"avail":1');

        searchResults.push({
          name: fullDomain,
          extension: ext,
          available,
          price,
          isPremium: responseText.includes("premium"),
        });
      } catch (err) {
        console.error("Error checking domain:", err);
        searchResults.push({
          name: fullDomain,
          extension: ext,
          available: false,
          price,
          isPremium: false,
        });
      }
    }

    setResults(searchResults);
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(searchQuery);
  };

  const handleAddToCart = (domain: DomainResult) => {
    onAddToCart(domain.name, domain.price);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#E8FFFA]">
      {/* HEADER */}
      <header className="bg-gradient-to-br from-[#00BFA6] to-[#009688] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 rounded-full p-4">
              <Globe className="w-14 h-14 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
            Find Your Perfect Domain with{" "}
            <span className="text-yellow-200">KarachiSoft</span>
          </h1>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Secure your online presence with a name that stands out. Fast,
            simple, and affordable.
          </p>

          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl p-3 shadow-lg border border-teal-100 hover:shadow-2xl transition-all">
              <div className="flex-1 flex items-center px-4">
                <Search className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search your dream domain..."
                  className="flex-1 outline-none text-gray-900 text-lg"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50"
              >
                {loading ? "Searching..." : "Search Domain"}
              </button>
            </div>
          </form>
        </div>
      </header>

      {/* RESULTS */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        {loading && (
          <div className="flex flex-col items-center py-20">
            <Loader className="w-12 h-12 text-[#00BFA6] animate-spin mb-4" />
            <p className="text-gray-600 text-lg">
              Searching across domain networks...
            </p>
          </div>
        )}

        {!loading && searched && results.length > 0 && (
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Search Results
              </h2>
              <p className="text-gray-600">
                Found {results.filter((r) => r.available).length} available
                domains
              </p>
            </div>

            <div className="space-y-4">
              {results.map((domain, i) => (
                <div
                  key={i}
                  className={`bg-white rounded-2xl p-6 shadow-md border transition-all ${
                    domain.available
                      ? "border-teal-200 hover:border-[#00BFA6] hover:shadow-xl"
                      : "border-gray-200 opacity-70"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {domain.available ? (
                          <CheckCircle className="w-6 h-6 text-[#00BFA6]" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-500" />
                        )}
                        <h3 className="text-xl font-bold text-gray-900">
                          {domain.name}
                        </h3>
                        {domain.isPremium && domain.available && (
                          <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
                            Premium
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 ml-9">
                        {domain.available
                          ? "Available now! Register instantly."
                          : "Sorry, this domain is already taken."}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">
                          ${domain.price}
                        </p>
                        <p className="text-sm text-gray-500">/year</p>
                      </div>
                      {domain.available && (
                        <button
                          onClick={() => handleAddToCart(domain)}
                          className="bg-gradient-to-r from-[#00BFA6] to-[#009688] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
                        >
                          <ShoppingCart className="w-5 h-5" />
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
