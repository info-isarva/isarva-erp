// Saudi-only wording for /sa/restaurant-pos. Each list replaces the matching text, in order, in the shared POS
// components; `null` keeps the shared entry (it already has its own Saudi version there).
export const withSaudiCopy = (items, copy) => items.map((item, index) => ({ ...item, ...copy[index] }));

export const SAUDI_CAPABILITIES = [
  { title: 'Family, Singles & Majlis Seating', description: 'Draw your real floor: family section, singles, private majlis rooms and terrace. Table colours show what is free, seated or paying, and big family groups can be joined on one bill.' },
  null,
  { title: 'Arabic Kitchen Screens', description: 'Cooks read each ticket in Arabic while the waiter types in English. Send the mandi to one station and the grill to another, and stop selling a dish the moment it runs out.' },
  { title: 'Rice, Meat & Spice Stock', description: 'Know how many kabsa plates one sack of rice and one lamb should give. Stock drops with each sale, and the store, cold room and kitchen are counted apart.' },
  null,
  null,
  { title: 'Rewards by Mobile Number', description: 'Type a +966 number to find the guest, add points and offer a birthday treat. Sell gift cards for Eid and accept them at any of your branches.' },
  null,
  { title: 'Iftar, Suhoor & All-Day Menus', description: 'Set an iftar menu and a suhoor menu to start at the times you choose, then return to normal hours after Ramadan. Karak and coffee sizes sit under one button.' },
  { title: 'Know the Day Before You Lock Up', description: 'See sales by hour in riyals, your top dishes, and any table still open. Close each shift on its own, even when it ends after midnight.' },
  { title: 'Shifts for a Mixed Team', description: 'Each person signs in with a PIN and works in Arabic or English. Cashiers, waiters, cooks and drivers see only the screens they need, and hours are saved for payroll.' },
  { title: 'Nothing Voided in Silence', description: 'A cashier must give a reason, and a manager must agree, before a bill is cancelled or discounted. The owner gets an SMS, wherever they are in the Kingdom.' },
];

export const SAUDI_WHY = [
  { tag: 'Rush Ready', title: 'Quick When Iftar Hits', description: 'A full dining room orders within the same few minutes at sunset. ISARVA POS is tested with more than 100 open orders at once, so the till keeps pace.', metric: 'Tested with 100+ open orders' },
  { tag: 'Works Offline', title: 'Sells Without Internet', description: 'If the line drops at a mall kiosk or highway branch, keep billing and printing. Sales are stored on the device and sent when the connection is back.', metric: 'Bills print while offline' },
  null,
  { tag: 'Less Waste', title: 'Lamb and Rice Accounted For', description: 'Compare what you bought with what you served. Check each supplier delivery against the order, and see where expensive meat is being lost.', metric: 'Food cost shown in SAR' },
  { tag: 'More Branches', title: 'One Login From Riyadh to Jeddah', description: 'Change a price once and send it to every branch. Compare cities side by side, and give each branch manager access to their own site only.', metric: 'From 1 to 100+ branches' },
  { tag: 'Your Devices', title: 'Keep the Tablets You Have', description: 'Use Android tablets, iPads or a Windows till, with any ESC/POS printer that prints Arabic. There is no special terminal to buy from us.', metric: 'No locked hardware' },
];

export const SAUDI_STEPS = [
  { phase: 'Welcome', title: 'Seat the Family', description: 'The host picks a free table in the family or singles section, and joins tables for a larger party.', metric: 'Free tables at a glance' },
  { phase: 'Order', title: 'Order in Either Language', description: 'The waiter taps the dish in Arabic or English, or the guest scans the table QR code and orders alone.', metric: 'One menu, two languages' },
  { phase: 'Cook', title: 'Kitchen Reads Arabic', description: 'The grill, rice and drinks stations each see their own part of the order, with a timer on every ticket.', metric: 'No paper to lose' },
  { phase: 'Pay', title: 'Tap mada, Print the QR', description: 'Take mada, Apple Pay, STC Pay or cash. The guest gets a bilingual receipt with 15% VAT and the ZATCA QR code.', metric: 'Receipt ready for VAT' },
  { phase: 'Close', title: 'Close the Till in Riyals', description: 'Count the cash, settle driver collections, resend any invoice ZATCA has not accepted, and export the day to your accounts.', metric: 'Books match the drawer' },
];

export const SAUDI_ORDER_MODES = [
  null,
  { title: 'Drive-Thru Lanes', text: 'Type the plate and mobile number, so the coffee reaches the right car even when the lane is full.' },
  { title: 'Karak & Juice Counters', text: 'Big buttons and few taps for kiosks, bakeries and juice shops with a long queue.' },
  { title: 'Scan Dates & Sweets', text: 'Scan boxed dates, sweets and bottled drinks, and add them to the same bill as the meal.' },
];

export const SAUDI_MODULES = [
  {
    tag: 'Family & Singles Floor',
    title: 'See Every Section, From Family Rooms to the Terrace',
    description: 'Saudi dining rooms are rarely one open hall. Draw your family rooms, singles area, majlis and outdoor seats as they are, and see which are free before you greet the next guest.',
    pills: ['Family Rooms', 'Singles', 'Majlis', 'Terrace', 'Joined Tables'],
    bullets: ['Name each area in Arabic and English', 'Green is free, amber is seated, rose is paying', 'Move a family to a larger room and keep their order', 'Print a draft bill for the head of the table to check'],
  },
  null,
  {
    tag: 'Kitchen Stock',
    title: 'Count Rice, Lamb and Chicken as You Sell',
    description: 'Write down what goes into a tray of mandi once. After that, each plate sold takes the right weight of rice, meat and spice from stock, so you reorder before the weekend rush.',
    pills: ['Dish Recipes', 'Cold Room', 'Supplier Check', 'Sold Out Button'],
    bullets: ['See the true cost of a kabsa plate in riyals', 'Record how much usable meat a whole lamb gives', 'Move stock from the central kitchen to a branch', 'Refuse a delivery that does not match the order'],
  },
  {
    tag: 'Owner Reports',
    title: 'Follow the Day From Your Phone, Even After Midnight',
    description: 'Many kitchens are busiest late at night. Open the report from home to see sales, VAT, discounts and who is on shift, without calling the branch.',
    pills: ['Late Shifts', 'VAT Total', 'Open Bills', 'Discount Log'],
    bullets: ['Print the shift and day totals with one tap', 'See unpaid tables, pickups and deliveries together', 'Check who opened and closed each till', 'Get an SMS alert when a bill is cancelled'],
  },
  {
    bullets: ['Accept a HungerStation, Jahez or Keeta order without typing it again', 'Charge a different price in each app to cover its commission', 'Hide a finished dish before the next app order arrives', 'Match what each app owes you with your daily report'],
  },
];

export const SAUDI_EXTRA_MODULES = [
  { title: 'Send Daily Sales to Your Accountant', bullets: ['Export to Zoho Books, QuickBooks or Excel', 'Keep 15% VAT on its own line for the return', 'See which suppliers are paid and which are waiting', 'Log rent, gas, water and municipality fees'] },
  { title: 'Bring Families Back After Eid', description: 'Keep each guest under a mobile number. Give points on every visit, send a birthday offer, and sell gift cards that families can use at any branch.', bullets: ['Find a guest by mobile number at the till', 'Offer a free karak after a set number of visits', 'Check a gift card balance in seconds', 'Limit each voucher to one use'] },
  { title: 'Cars, Kiosks and Your Own Drivers', bullets: ['Drivers open their list with a 4-digit PIN', 'Cash collected at the door is counted in SAR', 'Plate and mobile number saved for each car', 'Guests order from the table with a QR code'] },
];

export const SAUDI_FAQS = [
  { q: 'Can we keep family and singles sections apart?', a: 'Yes. Give each section its own name, tables and layout in Arabic and English. You can still move a party between sections or join tables, and the order follows them.' },
  { q: 'Can we still issue bills if the internet is down?', a: 'Yes. The till keeps billing and printing receipts, and stores the sales on the device. When the connection returns, they sync and waiting invoices go to the ZATCA queue.' },
  { q: 'Can we run special hours and menus in Ramadan?', a: 'Yes. Set iftar and suhoor menus with their own start and end times. After Ramadan, switch back to your usual menu without entering dishes again.' },
  { q: 'Do we need new tills or printers in Saudi Arabia?', a: 'Usually not. ISARVA POS runs in the browser on Android tablets, iPads and Windows tills. You need an ESC/POS receipt printer that prints Arabic.' },
];
