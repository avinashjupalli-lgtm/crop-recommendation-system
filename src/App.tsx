import React, { useState, useMemo } from 'react';
import { Droplets, Cloud, Calendar, Sprout } from 'lucide-react';
import { crops, type CropType } from './data/crops';

function App() {
  const [season, setSeason] = useState<string>('');
  const [rainfall, setRainfall] = useState<'low' | 'medium' | 'high'>('medium');
  const [waterResources, setWaterResources] = useState<'low' | 'medium' | 'high'>('medium');
  const [soilType, setSoilType] = useState<string>('');

  const recommendedCrops = useMemo(() => {
    if (!season) return [];
    
    return crops.filter(crop => {
      const seasonMatch = crop.season === season || crop.season === 'year-round';
      const rainfallMatch = crop.rainfall === rainfall;
      const waterMatch = crop.waterRequirement === waterResources;
      const soilMatch = !soilType || crop.soilTypes.includes(soilType);
      
      return seasonMatch && (rainfallMatch || waterMatch) && soilMatch;
    });
  }, [season, rainfall, waterResources, soilType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Indian Crop Recommendation</h1>
          <p className="text-gray-600">Find the perfect crops based on your agricultural conditions</p>
        </header>

        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <Calendar className="w-5 h-5 text-green-600" />
                Season
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Select Season</option>
                <option value="kharif">Kharif (Monsoon)</option>
                <option value="rabi">Rabi (Winter)</option>
                <option value="year-round">Year Round</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <Cloud className="w-5 h-5 text-green-600" />
                Rainfall Level
              </label>
              <select
                value={rainfall}
                onChange={(e) => setRainfall(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <Droplets className="w-5 h-5 text-green-600" />
                Water Resources
              </label>
              <select
                value={waterResources}
                onChange={(e) => setWaterResources(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="low">Limited</option>
                <option value="medium">Moderate</option>
                <option value="high">Abundant</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <Sprout className="w-5 h-5 text-green-600" />
                Soil Type
              </label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Any Soil Type</option>
                <option value="alluvial">Alluvial Soil</option>
                <option value="black">Black Soil</option>
                <option value="red">Red Soil</option>
                <option value="laterite">Laterite Soil</option>
                <option value="desert">Desert Soil</option>
              </select>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {!season ? (
            <div className="text-center text-gray-500 py-8">
              Please select a season to see crop recommendations
            </div>
          ) : recommendedCrops.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No crops found matching your criteria
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCrops.map((crop: CropType) => (
                <div key={crop.name} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{crop.name}</h3>
                    <p className="text-gray-600 mb-4">{crop.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                        {crop.season === 'year-round' ? 'Year Round' : crop.season}
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        Rainfall: {crop.rainfall}
                      </span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                        Water: {crop.waterRequirement}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {crop.soilTypes.map(soil => (
                        <span key={soil} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm">
                          {soil.charAt(0).toUpperCase() + soil.slice(1)} Soil
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;