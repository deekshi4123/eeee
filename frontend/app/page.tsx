"use client";
import { useState } from 'react';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const startScrape = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/product/scrape');
      const result = await response.json();
      setProducts(result.products || []);
    } catch (error) {
      alert("Error: Is the backend server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <h1 className="text-6xl font-black text-[#1e293b] tracking-tight mb-4">
            ON DEMAND<span className="text-blue-600">SCRAPING</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-md mb-8">
            Automated background scraping.
          </p>
          
          <button 
            onClick={startScrape} 
            disabled={loading}
            className="relative group overflow-hidden bg-slate-900 text-white px-12 py-4 rounded-2xl font-bold transition-all hover:bg-black disabled:bg-slate-300"
          >
            <span className={loading ? 'opacity-0' : 'opacity-100'}>🚀CLICK HERE TO SCRAPE</span>
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm">Running Background Scraper...</span>
              </div>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-5 shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col">
              <div className="aspect-[4/5] bg-slate-50 rounded-[1.5rem] mb-5 overflow-hidden flex items-center justify-center p-4">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.title} className="max-h-full object-contain" />
                ) : (
                  <div className="text-slate-300 italic text-sm">No Image</div>
                )}
              </div>
              <h2 className="font-bold text-slate-800 text-sm line-clamp-2 h-10 mb-4">{p.title}</h2>
              <div className="mt-auto flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Price</span>
                  <span className="text-blue-600 font-black text-2xl tracking-tighter">{p.price}</span>
                </div>
                <div className="bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full">
                  WOB
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}