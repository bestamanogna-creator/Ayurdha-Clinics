import React from 'react';

export default function WhatsAppButton() {
  const phoneNumber = "919876543210"; // Country code + mobile number
  const message = encodeURIComponent("Hi Ayurdha Clinics, I would like to make an appointment inquiry.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-55 group">
      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none whitespace-nowrap border border-slate-800">
        Book on WhatsApp
      </span>
      
      {/* Float Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl animate-pulse-gentle transition-transform duration-300 hover:scale-110 focus:outline-none"
        aria-label="Contact us on WhatsApp"
      >
        <svg
          className="w-7 h-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.535 0 10.026-4.492 10.029-10.03.001-2.683-1.042-5.205-2.937-7.103C16.566 1.573 14.051.528 11.37.528 5.824.528 1.332 5.02 1.33 10.56c-.001 1.637.432 3.235 1.256 4.673l-.985 3.597 3.69-.968.356.211zM17.8 14.382c-.344-.173-2.039-1.006-2.353-1.12-.314-.115-.544-.173-.773.173-.23.346-.889 1.12-1.09 1.351-.2.23-.4.26-.744.086-1.216-.61-2.022-1.085-2.822-2.457-.21-.36.21-.334.6-.112.35.198.774.922.846 1.07.072.15.018.272-.036.381-.054.11-.544 1.31-.745 1.796-.2.477-.417.397-.573.389-.13-.006-.279-.008-.43-.008-.15 0-.393.056-.599.28-.206.225-.788.77-0.788 1.879s.803 2.18 0.913 2.33c.11.15 1.58 2.41 3.827 3.38 1.872.807 2.533.647 3.426.557.804-.08 2.039-.83 2.327-1.637.288-.806.288-1.5.201-1.637-.087-.137-.314-.21-.659-.383z" />
        </svg>
      </a>
    </div>
  );
}
