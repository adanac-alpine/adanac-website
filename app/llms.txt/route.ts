import { EXTRA_PERSON_PRICE, PACKAGES, money } from '@/lib/aiSavings'
import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from '@/lib/site'

// A plain-text summary for AI assistants (llmstxt.org format). Prices come from the calculator's data.
export const dynamic = 'force-static'

const packages = PACKAGES.map(
  (p) =>
    `- ${p.name}: ${p.fromPrice ? 'from ' : ''}${money(p.price)}, set up in ${p.days} ${p.days === 1 ? 'day' : 'days'}. ${p.items.join('; ')}.`,
).join('\n')

const body = `# Adanac Alpine Advisory Inc.

> Independent consulting practice in British Columbia, Canada, run by Sergey Pochikovskiy. Business analysis for digital banking projects at credit unions, banks and FinTechs, and AI assistant setup for BC small businesses.

## Digital banking services

- VeriPark VeriChannel migration: requirements, scope classification, vendor coordination, testing and go-live preparation for credit unions.
- Backbase business analysis: requirements, scope, pre-sales and post-sales support, mainly for commercial banking digital channels.
- Salesforce Financial Services Cloud: requirements, stakeholder coordination, data quality and case management for credit unions.

## AI assistant setup packages

One-time prices in CAD, before GST. Each covers up to 3 people; each extra person is ${money(EXTRA_PERSON_PRICE)}. Remote anywhere in BC, on-site in Squamish. The AI subscription is separate.

${packages}

## Pages

- [Home](${SITE_URL}): services, background, credentials and past projects
- [AI assistant setup](${SITE_URL}/ai-savings): packages, time-savings calculator and common questions
- [Privacy Policy](${SITE_URL}/privacy)
- [Terms of Service](${SITE_URL}/terms)

## Contact

- Email: ${CONTACT_EMAIL}
- LinkedIn: ${LINKEDIN_URL}
`

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
