import { metric } from '@vercel/functions';

const CURRENCIES = {
  USD: { symbol: '$', rate: 1, roundTo: 50 },
  GBP: { symbol: '£', rate: 0.79, roundTo: 50 },
  EUR: { symbol: '€', rate: 0.92, roundTo: 50 },
  AED: { symbol: 'AED ', rate: 3.67, roundTo: 100 },
  SGD: { symbol: 'S$', rate: 1.35, roundTo: 50 },
  AUD: { symbol: 'A$', rate: 1.54, roundTo: 50 },
  INR: { symbol: '₹', rate: 84, roundTo: 1000 },
};

const SERVICE_BASE_USD = {
  'Business Registration & Compliance': [650, 1600],
  'International SEO & Digital Growth': [950, 2400],
  'Manpower & Staffing Solutions': [800, 2200],
  'Domestic & Overseas Placement Services': [1100, 2800],
  'Brand & Sales Growth': [900, 2200],
  'International B2B Lead Generation': [850, 2100],
  'Export & International Trade': [950, 2500],
  'Business Strategy & Market Entry': [750, 1900],
  'Operations & Supply Chain Management': [900, 2400],
  'Data & AI-Ready Operations': [600, 1600],
};

function roundCurrency(amount, step) {
  return Math.max(step, Math.round(amount / step) * step);
}

function formatMoney(amount, currencyCode) {
  const cfg = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const formatted = amount.toLocaleString('en-US');
  return `${cfg.symbol}${formatted}`;
}

export async function POST(request) {
  const startedAt = performance.now();
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      metric('roadmap.generated', 1, { outcome: 'bad_request', currency: 'USD' });
      return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
    }

    const stage = typeof body?.stage === 'string' ? body.stage : 'Expanding Internationally';
    const countries = Array.isArray(body?.countries) && body.countries.length > 0
      ? body.countries.slice(0, 7).map((c) => String(c))
      : ['UAE & GCC'];
    const services = Array.isArray(body?.services) && body.services.length > 0
      ? body.services.slice(0, 10).map((s) => String(s))
      : ['International SEO & Digital Growth'];
    const urgency = typeof body?.urgency === 'string' ? body.urgency : 'Within 30 days';
    const currencyCode = CURRENCIES[body?.currency] ? body.currency : 'USD';
    const cfg = CURRENCIES[currencyCode];

    // Calculate USD range + bundle discount
    let rawMinUsd = 0;
    let rawMaxUsd = 0;
    services.forEach((srv) => {
      const pair = SERVICE_BASE_USD[srv] || [800, 2000];
      rawMinUsd += pair[0];
      rawMaxUsd += pair[1];
    });

    // Multi-corridor localization factor (10% per extra corridor beyond 1, capped at +40%)
    const corridorMultiplier = 1 + Math.min(0.4, Math.max(0, countries.length - 1) * 0.1);
    rawMinUsd *= corridorMultiplier;
    rawMaxUsd *= corridorMultiplier;

    const bundleSavingsPercent = services.length >= 4 ? 20 : services.length >= 2 ? 12 : 0;
    const discountFactor = 1 - bundleSavingsPercent / 100;
    rawMinUsd *= discountFactor;
    rawMaxUsd *= discountFactor;

    const minEstimate = roundCurrency(rawMinUsd * cfg.rate, cfg.roundTo);
    const maxEstimate = roundCurrency(rawMaxUsd * cfg.rate, cfg.roundTo);
    const formattedRange = `${formatMoney(minEstimate, currencyCode)} – ${formatMoney(maxEstimate, currencyCode)}`;

    let recommendedModel = 'Custom Multi-Service Bundle';
    if (services.length === 1) {
      recommendedModel = 'Single Service (Standalone)';
    } else if (services.length >= 6) {
      recommendedModel = 'Enterprise Full-Lifecycle Package';
    } else if (
      services.includes('Business Registration & Compliance') &&
      (services.includes('Brand & Sales Growth') || services.includes('International SEO & Digital Growth')) &&
      services.length <= 4
    ) {
      recommendedModel = 'Launch Package';
    } else if (
      (services.includes('International SEO & Digital Growth') || services.includes('International B2B Lead Generation')) &&
      services.length >= 2 &&
      services.length <= 5
    ) {
      recommendedModel = 'Scale Package';
    }

    const baseWeeks = services.length === 1 ? 3 : services.length <= 3 ? 6 : 10;
    const estimatedWeeks = urgency.toLowerCase().includes('immediate') ? Math.max(2, baseWeeks - 1) : baseWeeks;

    const countryListText = countries.join(', ');
    const hasSetup = services.some((s) => s.includes('Registration') || s.includes('Strategy') || s.includes('Brand'));
    const hasPeople = services.some((s) => s.includes('Manpower') || s.includes('Placement') || s.includes('Operations'));
    const hasGrowth = services.some((s) => s.includes('SEO') || s.includes('Lead') || s.includes('Export') || s.includes('Data'));

    const timeline = [
      {
        phase: 'Phase 01 · Diagnostic & Architecture',
        weeks: 'Week 1',
        deliverables: `Audit current readiness for ${countryListText}, finalize scope across ${services.length} selected capability area(s), and lock KPIs.`,
      },
      {
        phase: 'Phase 02 · Foundation & Setup',
        weeks: hasSetup ? 'Weeks 1–3' : 'Weeks 1–2',
        deliverables: hasSetup
          ? `Execute entity/compliance filings, brand positioning, and conversion architecture tailored to ${countryListText}.`
          : `Configure tracking, technical infrastructure, and target-corridor playbooks for ${countryListText}.`,
      },
      {
        phase: 'Phase 03 · Talent & Demand Activation',
        weeks: `Weeks 2–${Math.max(4, estimatedWeeks - 1)}`,
        deliverables: [
          hasPeople ? 'Shortlist & onboard vetted manpower / overseas placements.' : null,
          hasGrowth ? 'Deploy technical SEO, regional pages, verified B2B prospect lists & outbound.' : null,
          !hasPeople && !hasGrowth ? 'Execute core workstreams with weekly founder-led review checkpoints.' : null,
        ].filter(Boolean).join(' '),
      },
      {
        phase: 'Phase 04 · Scale & Compounding ROI',
        weeks: `Week ${estimatedWeeks}+`,
        deliverables: `Weekly conversion, search-ranking, and revenue reporting with seamless expansion across ${countryListText}.`,
      },
    ];

    const blueprintId = 'BP-2026-' + Math.floor(1000 + Math.random() * 9000);

    metric('roadmap.generated', 1, { outcome: 'success', currency: currencyCode });
    return Response.json({
      blueprintId,
      stage,
      countries,
      services,
      urgency,
      currency: currencyCode,
      minEstimate,
      maxEstimate,
      formattedRange,
      bundleSavingsPercent,
      recommendedModel,
      estimatedWeeks,
      timeline,
      nextStepSummary: `${recommendedModel} for ${countryListText} (${services.join(', ')}) · Est. ${formattedRange}`,
    });
  } catch (error) {
    console.error('Roadmap generator error:', error);
    metric('roadmap.generated', 1, { outcome: 'error', currency: 'USD' });
    return Response.json({ error: 'Unable to generate growth roadmap.' }, { status: 500 });
  } finally {
    metric('roadmap.duration_ms', Math.round(performance.now() - startedAt));
  }
}
