// All editable content lives here. Replace placeholders once verified by the company.

export const company = {
  name: 'Bin Jameel Construction',
  location: 'Lahore, Pakistan',
  // Phone/WhatsApp taken from the client's WhatsApp chat; email is still a placeholder.
  whatsappNumber: '923037463434', // international format, digits only, no "+"
  phoneDisplay: '+92 303 7463434',
  phoneHref: '+923037463434',
  email: 'info@example.com',
  whatsappGreeting: 'Hello Bin Jameel Construction, I would like to discuss a construction project.',
};

export const social = [
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
];

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

// Unsplash photo ids. Swap for the company's own photography when available.
export const photo = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const images = {
  hero: '1541888946425-d81bb19240f5',
  about: '1504307651254-35680f356dfd',
};

// Proposed demo content, to be confirmed by the company.
export const services = [
  {
    icon: 'home',
    title: 'Residential Construction',
    text: 'Homes planned and built with careful attention to layout, finish, and long-term comfort for your family.',
    image: '1600585154340-be6161a56a0c',
  },
  {
    icon: 'building',
    title: 'Commercial Construction',
    text: 'Offices, retail spaces, and business premises delivered with clear planning and organised site management.',
    image: '1486406146926-c627a92ad1ab',
  },
  {
    icon: 'tools',
    title: 'Renovation & Remodeling',
    text: 'Refresh and reshape existing spaces, from single rooms to full property upgrades.',
    image: '1556911220-bff31c812dba',
  },
  {
    icon: 'blueprint',
    title: 'Architectural & Structural Work',
    text: 'Structural execution and architectural detailing that turns approved drawings into solid, lasting results.',
    image: '1531834685032-c34bf0d84c77',
  },
];

// Demo placeholders only: not real completed projects.
export const projects = [
  {
    title: 'Modern Family Villa',
    text: 'Sample concept: a contemporary residence with open living areas and clean lines.',
    image: '1600596542815-ffad4c1539a9',
  },
  {
    title: 'Corporate Tower',
    text: 'Sample concept: a glass-fronted commercial building with a striking city presence.',
    image: '1486406146926-c627a92ad1ab',
  },
  {
    title: 'Interior Renovation',
    text: 'Sample concept: a bright open-plan living space brought up to a modern standard.',
    image: '1600607687939-ce8a6c25118c',
  },
  {
    title: 'Signature Architecture',
    text: 'Sample concept: bold geometry and detailed façade work for a landmark structure.',
    image: '1487958449943-2429e8be8625',
  },
];

export const highlights = [
  { icon: 'award', title: 'Quality Workmanship', text: 'Attention to detail at every stage, from foundation to final finish.' },
  { icon: 'briefcase', title: 'Professional Approach', text: 'Organised planning and a clear process so your project stays on track.' },
  { icon: 'chat', title: 'Reliable Communication', text: 'Straightforward updates and quick responses, so you are never left guessing.' },
  { icon: 'heart', title: 'Customer-Focused Solutions', text: 'Solutions shaped around your needs, your budget, and your vision.' },
];
