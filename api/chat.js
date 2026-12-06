import { metric } from '@vercel/functions';

const SERVICE_CATALOG = [
  {
    id: 'business-registration',
    name: 'Business Registration & Compliance',
    url: '/services/business-registration',
    keywords: ['register', 'registration', 'incorporate', 'company', 'llc', 'ltd', 'pvt', 'gst', 'iec', 'freezone', 'mainland', 'license', 'compliance', 'setup', 'entity'],
    summary: 'We coordinate entity incorporation, GST/MSME/IEC export licensing in India, and company setup across UAE (Dubai/Abu Dhabi Freezone & Mainland), UK Ltd, US LLC, and Singapore Pte Ltd — typically in 5–21 business days.',
  },
  {
    id: 'seo-digital-growth',
    name: 'International SEO & Digital Growth',
    url: '/services/seo-digital-growth',
    keywords: ['seo', 'search', 'google', 'rank', 'ranking', 'website', 'web', 'hreflang', 'schema', 'traffic', 'digital', 'core web vitals'],
    summary: 'We build fast, animated, SEO-ready websites with multi-country hreflang architecture, JSON-LD schema, and high-intent commercial landing pages targeting the USA, UK, UAE, Europe, Singapore, Australia, and India.',
  },
  {
    id: 'manpower-solutions',
    name: 'Manpower & Staffing Solutions',
    url: '/services/manpower-solutions',
    keywords: ['manpower', 'staff', 'staffing', 'workers', 'tailor', 'factory', 'bulk', 'offshore', 'remote', 'team', 'hire', 'hiring'],
    summary: 'We supply vetted floor & supervisory manpower in Tiruppur/India within 3–5 working days, plus dedicated offshore back-office, accounting, data, and sales-research pods aligned to UAE, UK, EU, or US hours.',
  },
  {
    id: 'placement-services',
    name: 'Domestic & Overseas Placement Services',
    url: '/services/placement-services',
    keywords: ['placement', 'overseas', 'abroad', 'job', 'jobs', 'recruit', 'recruitment', 'executive', 'engineer', 'dubai job', 'gcc', 'candidate'],
    summary: 'We place vetted permanent, technical, engineering, finance, sales, and skilled-trade talent for employers across UAE, Saudi Arabia, Qatar, UK, Germany, Singapore, and India.',
  },
  {
    id: 'brand-sales-growth',
    name: 'Brand & Sales Growth',
    url: '/services/brand-sales-growth',
    keywords: ['brand', 'branding', 'pitch', 'deck', 'offer', 'funnel', 'conversion', 'crm', 'positioning', 'messaging'],
    summary: 'We structure international offer tiers, executive pitch decks, high-converting landing funnels, and CRM sales workflows so new and expanding companies convert global traffic into signed deals.',
  },
  {
    id: 'lead-generation',
    name: 'International B2B Lead Generation',
    url: '/services/lead-generation',
    keywords: ['lead', 'leads', 'sales', 'b2b', 'outbound', 'prospect', 'prospects', 'clients', 'outreach', 'pipeline', 'buyers', 'customers'],
    summary: 'We deliver human-verified B2B buyer lists and multi-channel email/LinkedIn outreach across the USA, UK, UAE/GCC, Germany, Netherlands, Scandinavia, Singapore, Australia, and India — active within 10–14 days.',
  },
  {
    id: 'export-trade',
    name: 'Export & International Trade',
    url: '/services/export-trade',
    keywords: ['export', 'import', 'trade', 'tiruppur', 'knitwear', 'garment', 'apparel', 'sourcing', 'factory', 'handbook', 'playbook', 'buyer', 'incoterms'],
    summary: 'From Tiruppur HQ, we guide Indian exporters into Europe, UK, US, and GCC markets and run on-the-ground factory verification for overseas buyers (plus our $39 Tiruppur Buyer\'s Handbook at /playbook).',
  },
  {
    id: 'business-strategy',
    name: 'Business Strategy & Market Entry',
    url: '/services/business-strategy',
    keywords: ['strategy', 'market entry', 'roadmap', 'pricing', 'expand', 'expansion', 'plan', 'consulting'],
    summary: 'We build 12–24 month cross-border expansion roadmaps, pricing frameworks, and market-entry plans tailored to SMEs, exporters, and founders.',
  },
  {
    id: 'operations-management',
    name: 'Operations & Supply Chain Management',
    url: '/services/operations-management',
    keywords: ['operations', 'ops', 'supply chain', 'vendor', 'logistics', 'production', 'sop', 'delivery'],
    summary: 'We fix margin leaks through SOP engineering, vendor SLA governance, production scheduling, and domestic/export logistics coordination.',
  },
  {
    id: 'data-services',
    name: 'Data & AI Operations',
    url: '/services/data-services',
    keywords: ['data', 'ai', 'annotation', 'labeling', 'cleaning', 'enrichment', 'catalogue', 'research', 'analytics'],
    summary: 'Our managed India data team handles web research, CRM enrichment, e-commerce catalogue prep, cleaning, and AI annotation with auditable SLA accuracy.',
  },
];

const COUNTRY_CORRIDORS = [
  { name: 'UAE & GCC', keywords: ['uae', 'dubai', 'abu dhabi', 'gcc', 'saudi', 'riyadh', 'qatar', 'doha', 'middle east'], note: 'Live daily IST–GST overlap. Strong demand for Dubai/Abu Dhabi Freezone & Mainland setup, overseas technical/sales placements, local SEO, and B2B distributor outreach.' },
  { name: 'United Kingdom', keywords: ['uk', 'united kingdom', 'london', 'britain', 'england', 'manchester'], note: 'UK Ltd setup coordination, en-GB technical SEO, offshore back-office staffing aligned to GMT/BST, and direct Tiruppur knitwear sourcing.' },
  { name: 'United States', keywords: ['us', 'usa', 'united states', 'america', 'new york', 'texas', 'california'], note: 'US LLC setup coordination, high-intent US SEO & conversion sites, outbound B2B lead generation, and dedicated offshore ops/data pods.' },
  { name: 'Europe & Scandinavia', keywords: ['europe', 'eu', 'germany', 'berlin', 'netherlands', 'amsterdam', 'sweden', 'stockholm', 'norway', 'denmark', 'nordic', 'scandinavia'], note: 'CET/CEST overlap. Proven export buyer matching, B2B prospecting across DACH/Benelux/Nordics, compliance-ready sourcing, and technical placements.' },
  { name: 'Singapore & APAC', keywords: ['singapore', 'apac', 'asia', 'malaysia', 'kuala lumpur', 'southeast asia'], note: 'Full SGT workday overlap for Singapore Pte Ltd coordination, APAC SEO, regional trade consulting, and enterprise B2B outreach.' },
  { name: 'Australia', keywords: ['australia', 'sydney', 'melbourne', 'brisbane'], note: 'Australian SEO & web conversion, cost-efficient remote ops & e-commerce catalogue teams, and verified apparel sourcing.' },
  { name: 'India', keywords: ['india', 'tiruppur', 'tamil nadu', 'chennai', 'bangalore', 'bengaluru', 'mumbai', 'delhi'], note: 'HQ in Tiruppur, Tamil Nadu (GST 33FOPPR0109H1ZW). Pvt Ltd/LLP/GST/IEC registrations, bulk factory & corporate staffing, pan-India SEO, and export readiness.' },
];

function detectContext(text, currentPage) {
  const lower = (text || '').toLowerCase();
  const detectedServices = SERVICE_CATALOG.filter((s) =>
    s.keywords.some((kw) => lower.includes(kw))
  );
  const detectedCountries = COUNTRY_CORRIDORS.filter((c) =>
    c.keywords.some((kw) => lower.includes(kw))
  );

  // Page-level fallback context if user says "this service" or asks generically
  if (detectedServices.length === 0 && currentPage) {
    const pageMatch = SERVICE_CATALOG.find((s) => currentPage.includes(s.id));
    if (pageMatch) detectedServices.push(pageMatch);
  }

  return { detectedServices, detectedCountries };
}

function buildDeterministicReply(message, currentPage) {
  const lower = (message || '').toLowerCase();
  const { detectedServices, detectedCountries } = detectContext(message, currentPage);

  const wantsPrice = /price|cost|quote|budget|fee|how much|package|pricing|estimate|rate/.test(lower);
  const wantsBook = /book|call|consult|meeting|schedule|talk|slot|whatsapp|contact/.test(lower);
  const wantsStandalone = /separate|standalone|single|only one|individual|a la carte/.test(lower);
  const wantsAll = /everything|all|full|registration to sales|end to end|start a business|new business/.test(lower);

  const parts = [];
  const actions = [];
  let quickReplies = [];

  if (wantsBook) {
    parts.push('You can pick a live consultation slot converted to your local time zone right in our Booking Desk below, or message Richerd & team directly on WhatsApp (+91 99449 58020).');
    actions.push({ label: 'Pick a Live Time Slot', type: 'book', value: '#contact' });
    actions.push({ label: 'Launch Growth Planner', type: 'wizard', value: '#diagnostic' });
    actions.push({ label: 'WhatsApp Now', type: 'whatsapp', value: 'https://wa.me/919944958020?text=' + encodeURIComponent('Hi Richie&Richie Agency, I would like to book an international consultation.') });
    quickReplies = ['Estimate my package cost', 'Which countries do you cover?', 'Can I hire one service only?'];
  } else if (wantsAll) {
    parts.push('Our End-to-End Lifecycle covers all 5 stages: (1) Business Registration & Compliance, (2) Brand & Animated SEO Web, (3) Manpower Staffing & Overseas Placement, (4) International SEO, and (5) B2B Lead Gen & Export Sales.');
    parts.push('Use the Interactive Growth Diagnostic Wizard to generate a live phased timeline and multi-currency estimate tailored to your target countries.');
    actions.push({ label: 'Open Growth Diagnostic', type: 'wizard', value: '#diagnostic' });
    actions.push({ label: 'Book Full-Lifecycle Call', type: 'book', value: '#contact' });
    quickReplies = ['Estimate for UAE & UK', 'How fast can we launch?', 'What is included in Scale?'];
  } else if (detectedServices.length > 0 || detectedCountries.length > 0) {
    if (detectedServices.length > 0) {
      const top = detectedServices[0];
      parts.push(top.summary);
      actions.push({ label: `View ${top.name}`, type: 'link', value: top.url });
      if (detectedServices.length > 1) {
        parts.push(`You can also bundle ${detectedServices.map((s) => s.name).join(' + ')} together for 12%–20% package savings.`);
      }
    }
    if (detectedCountries.length > 0) {
      const c = detectedCountries[0];
      parts.push(`${c.name} corridor: ${c.note}`);
    }
    if (wantsPrice) {
      parts.push('For instant multi-currency estimates (USD, GBP, EUR, AED, SGD, AUD, INR), run the 4-step Interactive Growth Planner — it builds a live roadmap and pricing range in seconds.');
    } else {
      parts.push('Every service can be hired standalone or combined into a custom international package.');
    }
    actions.push({ label: 'Generate Live Roadmap & Quote', type: 'wizard', value: '#diagnostic' });
    actions.push({ label: 'Book Consultation Slot', type: 'book', value: '#contact' });
    quickReplies = ['Get cost estimate in USD/AED/GBP', 'Book a consultation slot', 'Can we bundle SEO + Leads?'];
  } else if (wantsPrice || wantsStandalone) {
    parts.push('Yes — you can hire any of our 10 services separately (standalone) or combine multiple services for automatic bundle savings (12% off 2–3 services, 20% off 4+ services).');
    parts.push('Click "Generate Live Roadmap & Quote" to select your stage, target countries, and currency for an instant tailored estimate.');
    actions.push({ label: 'Open Growth Planner', type: 'wizard', value: '#diagnostic' });
    actions.push({ label: 'Book a Quote Call', type: 'book', value: '#contact' });
    quickReplies = ['Business Registration + SEO', 'Overseas Placement for UAE', 'International B2B Leads'];
  } else {
    parts.push('Welcome to Richie&Richie Agency! Tell me your target country (e.g., UAE, UK, USA, Germany, Singapore, Australia, India) and what you need — company registration, international SEO, manpower/placement, or B2B sales — and I will map the fastest path.');
    actions.push({ label: 'Run 4-Step Growth Planner', type: 'wizard', value: '#diagnostic' });
    actions.push({ label: 'Book Live Time Slot', type: 'book', value: '#contact' });
    quickReplies = ['Start from registration to sales', 'International SEO for UK & USA', 'Hiring & placement for UAE/GCC', 'Estimate cost in my currency'];
  }

  return {
    reply: parts.join('\n\n'),
    quickReplies,
    suggestedActions: actions,
    detectedCountries: detectedCountries.map((c) => c.name),
    detectedServices: detectedServices.map((s) => s.name),
  };
}

async function tryOptionalGateway(message, history, currentPage) {
  const apiKey = process.env.AI_GATEWAY_API_KEY;
  if (!apiKey) return null;

  const model = process.env.AI_GATEWAY_MODEL || 'openai/gpt-4o-mini';
  const systemPrompt =
    'You are the Live Growth Concierge for Richie&Richie Agency (headquartered in Tiruppur, India; GST 33FOPPR0109H1ZW; serving UAE/GCC, UK, USA, Germany, Netherlands, Scandinavia, Singapore, Australia, and India). ' +
    'You help visitors choose between standalone services (Business Registration, International SEO & Animated Web, Manpower & Staffing, Domestic & Overseas Placement, Brand & Sales Growth, B2B Lead Generation, Export & Trade, Business Strategy, Operations Management, Data & AI Ops) or bundled Launch/Scale/Enterprise packages. ' +
    'Keep replies crisp (2-4 sentences), practical, and encourage them to run the Growth Diagnostic Planner or pick a live consultation slot. Current page: ' +
    (currentPage || '/');

  const safeHistory = Array.isArray(history)
    ? history.slice(-6).map((m) => ({
        role: m && m.role === 'user' ? 'user' : 'assistant',
        content: String((m && m.content) || '').slice(0, 600),
      }))
    : [];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const res = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 280,
        messages: [
          { role: 'system', content: systemPrompt },
          ...safeHistory,
          { role: 'user', content: message },
        ],
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    return typeof content === 'string' && content.trim() ? content.trim() : null;
  } catch (err) {
    console.error('AI gateway fallback triggered:', err?.message || err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request) {
  const startedAt = performance.now();
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      metric('concierge.messages', 1, { outcome: 'bad_request', mode: 'deterministic' });
      return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
    }

    const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 1000) : '';
    const currentPage = typeof body?.currentPage === 'string' ? body.currentPage.slice(0, 160) : '/';
    const history = Array.isArray(body?.history) ? body.history : [];

    if (!message) {
      metric('concierge.messages', 1, { outcome: 'validation_error', mode: 'deterministic' });
      return Response.json({ error: 'Please enter a message.' }, { status: 400 });
    }

    const base = buildDeterministicReply(message, currentPage);
    const aiReply = await tryOptionalGateway(message, history, currentPage);
    const mode = aiReply ? 'ai_gateway' : 'deterministic';

    metric('concierge.messages', 1, { outcome: 'success', mode });
    return Response.json({
      reply: aiReply || base.reply,
      quickReplies: base.quickReplies,
      suggestedActions: base.suggestedActions,
      detectedCountries: base.detectedCountries,
      detectedServices: base.detectedServices,
      mode,
    });
  } catch (error) {
    console.error('Concierge handler error:', error);
    metric('concierge.messages', 1, { outcome: 'error', mode: 'deterministic' });
    return Response.json({ error: 'Unable to process chat request right now.' }, { status: 500 });
  } finally {
    metric('concierge.duration_ms', Math.round(performance.now() - startedAt));
  }
}
