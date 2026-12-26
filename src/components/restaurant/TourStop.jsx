import React from 'react';

// Each point has its own view of the 3D restaurant (see VIEWS in scene/restaurantScene.js).
export const TOUR_STOPS = [
  {
    id: 'floor-plan',
    label: 'Floor Plan',
    title: 'See Every Table Live',
    text: 'Know which tables are free before a guest asks, without walking the floor.',
    points: [
      { mood: 'areas', title: 'Your Own Dining Areas', text: 'Set up Main Hall, Family, Outdoor or VIP, each with its own tables.' },
      { mood: 'status', title: 'Live Table Status', text: 'Green is free, amber is occupied, rose is billing.' },
      { mood: 'lock', title: 'Tables Lock While in Use', text: 'Two staff never open the same check.' },
    ],
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    title: 'Every Order Finds Its Cook',
    text: 'Orders from waiters and from the QR menu go straight to the kitchen screen. No paper slips to lose.',
    points: [
      { mood: 'stations', title: 'Kitchen, Bar and Expo', text: 'Each station opens its own list: hot food, drinks, or plates ready to go.' },
      { mood: 'timers', title: 'Timers That Change Colour', text: 'A late order stands out. One tap marks a dish Cooking or Done.' },
      { mood: 'soldout', title: 'Sold Out Stops Right Away', text: 'The cook marks a finished dish, and waiters can no longer order it.' },
    ],
  },
];

export default function TourStop({ stop: { label, title, text, points }, current, onPick }) {
  return (
    <div className="flex flex-col items-center pb-12 pt-8 text-center sm:pt-24 lg:items-start lg:p-0 lg:text-left">
      <span className="section-eyebrow mb-4">{label}</span>
      <h2 className="mb-4">{title}</h2>
      <p className="mb-6 max-w-xl">{text}</p>
      <ul className="w-full max-w-xl space-y-2 text-left">
        {points.map((point, i) => {
          const on = i === current;
          return (
            <li key={point.mood} className={`relative flex gap-4 rounded-xl p-3 transition-colors duration-300 ${on ? 'bg-white/10' : 'hover:bg-white/5'}`}>
              <span className={`w-1 shrink-0 rounded-full transition-colors duration-300 ${on ? 'bg-emerald-400' : 'bg-white/20'}`} aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="mb-1">
                  {/* The whole row can be clicked */}
                  <button type="button" aria-pressed={on} onClick={() => onPick(i)} className="text-left after:absolute after:inset-0 after:rounded-xl">
                    {point.title}
                  </button>
                </h3>
                <p>{point.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
