/* designbyjoachim: projects.js
   All case-study content lives here. project.html?p=<slug> renders from it.
   The order of this list is the "Next project" order.

   cover: one of circles | phone | browser | tiles | bars (CSS artwork),
   or set image: 'images/your-file.webp' to use a real screenshot instead.
*/
/* Tremplr is hidden for now. To bring it back, paste this into the list:
  {
    slug: 'tremplr',
    name: 'Tremplr',
    role: 'Founder',
    period: '2026 – now',
    summary: 'A mobile app that helps neighbourhood shops manage their shop. The first version is finished and it is now in prelaunch.',
    stack: ['Capacitor', 'Cursor', 'Laravel Forge', 'Vultr', 'Cloudflare'],
    url: '',
    cover: 'phone', // TODO: add image: 'images/tremplr.webp'
    sections: [
      {
        title: 'What I did',
        items: [
          'Founded it',
          'Designed the interface',
          'Directed the mascot, Jean-Claude',
          'Finished the first version with AI'
        ]
      }
    ]
  },
*/
window.PROJECTS = [
  {
    slug: 'mukotanyi',
    name: 'Mukotanyi',
    role: 'Web design & development',
    period: '2026 – now',
    summary: 'The online store for Mukotanyi, a clothing brand made for those who keep creating. The brand is loud, textured and personal, so the site was built to feel the same way: the clothes move across a grainy camo backdrop instead of sitting in a grid, and the story behind the brand gets as much room as the products.',
    stack: ['Next.js', 'TypeScript'],
    url: 'https://mukotanyi.com/',
    cover: 'browser',
    image: 'images/mukotanyi.webp',
    sections: [
      {
        title: 'What I did',
        items: [
          'Designed and built the whole site, everything except the logo and the product photos',
          'Made the homepage a moving showcase: pieces cycle through the centre of the screen over an animated, grainy camo background',
          'Built the shop with a page for each product and a bag',
          'Gave the brand manifesto its own About page, set large so it reads like a statement rather than a paragraph',
          'Added a WhatsApp button so customers can reach the brand directly',
          'Kept the interface to a few quiet icons in the corners so nothing competes with the clothes'
        ]
      }
    ]
  },
  {
    slug: 'busy-bees',
    name: 'Busy Bees Foundation School',
    role: 'Web design & development',
    period: '2026',
    summary: 'The website for Busy Bees Foundation School, a nursery and primary school in Kinyinya, Kigali, that grew from 70 pupils in 2013 to more than 330 today. Parents are the main audience, so the site answers their questions in order: who the school is, how it teaches, what life there looks like, and how to apply.',
    stack: ['HTML', 'CSS', 'JavaScript'], // TODO: confirm
    url: 'https://bbfs.ac.rw/',
    cover: 'tiles',
    image: 'images/busy-bees.webp',
    sections: [
      {
        title: 'What I did',
        items: [
          'Designed and built the whole site, everything except the logo and the content',
          'Organised a lot of information (history, curriculum, subjects, the nursery programme, clubs, the principal\'s message) into three menus, each link with a short line saying what is behind it',
          'Kept admissions one click away everywhere, with an Apply now button in the header and an admissions banner for the 2026 to 2027 intake',
          'Designed a homepage that tells the school\'s story from top to bottom: a clear promise, the numbers, the history, the Head, Heart and Hands philosophy, then school life',
          'Put the phone number, email and opening hours in a bar at the very top, so parents can call or write straight away',
          'Added a news section and a contact page the school can keep up to date'
        ]
      }
    ]
  },
  {
    slug: 'bbf',
    name: 'Busy Bees Foundation',
    role: 'Web design & development',
    period: '2026',
    summary: 'The website for Busy Bees Foundation, a Rwandan non-profit that has worked on education, skills, health and economic empowerment in Kinyinya since 2013. A lot happens there, from literacy classes to kitchen gardens and a karate club, so the site leads with real stories from the field and lets visitors see the work before it asks them to support it.',
    stack: ['HTML', 'CSS', 'JavaScript'], // TODO: confirm
    url: 'https://bbf.org.rw/',
    cover: 'circles',
    image: 'images/bbf.webp',
    sections: [
      {
        title: 'What I did',
        items: [
          'Designed and built the website', // TODO: say exactly what you did (e.g. everything except the logo and the content)
          'Organised the foundation into five clear chapters: Mission, Our Story, Programs, Impact and Contact, with a blog alongside',
          'Designed a "From the field" timeline of dated stories, from the founding in Giheka Village in 2013 to today\'s ongoing programs',
          'Laid out the four intervention areas (Training, Counseling, Culture & Sports, Education & Health) so each one is understood at a glance',
          'Put the key numbers and the official Rwanda Governance Board registration up front, so trust is built early',
          'Gave every page a clear next step: Get involved, Support our mission or Explore our impact'
        ]
      }
    ]
  }
];

/* Cover artwork markup, shared by the project page. Keep in sync with the
   cards in index.html if you change a variant's structure. */
window.coverArt = function (variant) {
  switch (variant) {
    case 'circles': return '<div class="art"><i></i><i></i><i></i></div>';
    case 'phone': return '<div class="art"><div class="phone phone--back"><i></i><i></i><i></i><i></i></div><div class="phone"><i></i><i></i><i></i><i></i><i></i></div></div>';
    case 'browser': return '<div class="art"><div class="win"><i></i><i></i><i></i><i></i></div></div>';
    case 'tiles': return '<div class="art">' + '<i></i>'.repeat(8) + '</div>';
    case 'bars': return '<div class="art">' + [34, 52, 41, 66, 58, 79, 71].map(function (h) { return '<i style="--h:' + h + '%"></i>'; }).join('') + '</div>';
    default: return '<div class="art"></div>';
  }
};
