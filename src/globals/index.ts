import type { GlobalConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

import { anyone, isAdmin, isEditor } from '@/access/roles'
import { revalidateGlobal } from '@/hooks/revalidate'

export const LAND_ACKNOWLEDGMENT =
  'We acknowledge that we grow on the unceded traditional territories of the xʷməθkʷəy̓əm (Musqueam), Sḵwx̱wú7mesh (Squamish), and səlilwətaɬ (Tsleil-Waututh) Nations.'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: isEditor },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'contactEmail', type: 'email', defaultValue: 'hello@farefarms.ca', required: true },
    { name: 'gardenName', type: 'text', defaultValue: 'Trillium Park Garden' },
    { name: 'gardenAddress', type: 'textarea', defaultValue: 'False Creek Flats\nVancouver, BC' },
    { name: 'gardenHours', type: 'text', defaultValue: 'Saturdays 10 AM – 2 PM, and during events' },
    { name: 'landAcknowledgment', type: 'textarea', defaultValue: LAND_ACKNOWLEDGMENT, required: true },
    {
      name: 'privacyContact',
      type: 'email',
      defaultValue: 'hello@farefarms.ca',
      admin: { description: 'Where people can ask to see, correct or delete their data.' },
    },
    {
      name: 'social',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'navigation',
      type: 'array',
      label: 'Primary navigation',
      defaultValue: [
        { label: 'Home', href: '/' },
        { label: 'Our Roots', href: '/our-roots' },
        { label: 'Learn', href: '/learn' },
        { label: 'Land & Gardens', href: '/land-and-gardens' },
        { label: 'Food & Culture', href: '/food-and-culture' },
        { label: 'Events & Community', href: '/events' },
        { label: 'Marketplace', href: '/marketplace' },
      ],
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
    {
      name: 'menu',
      type: 'array',
      label: 'Full-screen menu',
      defaultValue: [
        { label: 'Home', href: '/', blurb: 'Start here — who we are and what we grow' },
        { label: 'Our Roots', href: '/our-roots', blurb: 'Our story, our values and the growers before us' },
        { label: 'Learn', href: '/learn', blurb: 'The Knowledge Library: crops, guides and heritage' },
        { label: 'Land & Gardens', href: '/land-and-gardens', blurb: 'Trillium Park and the gardens we tend' },
        { label: 'Food & Culture', href: '/food-and-culture', blurb: 'Recipes, foodways and stories held with care' },
        { label: 'Events & Community', href: '/events', blurb: 'Workshops, harvest days and gatherings' },
        { label: 'Marketplace', href: '/marketplace', blurb: 'Coming soon — from local growers and makers' },
        { label: 'Get Involved', href: '/get-involved', blurb: 'Volunteer, partner or share your knowledge' },
      ],
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
        { name: 'blurb', type: 'text', required: true },
      ],
    },
    { name: 'footerTitle', type: 'text', defaultValue: 'Grow with us.' },
    { name: 'footerAccent', type: 'text', defaultValue: 'Season by season.' },
    { name: 'footerIntro', type: 'textarea', defaultValue: 'Updates from the garden, new learning resources, upcoming gatherings, and marketplace news.' },
    { name: 'footerExploreLabel', type: 'text', defaultValue: 'Explore' },
    { name: 'footerVisitLabel', type: 'text', defaultValue: 'Visit' },
    { name: 'footerGetInvolvedLabel', type: 'text', defaultValue: 'Get Involved' },
    { name: 'footerPrivacyLabel', type: 'text', defaultValue: 'Privacy' },
    { name: 'footerAccessibilityLabel', type: 'text', defaultValue: 'Accessibility' },
    { name: 'headerGetInvolvedLabel', type: 'text', defaultValue: 'Get Involved' },
    { name: 'headerSearchLabel', type: 'text', defaultValue: 'Search the Knowledge Library' },
    { name: 'menuCaption', type: 'text', defaultValue: 'Afro-Indigenous agricultural heritage, growing on the coast.' },
  ],
}

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home page',
  admin: { group: 'Settings' },
  access: { read: anyone, update: isEditor },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'headline',
      type: 'select',
      defaultValue: 'culture',
      options: [
        { label: 'Rooted in Culture. Growing Our Future.', value: 'culture' },
        { label: 'Rooted in Ancestral Knowledge. Growing Food Sovereignty.', value: 'ancestral' },
      ],
    },
    {
      name: 'heroIntro',
      type: 'textarea',
      defaultValue:
        'FARE Farms is an Afro-Indigenous-centred land and food initiative advancing agricultural knowledge, food sovereignty, cultural preservation, and community stewardship. Through community gardens, education, cultural exchange, and land-based learning, we create opportunities to reconnect with food, land, and ancestral knowledge.',
    },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    {
      name: 'rootsBody',
      label: 'Our roots run deep — text',
      type: 'textarea',
      defaultValue:
        'Food is more than nourishment. It carries memory, identity, resilience, and knowledge passed between generations. FARE Farms creates space to explore, preserve, and share agricultural traditions while learning from the responsibilities of stewardship on Indigenous lands.',
    },
    {
      name: 'pillarsIntro',
      type: 'text',
      defaultValue:
        'Discover agricultural heritage, learn culturally meaningful growing practices, care for the land, and build community.',
    },
    {
      name: 'seedToStoryIntro',
      type: 'textarea',
      defaultValue:
        'Every crop has a story. Explore the histories, growing practices, cultural significance, and food traditions connected to plants that nourish our communities.',
    },
    {
      name: 'gardensIntro',
      type: 'textarea',
      defaultValue:
        'Our growing spaces support hands-on education, intergenerational learning, ecological care, and cultural connection.',
    },
    {
      name: 'pillars',
      type: 'array',
      defaultValue: [
        { verb: 'Learn', text: 'Discover agricultural heritage.', cta: 'Knowledge Library', href: '/learn' },
        { verb: 'Grow', text: 'Learn culturally meaningful growing practices.', cta: 'Growing guides', href: '/learn#growing-calendar' },
        { verb: 'Preserve', text: 'Care for the land.', cta: 'Land stewardship', href: '/land-and-gardens#stewardship' },
        { verb: 'Share', text: 'Build community.', cta: 'Events & community', href: '/events' },
      ],
      fields: [
        { name: 'verb', type: 'text', required: true },
        { name: 'text', type: 'text', required: true },
        { name: 'cta', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
    {
      name: 'focus',
      type: 'array',
      defaultValue: [
        { label: 'Agricultural Knowledge' },
        { label: 'Food Sovereignty' },
        { label: 'Cultural Preservation' },
        { label: 'Community Stewardship' },
      ],
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    { name: 'seedEyebrow', type: 'text', defaultValue: 'Try it — plant a seed' },
    { name: 'seedTitle', type: 'text', defaultValue: 'Every garden starts with *one small act.*' },
    { name: 'seedIntro', type: 'textarea', defaultValue: 'Tap the soil to plant. Watch what grows when many hands join in — that’s how a community garden begins.' },
    { name: 'seedWaiting', type: 'text', defaultValue: 'Your plot is waiting' },
    { name: 'seedProgress', type: 'text', defaultValue: 'Plant 6 to grow a garden' },
    { name: 'seedPlantLabel', type: 'text', defaultValue: 'Plant a seed' },
    { name: 'seedDoneLabel', type: 'text', defaultValue: 'Grow the real thing with us' },
    {
      name: 'seasons',
      type: 'array',
      defaultValue: [
        { key: 'spring', label: 'Spring', heading: 'Wake the soil', tasks: 'Start seeds indoors\nBuild and amend beds\nPlant peas, greens & potatoes', crops: 'Collards\nPeas\nRadish\nPotatoes' },
        { key: 'summer', label: 'Summer', heading: 'Grow in abundance', tasks: 'Transplant warm crops\nWater deep, mulch well\nHarvest daily', crops: 'Okra\nTomatoes\nCallaloo\nBeans' },
        { key: 'fall', label: 'Fall', heading: 'Gather & save', tasks: 'Save seed from the strongest plants\nPlant garlic\nSow cover crops', crops: 'Squash\nSweet potatoes\nGarlic\nKale' },
        { key: 'winter', label: 'Winter', heading: 'Rest & plan', tasks: 'Compost and rest beds\nPreserve the harvest\nPlan next year with community', crops: 'Kale\nLeeks\nOverwintering onions\nMicrogreens' },
      ],
      fields: [
        { name: 'key', type: 'select', required: true, options: ['spring', 'summer', 'fall', 'winter'] },
        { name: 'label', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'tasks', type: 'textarea', required: true, admin: { description: 'One item per line.' } },
        { name: 'crops', type: 'textarea', required: true, admin: { description: 'One item per line.' } },
      ],
    },
  ],
}

export const MarketplaceSettings: GlobalConfig = {
  slug: 'marketplace-settings',
  label: 'Marketplace',
  admin: {
    group: 'Marketplace (future)',
    description: 'Phase 1: coming-soon page, sign-up and producer interest. There is no checkout in this build.',
  },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'intro',
      type: 'textarea',
      defaultValue:
        'We envision a community-rooted marketplace celebrating culturally meaningful foods, seeds, growing supplies, educational resources, and products created by local growers and makers.',
    },
    {
      name: 'currentPhase',
      type: 'select',
      defaultValue: '1',
      options: [
        { label: 'Phase 1 — Coming soon, sign-up, producer interest', value: '1' },
        { label: 'Phase 2 — Curated catalogue and producer profiles', value: '2' },
        { label: 'Phase 3 — Secure checkout, tax, inventory, fulfilment', value: '3' },
        { label: 'Phase 4 — Multi-producer marketplace, approvals, commissions, local pickup', value: '4' },
      ],
      admin: { description: 'Display only. Moving past phase 1 needs development work and a compliance sign-off.' },
    },
    {
      name: 'categories',
      type: 'array',
      defaultValue: [
        { label: 'Heritage seeds and growing kits' },
        { label: 'Culturally relevant food products' },
        { label: 'Gardening supplies and educational materials' },
        { label: 'FARE Farms merchandise' },
        { label: 'Products from community growers, farmers, and artisans' },
      ],
      fields: [{ name: 'label', type: 'text', required: true }],
    },
  ],
}

export const PageContent: GlobalConfig = {
  slug: 'page-content',
  label: 'Page content',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isEditor },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'ourRootsEyebrow', type: 'text', defaultValue: 'Our Roots' },
    { name: 'ourRootsTitle', type: 'text', defaultValue: 'Rooted in *ancestral knowledge.* Growing *food sovereignty.*' },
    { name: 'ourRootsIntro', type: 'textarea', defaultValue: 'FARE Farms connects African-descended agricultural heritage, Indigenous land relationships, cultural foodways, and community-based growing practices to cultivate resilient and connected communities.' },
    { name: 'ourRootsWhyEyebrow', type: 'text', defaultValue: 'Why we exist' },
    { name: 'ourRootsWhyTitle', type: 'text', defaultValue: 'Land holds *memory.* We help communities return to it.' },
    { name: 'ourRootsWhyOne', type: 'textarea', defaultValue: 'For many Black and diasporic families, farming is ancestral knowledge — carried across oceans, through displacement, and into cities where land access is rare. In Vancouver, places like Hogan’s Alley remind us how quickly community spaces can disappear.' },
    { name: 'ourRootsWhyTwo', type: 'textarea', defaultValue: 'FARE Farms creates places where that knowledge can take root again: gardens, gathering spaces, and cultural landmarks designed with community, for community — while learning from the responsibilities of stewardship on Indigenous lands.' },
    {
      name: 'ourRootsValues',
      type: 'array',
      defaultValue: [
        { title: 'Food Sovereignty', text: 'Communities deciding what they grow, eat, and share — on their own terms.' },
        { title: 'Cultural Preservation', text: 'Keeping heritage crops, recipes, music, and stories alive and visible.' },
        { title: 'Environmental Stewardship', text: 'Caring for soil, water, and pollinators with regenerative practices.' },
        { title: 'Collective Empowerment', text: 'Shared ownership, shared leadership, and shared harvests.' },
      ],
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
      ],
    },

    { name: 'learnEyebrow', type: 'text', defaultValue: 'Learn' },
    { name: 'learnTitle', type: 'text', defaultValue: 'Knowledge *Library.*' },
    { name: 'learnIntro', type: 'textarea', defaultValue: 'Learn about African farming traditions, culturally significant crops, ancestral food practices, sustainable agriculture, and the connections between land, food, history, and identity.' },
    { name: 'learnEmptyTitle', type: 'text', defaultValue: 'Nothing here yet.' },
    { name: 'learnEmptyText', type: 'textarea', defaultValue: 'New articles are researched with community reviewers and appear here once they’re sourced and reviewed. Have something to add?' },

    { name: 'landEyebrow', type: 'text', defaultValue: 'Land & Gardens' },
    { name: 'landTitle', type: 'text', defaultValue: 'Our gardens are *living classrooms.*' },
    { name: 'landIntro', type: 'textarea', defaultValue: 'Our growing spaces support hands-on education, intergenerational learning, ecological care, and cultural connection.' },
    { name: 'landSitesIntro', type: 'textarea', defaultValue: 'Each site is designed with community and our partners. Details appear here once they’re confirmed.' },
    {
      name: 'landPrinciples',
      type: 'array',
      defaultValue: [
        { label: 'Reciprocal stewardship' },
        { label: 'Ecological responsibility' },
        { label: 'Indigenous sovereignty' },
        { label: 'Sustainable growing practices' },
        { label: 'Respectful knowledge exchange' },
      ],
      fields: [{ name: 'label', type: 'text', required: true }],
    },

    { name: 'foodEyebrow', type: 'text', defaultValue: 'Food & Culture' },
    { name: 'foodTitle', type: 'text', defaultValue: 'Food is *culture.*' },
    { name: 'foodIntro', type: 'textarea', defaultValue: 'Ancestral recipes, African and diasporic food traditions, oral histories, and cultural storytelling — connecting the practices we teach with the histories that give them meaning.' },
    { name: 'foodRecipesIntro', type: 'textarea', defaultValue: 'Each recipe is shared by a community cook, credited to them, and linked to the crops it comes from.' },
    { name: 'foodStoriesIntro', type: 'textarea', defaultValue: 'Stories stay private until there is documented permission and a cultural review is complete.' },
    { name: 'foodwaysIntro', type: 'textarea', defaultValue: 'Essays on African and diasporic food traditions — how crops are grown, preserved, cooked, and shared — sourced and reviewed in the Knowledge Library.' },

    { name: 'eventsEyebrow', type: 'text', defaultValue: 'Events & Community' },
    { name: 'eventsTitle', type: 'text', defaultValue: 'Come for the garden. *Stay for the people.*' },
    { name: 'eventsIntro', type: 'textarea', defaultValue: 'Workshops, harvest feasts, volunteer days, and youth labs — there’s always a reason to gather on the land.' },
    { name: 'eventsEmptyText', type: 'textarea', defaultValue: 'New gatherings are posted as soon as dates and places are confirmed. Join the newsletter to hear first.' },

    { name: 'involvedEyebrow', type: 'text', defaultValue: 'Get Involved' },
    { name: 'involvedTitle', type: 'text', defaultValue: 'Many hands make *a harvest.*' },
    { name: 'involvedIntro', type: 'textarea', defaultValue: 'Whether you have an afternoon, an organization, or knowledge to share — there’s a place for you in the garden.' },
    { name: 'involvedVolunteerIntro', type: 'textarea', defaultValue: 'Join garden workdays, help at gatherings, mentor young growers, or lend skills like carpentry, design, and storytelling.' },
    {
      name: 'involvedRoles',
      type: 'array',
      defaultValue: [
        { label: 'Weekly garden workdays' },
        { label: 'Event & kitchen crew' },
        { label: 'Youth mentorship' },
        { label: 'Skilled volunteering' },
      ],
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    { name: 'involvedContributeIntro', type: 'textarea', defaultValue: 'Recipes, oral histories, and growing knowledge. Nothing is published until it has been reviewed with you.' },

    { name: 'marketplaceEyebrow', type: 'text', defaultValue: 'Coming soon' },
    { name: 'marketplaceTitle', type: 'text', defaultValue: 'FARE *Marketplace.*' },
    { name: 'marketplaceCategoryIntro', type: 'textarea', defaultValue: 'Every product will link to what it teaches — crop profiles, growing guides, and the stories behind it — and support community growers and makers.' },
    { name: 'marketplaceRoadmapIntro', type: 'textarea', defaultValue: 'Checkout opens only once food and seed regulations, taxes, privacy, payments, shipping, refunds, and producer agreements are in place.' },
    { name: 'marketplaceProducerIntro', type: 'textarea', defaultValue: 'We’re building the marketplace with local growers, farmers, and artisans. Tell us about your work.' },

    { name: 'privacyEyebrow', type: 'text', defaultValue: 'Privacy' },
    { name: 'privacyTitle', type: 'text', defaultValue: 'Your information, *your choice.*' },
    { name: 'privacyIntro', type: 'textarea', defaultValue: 'How FARE Farms collects, uses and protects the information you share with us.' },
    { name: 'privacyBody', type: 'richText', editor: lexicalEditor(), label: 'Privacy notice body' },

    { name: 'accessibilityEyebrow', type: 'text', defaultValue: 'Accessibility' },
    { name: 'accessibilityTitle', type: 'text', defaultValue: 'Built so *everyone* can learn with us.' },
    { name: 'accessibilityIntro', type: 'textarea', defaultValue: 'Our commitment to an accessible website — and accessible gardens.' },
    { name: 'accessibilityBody', type: 'richText', editor: lexicalEditor(), label: 'Accessibility notice body' },

    { name: 'sharedCtaTitle', type: 'text', defaultValue: 'There’s room for you *in the garden.*' },
    { name: 'sharedCtaText', type: 'textarea', defaultValue: 'Volunteer, partner, or contribute knowledge — every pair of hands helps something grow.' },
  ],
}
