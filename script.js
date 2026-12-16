const STORAGE_BOOKINGS = 'ljCatering.bookings.v1';
const STORAGE_INVENTORY = 'ljCatering.inventory.v1';
const EQUIPMENT = [
  { key: 'tables', label: 'Tables', rate: 1 / 8, unit: 'tables' },
  { key: 'chairs', label: 'Chairs', rate: 1, unit: 'chairs' },
  { key: 'plates', label: 'Plates', rate: 1.5, unit: 'plates' },
  { key: 'glasses', label: 'Glasses', rate: 2.5, unit: 'glasses' },
  { key: 'trays', label: 'Serving trays', rate: 1 / 20, unit: 'trays' }
];
const WORDS = {
  en: {
    workspaceEyebrow: 'LJ CATERING · EVENT WORKSPACE',
    workspaceTitle: 'Good events start with thoughtful details.',
    workspaceIntro: 'Choose a sample role to explore the customer, manager and admin tools. No password is needed.',
    newEnquiry: '+ New enquiry', demoTitle: 'Sample workspace', demoNotice: 'Bookings are stored in this browser only. Roles are for demonstration, not secure logins; use a backend before handling real customer data.',
    customerRole: 'Customer', customerRoleHint: 'My event & messages', managerRole: 'Manager', managerRoleHint: 'Bookings & planning', adminRole: 'Admin', adminRoleHint: 'Operations & insights',
    customerSpace: 'YOUR PRIVATE SPACE', customerHeading: 'Your event, all in one place.', customerDescription: 'Enter the email address used on your enquiry to view its updates and chat.',
    emailAddress: 'Email address', findMyEvents: 'Find my events', noLookupTitle: 'Your next celebration starts here.', noLookupText: 'Submit a booking enquiry, then look it up here with your email address.', startPlanning: 'Start planning →',
    managerDesk: 'MANAGER DESK', managerHeading: 'Every detail, ready for action.', managerDescription: 'Review full customer requests, coordinate the team and keep every event moving.',
    searchBookings: 'Search name, event, venue or email', filterStatus: 'Status', allStatuses: 'All statuses', pending: 'Pending', accepted: 'Accepted', declined: 'Declined', completed: 'Completed',
    selectBooking: 'Select a booking to view the full event brief.', managerEmpty: 'Guest count, menu ideas, dietary needs, budget and equipment estimates will appear here.',
    adminOverview: 'ADMIN OVERVIEW', adminHeading: 'A clear view of the whole operation.', adminDescription: 'Track event volume, equipment demand, inventory and private customer feedback.',
    exportCsv: '↓ Export operations CSV', inventoryHeading: 'Equipment inventory', inventoryHelp: 'Set available stock. Planned allocations are estimated from accepted bookings.',
    ratingsHeading: 'Customer ratings · Admin only', operationsHeading: 'Bookings and equipment outlook', stockControl: 'STOCK CONTROL', privateFeedback: 'PRIVATE FEEDBACK', eventPipeline: 'EVENT PIPELINE',
    privacyNoteTitle: 'Privacy note:', privacyNote: 'ratings are shown only in the Admin view in this sample. For genuine privacy and multi-device access, connect secure storage and role-based authentication.',
    enq: 'Enquiries', acceptedCount: 'Accepted', completedCount: 'Completed', guests: 'Guests', event: 'Event', date: 'Date', venue: 'Venue', service: 'Services', budget: 'Budget', theme: 'Theme & style', menu: 'Food & menu ideas', dietary: 'Dietary needs & allergies', customerNotes: 'Customer notes', contact: 'Contact details', created: 'Enquiry received', estimate: 'Equipment estimate', tables: 'Tables', chairs: 'Chairs', plates: 'Plates', glasses: 'Glasses', trays: 'Serving trays',
    accept: 'Accept booking', decline: 'Decline', markComplete: 'Mark complete', emailCustomer: 'Email customer', savePlan: 'Save event plan', eventPlan: 'Event plan & team notes', checklist: 'Event readiness checklist', chat: 'Event chat', sendMessage: 'Send message', typeMessage: 'Write a message…', qtyAvailable: 'Available', qtyPlanned: 'Planned', qtyRemaining: 'After allocation', saveStock: 'Save stock', noBookings: 'No bookings match your filters.', noEvents: 'No events found for that email. Check the address or submit an enquiry first.', noRatings: 'No customer ratings yet. Completed bookings can be rated from the customer portal.',     rating: 'Your experience', ratingNotReady: 'You can leave a private rating after your event is complete.', ratePrompt: 'How did we do? Your private rating helps our team improve.', submitRating: 'Send private rating', thankRating: 'Thank you. Your feedback has been saved for the Admin team.', rated: 'Rated', exampleData: 'Load example events', sample: 'Sample', noData: 'No bookings yet', sampleLoaded: 'Example events added. They are clearly marked as samples.', saved: 'Saved in this browser.', messageSent: 'Message added to the event chat.', planSaved: 'Event plan saved.', acceptedNotice: 'Booking accepted.', declinedNotice: 'Booking declined.', completeNotice: 'Event marked complete.', stockSaved: 'Inventory saved.', csvDownloaded: 'Operations CSV downloaded.', emptyChat: 'Start a conversation about the event.', readinessVenue: 'Venue confirmed', readinessMenu: 'Menu approved', readinessDeposit: 'Deposit received', readinessSuppliers: 'Suppliers confirmed', readinessGuests: 'Final guest count confirmed', readinessSetup: 'Setup completed', stockWarning: 'Short by', inventoryTotal: 'items', nextStep: 'Next action', pendingDetail: 'Review and respond to this customer enquiry.', noFilter: 'No status filter', eventType: 'Event type', sampleBadge: 'SAMPLE EVENT'
  },
  st: {
    workspaceEyebrow: 'LJ CATERING · SEBAKA SA DIKETSAHALO',
    workspaceTitle: 'Meketjana e metle e qala ka dintlha tse hlokolosi.',
    workspaceIntro: 'Kgetha karolo ho bona disebediswa tsa moreki, molaodi le motsamaisi. Ha ho phasewete e hlokahalang.',
    newEnquiry: '+ Kopo e ntjha', demoTitle: 'Sebaka sa mohlala', demoNotice: 'Dikopo di bolokwa ho sebatli sena feela. Dikaro di bontsha mohlala, ha se ho kena ho sireletsehileng; hokela seva pele o sebedisa dintlha tsa nnete.',
    customerRole: 'Moreki', customerRoleHint: 'Ketsahalo le melaetsa', managerRole: 'Molaodi', managerRoleHint: 'Dikopo le moralo', adminRole: 'Motsamaisi', adminRoleHint: 'Tshebetso le kakaretso',
    customerSpace: 'SEBAKA SA HAO', customerHeading: 'Ketsahalo ya hao, sebakeng se le seng.', customerDescription: 'Kenya imeile eo o e sebedisitseng kopong ho bona ditsebiso le moqoqo.',
    emailAddress: 'Aterese ya imeile', findMyEvents: 'Batla diketsahalo tsa ka', noLookupTitle: 'Mokete wa hao o qala mona.', noLookupText: 'Romela kopo ya ketsahalo, ebe o e batla mona ka imeile ya hao.', startPlanning: 'Qala ho rera →',
    managerDesk: 'TAFOLE YA MOLAODI', managerHeading: 'Dintlha tsohle di loketse ho sebetsoa.', managerDescription: 'Hlahloba dikopo tsohle, hokahanya sehlopha mme o tswele pele ka ketsahalo ka nngwe.',
    searchBookings: 'Batla lebitso, ketsahalo, sebaka kapa imeile', filterStatus: 'Boemo', allStatuses: 'Maemo ohle', pending: 'E emetse', accepted: 'E amohetswe', declined: 'E hannwe', completed: 'E phethilwe',
    selectBooking: 'Kgetha kopo ho bona dintlha tsohle tsa ketsahalo.', managerEmpty: 'Palo ya baeti, dijo, ditlhoko tsa phepo, tekanyetso le disebediswa di tla hlaha mona.',
    adminOverview: 'KAKARETSO YA MOTSAMAI', adminHeading: 'Pono e hlakileng ya tshebetso yohle.', adminDescription: 'Latela diketsahalo, disebediswa, thepa le maikutlo a lekunutu a bareki.',
    exportCsv: '↓ Ntsha CSV ya tshebetso', inventoryHeading: 'Thepa ya disebediswa', inventoryHelp: 'Kenya thepa e teng. Kabo e rerilweng e balwa ho latela dikopo tse amohetsweng.',
    ratingsHeading: 'Ditekanyetso tsa bareki · Motsamaisi feela', operationsHeading: 'Dikopo le thepa e hlokahalang', stockControl: 'TAOLO YA THEPA', privateFeedback: 'MAIKUTLO A LEKUNUTU', eventPipeline: 'TSAMAISO YA DIKETSAHALO',
    privacyNoteTitle: 'Tsebiso ya lekunutu:', privacyNote: 'ditekanyetso di bonwa feela ke Motsamaisi mohlaleng ona. Bakeng sa lekunutu la nnete le disebediswa tse fapaneng, hokela polokelo e sireletsehileng le netefatso ya dikarolo.',
    enq: 'Dikopo', acceptedCount: 'Tse amohetsweng', completedCount: 'Tse phethilweng', guests: 'Baeti', event: 'Ketsahalo', date: 'Letsatsi', venue: 'Sebaka', service: 'Ditshebeletso', budget: 'Tekanyetso', theme: 'Mokgabiso le setaele', menu: 'Dijo tseo o di ratang', dietary: 'Phepo le allergy', customerNotes: 'Dintlha tsa moreki', contact: 'Dintlha tsa puisano', created: 'Kopo e amohetswe', estimate: 'Tekanyo ya thepa', tables: 'Ditafole', chairs: 'Ditulo', plates: 'Dipoleiti', glasses: 'Dikhalase', trays: 'Diterei',
    accept: 'Amohela kopo', decline: 'Hana', markComplete: 'Tshwaea e phethilwe', emailCustomer: 'Imeile moreki', savePlan: 'Boloka moralo', eventPlan: 'Moralo wa ketsahalo le dintlha tsa sehlopha', checklist: 'Lenane la ho itokisa', chat: 'Moqoqo wa ketsahalo', sendMessage: 'Romela molaetsa', typeMessage: 'Ngola molaetsa…', qtyAvailable: 'Tse teng', qtyPlanned: 'Tse rerilweng', qtyRemaining: 'Tse setseng', saveStock: 'Boloka thepa', noBookings: 'Ha ho dikopo tse tsamaellanang le dipatlo tsa hao.', noEvents: 'Ha ho ketsahalo e fumanweng ka imeile eo. Lekola aterese kapa romela kopo pele.', noRatings: 'Ha ho ditekanyetso. Bareki ba ka lekanya dikopo tse phethilweng.',     rating: 'Maikutlo a hao', ratingNotReady: 'O ka romela tekanyetso ya lekunutu ha ketsahalo ya hao e phethilwe.', ratePrompt: 'Re entse jwang? Maikutlo a hao a lekunutu a thusa sehlopha ho ntlafatsa.', submitRating: 'Romela tekanyetso ya lekunutu', thankRating: 'Re a leboha. Maikutlo a hao a boloketswe Motsamaisi.', rated: 'E lekantswe', exampleData: 'Kenya mehlala ya diketsahalo', sample: 'Mohlala', noData: 'Ha ho dikopo', sampleLoaded: 'Mehlala e kentswe. E tshwailwe ka ho hlaka.', saved: 'E bolokilwe sebatling sena.', messageSent: 'Molaetsa o kentswe moqoqong.', planSaved: 'Moralo o bolokilwe.', acceptedNotice: 'Kopo e amohetswe.', declinedNotice: 'Kopo e hannwe.', completeNotice: 'Ketsahalo e tshwailwe e phethilwe.', stockSaved: 'Thepa e bolokilwe.', csvDownloaded: 'CSV e jarollotswe.', emptyChat: 'Qala moqoqo ka ketsahalo ena.', readinessVenue: 'Sebaka se netefaditswe', readinessMenu: 'Lenane la dijo le amohetswe', readinessDeposit: 'Deposit e amohetswe', readinessSuppliers: 'Bafepedi ba netefaditswe', readinessGuests: 'Palo ya baeti e netefaditswe', readinessSetup: 'Tokiso e phethilwe', stockWarning: 'Ho haella ka', inventoryTotal: 'dintho', nextStep: 'Mohato o latelang', pendingDetail: 'Hlahloba kopo ena mme o arabe moreki.', noFilter: 'Ha ho sefe ya boemo', eventType: 'Mofuta wa ketsahalo', sampleBadge: 'MOHLALA'
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = key => (WORDS[language] && WORDS[language][key]) || WORDS.en[key] || key;
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const loadBookings = () => JSON.parse(localStorage.getItem(STORAGE_BOOKINGS) || '[]');
const saveBookings = bookings => localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));
const loadInventory = () => {
  const saved = JSON.parse(localStorage.getItem(STORAGE_INVENTORY) || '{}');
  return Object.fromEntries(EQUIPMENT.map(item => [item.key, Number.isFinite(saved[item.key]) ? saved[item.key] : 0]));
};
const saveInventory = stock => localStorage.setItem(STORAGE_INVENTORY, JSON.stringify(stock));
let language = localStorage.getItem('ljCatering.language') || 'en';
let selectedBookingId = null;
let customerEmail = '';

function showMessage(message) {
  const status = $('#workspaceMessage');
  if (status) {
    status.textContent = message;
    status.classList.add('visible');
    window.setTimeout(() => status.classList.remove('visible'), 3200);
  }
}

function equipmentEstimate(guests) {
  return Object.fromEntries(EQUIPMENT.map(item => [item.key, Math.ceil(Number(guests) * item.rate)]));
}

function applyLanguage() {
  document.documentElement.lang = language === 'st' ? 'st' : 'en';
  $$('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (WORDS[language][key]) element.textContent = t(key);
  });
  $$('[data-i18n-placeholder]').forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  const languageSelect = $('#languageSelect');
  if (languageSelect) languageSelect.value = language;
  renderWorkspace();
}

function setRole(role) {
  $$('.role-tab').forEach(button => {
    const active = button.dataset.role === role;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  $$('[data-panel]').forEach(panel => {
    panel.hidden = panel.dataset.panel !== role;
  });
  renderWorkspace();
}

function renderWorkspace() {
  if (!$('#customerPanel')) return;
  renderCustomerResults();
  renderManager();
  renderAdmin();
}

function statusLabel(status) {
  return t(status === 'completed' ? 'completed' : status);
}

function renderMetrics(container, bookings) {
  if (!container) return;
  const pending = bookings.filter(item => item.status === 'pending').length;
  const accepted = bookings.filter(item => item.status === 'accepted').length;
  const completed = bookings.filter(item => item.status === 'completed').length;
  const guests = bookings.filter(item => item.status !== 'declined').reduce((total, item) => total + Number(item.guests || 0), 0);
  container.innerHTML = [
    metricCard(t('enq'), bookings.length, '✉', `${pending} ${t('pending').toLowerCase()}`),
    metricCard(t('acceptedCount'), accepted, '✓', t('nextStep')),
    metricCard(t('completedCount'), completed, '✧', t('guests') + ': ' + guests)
  ].join('');
}

function metricCard(label, value, icon, note) {
  return `<article class="metric-card"><span class="metric-icon">${icon}</span><div><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong><small>${escapeHTML(note)}</small></div></article>`;
}

function renderCustomerResults() {
  const container = $('#customerResults');
  if (!container || !customerEmail) return;
  const matches = loadBookings().filter(item => item.email.toLowerCase() === customerEmail);
  if (!matches.length) {
    container.innerHTML = `<div class="empty-state"><span>♡</span><h3>${t('noEvents')}</h3></div>`;
    return;
  }
  container.innerHTML = matches.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(renderCustomerBooking).join('');
}

function renderCustomerBooking(item) {
  const chat = item.chat || [];
  const ratingMarkup = item.status !== 'completed'
    ? `<div class="rating-locked"><span>☆ ☆ ☆ ☆ ☆</span><p>${t('ratingNotReady')}</p></div>`
    : item.rating
      ? `<div class="rating-locked"><span>${'★'.repeat(item.rating.stars)}${'☆'.repeat(5 - item.rating.stars)}</span><p>${t('thankRating')}</p></div>`
      : `<form class="rating-form" data-rating-form="${escapeHTML(item.id)}"><strong>${t('ratePrompt')}</strong><div class="star-picker" role="radiogroup" aria-label="${t('rating')}">${[1, 2, 3, 4, 5].map(number => `<label><input type="radio" name="stars" value="${number}" required><span aria-hidden="true">★</span><span class="sr-only">${number} / 5</span></label>`).join('')}</div><textarea name="comment" rows="2" maxlength="400" placeholder="${t('rating')} (optional)"></textarea><button class="btn btn-small" type="submit">${t('submitRating')}</button></form>`;
  return `<article class="customer-event-card">
    <header class="event-card-top"><div><p class="eyebrow">${escapeHTML(item.event)} · ${escapeHTML(formatDate(item.date))}</p><h3>${escapeHTML(item.name)}’s event</h3></div><span class="status-pill status-${escapeHTML(item.status)}">${escapeHTML(statusLabel(item.status))}</span></header>
    <div class="event-progress"><span class="progress-node done">1</span><i class="${item.status !== 'pending' && item.status !== 'declined' ? 'done' : ''}"></i><span class="progress-node ${item.status !== 'pending' && item.status !== 'declined' ? 'done' : ''}">2</span><i class="${item.status === 'completed' ? 'done' : ''}"></i><span class="progress-node ${item.status === 'completed' ? 'done' : ''}">3</span><div><small>${t('pending')}</small><small>${t('accepted')}</small><small>${t('completed')}</small></div></div>
    <div class="customer-summary"><span><small>${t('guests')}</small><b>${escapeHTML(item.guests)}</b></span><span><small>${t('venue')}</small><b>${escapeHTML(item.venue || '—')}</b></span><span><small>${t('service')}</small><b>${escapeHTML(item.service)}</b></span></div>
    ${item.eventPlan ? `<div class="plan-preview"><b>${t('eventPlan')}</b><p>${escapeHTML(item.eventPlan)}</p></div>` : ''}
    ${ratingMarkup}
    ${renderChat(item, 'customer', chat)}
    <form class="chat-compose" data-chat-form="${escapeHTML(item.id)}"><label class="sr-only" for="chat-${escapeHTML(item.id)}">${t('typeMessage')}</label><input id="chat-${escapeHTML(item.id)}" name="message" maxlength="500" required placeholder="${t('typeMessage')}"><button type="submit" aria-label="${t('sendMessage')}">↑</button></form>
  </article>`;
}

function renderChat(item, view, chat) {
  const messages = chat.length ? chat.map(message => `<div class="chat-message ${message.sender === view ? 'mine' : ''}"><p>${escapeHTML(message.text)}</p><small>${escapeHTML(message.sender === 'manager' ? 'LJ Catering team' : item.name)} · ${escapeHTML(formatDateTime(message.at))}</small></div>`).join('') : `<p class="chat-empty">${t('emptyChat')}</p>`;
  return `<div class="event-chat"><h4>${t('chat')} <span>${chat.length}</span></h4><div class="chat-thread">${messages}</div></div>`;
}

function renderManager() {
  const list = $('#managerList');
  if (!list) return;
  const bookings = loadBookings();
  renderMetrics($('#managerMetrics'), bookings);
  const query = ($('#bookingSearch')?.value || '').trim().toLowerCase();
  const status = $('#statusFilter')?.value || 'all';
  const filtered = bookings.filter(item => {
    const haystack = [item.name, item.event, item.venue, item.email, item.phone].join(' ').toLowerCase();
    return (!query || haystack.includes(query)) && (status === 'all' || item.status === status);
  }).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  list.innerHTML = filtered.length ? filtered.map(item => `<button class="booking-list-item ${item.id === selectedBookingId ? 'selected' : ''}" type="button" data-select-booking="${escapeHTML(item.id)}">
      <span class="booking-avatar">${escapeHTML((item.name || '?').trim().charAt(0).toUpperCase())}</span><span class="booking-list-copy"><b>${escapeHTML(item.name)} ${item.sample ? `<small class="sample-tag">${t('sampleBadge')}</small>` : ''}</b><span>${escapeHTML(item.event)} · ${escapeHTML(item.guests)} ${t('guests').toLowerCase()}</span><small>${escapeHTML(formatDate(item.date))} · ${escapeHTML(item.venue || 'Venue TBD')}</small></span><span class="status-pill status-${escapeHTML(item.status)}">${escapeHTML(statusLabel(item.status))}</span>
    </button>`).join('') : `<div class="empty-state compact"><span>✦</span><h3>${t('noBookings')}</h3><button type="button" class="text-button" data-load-samples>${t('exampleData')}</button></div>`;
  const selected = bookings.find(item => item.id === selectedBookingId);
  renderManagerDetail(selected);
}

function renderManagerDetail(item) {
  const detail = $('#bookingDetail');
  if (!detail) return;
  if (!item) {
    detail.innerHTML = `<div class="empty-state"><span>✦</span><h3>${t('selectBooking')}</h3><p>${t('managerEmpty')}</p></div>`;
    return;
  }
  const estimate = equipmentEstimate(item.guests);
  const readiness = [
    ['venueConfirmed', 'readinessVenue'], ['menuApproved', 'readinessMenu'], ['depositReceived', 'readinessDeposit'],
    ['suppliersConfirmed', 'readinessSuppliers'], ['finalGuestsConfirmed', 'readinessGuests'], ['setupCompleted', 'readinessSetup']
  ];
  const actions = item.status === 'pending'
    ? `<button class="btn btn-small" data-booking-action="accepted" data-booking-id="${escapeHTML(item.id)}">${t('accept')}</button><button class="btn btn-small btn-danger" data-booking-action="declined" data-booking-id="${escapeHTML(item.id)}">${t('decline')}</button><button class="btn btn-small btn-outline" data-email-booking="${escapeHTML(item.id)}">${t('emailCustomer')}</button>`
    : item.status === 'accepted'
      ? `<button class="btn btn-small" data-booking-action="completed" data-booking-id="${escapeHTML(item.id)}">${t('markComplete')}</button><button class="btn btn-small btn-outline" data-email-booking="${escapeHTML(item.id)}">${t('emailCustomer')}</button>`
      : `<button class="btn btn-small btn-outline" data-email-booking="${escapeHTML(item.id)}">${t('emailCustomer')}</button>`;
  detail.innerHTML = `<div class="detail-top"><div><p class="eyebrow">${item.sample ? t('sampleBadge') + ' · ' : ''}${escapeHTML(t('created'))} ${escapeHTML(formatDate(item.createdAt))}</p><h3>${escapeHTML(item.event)} <span class="status-pill status-${escapeHTML(item.status)}">${escapeHTML(statusLabel(item.status))}</span></h3></div><div class="detail-actions">${actions}</div></div>
    <section class="detail-section"><h4>${t('contact')}</h4><div class="detail-grid"><div><small>${t('event')}</small><b>${escapeHTML(item.name)}</b></div><div><small>${t('emailAddress')}</small><a href="mailto:${escapeHTML(item.email)}">${escapeHTML(item.email)}</a></div><div><small>Phone / WhatsApp</small><a href="tel:${escapeHTML(item.phone)}">${escapeHTML(item.phone)}</a></div><div><small>${t('date')}</small><b>${escapeHTML(formatDate(item.date))}</b></div><div><small>${t('guests')}</small><b>${escapeHTML(item.guests)}</b></div><div><small>${t('venue')}</small><b>${escapeHTML(item.venue || 'Not specified')}</b></div><div><small>${t('service')}</small><b>${escapeHTML(item.service)}</b></div><div><small>${t('budget')}</small><b>${escapeHTML(item.budget || 'Not decided')}</b></div><div><small>${t('theme')}</small><b>${escapeHTML(item.theme || 'Not specified')}</b></div></div></section>
    <section class="detail-section"><h4>${t('menu')}</h4><p>${escapeHTML(item.menu || 'No menu preferences shared yet.')}</p><h4>${t('dietary')}</h4><p>${escapeHTML(item.dietary || 'No dietary needs noted.')}</p><h4>${t('customerNotes')}</h4><p>${escapeHTML(item.message || 'No extra notes.')}</p></section>
    <section class="detail-section"><h4>${t('estimate')} · ${escapeHTML(item.guests)} ${t('guests').toLowerCase()}</h4><div class="estimate-grid">${EQUIPMENT.map(equipment => `<span><b>${estimate[equipment.key]}</b><small>${t(equipment.key)}</small></span>`).join('')}</div><p class="micro-copy">Planning estimate only. Confirm final quantities with your client and venue.</p></section>
    <section class="detail-section"><h4>${t('eventPlan')}</h4><textarea class="plan-editor" data-plan-for="${escapeHTML(item.id)}" rows="3" placeholder="Timing, menu decisions, décor notes, team assignments…">${escapeHTML(item.eventPlan || '')}</textarea><button class="btn btn-small btn-outline" data-save-plan="${escapeHTML(item.id)}">${t('savePlan')}</button></section>
    <section class="detail-section"><h4>${t('checklist')}</h4><div class="readiness-list">${readiness.map(([key, label]) => `<label><input type="checkbox" data-checklist="${key}" data-booking-id="${escapeHTML(item.id)}" ${item.checklist?.[key] ? 'checked' : ''}><span>${t(label)}</span></label>`).join('')}</div></section>
    ${renderChat(item, 'manager', item.chat || [])}<form class="chat-compose" data-chat-form="${escapeHTML(item.id)}"><label class="sr-only" for="manager-chat-${escapeHTML(item.id)}">${t('typeMessage')}</label><input id="manager-chat-${escapeHTML(item.id)}" name="message" maxlength="500" required placeholder="${t('typeMessage')}"><button type="submit" aria-label="${t('sendMessage')}">↑</button></form>`;
}

function renderAdmin() {
  const container = $('#adminPanel');
  if (!container) return;
  const bookings = loadBookings();
  renderMetrics($('#adminMetrics'), bookings);
  renderInventory(bookings);
  renderRatings(bookings);
  renderOperations(bookings);
}

function renderInventory(bookings) {
  const container = $('#inventoryTable');
  if (!container) return;
  const stock = loadInventory();
  const allocated = Object.fromEntries(EQUIPMENT.map(item => [item.key, bookings.filter(event => event.status === 'accepted').reduce((total, event) => total + equipmentEstimate(event.guests)[item.key], 0)]));
  container.innerHTML = `<div class="inventory-row inventory-head"><span>Item</span><span>${t('qtyAvailable')}</span><span>${t('qtyPlanned')}</span><span>${t('qtyRemaining')}</span></div>${EQUIPMENT.map(item => {
    const remaining = stock[item.key] - allocated[item.key];
    return `<label class="inventory-row"><span><b>${t(item.key)}</b></span><input type="number" min="0" step="1" value="${stock[item.key]}" data-stock-key="${item.key}" aria-label="${t(item.key)} ${t('qtyAvailable')}"><span>${allocated[item.key]}</span><span class="${remaining < 0 ? 'stock-short' : ''}">${remaining < 0 ? `${t('stockWarning')} ${Math.abs(remaining)}` : remaining}</span></label>`;
  }).join('')}<button class="btn btn-small btn-outline inventory-save" type="button" data-save-inventory>${t('saveStock')}</button>`;
}

function renderRatings(bookings) {
  const container = $('#adminRatings');
  if (!container) return;
  const ratings = bookings.filter(item => item.rating).sort((a, b) => b.rating.at.localeCompare(a.rating.at));
  container.innerHTML = ratings.length ? `<div class="rating-summary"><strong>${(ratings.reduce((sum, item) => sum + item.rating.stars, 0) / ratings.length).toFixed(1)}<span>/ 5</span></strong><span>${'★'.repeat(5)}<small>${ratings.length} ${t('rated').toLowerCase()}</small></span></div>${ratings.map(item => `<article class="admin-rating"><div class="rating-stars" aria-label="${item.rating.stars} out of 5">${'★'.repeat(item.rating.stars)}${'☆'.repeat(5 - item.rating.stars)}</div><p>${escapeHTML(item.rating.comment || '—')}</p><small>${escapeHTML(item.name)} · ${escapeHTML(item.event)} · ${escapeHTML(formatDate(item.date))}</small></article>`).join('')}` : `<div class="empty-state compact"><span>☆</span><p>${t('noRatings')}</p></div>`;
}

function renderOperations(bookings) {
  const container = $('#operationsTable');
  if (!container) return;
  if (!bookings.length) {
    container.innerHTML = `<div class="empty-state compact"><p>${t('noData')}</p></div>`;
    return;
  }
  container.innerHTML = `<div class="operations-table-wrap"><table class="operations-table"><thead><tr><th>${t('event')}</th><th>${t('date')}</th><th>${t('guests')}</th><th>${t('filterStatus')}</th>${EQUIPMENT.map(item => `<th>${t(item.key)}</th>`).join('')}</tr></thead><tbody>${bookings.slice().sort((a, b) => a.date.localeCompare(b.date)).map(item => {
    const estimate = equipmentEstimate(item.guests);
    return `<tr><td><b>${escapeHTML(item.name)}</b><small>${escapeHTML(item.event)} · ${escapeHTML(item.venue || '—')}</small></td><td>${escapeHTML(formatDate(item.date))}</td><td>${escapeHTML(item.guests)}</td><td><span class="status-pill status-${escapeHTML(item.status)}">${escapeHTML(statusLabel(item.status))}</span></td>${EQUIPMENT.map(equipment => `<td>${estimate[equipment.key]}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div>`;
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(language === 'st' ? 'st-LS' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateTime(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(language === 'st' ? 'st-LS' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

function updateBooking(id, updater) {
  const bookings = loadBookings();
  const index = bookings.findIndex(item => item.id === id);
  if (index < 0) return;
  bookings[index] = updater(bookings[index]);
  saveBookings(bookings);
  renderWorkspace();
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  const booking = {
    id: globalThis.crypto?.randomUUID?.() || `lj-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    name: values.name.trim(), email: values.email.trim().toLowerCase(), phone: values.phone.trim(),
    event: values.event, date: values.date, guests: Number(values.guests), venue: values.venue.trim(),
    service: values.service, budget: values.budget, theme: values.theme.trim(), menu: values.menu.trim(),
    dietary: values.dietary.trim(), message: values.message.trim(), status: 'pending', eventPlan: '',
    checklist: {}, chat: [], rating: null, sample: false
  };
  if (new Date(`${booking.date}T00:00:00`) < new Date(new Date().toDateString())) {
    $('#formMessage').textContent = 'Please choose a future event date.';
    return;
  }
  const bookings = loadBookings();
  bookings.unshift(booking);
  saveBookings(bookings);
  form.reset();
  $('#formMessage').textContent = 'Thank you! Your enquiry is saved as Pending. Open the customer portal to follow updates.';
  $('#formMessage').classList.add('visible');
  window.setTimeout(() => $('#formMessage')?.classList.remove('visible'), 7000);
}

function sendManagerEmail(id) {
  const booking = loadBookings().find(item => item.id === id);
  if (!booking) return;
  const subject = `LJ Catering update: ${booking.event} on ${formatDate(booking.date)}`;
  const body = `Hello ${booking.name},\n\nThank you for choosing LJ Catering for your ${booking.event.toLowerCase()}. We are happy to work with you and help plan a lovely celebration.\n\nBooking status: ${statusLabel(booking.status)}\nEvent date: ${formatDate(booking.date)}\nGuests: ${booking.guests}\n\n${booking.eventPlan ? `Event plan update:\n${booking.eventPlan}\n\n` : ''}Please reply to this email or continue our conversation in the customer portal.\n\nWarm regards,\nLJ Catering`;
  window.location.href = `mailto:${encodeURIComponent(booking.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function exportOperationsCsv() {
  const bookings = loadBookings();
  const headers = ['Booking ID', 'Received', 'Customer', 'Email', 'Phone', 'Event', 'Date', 'Guests', 'Venue', 'Services', 'Budget', 'Theme', 'Menu', 'Dietary requirements', 'Notes', 'Status', ...EQUIPMENT.map(item => `Estimated ${item.label}`), 'Event plan'];
  const rows = bookings.map(item => [item.id, item.createdAt, item.name, item.email, item.phone, item.event, item.date, item.guests, item.venue, item.service, item.budget, item.theme, item.menu, item.dietary, item.message, item.status, ...EQUIPMENT.map(equipment => equipmentEstimate(item.guests)[equipment.key]), item.eventPlan]);
  const quote = value => {
    let text = String(value ?? '');
    if (/^[\t\r ]*[=+\-@]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  };
  const csv = [headers, ...rows].map(row => row.map(quote).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `lj-catering-operations-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showMessage(t('csvDownloaded'));
}

function addSampleBookings() {
  const existing = loadBookings();
  const now = new Date();
  const date = days => new Date(now.getTime() + days * 86400000).toISOString().slice(0, 10);
  const samples = [
    { name: 'Mpho Nthako', email: 'mpho@example.com', phone: '+266 5000 1200', event: 'Wedding', date: date(42), guests: 120, venue: 'Thaba Bosiu Cultural Village', service: 'Food, décor & event planning', budget: 'M30,000 – M60,000', theme: 'Cream, sage and Basotho blanket accents', menu: 'Braai buffet, salads, papa, vegetarian option and welcome drinks.', dietary: 'One guest has a nut allergy.', message: 'Please include a quiet room for the couple and family photos before sunset.', status: 'pending', eventPlan: '', checklist: {}, chat: [], rating: null },
    { name: 'Teboho Mokoena', email: 'teboho@example.com', phone: '+266 5888 0140', event: 'Corporate event', date: date(24), guests: 64, venue: 'Maseru Convention Centre', service: 'Catering and food service', budget: 'M15,000 – M30,000', theme: 'Forest green and gold', menu: 'Tea/coffee on arrival, buffet lunch and afternoon pastries.', dietary: 'Four vegetarian meals; please label allergens.', message: 'Setup access from 07:00. Final headcount due one week before.', status: 'accepted', eventPlan: '08:00 setup; 09:00 guest arrival and refreshments; 13:00 buffet lunch. Confirm vegetarian labels with kitchen lead.', checklist: { venueConfirmed: true, menuApproved: true, suppliersConfirmed: true }, chat: [{ sender: 'manager', text: 'Thank you, Teboho. We have noted the vegetarian meals and will label the buffet clearly.', at: now.toISOString() }], rating: null },
    { name: 'Lineo Rantšo', email: 'lineo@example.com', phone: '+266 6200 3100', event: 'Graduation', date: date(-10), guests: 48, venue: 'Private garden, Maseru', service: 'Full event support', budget: 'M5,000 – M15,000', theme: 'Blush, white and soft gold', menu: 'Finger foods, celebration cake and non-alcoholic punch.', dietary: 'Gluten-free options for two guests.', message: 'Thank you for making the day feel so warm and special.', status: 'completed', eventPlan: 'Garden layout with shade tent, family photo corner, finger-food table and cake-cutting at 15:00.', checklist: { venueConfirmed: true, menuApproved: true, depositReceived: true, suppliersConfirmed: true, finalGuestsConfirmed: true, setupCompleted: true }, chat: [{ sender: 'manager', text: 'We are looking forward to celebrating with you. The cake and garden setup are confirmed.', at: now.toISOString() }], rating: { stars: 5, comment: 'Beautiful décor, delicious food and such a kind team. Our family loved every minute.', at: now.toISOString() } }
  ].map(item => ({ ...item, id: `sample-${item.name.toLowerCase().replace(/[^a-z]+/g, '-')}`, createdAt: now.toISOString(), sample: true }));
  saveBookings([...existing, ...samples.filter(sample => !existing.some(item => item.id === sample.id))]);
  renderWorkspace();
  showMessage(t('sampleLoaded'));
}

$('#bookingForm')?.addEventListener('submit', handleBookingSubmit);
$('#customerLookup')?.addEventListener('submit', event => {
  event.preventDefault();
  customerEmail = $('#customerEmail').value.trim().toLowerCase();
  renderCustomerResults();
});
$('#languageSelect')?.addEventListener('change', event => {
  language = event.currentTarget.value;
  localStorage.setItem('ljCatering.language', language);
  applyLanguage();
});
$$('.role-tab').forEach(button => button.addEventListener('click', () => setRole(button.dataset.role)));
$('#bookingSearch')?.addEventListener('input', renderManager);
$('#statusFilter')?.addEventListener('change', renderManager);
$('#managerList')?.addEventListener('click', event => {
  const select = event.target.closest('[data-select-booking]');
  const samples = event.target.closest('[data-load-samples]');
  if (select) {
    selectedBookingId = select.dataset.selectBooking;
    renderManager();
  } else if (samples) addSampleBookings();
});
$('#bookingDetail')?.addEventListener('click', event => {
  const action = event.target.closest('[data-booking-action]');
  const email = event.target.closest('[data-email-booking]');
  const savePlan = event.target.closest('[data-save-plan]');
  if (action) {
    const status = action.dataset.bookingAction;
    updateBooking(action.dataset.bookingId, booking => ({ ...booking, status }));
    showMessage(t(status === 'accepted' ? 'acceptedNotice' : status === 'declined' ? 'declinedNotice' : 'completeNotice'));
  } else if (email) {
    sendManagerEmail(email.dataset.emailBooking);
  } else if (savePlan) {
    const plan = $(`[data-plan-for="${CSS.escape(savePlan.dataset.savePlan)}"]`, $('#bookingDetail')).value.trim();
    updateBooking(savePlan.dataset.savePlan, booking => ({ ...booking, eventPlan: plan }));
    showMessage(t('planSaved'));
  }
});
$('#bookingDetail')?.addEventListener('change', event => {
  const checkbox = event.target.closest('[data-checklist]');
  if (!checkbox) return;
  updateBooking(checkbox.dataset.bookingId, booking => ({
    ...booking, checklist: { ...(booking.checklist || {}), [checkbox.dataset.checklist]: checkbox.checked }
  }));
});
document.addEventListener('submit', event => {
  const chatForm = event.target.closest('[data-chat-form]');
  const ratingForm = event.target.closest('[data-rating-form]');
  if (chatForm) {
    event.preventDefault();
    const message = new FormData(chatForm).get('message').trim();
    if (!message) return;
    const id = chatForm.dataset.chatForm;
    const isCustomer = chatForm.closest('#customerResults') !== null;
    updateBooking(id, booking => ({ ...booking, chat: [...(booking.chat || []), { sender: isCustomer ? 'customer' : 'manager', text: message, at: new Date().toISOString() }] }));
    showMessage(t('messageSent'));
  } else if (ratingForm) {
    event.preventDefault();
    const values = new FormData(ratingForm);
    const stars = Number(values.get('stars'));
    if (stars < 1 || stars > 5) return;
    updateBooking(ratingForm.dataset.ratingForm, booking => ({
      ...booking, rating: { stars, comment: String(values.get('comment') || '').trim(), at: new Date().toISOString() }
    }));
    showMessage(t('thankRating'));
  }
});
$('#adminPanel')?.addEventListener('click', event => {
  if (event.target.closest('[data-save-inventory]')) {
    const stock = {};
    $$('[data-stock-key]', $('#adminPanel')).forEach(input => { stock[input.dataset.stockKey] = Math.max(0, Math.floor(Number(input.value) || 0)); });
    saveInventory(stock);
    renderInventory(loadBookings());
    showMessage(t('stockSaved'));
  }
});
$('#exportCsv')?.addEventListener('click', exportOperationsCsv);
document.querySelector('.menu-toggle')?.addEventListener('click', () => document.querySelector('nav')?.classList.toggle('open'));
if ($('#customerPanel')) {
  const hashRole = window.location.hash === '#customer' ? 'customer' : window.location.hash === '#manager' ? 'manager' : window.location.hash === '#admin' ? 'admin' : null;
  applyLanguage();
  setRole(hashRole || 'customer');
}
