import React, { useState } from 'react';
import {
  CarFront,
  Users,
  Fuel,
  Gauge,
  Calendar,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES, generateWhatsAppInquiryUrl } from '../utils/shopLogic';

export const VehicleHireView: React.FC = () => {
  const { vehicles, submitInquiry, settings } = useShop();

  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [rentalDays, setRentalDays] = useState(3);
  const [withDriver, setWithDriver] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTown, setPickupTown] = useState('Nairobi (JKIA / Westlands)');
  const [successBooking, setSuccessBooking] = useState(false);

  const activeVehicle = vehicles.find((v) => v.id === selectedVehicleId);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeVehicle) return;

    submitInquiry({
      type: 'vehicle',
      targetId: activeVehicle.id,
      targetTitle: `${activeVehicle.title} (${rentalDays} days, ${withDriver ? 'Chauffeur Driven' : 'Self-Drive'})`,
      customerName,
      customerPhone,
      requestedDate: pickupDate,
      message: `Pickup location: ${pickupTown}. Duration: ${rentalDays} days.`,
    });

    setSuccessBooking(true);
    setTimeout(() => {
      setSuccessBooking(false);
      setSelectedVehicleId(null);
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Header */}
      <div className="bg-[#07162D] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15] flex items-center gap-1.5">
            <CarFront className="w-4 h-4" /> Category 23 · RA Mobility & Fleet Solutions
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Premium Vehicle Hire & Logistics Across Kenya
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Rent luxury 4x4 SUVs, Safari Land Cruisers, 14-seater VIP tourers, and heavy commercial cargo trucks with comprehensive insurance and 24/7 roadside assistance.
          </p>
        </div>
      </div>

      {/* Fleet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vehicles.map((veh) => (
          <div
            key={veh.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={veh.images[0]}
                  alt={veh.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-[#07162D]/90 text-white font-bold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {veh.type}
                </span>
                <span className="absolute bottom-3 right-3 bg-white/95 text-[#07162D] font-extrabold text-sm px-3 py-1 rounded-lg shadow tabular-nums">
                  {formatKES(veh.ratePerDay)} / Day
                </span>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="font-bold text-sm text-slate-900 leading-snug">{veh.title}</h3>

                <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 text-[11px] text-slate-600">
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{veh.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge className="w-3.5 h-3.5 text-slate-400" />
                    <span>{veh.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="w-3.5 h-3.5 text-slate-400" />
                    <span>{veh.fuel}</span>
                  </div>
                </div>

                <ul className="space-y-1 text-xs text-slate-600">
                  {veh.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-5 pt-0 grid grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedVehicleId(veh.id)}
                className="py-2.5 bg-[#07162D] hover:bg-[#0d2244] text-white text-xs font-semibold rounded-xl transition-colors text-center"
              >
                Book Vehicle
              </button>

              <a
                href={generateWhatsAppInquiryUrl(veh.title, 'Vehicle Rental', veh.id, settings.officialPhone)}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold rounded-xl transition-colors text-center flex items-center justify-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Fleet</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedVehicleId && activeVehicle && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">Vehicle Rental Reservation</h3>
            <p className="text-xs text-slate-500">
              Vehicle: <strong>{activeVehicle.title}</strong>
            </p>

            {successBooking ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2 text-emerald-800 text-xs font-semibold">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p>Reservation Confirmed! Our transport coordinator will contact you to finalize pickup details.</p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Daniel Kariuki"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="07XX XXX XXX"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Pickup Date</label>
                    <input
                      type="date"
                      required
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Duration (Days)</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={rentalDays}
                      onChange={(e) => setRentalDays(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Pickup Location</label>
                  <select
                    value={pickupTown}
                    onChange={(e) => setPickupTown(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none bg-white"
                  >
                    <option value="Nairobi (JKIA / Westlands)">Nairobi (JKIA / Westlands)</option>
                    <option value="Mombasa (Moi Intl Airport / Nyali)">Mombasa (Moi Intl Airport / Nyali)</option>
                    <option value="Kisumu Airport">Kisumu Airport</option>
                    <option value="Eldoret CBD">Eldoret CBD</option>
                    <option value="Nakuru Town">Nakuru Town</option>
                  </select>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Estimated Total ({rentalDays} Days):</span>
                    <span className="text-[#2563EB] tabular-nums">
                      {formatKES(activeVehicle.ratePerDay * rentalDays)}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500">Includes comprehensive insurance & unlimited mileage</p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedVehicleId(null)}
                    className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#2563EB] text-white font-semibold rounded-lg hover:bg-blue-600 flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Confirm Reservation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
