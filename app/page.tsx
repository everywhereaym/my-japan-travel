"use client";

import React, { useState, useEffect } from 'react';
import { Plane, Calendar, MapPin, Plus, X, Trash2 } from 'lucide-react';

export default function JapanTravelApp() {
  // 1. Initialize state with an empty array
  const [trips, setTrips] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // 2. LOAD data from LocalStorage when the app starts
  useEffect(() => {
    const savedTrips = localStorage.getItem('my-japan-trips');
    if (savedTrips) {
      setTrips(JSON.parse(savedTrips));
    }
    setIsLoaded(true);
  }, []);

  // 3. SAVE data to LocalStorage whenever 'trips' changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('my-japan-trips', JSON.stringify(trips));
    }
  }, [trips, isLoaded]);

  const addTrip = (e: React.FormEvent) => {
    e.preventDefault();
    const trip = {
      id: Date.now(),
      title: newTitle || "新旅程",
      location: newLocation || "日本",
      date: new Date().toISOString().split('T')[0],
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800"
    };
    setTrips([...trips, trip]);
    setIsModalOpen(false);
    setNewTitle("");
    setNewLocation("");
  };

  const deleteTrip = (id: number) => {
    const confirmed = window.confirm("確定要刪除這趟旅程嗎？");
    if (confirmed) {
      setTrips(trips.filter(t => t.id !== id));
    }
  };

  if (!isLoaded) return null; // Prevents "flicker" on reload

  return (
    <div className="min-h-screen bg-[#FDFCFB] p-8 text-[#2D3436]">
      <header className="max-w-6xl mx-auto mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">日本冒險</h1>
          <div className="h-1 w-20 bg-[#BC002D]"></div>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#BC002D] text-white px-8 py-3 rounded-full shadow-lg transition-all flex items-center gap-2"
        >
          <Plus size={20} /> 規劃新行程
        </button>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {trips.length === 0 && (
          <div className="col-span-full text-center py-20 border-2 border-dashed border-gray-200 rounded-3xl">
            <p className="text-gray-400">目前沒有行程，點擊右上角開始規劃！</p>
          </div>
        )}
        {trips.map((trip) => (
          <div key={trip.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 relative">
            <button 
              onClick={() => deleteTrip(trip.id)}
              className="absolute top-4 right-4 z-10 bg-white/90 p-2 rounded-full text-gray-400 hover:text-red-600 transition"
            >
              <Trash2 size={18} />
            </button>
            <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${trip.image})` }} />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">{trip.title}</h3>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin size={16} className="text-[#BC002D]" /> {trip.location}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2rem] p-10 w-full max-w-md relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-black">
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-8">開始你的日本計畫</h2>
            <form onSubmit={addTrip} className="space-y-6">
              <input required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} type="text" className="w-full bg-gray-50 rounded-xl p-4 outline-none" placeholder="旅程名稱" />
              <input required value={newLocation} onChange={(e) => setNewLocation(e.target.value)} type="text" className="w-full bg-gray-50 rounded-xl p-4 outline-none" placeholder="目的地" />
              <button type="submit" className="w-full bg-[#BC002D] text-white py-4 rounded-xl font-bold">確認新增</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
