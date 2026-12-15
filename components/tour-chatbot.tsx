'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';

type Message = { role: 'bot' | 'user'; text: string };
type Lang = 'en' | 'ar';
type Stage = 'main' | 'tour' | 'date' | 'guests' | 'pickup' | 'buggy' | 'complete';
type Screen = 'profile' | 'language' | 'chat';
type SelectedTour = { key: 'evening' | 'morning' | 'private'; en: string; ar: string; price: string; arPrice: string; };

const topics = [
  { label: 'Desert safari packages', ar: 'باقات السفاري الصحراوية', q: 'packages' },
  { label: 'Evening Desert Safari', ar: 'سفاري الصحراء المسائي', q: 'evening' },
  { label: 'Morning Desert Safari', ar: 'سفاري الصحراء الصباحي', q: 'morning' },
  { label: 'Private Desert Safari', ar: 'سفاري صحراوي خاص', q: 'private' },
  { label: 'Prices & inclusions', ar: 'الأسعار وما يشمله العرض', q: 'prices' },
  { label: 'Dune buggy (2 or 4 people)', ar: 'باغي لشخصين أو أربعة', q: 'buggy' },
  { label: 'Pickup & timings', ar: 'مواعيد ومواقع الاستلام', q: 'pickup' },
  { label: 'Other Dubai & UAE tours', ar: 'جولات دبي والإمارات الأخرى', q: 'other tours' },
  { label: 'Families & children', ar: 'العائلات والأطفال', q: 'family' },
  { label: 'Food & dinner', ar: 'الطعام والعشاء', q: 'dinner' },
];

const copy = {
  en: {
    greeting: (name: string) => `Welcome to TourInUAE, ${name}! 👋\n\nI can help you choose a tour, understand prices and prepare a booking enquiry.\n\nWhat would you like to know?`,
    topics: 'Choose a topic',
    more: 'Would you like to ask anything else?',
    showTopics: 'Yes, show me topics',
    placeholder: 'Type your question...',
    profileTitle: 'Let’s get started',
    profileText: 'Please share your name and phone number so we can personalise your enquiry.',
    name: 'Your name',
    phone: 'Phone number (include country code)',
    continue: 'Continue',
    languageTitle: 'Choose your language',
    languageText: 'How would you like to chat with us?',
    english: 'English',
    arabic: 'العربية',
    booking: 'Plan a booking',
    packages: 'Compare safari packages',
    back: 'Back to topics',
    askTour: 'Which tour are you interested in: Evening Safari, Morning Safari, Private Safari, or another tour?',
    askDate: 'What date would you like to visit?',
    askGuests: 'How many guests will be joining? Please include adults and children.',
    askPickup: 'Which hotel or area should we use for pickup? You can say “not decided”.',
    askBuggy: 'Would you like a dune buggy for 2 people, 4 people, or no buggy?',
    complete: (b: any) => `Thank you! Here is your enquiry:\n\n• Tour: ${b.tour}\n• Date: ${b.date}\n• Guests: ${b.guests}\n• Pickup: ${b.pickup}\n• Buggy: ${b.buggy}\n\nThis is an enquiry only, not a confirmed booking. Our team will need to confirm availability and final pricing.`,
    reset: 'Start a new enquiry',
    inputTour: 'Type your answer...',
    profileRequired: 'Please enter your name and phone number.',
  },
  ar: {
    greeting: (name: string) => `أهلاً بك في TourInUAE، ${name}! 👋\n\nيسعدني مساعدتك في اختيار الجولة ومعرفة الأسعار وتجهيز طلب الحجز.\n\nما الذي ترغب في معرفته؟`,
    topics: 'اختر موضوعاً',
    more: 'هل ترغب في الاستفسار عن شيء آخر؟',
    showTopics: 'نعم، اعرض المواضيع',
    placeholder: 'اكتب سؤالك هنا...',
    profileTitle: 'لنبدأ رحلتك',
    profileText: 'يرجى إدخال اسمك ورقم هاتفك لتخصيص طلبك.',
    name: 'الاسم',
    phone: 'رقم الهاتف (مع رمز الدولة)',
    continue: 'متابعة',
    languageTitle: 'اختر اللغة',
    languageText: 'بأي لغة تفضل التواصل؟',
    english: 'English',
    arabic: 'العربية',
    booking: 'تجهيز طلب حجز',
    packages: 'مقارنة باقات السفاري',
    back: 'العودة إلى المواضيع',
    askTour: 'أي جولة تفضل: السفاري المسائي، الصباحي، الخاص، أم جولة أخرى؟',
    askDate: 'ما التاريخ الذي ترغب في الزيارة فيه؟',
    askGuests: 'كم عدد الأشخاص؟ يرجى ذكر عدد البالغين والأطفال.',
    askPickup: 'ما اسم الفندق أو المنطقة للاستلام؟ يمكنك كتابة "لم أحدد بعد".',
    askBuggy: 'هل ترغب في باغي لشخصين أو أربعة أشخاص أم بدون باغي؟',
    complete: (b: any) => `شكراً لك! تفاصيل طلبك:\n\n• الجولة: ${b.tour}\n• التاريخ: ${b.date}\n• الضيوف: ${b.guests}\n• موقع الاستلام: ${b.pickup}\n• الباغي: ${b.buggy}\n\nهذا طلب استفسار وليس حجزاً مؤكداً. يجب على فريقنا تأكيد التوفر والسعر النهائي.`,
    reset: 'بدء طلب جديد',
    inputTour: 'اكتب إجابتك...',
    profileRequired: 'يرجى إدخال الاسم ورقم الهاتف.',
  },
};

function answer(key: string, lang: Lang): string {
  if (lang === 'ar') {
    const ar: Record<string, string> = {
      packages: 'أهم باقاتنا:\n\n• السفاري المسائي: يبدأ من 90 درهماً للشخص. حوالي 7 ساعات، مع قيادة على الكثبان وعشاء شواء وعروض حية.\n• السفاري الصباحي: يبدأ من 500 درهم للسيارة (6–7 أشخاص). حوالي 4 ساعات.\n• السفاري الخاص: يبدأ من 540 درهماً للسيارة (6–7 أشخاص)، مع سيارة وسائق خاصين.\n\nتتوفر رحلات الباغي لشخصين أو أربعة. الأسعار ابتدائية وتخضع للتأكيد.',
      evening: 'السفاري المسائي:\n• يبدأ من 90 درهماً للشخص.\n• المدة حوالي 7 ساعات.\n• قيادة 4x4 على الكثبان، التزلج على الرمال وركوب الجمل.\n• عشاء شواء وعروض مسائية.\nهل ترغب في تجهيز طلب بتاريخ محدد؟',
      morning: 'السفاري الصباحي:\n• يبدأ من 500 درهم للسيارة (6–7 أشخاص).\n• المدة حوالي 4 ساعات.\n• الاستلام عادةً 7:00–7:30 صباحاً.\n• قيادة على الكثبان، التزلج على الرمال وركوب الجمل.\n• لا يشمل عشاء أو عروض المساء.',
      private: 'السفاري الخاص:\n• يبدأ من 540 درهماً للسيارة (6–7 أشخاص).\n• سيارة 4x4 وسائق خاصان.\n• استلام مرن بعد الظهر وأنشطة صحراوية.\n• المدة حوالي 6–7 ساعات.\nتتوفر إضافة الباغي لشخصين أو أربعة.',
      prices: 'الأسعار الابتدائية:\n• المسائي: 90 درهماً للشخص.\n• الصباحي: 500 درهم للسيارة.\n• الخاص: 540 درهماً للسيارة.\nالسعر النهائي يعتمد على التاريخ والخيارات المطلوبة.',
      buggy: 'تتوفر رحلات الباغي لشخصين أو أربعة أشخاص. عادةً تكون إضافة اختيارية وليست ضمن سعر السفاري الأساسي. أرسل التاريخ وعدد الأشخاص لتأكيد السعر والتوفر.',
      pickup: '• الاستلام والتوصيل متوفران من فنادق ومناطق دبي ضمن الباقات الرئيسية.\n• الصباحي عادةً 7:00–7:30 صباحاً.\n• المسائي يكون بعد الظهر ويختلف حسب الموسم والمنطقة.\nقد تُطبق رسوم إضافية خارج دبي.',
      family: 'العائلات مرحب بها في الجولات المناسبة. لا يُنصح بقيادة الكثبان للحامل أو الأطفال دون 3 سنوات أو لمن لديهم مشكلات في الظهر أو الرقبة أو القلب. أخبرنا بأعمار الأطفال لنقترح الخيار الأنسب.',
      dinner: 'السفاري المسائي يشمل عشاء بوفيه شواء، وتتوفر خيارات نباتية عند الطلب. يرجى إبلاغنا بالمتطلبات الغذائية مسبقاً.',
      'other tours': 'يمكننا مساعدتك في جولات دبي وأبوظبي والفجيرة وحَتّا، ورحلات الداو البحرية وتذاكر بعض المعالم السياحية. ما الجولة التي تهمك؟',
      default: 'يسعدني مساعدتك في اختيار الجولة ومعرفة التفاصيل. هل تفضل السفاري الصباحي أم المسائي أم الخاص؟',
    };
    return ar[key] || ar.default;
  }
  const en: Record<string, string> = {
    packages: 'Our main packages:\n\n• Evening Safari: from AED 90/person. About 7 hours, dune drive, BBQ dinner and live shows.\n• Morning Safari: from AED 500/vehicle (6–7 guests). About 4 hours.\n• Private Safari: from AED 540/vehicle (6–7 guests), with a private 4x4 and driver.\n\nBuggy rides for 2 or 4 people are available. Prices are starting rates and need confirmation.',
    evening: 'Evening Desert Safari:\n• From AED 90 per person.\n• Around 7 hours.\n• 4x4 dune drive, sandboarding and camel ride.\n• BBQ dinner and live shows.\nWould you like to enquire for a date?',
    morning: 'Morning Desert Safari:\n• From AED 500 per vehicle (6–7 guests).\n• Around 4 hours.\n• Pickup usually 7:00–7:30 AM.\n• Dune drive, sandboarding and camel ride.\n• Dinner and evening shows are not included.',
    private: 'Private Desert Safari:\n• From AED 540 per vehicle (6–7 guests).\n• Private 4x4 and driver.\n• Flexible afternoon pickup and desert activities.\n• Around 6–7 hours.\nBuggy rides for 2 or 4 people are available as an add-on.',
    prices: 'Starting prices:\n• Evening: AED 90/person.\n• Morning: AED 500/vehicle.\n• Private: AED 540/vehicle.\nFinal pricing depends on your date and selected options.',
    buggy: 'Dune buggy rides are available for 2 or 4 people. They are usually an optional add-on, not part of the standard safari price. Share your date and group size so the team can confirm price and availability.',
    pickup: '• Pickup and drop-off are included from Dubai hotels/areas on the main packages.\n• Morning pickup is usually 7:00–7:30 AM.\n• Evening pickup is in the afternoon and varies by season and area.\nExtra charges may apply outside Dubai.',
    family: 'Families are welcome on suitable tours. Dune bashing is not recommended for pregnant guests, children under 3, or guests with back, neck or heart conditions. Share the children’s ages and we can suggest a suitable option.',
    dinner: 'Evening Safari includes a BBQ buffet dinner. Vegetarian options can be requested. Please share dietary requirements in advance.',
    'other tours': 'We can help with Dubai, Abu Dhabi, Fujairah and Hatta tours, Dhow Cruises and selected attraction tickets. Which tour interests you?',
    default: 'I can help you choose a tour and explain the details. Are you interested in a morning, evening or private safari?',
  };
  return en[key] || en.default;
}

export default function TourChatbot() {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState<Screen>('profile');
  const [lang, setLang] = useState<Lang>('en');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [stage, setStage] = useState<Stage>('main');
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [hasAsked, setHasAsked] = useState(false);
  const [selectedTour, setSelectedTour] = useState<SelectedTour | null>(null);
  const [booking, setBooking] = useState({ tour: '', date: '', guests: '', pickup: '', buggy: '' });
  const endRef = useRef<HTMLDivElement>(null);
  const t = copy[lang];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open, stage, screen]);

  function addBot(text: string) { setMessages(old => [...old, { role: 'bot', text }]); }
  function finishProfile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 6) return;
    setScreen('language');
  }
  function chooseLanguage(value: Lang) {
    setLang(value);
    setScreen('chat');
    setMessages([{ role: 'bot', text: copy[value].greeting(name.trim()) }]);
  }
  function send(raw: string) {
    const value = raw.trim();
    if (!value) return;
    setMessages(old => [...old, { role: 'user', text: value }]);
    setInput('');
    setTopicsOpen(false);
    setHasAsked(true);

    // Always recognize a named safari before the multi-step enquiry stages.
    // This ensures Evening, Morning and Private Safari all show their own
    // details and WhatsApp button, even if the visitor previously tapped
    // "Plan a booking".
    const q = value.toLowerCase();
    let tourKey: SelectedTour['key'] | null = null;
    if (/evening|sunset|مسائي|المساء/.test(q)) tourKey = 'evening';
    else if (/morning|صباحي|الصباح/.test(q)) tourKey = 'morning';
    else if (/private|خاص/.test(q)) tourKey = 'private';

    if (tourKey) {
      const tourDetails: Record<SelectedTour['key'], SelectedTour> = {
        evening: { key: 'evening', en: 'Evening Desert Safari', ar: 'سفاري الصحراء المسائي', price: 'From AED 90 per person', arPrice: 'ابتداءً من 90 درهماً للشخص' },
        morning: { key: 'morning', en: 'Morning Desert Safari', ar: 'سفاري الصحراء الصباحي', price: 'From AED 500 per vehicle (6–7 guests)', arPrice: 'ابتداءً من 500 درهم للسيارة (6–7 أشخاص)' },
        private: { key: 'private', en: 'Private Desert Safari', ar: 'سفاري صحراوي خاص', price: 'From AED 540 per vehicle (6–7 guests)', arPrice: 'ابتداءً من 540 درهماً للسيارة (6–7 أشخاص)' },
      };
      setSelectedTour(tourDetails[tourKey]);
      setBooking(b => ({ ...b, tour: lang === 'ar' ? tourDetails[tourKey].ar : tourDetails[tourKey].en }));
      setStage('main');
      addBot(answer(tourKey, lang));
      return;
    }

    if (stage === 'tour') { setBooking(b => ({ ...b, tour: value })); setStage('date'); addBot(t.askDate); return; }
    if (stage === 'date') { setBooking(b => ({ ...b, date: value })); setStage('guests'); addBot(t.askGuests); return; }
    if (stage === 'guests') { setBooking(b => ({ ...b, guests: value })); setStage('pickup'); addBot(t.askPickup); return; }
    if (stage === 'pickup') { setBooking(b => ({ ...b, pickup: value })); setStage('buggy'); addBot(t.askBuggy); return; }
    if (stage === 'buggy') {
      const details = { ...booking, buggy: value };
      setBooking(details); setStage('complete'); addBot(t.complete(details)); return;
    }

    setSelectedTour(null);
    let key = 'default';
    if (/package|packages|باقات|سفاري/.test(q)) key = 'packages';
    else if (/price|cost|rate|aed|سعر|الأسعار/.test(q)) key = 'prices';
    else if (/buggy|buggies|باغي/.test(q)) key = 'buggy';
    else if (/pickup|pick up|hotel|timing|استلام|فندق|موعد/.test(q)) key = 'pickup';
    else if (/food|dinner|vegetarian|عشاء|طعام/.test(q)) key = 'dinner';
    else if (/child|children|family|kid|طفل|أطفال|عائلة/.test(q)) key = 'family';
    else if (/abu dhabi|fujairah|hatta|cruise|city tour|أبوظبي|الفجيرة|حتا/.test(q)) key = 'other tours';
    addBot(answer(key, lang));
  }
  function startEnquiry() { setStage('tour'); addBot(t.askTour); }
  function backToMain() { setStage('main'); setTopicsOpen(true); addBot(lang === 'ar' ? 'بالطبع. اختر موضوعاً آخر.' : 'Of course. Choose another topic.'); }
  function openTopics() { setTopicsOpen(true); }
  function newEnquiry() { setBooking({ tour: '', date: '', guests: '', pickup: '', buggy: '' }); startEnquiry(); }
  function submitMessage(e: FormEvent<HTMLFormElement>) { e.preventDefault(); send(input); }
  const rtl = lang === 'ar';

  return (
    <div className="ti-chat-root" dir={rtl ? 'rtl' : 'ltr'}>
      {open && <section className="ti-chat-panel" aria-label="TourInUAE customer support chat">
        {screen === 'profile' && <div className="ti-chat-onboard">
          <div className="ti-onboard-mark"><i className="bi bi-compass-fill" /></div>
          <span className="ti-onboard-kicker">TOURINUAE · DUBAI</span>
          <h3>Let’s get started</h3>
          <p>Please share your name and phone number so we can personalise your enquiry.</p>
          <form onSubmit={finishProfile}>
            <label>Your name<input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" autoComplete="name" required /></label>
            <label>Phone number<input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+971 5X XXX XXXX" type="tel" autoComplete="tel" minLength={6} required /></label>
            <button type="submit" disabled={!name.trim() || phone.trim().length < 6}>Continue <i className="bi bi-arrow-right" /></button>
          </form>
          <small>Your details stay in this chat session and are not sent until a booking contact method is connected.</small>
        </div>}
        {screen === 'language' && <div className="ti-chat-onboard">
          <div className="ti-onboard-mark"><i className="bi bi-translate" /></div>
          <span className="ti-onboard-kicker">TOURINUAE · DUBAI</span>
          <h3>Choose your language</h3>
          <p>How would you like to chat with us?</p>
          <button className="ti-language-choice" onClick={() => chooseLanguage('en')}><span>English</span><i className="bi bi-arrow-right" /></button>
          <button className="ti-language-choice" onClick={() => chooseLanguage('ar')} dir="rtl"><span>العربية</span><i className="bi bi-arrow-left" /></button>
          <button className="ti-onboard-back" onClick={() => setScreen('profile')}><i className="bi bi-arrow-left" /> Back</button>
        </div>}
        {screen === 'chat' && <>
          <header className="ti-chat-head">
            <div className="ti-chat-avatar"><i className="bi bi-compass-fill" /></div>
            <div className="ti-chat-brand"><strong>TourInUAE Guest Support</strong><span><i /> {rtl ? 'نسعد بمساعدتك في رحلتك' : 'Here to help with your trip'}</span></div>
            <button className="ti-chat-close" onClick={() => setOpen(false)} aria-label="Close chat"><i className="bi bi-x-lg" /></button>
          </header>
          <div className="ti-chat-body">
            <div className="ti-chat-date">TOURINUAE · DUBAI</div>
            {messages.map((m, i) => <div className={'ti-chat-row ' + (m.role === 'user' ? 'is-user' : 'is-bot')} key={i}>
              {m.role === 'bot' && <span className="ti-mini-avatar"><i className="bi bi-compass-fill" /></span>}
              <div className="ti-chat-bubble">{m.text}</div>
            </div>)}
            {selectedTour && (() => {
              const tourName = rtl ? selectedTour.ar : selectedTour.en;
              const message = rtl
                ? `مرحباً، أرغب في الاستفسار عن الحجز في TourInUAE.\n\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالجولة: ${tourName}\nالسعر المبدئي: ${selectedTour.arPrice}\n\nيرجى تأكيد التوفر والسعر النهائي. هذا طلب استفسار وليس حجزاً مؤكداً.`
                : `Hello TourInUAE, I would like to enquire about booking a tour.\n\nName: ${name}\nPhone: ${phone}\nTour: ${tourName}\nStarting price: ${selectedTour.price}\n\nPlease confirm availability and the final price. This is a booking enquiry, not a confirmed booking.`;
              return <div className="ti-chat-wa-wrap"><a className="ti-chat-wa" href={`https://wa.me/971556260949?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp" /> {rtl ? 'احجز هذه الجولة عبر واتساب' : 'Book this tour on WhatsApp'}</a><small>{rtl ? 'سيتم فتح واتساب مع رسالة جاهزة للإرسال.' : 'WhatsApp will open with your enquiry ready to send.'}</small></div>;
            })()}
            {stage === 'main' && hasAsked && !topicsOpen && <div className="ti-chat-actions ti-chat-more"><span>{t.more}</span><button onClick={openTopics}>{t.showTopics}</button><button onClick={startEnquiry}>{t.booking}</button></div>}
            {stage === 'main' && topicsOpen && <div className="ti-chat-topics"><span>{t.topics}</span><div>{topics.map(topic => <button key={topic.q} onClick={() => send(topic.q)}>{rtl ? topic.ar : topic.label}<i className="bi bi-arrow-up-right" /></button>)}</div></div>}
            {stage === 'main' && !hasAsked && <div className="ti-chat-actions"><button onClick={() => send('packages')}>{t.packages}</button><button onClick={startEnquiry}>{t.booking}</button></div>}
            {stage !== 'main' && stage !== 'complete' && <div className="ti-chat-step"><span>{rtl ? 'طلب الحجز' : 'BOOKING ENQUIRY'}</span><button onClick={backToMain}><i className="bi bi-arrow-left" /> {t.back}</button></div>}
            {stage === 'complete' && <div className="ti-chat-step"><button onClick={backToMain}>{t.back}</button><button onClick={newEnquiry}>{t.reset}</button></div>}
            <div ref={endRef} />
          </div>
          <form className="ti-chat-inputbar" onSubmit={submitMessage}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder={stage === 'main' ? t.placeholder : t.inputTour} aria-label={t.placeholder} />
            <button type="submit" disabled={!input.trim()} aria-label="Send message"><i className="bi bi-send-fill" /></button>
          </form>
          <div className="ti-chat-powered">TOURINUAE · YOUR DUBAI TOUR COMPANION</div>
        </>}
      </section>}
      <button className={'ti-chat-launcher ' + (open ? 'is-open' : '')} onClick={() => setOpen(v => !v)} aria-label={open ? 'Close customer support chat' : 'Chat with TourInUAE'}>
        {open ? <i className="bi bi-x-lg" /> : <><i className="bi bi-chat-dots-fill" /><span>Chat with us</span><b /></>}
      </button>
    </div>
  );
}
