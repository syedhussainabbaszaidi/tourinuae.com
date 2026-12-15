'use client';

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';

type Message = { role: 'bot' | 'user'; text: string };
const PHONE = '971556260949';

const faqs = [
  { label: 'Desert Safari options', q: 'What desert safari tours do you offer?' },
  { label: 'Prices & packages', q: 'What are your desert safari prices?' },
  { label: 'Evening Desert Safari', q: 'Tell me about Evening Desert Safari.' },
  { label: 'Morning Desert Safari', q: 'Tell me about Morning Desert Safari.' },
  { label: 'Private Desert Safari', q: 'Tell me about Private Desert Safari.' },
  { label: 'Pickup & timings', q: 'Do you provide hotel pickup and what are the timings?' },
  { label: 'Dune buggy', q: 'Can I book a dune buggy?' },
  { label: 'Food & dietary needs', q: 'Do you provide vegetarian or special food?' },
  { label: 'Family & children', q: 'Is the safari suitable for families and children?' },
  { label: 'Other Dubai tours', q: 'What other tours can I book?' },
];

const answers: { keys: string[]; answer: string }[] = [
  { keys: ['evening', 'sunset', 'night safari'], answer: 'Our Evening Desert Safari is the classic Dubai desert experience. It includes 15–20 minutes of 4x4 dune bashing, a sunset photo stop, sandboarding, a short camel ride, henna, BBQ buffet dinner and live Tanoura, belly dance and fire shows. It runs for about 7 hours. The listed starting price is AED 90 per person. Pickup is generally in the afternoon and drop-off is around 9:30–10:00 PM.' },
  { keys: ['morning', 'morning safari'], answer: 'Morning Desert Safari is a cooler-hours experience with a private 4x4 for 6–7 people in one car, dune bashing, sandboarding, a short camel ride and Arabic coffee. It takes around 4 hours, with pickup around 7:00–7:30 AM and drop-off around 11:30 AM. The listed price starts at AED 500 per vehicle. Dinner and evening shows are not included.' },
  { keys: ['private safari', 'private desert', 'private car', 'own car'], answer: 'Private Desert Safari includes a private 4x4 and driver for 6–7 people in one car, flexible afternoon pickup, dune activities and a reserved dinner table. The listed starting price is AED 540 per vehicle, with a duration of around 6–7 hours. There are also buggy options for 2 people and 4 people.' },
  { keys: ['price', 'cost', 'how much', 'rates', 'charges', 'budget', 'aed'], answer: 'Current listed starting prices include Evening Desert Safari from AED 90 per person, Morning Desert Safari from AED 500 per vehicle (6–7 people), and Private Desert Safari from AED 540 per vehicle (6–7 people). Prices and availability can vary by date and package, so our team confirms the final quote on WhatsApp.' },
  { keys: ['pickup', 'pick up', 'hotel', 'transport', 'transfer', 'drop off', 'location'], answer: 'Hotel pickup and drop-off in Dubai are included on the main desert safari packages. Pickup outside Dubai may cost extra. Exact pickup time and availability are confirmed by our team on WhatsApp, usually the day before the tour.' },
  { keys: ['time', 'timing', 'duration', 'how long', 'schedule', 'start'], answer: 'Approximate timings: Morning Safari pickup 7:00–7:30 AM and return around 11:30 AM (about 4 hours). Evening Safari pickup is usually 1:30–2:30 PM in winter or 3:00–4:00 PM in summer, returning around 9:30–10:00 PM (about 7 hours). Private Safari has flexible afternoon pickup and takes around 6–7 hours. Exact times are confirmed for your date.' },
  { keys: ['buggy', 'buggies', 'dune buggy', 'quad', 'quad bike', 'atv'], answer: 'Yes! Dune buggy options are available for 2 people and 4 people. Quad bike and buggy rides are separate activities and are not included in the standard Evening Safari unless confirmed in your selected package. Tell us your preferred date and activity and our team can confirm options.' },
  { keys: ['food', 'meal', 'dinner', 'vegetarian', 'vegan', 'jain', 'halal', 'buffet'], answer: 'The Evening Desert Safari includes a BBQ buffet dinner. Vegetarian, vegan and Jain food can be requested. Soft drinks, water, tea and coffee are included on the listed package. Please tell our team about dietary requirements before booking so they can confirm arrangements.' },
  { keys: ['child', 'children', 'kid', 'kids', 'family', 'baby', 'pregnant', 'pregnancy', 'wheelchair', 'stroller'], answer: 'Families are welcome on suitable tours. Please note that dune bashing is not recommended for pregnant guests, children under 3, or guests with back, neck or heart conditions. The Private Desert Safari listing says it can accommodate strollers and wheelchairs. Tell us the ages of children and any accessibility needs so the team can recommend the right option.' },
  { keys: ['cancel', 'cancellation', 'refund', 'reschedule'], answer: 'The listed desert safari packages offer free cancellation with 24 hours’ notice. Please contact our team on WhatsApp with your booking details so they can confirm the policy that applies to your selected tour.' },
  { keys: ['include', 'included', 'what is included', 'activities', 'dune bashing', 'sandboard', 'camel', 'henna', 'show'], answer: 'The Evening Desert Safari package includes Dubai hotel pickup and drop-off, 4x4 dune bashing, sandboarding, a short camel ride, henna, Arabic costume photos, BBQ buffet dinner, live entertainment, water, soft drinks, tea and coffee. Inclusions differ by tour, so check the package details before confirming.' },
  { keys: ['not include', 'excluded', 'extra', 'alcohol'], answer: 'Some extras are not included in standard packages, such as alcoholic drinks, quad bike or buggy rides, horse riding and falconry photos. Pickup outside Dubai may also cost extra. Please ask us to confirm the exact inclusions for your chosen tour.' },
  { keys: ['abu dhabi', 'ferrari', 'yas water', 'louvre', 'warner bros', 'theme park'], answer: 'Yes. We list Abu Dhabi attractions and tickets including Ferrari World, Yas Waterworld, Louvre Museum and Warner Bros. World, plus Abu Dhabi City Tour. Share the attraction and date and our team can check availability and current prices.' },
  { keys: ['dhow', 'cruise', 'marina cruise', 'boat'], answer: 'We offer Dhow Cruise experiences, including Dhow Cruise Marina. Send us your preferred date and number of guests and our team will confirm the available cruise and current price.' },
  { keys: ['city tour', 'dubai tour', 'fujairah', 'hatta', 'sightseeing'], answer: 'Our city tour options include Dubai City Tour, Abu Dhabi City Tour, Fujairah City Tour and Hatta Tour. Tell us which destination you are interested in, your date and group size to get the current options.' },
  { keys: ['helicopter', 'hot air balloon', 'balloon'], answer: 'We list Dubai Helicopter Tour and Hot Air Balloon experiences. Availability, timings and prices depend on the date and selected option. Our team can check the latest details for you.' },
  { keys: ['book', 'booking', 'reserve', 'reservation', 'availability', 'available', 'date'], answer: 'We can help you check availability. Please share your preferred tour, travel date, number of adults and children, and your hotel or pickup area. Our booking team will confirm the final price and availability on WhatsApp.' },
  { keys: ['payment', 'pay', 'card', 'cash', 'deposit'], answer: 'Payment methods and any deposit requirements depend on the selected tour. Our team will confirm the accepted payment options and booking terms when they check your date.' },
  { keys: ['contact', 'phone', 'call', 'whatsapp', 'email', 'address'], answer: 'You can reach TourInUAE in Dubai on WhatsApp or phone at +971 55 626 0949, or email info@tourinuae.com. WhatsApp is the quickest way to check prices, availability and pickup times.' },
  { keys: ['where', 'based', 'dubai', 'uae'], answer: 'TourInUAE is based in Dubai, United Arab Emirates. Hotel pickup and drop-off are available in Dubai on the main desert safari packages. Pickup outside Dubai may involve an extra charge.' },
  { keys: ['thank', 'thanks', 'great'], answer: 'You’re very welcome! I’m happy to help. Would you like our team to help you plan or book a tour?' },
];

function getAnswer(input: string) {
  const q = input.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const match = answers.find((item) => item.keys.some((key) => q.includes(key)));
  if (match) return match.answer;
  return 'I can help with desert safaris, prices, pickup, dune buggy rides, family questions, Dubai city tours, Abu Dhabi tickets and dhow cruises. Could you try asking in a different way or choose one of the topics below? For anything specific, our booking team can help directly on WhatsApp.';
}

export default function TourChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hello and welcome to TourInUAE! 👋 I’m your tour assistant. Ask me anything about Dubai desert safaris, tours, prices, pickup or bookings. How can I help you today?' },
  ]);
  const [showInterest, setShowInterest] = useState(false);
  const [interested, setInterested] = useState(false);
  const [asked, setAsked] = useState(false);
  const [showTopics, setShowTopics] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open, showInterest, interested]);

  function send(text: string) {
    const value = text.trim();
    if (!value) return;
    setMessages((old) => [...old, { role: 'user', text: value }, { role: 'bot', text: getAnswer(value) }]);
    setInput('');
    setShowTopics(false);
    setShowInterest(true);
    setInterested(false);
    setAsked(true);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    send(input);
  }

  function openWhatsApp() {
    const transcript = messages.slice(-8).map((m) => (m.role === 'user' ? 'Customer: ' : 'TourInUAE assistant: ') + m.text).join('\n');
    const text = 'Hello TourInUAE! I am interested in booking a tour. Here is my chat:\n' + transcript + '\nPlease help me with availability and pricing.';
    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="ti-chat-root">
      {open && <section className="ti-chat-panel" aria-label="TourInUAE customer support chat">
        <header className="ti-chat-head">
          <div className="ti-chat-avatar"><i className="bi bi-compass-fill" /></div>
          <div className="ti-chat-brand"><strong>TourInUAE Assistant</strong><span><i /> Online · Usually replies instantly</span></div>
          <button className="ti-chat-close" onClick={() => setOpen(false)} aria-label="Close chat"><i className="bi bi-x-lg" /></button>
        </header>
        <div className="ti-chat-body">
          <div className="ti-chat-date">WELCOME TO TOURINUAE</div>
          {messages.map((m, i) => <div className={'ti-chat-row ' + (m.role === 'user' ? 'is-user' : 'is-bot')} key={i}>
            {m.role === 'bot' && <span className="ti-mini-avatar"><i className="bi bi-compass-fill" /></span>}
            <div className="ti-chat-bubble">{m.text}</div>
          </div>)}
          {showTopics && <div className="ti-chat-topics"><span>POPULAR QUESTIONS</span><div>{faqs.map((f) => <button key={f.label} onClick={() => send(f.q)}>{f.label}<i className="bi bi-arrow-up-right" /></button>)}</div></div>}
          {showInterest && !interested && <div className="ti-chat-interest"><strong>Would you like to book a tour with us?</strong><p>Our team can confirm the latest availability and price for your date.</p><div><button className="ti-yes" onClick={() => setInterested(true)}><i className="bi bi-check-circle" /> Yes, I’m interested</button><button className="ti-later" onClick={() => { setShowInterest(false); setMessages((old) => [...old, { role: 'bot', text: 'No problem! Feel free to ask me anything else whenever you need.' }]); }}>Not right now</button></div></div>}
          {interested && <div className="ti-chat-wa-card"><strong>Wonderful! Let’s plan your trip.</strong><p>Tap below to chat with our booking team on WhatsApp. Your conversation will be included so you don’t need to explain everything again.</p><button onClick={openWhatsApp}><i className="bi bi-whatsapp" /> Continue on WhatsApp <i className="bi bi-arrow-up-right" /></button></div>}
          {asked && <div className="ti-chat-smallnote">Prices and availability are confirmed by our team before booking.</div>}
          <div ref={endRef} />
        </div>
        <form className="ti-chat-inputbar" onSubmit={handleSubmit}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question..." aria-label="Type your question" />
          <button type="submit" disabled={!input.trim()} aria-label="Send message"><i className="bi bi-send-fill" /></button>
        </form>
        <div className="ti-chat-powered">TOURINUAE · DUBAI TOURS</div>
      </section>}
      <button className={'ti-chat-launcher ' + (open ? 'is-open' : '')} onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close customer support chat' : 'Chat with TourInUAE'}>
        {open ? <i className="bi bi-x-lg" /> : <><i className="bi bi-chat-dots-fill" /><span>Chat with us</span><b /></>}
      </button>
    </div>
  );
}
