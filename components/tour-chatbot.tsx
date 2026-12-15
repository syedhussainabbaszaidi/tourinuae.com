'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';

type Message = { role: 'bot' | 'user'; text: string };
type Stage = 'main' | 'tour' | 'date' | 'guests' | 'pickup' | 'buggy' | 'complete';

const topics = [
  { label: 'Desert safari packages', q: 'Show me your desert safari packages' },
  { label: 'Evening Desert Safari', q: 'Tell me about Evening Desert Safari' },
  { label: 'Morning Desert Safari', q: 'Tell me about Morning Desert Safari' },
  { label: 'Private Desert Safari', q: 'Tell me about Private Desert Safari' },
  { label: 'Prices & what is included', q: 'What are the prices and inclusions?' },
  { label: 'Dune buggy (2 or 4 people)', q: 'Tell me about dune buggy options' },
  { label: 'Pickup & timings', q: 'How do pickup and timings work?' },
  { label: 'Other Dubai & UAE tours', q: 'What other tours do you offer?' },
  { label: 'Family & children', q: 'Is this suitable for families and children?' },
  { label: 'Food & dinner', q: 'Tell me about food and dinner' },
];

const packageAnswer = 'Of course! Here are our main desert safari options:\n\n🌅 Evening Desert Safari — from AED 90 per person. Around 7 hours, with 4x4 dune bashing, sunset photo stop, sandboarding, short camel ride, henna, BBQ buffet dinner and live shows.\n\n☀️ Morning Desert Safari — from AED 500 per vehicle (6–7 guests). Around 4 hours, with 4x4 dune bashing, sandboarding, short camel ride and Arabic coffee.\n\n🚙 Private Desert Safari — from AED 540 per vehicle (6–7 guests). Around 6–7 hours, private 4x4 and driver, flexible afternoon pickup, desert activities and reserved dinner table.\n\nBuggy rides are also available for 2 people and 4 people. These are starting prices; the final quote depends on your date and selected options. Which one sounds closest to what you have in mind?';

function replyFor(input: string) {
  const q = input.toLowerCase();
  if (['package', 'packages', 'options', 'desert safari', 'safari'].some(k => q.includes(k))) return packageAnswer;
  if (['evening', 'sunset'].some(k => q.includes(k))) return 'The Evening Desert Safari is our classic desert experience. It usually takes around 7 hours and includes 4x4 dune bashing, a sunset photo stop, sandboarding, a short camel ride, henna, BBQ buffet dinner and live Tanoura, belly dance and fire shows. Starting from AED 90 per person. Would you like me to help check this for your date?';
  if (['morning'].some(k => q.includes(k))) return 'The Morning Desert Safari is a lovely option if you prefer cooler hours. It takes around 4 hours, starts with pickup around 7:00–7:30 AM and returns around 11:30 AM. Includes a 4x4 for 6–7 people in one car, dune bashing, sandboarding, a short camel ride and Arabic coffee. Starting from AED 500 per vehicle. Dinner and evening shows are not included. Shall I help you plan it?';
  if (['private'].some(k => q.includes(k))) return 'The Private Desert Safari gives your group its own 4x4 and driver, with space for 6–7 people in one car. It includes flexible afternoon pickup, desert activities and a reserved dinner table, and takes around 6–7 hours. Starting from AED 540 per vehicle. We also have buggy options for 2 and 4 people. Would you like to check a date?';
  if (['price', 'cost', 'how much', 'rate', 'charge', 'aed', 'included'].some(k => q.includes(k))) return packageAnswer;
  if (['buggy', 'buggies', 'dune buggy'].some(k => q.includes(k))) return 'Yes, we can help with dune buggy rides for 2 people and 4 people. Buggy rides are generally an optional add-on, not part of the standard safari price. Tell me which size you prefer and your date, and our team can confirm the current rate and availability.';
  if (['pickup', 'pick up', 'hotel', 'transport', 'timing', 'time', 'duration'].some(k => q.includes(k))) return 'For our main desert safari packages, Dubai hotel pickup and drop-off are included. Morning pickup is usually around 7:00–7:30 AM. Evening pickup is generally in the afternoon, with the exact time depending on the season and your area. Pickup outside Dubai may cost extra. We confirm the exact time for your date.';
  if (['food', 'dinner', 'vegetarian', 'vegan', 'jain', 'buffet'].some(k => q.includes(k))) return 'The Evening Desert Safari includes a BBQ buffet dinner, with vegetarian options available on request. Please let us know about any dietary requirements before booking so the team can confirm the arrangements.';
  if (['child', 'children', 'kid', 'family', 'baby', 'pregnan'].some(k => q.includes(k))) return 'Families are welcome on suitable tours. Dune bashing is not recommended for pregnant guests, children under 3, or guests with back, neck or heart conditions. If you tell me the children’s ages, I can help you choose a suitable option.';
  if (['abu dhabi', 'ferrari', 'yas water', 'louvre', 'warner'].some(k => q.includes(k))) return 'We can help with Abu Dhabi attractions and tickets, including Ferrari World, Yas Waterworld, Louvre Museum and Warner Bros. World, as well as Abu Dhabi City Tour. Which attraction are you interested in?';
  if (['dhow', 'cruise', 'boat'].some(k => q.includes(k))) return 'We offer Dhow Cruise experiences, including Dhow Cruise Marina. Share your preferred date and number of guests and we can help check the available options.';
  if (['city tour', 'fujairah', 'hatta', 'sightseeing', 'other tour'].some(k => q.includes(k))) return 'Other options include Dubai City Tour, Abu Dhabi City Tour, Fujairah City Tour, Hatta Tour, Dhow Cruise, helicopter tours and hot air balloon experiences. Which one would you like to know about?';
  if (['cancel', 'refund', 'reschedule'].some(k => q.includes(k))) return 'Cancellation terms depend on the selected package. The listed desert safari packages generally offer free cancellation with 24 hours’ notice. Our team will confirm the exact terms before you book.';
  return 'I can help you compare our safari packages, explain what is included, and collect the details for a booking enquiry. Are you looking for a morning safari, an evening safari, or a private experience?';
}

export default function TourChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hi there! Welcome to TourInUAE 😊\n\nPlanning a day out in Dubai? I can walk you through the tours, explain the packages and help put together your enquiry.\n\nWhat would you like to explore today?' },
  ]);
  const [stage, setStage] = useState<Stage>('main');
  const [booking, setBooking] = useState({ tour: '', date: '', guests: '', pickup: '', buggy: '' });
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open, stage]);

  function addBot(text: string) { setMessages(old => [...old, { role: 'bot', text }]); }
  function send(raw: string) {
    const value = raw.trim();
    if (!value) return;
    setMessages(old => [...old, { role: 'user', text: value }]);
    setInput('');
    if (stage === 'tour') {
      setBooking(b => ({ ...b, tour: value }));
      setStage('date');
      addBot('Lovely choice! 😊 What date are you planning to visit?');
      return;
    }
    if (stage === 'date') {
      setBooking(b => ({ ...b, date: value }));
      setStage('guests');
      addBot('Thanks! And how many people will be joining? Please include adults and children if any.');
      return;
    }
    if (stage === 'guests') {
      setBooking(b => ({ ...b, guests: value }));
      setStage('pickup');
      addBot('Got it. Which hotel or area in Dubai should we use for pickup? If you are not sure yet, just say “not decided”.');
      return;
    }
    if (stage === 'pickup') {
      setBooking(b => ({ ...b, pickup: value }));
      setStage('buggy');
      addBot('One last thing: would you like to add a dune buggy ride for 2 or 4 people, or no buggy?');
      return;
    }
    if (stage === 'buggy') {
      const details = { ...booking, buggy: value };
      setBooking(details);
      setStage('complete');
      addBot('Perfect, thank you! Here is the enquiry I have prepared:\n\nTour: ' + details.tour + '\nDate: ' + details.date + '\nGuests: ' + details.guests + '\nPickup: ' + details.pickup + '\nDune buggy: ' + details.buggy + '\n\nYour details are ready for our booking team to review. This chat does not confirm a reservation or live availability. Would you like to add anything else?');
      return;
    }
    addBot(replyFor(value));
  }
  function handleSubmit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); send(input); }
  function startEnquiry() {
    setStage('tour');
    addBot('Absolutely, I’d be happy to help you plan it. Which experience are you interested in: Evening Desert Safari, Morning Desert Safari, Private Desert Safari, or another tour?');
  }
  function backToMain() {
    setStage('main');
    addBot('Of course — let’s go back to the main topics. What can I help you with now?');
  }
  function showPackages() { send('Show me your desert safari packages'); }

  return (
    <div className="ti-chat-root">
      {open && <section className="ti-chat-panel" aria-label="TourInUAE customer support chat">
        <header className="ti-chat-head">
          <div className="ti-chat-avatar"><i className="bi bi-compass-fill" /></div>
          <div className="ti-chat-brand"><strong>TourInUAE Guest Support</strong><span><i /> Here to help with your trip</span></div>
          <button className="ti-chat-close" onClick={() => setOpen(false)} aria-label="Close chat"><i className="bi bi-x-lg" /></button>
        </header>
        <div className="ti-chat-body">
          <div className="ti-chat-date">TOURINUAE · DUBAI</div>
          {messages.map((m, i) => <div className={'ti-chat-row ' + (m.role === 'user' ? 'is-user' : 'is-bot')} key={i}>
            {m.role === 'bot' && <span className="ti-mini-avatar"><i className="bi bi-compass-fill" /></span>}
            <div className="ti-chat-bubble">{m.text}</div>
          </div>)}
          {stage === 'main' && <div className="ti-chat-topics"><span>WHAT CAN I HELP YOU WITH?</span><div>{topics.map(t => <button key={t.label} onClick={() => send(t.q)}>{t.label}<i className="bi bi-arrow-up-right" /></button>)}</div></div>}
          {stage === 'main' && <div className="ti-chat-actions"><button onClick={showPackages}>Compare safari packages</button><button onClick={startEnquiry}>I’d like to plan a booking</button></div>}
          {stage !== 'main' && stage !== 'complete' && <div className="ti-chat-step"><span>PLANNING YOUR ENQUIRY</span><button onClick={backToMain}><i className="bi bi-arrow-left" /> Back to main topics</button></div>}
          {stage === 'complete' && <div className="ti-chat-step"><button onClick={backToMain}><i className="bi bi-arrow-left" /> Back to main topics</button><button onClick={startEnquiry}>Start a new enquiry</button></div>}
          <div ref={endRef} />
        </div>
        <form className="ti-chat-inputbar" onSubmit={handleSubmit}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder={stage === 'main' ? 'Type your question here...' : 'Type your answer here...'} aria-label="Type your message" />
          <button type="submit" disabled={!input.trim()} aria-label="Send message"><i className="bi bi-send-fill" /></button>
        </form>
        <div className="ti-chat-powered">TOURINUAE · YOUR DUBAI TOUR COMPANION</div>
      </section>}
      <button className={'ti-chat-launcher ' + (open ? 'is-open' : '')} onClick={() => setOpen(v => !v)} aria-label={open ? 'Close customer support chat' : 'Chat with TourInUAE'}>
        {open ? <i className="bi bi-x-lg" /> : <><i className="bi bi-chat-dots-fill" /><span>Chat with us</span><b /></>}
      </button>
    </div>
  );
}
