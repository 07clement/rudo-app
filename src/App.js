import React, { useState } from 'react';
import { Car, MapPin, Clock, Users, Phone, Search, Plus, LogOut } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [userType, setUserType] = useState(null);
  
  const [rides] = useState([
    {
      id: 1,
      driver: 'Jean Baptiste',
      phone: '+257 79 123 456',
      from: 'CBD',
      to: 'KAMENGE',
      time: '14:30',
      seats: 3,
      carModel: 'Toyota'
    },
    {
      id: 2,
      driver: 'Marie Claire',
      phone: '+257 79 234 567',
      from: 'CBD',
      to: 'KANYOSHA',
      time: '15:00',
      seats: 2,
      carModel: 'Honda'
    }
  ]);

  const destinations = ['MIRANGO ROND', 'KANYOSHA', 'GIHOSHA', 'MARAMVYA', 'KAMENGE'];
  
  const [selectedDestination, setSelectedDestination] = useState('');
  const [newRide, setNewRide] = useState({
    to: '',
    time: '',
    seats: 4
  });

  const WelcomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-600 to-green-800 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12">
        <div className="bg-white rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
          <Car className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-5xl font-bold text-white mb-2">Rudo</h1>
        <p className="text-green-100 text-lg">Votre transport simplifié</p>
      </div>
      
      <div className="w-full max-w-sm space-y-4">
        <button
          onClick={() => {
            setUserType('driver');
            setCurrentPage('driver-dashboard');
          }}
          className="w-full bg-white text-green-700 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-green-50 transition flex items-center justify-center gap-2"
        >
          <Car className="w-6 h-6" />
          Je suis Chauffeur
        </button>
        
        <button
          onClick={() => {
            setUserType('passenger');
            setCurrentPage('passenger-search');
          }}
          className="w-full bg-green-900 text-white py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-green-950 transition flex items-center justify-center gap-2"
        >
          <Users className="w-6 h-6" />
          Je suis Passager
        </button>
      </div>
      
      <p className="text-green-100 text-sm mt-8 text-center">
        Transport partagé à Bujumbura
      </p>
    </div>
  );

  const DriverDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-green-600 text-white p-4 shadow-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Tableau de Bord</h2>
          <button
            onClick={() => setCurrentPage('welcome')}
            className="p-2 hover:bg-green-700 rounded"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-lg shadow-md p-4 mb-4">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-green-600" />
            Publier un Trajet
          </h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Départ</label>
              <input
                type="text"
                value="CBD"
                disabled
                className="w-full p-2 border rounded bg-gray-100"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Destination</label>
              <select
                value={newRide.to}
                onChange={(e) => setNewRide({...newRide, to: e.target.value})}
                className="w-full p-2 border rounded"
              >
                <option value="">Choisir...</option>
                {destinations.map(dest => (
                  <option key={dest} value={dest}>{dest}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Heure de Départ</label>
              <input
                type="time"
                value={newRide.time}
                onChange={(e) => setNewRide({...newRide, time: e.target.value})}
                className="w-full p-2 border rounded"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Places Disponibles</label>
              <input
                type="number"
                value={newRide.seats}
                onChange={(e) => setNewRide({...newRide, seats: parseInt(e.target.value)})}
                min="1"
                max="7"
                className="w-full p-2 border rounded"
              />
            </div>
            
            <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              Publier le Trajet
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="font-bold text-lg mb-3">Mes Trajets Actifs</h3>
          <div className="text-center text-gray-500 py-8">
            <Car className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>Aucun trajet actif</p>
            <p className="text-sm">Publiez votre premier trajet ci-dessus</p>
          </div>
        </div>
      </div>
    </div>
  );

  const PassengerSearch = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-green-600 text-white p-4 shadow-lg">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-bold">Trouver un Trajet</h2>
          <button
            onClick={() => setCurrentPage('welcome')}
            className="p-2 hover:bg-green-700 rounded"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <select
            value={selectedDestination}
            onChange={(e) => setSelectedDestination(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg text-gray-800"
          >
            <option value="">Toutes les destinations</option>
            {destinations.map(dest => (
              <option key={dest} value={dest}>{dest}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-gray-200 h-48 flex items-center justify-center border-b">
        <div className="text-center">
          <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-500" />
          <p className="text-gray-600 font-medium">Carte des Véhicules</p>
          <p className="text-sm text-gray-500">GPS activé</p>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg mb-3">
          Véhicules Disponibles ({rides.filter(ride => !selectedDestination || ride.to === selectedDestination).length})
        </h3>
        
        {rides
          .filter(ride => !selectedDestination || ride.to === selectedDestination)
          .map(ride => (
            <div key={ride.id} className="bg-white rounded-lg shadow-md p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-bold text-lg">{ride.from} to {ride.to}</div>
                  <div className="text-sm text-gray-600">{ride.carModel}</div>
                </div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {ride.seats} places
                </div>
              </div>
              
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">Départ: {ride.time}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">Chauffeur: {ride.driver}</span>
                </div>
              </div>
              
              
                href={'tel:' + ride.phone}
                className="flex items-center justify-center gap-2 w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
              <a>
                <Phone className="w-4 h-4" />
                Appeler: {ride.phone}
              </a>
            </div>
          ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto bg-white shadow-xl min-h-screen">
      {currentPage === 'welcome' && <WelcomePage />}
      {currentPage === 'driver-dashboard' && <DriverDashboard />}
      {currentPage === 'passenger-search' && <PassengerSearch />}
    </div>
  );
}

export default App;