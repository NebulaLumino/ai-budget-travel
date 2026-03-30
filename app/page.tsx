"use client";
import { useState } from "react";

export default function BudgetTravelPage() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [flexibility, setFlexibility] = useState("");
  const [budget, setBudget] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a budget travel expert. Generate a comprehensive budget travel strategy for:

- From: ${origin}
- To: ${destination}
- Departure Date (approx): ${departDate}
- Return Date (approx): ${returnDate}
- Date Flexibility: ${flexibility}
- Budget Level: ${budget}

Provide a detailed guide covering:
1. Best Booking Windows — When to book flights and accommodation for maximum savings
2. Flight Search Strategy — Best days to fly, best times to search, which search engines/engines to use
3. Budget Airlines & Routes — Which carriers serve this route cheaply, baggage tips
4. Accommodation Strategy — Budget hostels, couchsurfing, house-sitting, Airbnb under $50/night
5. Daily Budget Breakdown — Estimated costs for food, transport, activities in ${destination}
6. Cost-Saving Hacks — Travel cards, SIM vs eSIM, free walking tours, student/youth discounts
7. Itinerary Optimization — How to see the most while spending the least
8. Money Trail — Currency exchange tips, ATM fees, credit cards with no foreign fees

Format as clear markdown with headers, bullet points, and cost estimates in USD.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(60, 70%, 55%)" }}>
            Budget Travel Optimizer
          </h1>
          <p className="text-gray-400">Get cost-saving strategies, flight hacks, and daily budget estimates for your destination</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Origin City / Country</label>
              <input value={origin} onChange={e => setOrigin(e.target.value)} required placeholder="e.g. New York" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination Country / City</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Portugal" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Departure Date (approx)</label>
              <input type="date" value={departDate} onChange={e => setDepartDate(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Return Date (approx)</label>
              <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Date Flexibility</label>
              <select value={flexibility} onChange={e => setFlexibility(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition">
                <option value="">Select flexibility</option>
                <option value="Exact dates only">Exact dates only</option>
                <option value="+/- 3 days">+/- 3 days</option>
                <option value="+/- 1 week">+/- 1 week</option>
                <option value="+/- 2 weeks">+/- 2 weeks</option>
                <option value="Flexible / Any month">Flexible / Any month</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Budget Level (per person)</label>
              <select value={budget} onChange={e => setBudget(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition">
                <option value="">Select budget</option>
                <option value="Shoestring (< $50/day)">Shoestring (&lt; $50/day)</option>
                <option value="Budget ($50-$100/day)">Budget ($50-$100/day)</option>
                <option value="Mid-range ($100-$200/day)">Mid-range ($100-$200/day)</option>
                <option value="Comfortable ($200-$400/day)">Comfortable ($200-$400/day)</option>
                <option value="Luxury (>$400/day)">Luxury (&gt;$400/day)</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(60, 70%, 55%)" }}>
            {loading ? "Finding Best Deals..." : "Generate Budget Strategy"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(60, 70%, 55%)" }}>Your Budget Travel Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
