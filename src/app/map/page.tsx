"use client";
export const dynamic = 'force-dynamic';
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";

const OFFICERS = [
  { name: "Rahim Uddin - Agent Point 101", area: "Mirpur, Dhaka", lat: 23.8103, lng: 90.4125, status: "Online", last: "2 min ago" },
  { name: "Karim Sheikh - Agent Point 102", area: "Uttara, Dhaka", lat: 23.8759, lng: 90.3795, status: "Online", last: "5 min ago" },
  { name: "Nasrin Akter - Agent Point 103", area: "Chattogram", lat: 22.3569, lng: 91.7832, status: "Offline", last: "1 hr ago" },
  { name: "Faruk Ahmed - Agent Point 104", area: "Sylhet", lat: 24.8949, lng: 91.8687, status: "Online", last: "Just now" },
];

export default function LiveMap() {
  const { lang } = useLang()
  const [selected, setSelected] = useState(OFFICERS[0]);
  // OpenStreetMap iframe - Light, will run on Field Officer's low-end phone too
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=88.0,20.5,92.8,26.5&layer=map&marker=${selected.lat},${selected.lng}`;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-xl font-bold">Live Map - Field Officers</h1>
        <p className="text-sm text-gray-500">{lang === 'EN' ? 'Company Admin will only see their own Team\'s Location. According to Top-Down Hierarchy.' : 'Company Admin শুধু তার নিজের Team এর Location দেখবে। Top-Down Hierarchy অনুযায়ী।'}</p>

        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="bg-white rounded-2xl shadow p-3 space-y-2">
            {OFFICERS.map((o) => (
              <button
                key={o.name}
                onClick={() => setSelected(o)}
                className={`w-full text-left border rounded-xl p-3 ${selected.name === o.name ? "border-black bg-gray-50" : ""}`}
              >
                <p className="font-semibold text-sm">{o.name}</p>
                <p className="text-xs text-gray-500">{o.area} • {o.last}</p>
                <span className={`text- px-2 py-0.5 rounded-full ${o.status === "Online" ? "bg-green-100 text-green-700" : "bg-gray-200"}`}>{o.status}</span>
              </button>
            ))}
          </div>

          <div className="md:col-span-2 bg-white rounded-2xl shadow overflow-hidden">
            <div className="p-3 border-b flex justify-between">
              <p className="font-semibold text-sm">{selected.name}</p>
              <p className="text-xs text-gray-500">{selected.area}</p>
            </div>
            <iframe
              title="Live Map"
              src={mapUrl}
              className="w-full h- border-0"
              loading="lazy"
            />
            <p className="text- text-gray-400 p-2">{lang === 'EN' ? 'Map: OpenStreetMap • Demo Location - In real App, Live Location will come from GPS' : 'Map: OpenStreetMap • Demo Location - আসল App এ GPS থেকে Live Location আসবে'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}