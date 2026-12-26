/* Cheng Tai Interior — site interactions. Update CONFIG before launch. */
const CONFIG = {
  whatsappNumber: '6591263923', // Singapore number in international digits-only format.
  whatsappGreeting: 'Hello Cheng Tai Interior, I would like to enquire about your services.'
};
const styles = [
  {name:'Modern Minimalist',group:'minimal',desc:'Clean lines, calm forms and a less-is-more approach.',img:'projects/hdb-minimalist-all-white-living'},
  {name:'Scandinavian',group:'warm',desc:'Light woods, soft textiles and bright, functional spaces.',img:'projects/hdb-scandinavian-scandinavian-living'},
  {name:'Japandi',group:'warm',desc:'A quiet blend of Japanese restraint and Nordic warmth.',img:'projects/hdb-japandi-japandi-living'},
  {name:'Modern Luxury',group:'classic',desc:'Refined finishes, considered details and rich materials.',img:'projects/hdb-modern-luxury-luxury-marble-living'},
  {name:'Contemporary',group:'minimal',desc:'Current forms and balanced materials for modern living.',img:'projects/hdb-contemporary-korean-cream-living'},
  {name:'Industrial',group:'bold',desc:'Expressive textures, metal accents and honest materials.',img:'projects/hdb-industrial-concrete-living'},
  {name:'Modern Classic',group:'classic',desc:'Timeless proportions with a fresh, contemporary finish.',img:'projects/hdb-modern-classic-classic-bedroom-wardrobe'},
  {name:'European',group:'classic',desc:'Elegant detailing, layered textures and graceful forms.',img:'projects/landed-modern-classic-french-provincial-bath'},
  {name:'Hotel-Inspired',group:'classic',desc:'A restful, polished atmosphere with tactile finishes.',img:'projects/commercial-modern-luxury-hotel-suite-concept'},
  {name:'Organic Modern',group:'warm',desc:'Natural shapes, earthy shades and tactile surfaces.',img:'projects/landed-japandi-forest-timber-bath'},
  {name:'Mid-Century Modern',group:'bold',desc:'Warm timber, sculptural furniture and confident shapes.',img:'projects/condominium-japandi-warm-walnut-living'},
  {name:'Coastal',group:'warm',desc:'Airy neutrals, relaxed textures and ocean-inspired tones.',img:'projects/condominium-scandinavian-coastal-scandinavian-bath'},
  {name:'Modern Dark',group:'bold',desc:'Deep tones, dramatic contrast and rich materiality.',img:'projects/condominium-industrial-charcoal-dark-living'},
  {name:'Muji',group:'minimal',desc:'Simple forms, natural finishes and purposeful storage.',img:'projects/hdb-japandi-japandi-bathroom'},
  {name:'Transitional',group:'classic',desc:'A comfortable meeting point between classic and modern.',img:'projects/condominium-modern-classic-travertine-living'},
  {name:'Monochrome',group:'bold',desc:'A tonal palette shaped by contrast, texture and form.',img:'projects/condominium-industrial-monochrome-living'}
];
const projects = [
  {title:'A Quiet City Home',type:'HDB',style:'Japandi',desc:'An illustrative concept pairing warm timber, soft neutrals and practical storage.',img:'living-room'},
  {title:'Light & Living',type:'HDB',style:'Scandinavian',desc:'A bright, relaxed home concept with natural textures and clean lines.',img:'dining-lounge'},
  {title:'The Modern Residence',type:'Condominium',style:'Modern Luxury',desc:'A refined residential concept with layered materials and restrained accents.',img:'bedroom'},
  {title:'Natural Balance',type:'Landed',style:'Organic Modern',desc:'An earthy palette and tactile finishes create a calm residential mood.',img:'kitchen'},
  {title:'The Work Collective',type:'Commercial',style:'Contemporary',desc:'A flexible workplace concept balancing collaboration and focus.',img:'home-office'},
  {title:'Urban Form',type:'Commercial',style:'Industrial',desc:'A commercial concept with expressive textures and purposeful zoning.',img:'home-office'},
  {title:'Soft Geometry',type:'HDB',style:'Minimalist',desc:'An understated interior concept focused on proportion and everyday ease.',img:'boutique-retail'},
  {title:'Timeless Layers',type:'Condominium',style:'Modern Classic',desc:'A contemporary take on classic details and warm, elegant finishes.',img:'bathroom'},
  {title:'Calm Retreat',type:'Landed',style:'Japandi',desc:'A serene home concept shaped by natural light and quiet material choices.',img:'dining-lounge'},
  {title:'All-White Living',type:'HDB',style:'Minimalist',desc:'An illustrative Minimalist concept for an HDB home.',img:'projects/hdb-minimalist-all-white-living'},
  {title:'Compact HDB Living',type:'HDB',style:'Minimalist',desc:'An illustrative Minimalist concept for an HDB home.',img:'projects/hdb-minimalist-compact-hdb-living'},
  {title:'Soft Grey Living',type:'Condominium',style:'Minimalist',desc:'An illustrative Minimalist concept for a condominium.',img:'projects/condominium-minimalist-soft-grey-living'},
  {title:'Open-Concept Living',type:'Condominium',style:'Minimalist',desc:'An illustrative Minimalist concept for a condominium.',img:'projects/condominium-minimalist-open-concept-living'},
  {title:'Long & Narrow Living',type:'Landed',style:'Minimalist',desc:'An illustrative Minimalist concept for a landed home.',img:'projects/landed-minimalist-long-narrow-living'},
  {title:'Minimal Showroom',type:'Commercial',style:'Minimalist',desc:'An illustrative Minimalist concept for a commercial space.',img:'projects/commercial-minimalist-minimal-showroom'},
  {title:'Scandinavian Living',type:'HDB',style:'Scandinavian',desc:'An illustrative Scandinavian concept for an HDB home.',img:'projects/hdb-scandinavian-scandinavian-living'},
  {title:'Scandinavian Bathroom',type:'HDB',style:'Scandinavian',desc:'An illustrative Scandinavian concept for an HDB home.',img:'projects/hdb-scandinavian-scandinavian-bathroom'},
  {title:'Sage Scandinavian Living',type:'Condominium',style:'Scandinavian',desc:'An illustrative Scandinavian concept for a condominium.',img:'projects/condominium-scandinavian-sage-scandinavian-living'},
  {title:'Coastal Scandinavian Bath',type:'Condominium',style:'Scandinavian',desc:'An illustrative Scandinavian concept for a condominium.',img:'projects/condominium-scandinavian-coastal-scandinavian-bath'},
  {title:'Bay-Window Living',type:'Landed',style:'Scandinavian',desc:'An illustrative Scandinavian concept for a landed home.',img:'projects/landed-scandinavian-bay-window-living'},
  {title:'Balcony-Facing Lounge',type:'Commercial',style:'Scandinavian',desc:'An illustrative Scandinavian concept for a commercial space.',img:'projects/commercial-scandinavian-balcony-facing-lounge'},
  {title:'Japandi Living',type:'HDB',style:'Japandi',desc:'An illustrative Japandi concept for an HDB home.',img:'projects/hdb-japandi-japandi-living'},
  {title:'Japandi Bathroom',type:'HDB',style:'Japandi',desc:'An illustrative Japandi concept for an HDB home.',img:'projects/hdb-japandi-japandi-bathroom'},
  {title:'Warm Walnut Living',type:'Condominium',style:'Japandi',desc:'An illustrative Japandi concept for a condominium.',img:'projects/condominium-japandi-warm-walnut-living'},
  {title:'Rattan Japandi Living',type:'Condominium',style:'Japandi',desc:'An illustrative Japandi concept for a condominium.',img:'projects/condominium-japandi-rattan-japandi-living'},
  {title:'Forest Timber Bath',type:'Landed',style:'Japandi',desc:'An illustrative Japandi concept for a landed home.',img:'projects/landed-japandi-forest-timber-bath'},
  {title:'Oriental Walnut Bath',type:'Commercial',style:'Japandi',desc:'An illustrative Japandi concept for a commercial space.',img:'projects/commercial-japandi-oriental-walnut-bath'},
  {title:'Luxury Marble Living',type:'HDB',style:'Modern Luxury',desc:'An illustrative Modern Luxury concept for an HDB home.',img:'projects/hdb-modern-luxury-luxury-marble-living'},
  {title:'Hotel-Style Living',type:'HDB',style:'Modern Luxury',desc:'An illustrative Modern Luxury concept for an HDB home.',img:'projects/hdb-modern-luxury-hotel-style-living'},
  {title:'Art Deco Bathroom',type:'Condominium',style:'Modern Luxury',desc:'An illustrative Modern Luxury concept for a condominium.',img:'projects/condominium-modern-luxury-art-deco-bathroom'},
  {title:'Spa Travertine Bath',type:'Condominium',style:'Modern Luxury',desc:'An illustrative Modern Luxury concept for a condominium.',img:'projects/condominium-modern-luxury-spa-travertine-bath'},
  {title:'Semi-D Master Bath',type:'Landed',style:'Modern Luxury',desc:'An illustrative Modern Luxury concept for a landed home.',img:'projects/landed-modern-luxury-semi-d-master-bath'},
  {title:'Hotel Suite Concept',type:'Commercial',style:'Modern Luxury',desc:'An illustrative Modern Luxury concept for a commercial space.',img:'projects/commercial-modern-luxury-hotel-suite-concept'},
  {title:'Korean Cream Living',type:'HDB',style:'Contemporary',desc:'An illustrative Contemporary concept for an HDB home.',img:'projects/hdb-contemporary-korean-cream-living'},
  {title:'Beige Bouclé Living',type:'HDB',style:'Contemporary',desc:'An illustrative Contemporary concept for an HDB home.',img:'projects/hdb-contemporary-beige-boucle-living'},
  {title:'Terracotta Living',type:'Condominium',style:'Contemporary',desc:'An illustrative Contemporary concept for a condominium.',img:'projects/condominium-contemporary-terracotta-living'},
  {title:'Blush Contemporary Living',type:'Condominium',style:'Contemporary',desc:'An illustrative Contemporary concept for a condominium.',img:'projects/condominium-contemporary-blush-contemporary-living'},
  {title:'Terrazzo Coral Bath',type:'Landed',style:'Contemporary',desc:'An illustrative Contemporary concept for a landed home.',img:'projects/landed-contemporary-terrazzo-coral-bath'},
  {title:'Sunset Ombré Bath',type:'Commercial',style:'Contemporary',desc:'An illustrative Contemporary concept for a commercial space.',img:'projects/commercial-contemporary-sunset-ombre-bath'},
  {title:'Concrete Living',type:'HDB',style:'Industrial',desc:'An illustrative Industrial concept for an HDB home.',img:'projects/hdb-industrial-concrete-living'},
  {title:'Industrial Bathroom',type:'HDB',style:'Industrial',desc:'An illustrative Industrial concept for an HDB home.',img:'projects/hdb-industrial-industrial-bathroom'},
  {title:'Charcoal Dark Living',type:'Condominium',style:'Industrial',desc:'An illustrative Industrial concept for a condominium.',img:'projects/condominium-industrial-charcoal-dark-living'},
  {title:'Monochrome Living',type:'Condominium',style:'Industrial',desc:'An illustrative Industrial concept for a condominium.',img:'projects/condominium-industrial-monochrome-living'},
  {title:'Brutalist Concrete Bath',type:'Landed',style:'Industrial',desc:'An illustrative Industrial concept for a landed home.',img:'projects/landed-industrial-brutalist-concrete-bath'},
  {title:'Dark Timber Kitchen',type:'Commercial',style:'Industrial',desc:'An illustrative Industrial concept for a commercial space.',img:'projects/commercial-industrial-dark-timber-kitchen'},
  {title:'Classic Bedroom & Wardrobe',type:'HDB',style:'Modern Classic',desc:'An illustrative Modern Classic concept for an HDB home.',img:'projects/hdb-modern-classic-classic-bedroom-wardrobe'},
  {title:'Classic Kitchen',type:'HDB',style:'Modern Classic',desc:'An illustrative Modern Classic concept for an HDB home.',img:'projects/hdb-modern-classic-classic-kitchen'},
  {title:'Classic Bathroom',type:'Condominium',style:'Modern Classic',desc:'An illustrative Modern Classic concept for a condominium.',img:'projects/condominium-modern-classic-classic-bathroom'},
  {title:'Travertine Living',type:'Condominium',style:'Modern Classic',desc:'An illustrative Modern Classic concept for a condominium.',img:'projects/condominium-modern-classic-travertine-living'},
  {title:'French Provincial Bath',type:'Landed',style:'Modern Classic',desc:'An illustrative Modern Classic concept for a landed home.',img:'projects/landed-modern-classic-french-provincial-bath'},
  {title:'Victorian Burgundy Bath',type:'Commercial',style:'Modern Classic',desc:'An illustrative Modern Classic concept for a commercial space.',img:'projects/commercial-modern-classic-victorian-burgundy-bath'}
];
const imageUrl=(id,w=900)=>`assets/${id}.jpg`;
function renderStyles(filter='all'){
  const grid=document.getElementById('styleGrid');
  grid.innerHTML=styles.filter(s=>filter==='all'||s.group===filter).map(s=>`<article class="style-card" tabindex="0" role="button" aria-label="${s.name} design inspiration" data-style="${s.name}"><img loading="lazy" src="${imageUrl(s.img,700)}" alt="${s.name} interior inspiration"/><h3>${s.name}</h3><p>${s.desc}</p></article>`).join('');
}
let projectLimit=12;
function renderProjects(type='all',style='all',resetLimit=true){
  if(resetLimit)projectLimit=12;
  const matches=projects.filter(p=>(type==='all'||p.type===type)&&(style==='all'||p.style===style));
  document.getElementById('projectGrid').innerHTML=matches.slice(0,projectLimit).map(p=>`<article class="project-card"><img loading="lazy" src="${imageUrl(p.img,850)}" alt="Illustrative ${p.style} ${p.type} interior concept"/><div class="project-info"><span>ILLUSTRATIVE CONCEPT · ${p.type.toUpperCase()}</span><h3>${p.title}</h3><p>${p.style} · ${p.desc}</p></div></article>`).join('')||'<p>No concepts match those filters. Try another selection.</p>';
  const count=document.getElementById('projectCount');
  if(count)count.textContent=matches.length?`Showing ${Math.min(projectLimit,matches.length)} of ${matches.length} concepts`:'';
  const more=document.getElementById('projectMore');
  if(more)more.style.display=matches.length>projectLimit?'':'none';
}
function setActive(container,button){container.querySelectorAll('.filter-btn').forEach(b=>b.classList.toggle('active',b===button));}
function whatsappUrl(message){const number=CONFIG.whatsappNumber.replace(/\D/g,'');if(!number||number.endsWith('XXXXXXXX'))return null;return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;}
function updateWhatsapp(){const url=whatsappUrl(CONFIG.whatsappGreeting);document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{a.href=url||'https://wa.me/6591263923';a.target='_blank';a.rel='noopener noreferrer'});}
document.addEventListener('DOMContentLoaded',()=>{
  renderStyles();renderProjects();updateWhatsapp();document.getElementById('year').textContent=new Date().getFullYear();
  const menu=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
  document.getElementById('styleFilters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;setActive(e.currentTarget,b);renderStyles(b.dataset.filter)});
  document.getElementById('styleGrid').addEventListener('click',e=>{const card=e.target.closest('[data-style]');if(card){const url=whatsappUrl(`Hello Cheng Tai Interior, I am interested in the ${card.dataset.style} design style. Please contact me to discuss.`);if(url)window.open(url,'_blank','noopener,noreferrer');}});
  const projectFilters=document.getElementById('projectFilters');let projectType='all';projectFilters.addEventListener('click',e=>{const b=e.target.closest('[data-type]');if(!b)return;projectType=b.dataset.type;setActive(projectFilters,b);renderProjects(projectType,document.getElementById('projectStyle').value)});document.getElementById('projectStyle').addEventListener('change',e=>renderProjects(projectType,e.target.value));
  document.getElementById('projectMore')?.addEventListener('click',()=>{projectLimit+=12;renderProjects(projectType,document.getElementById('projectStyle').value,false)});

});


/* Cinematic motion system — native browser APIs, no added dependencies. */
(() => {
  const bootCinema = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const body = document.body;
    body.classList.add('js-cinema');
    const revealSelector = [
      '.intro-label', '.intro-copy', '.intro-image', '.section-heading',
      '.service-card', '.style-card', '.res-row', '.commercial-feature',
      '.commercial-types article', '.maintenance-card', '.project-card',
      '.why-image', '.why-copy', '.closing-inner'
    ].join(',');
    const reveal = (root = document) => {
      root.querySelectorAll(revealSelector).forEach((node) => {
        if (node.hasAttribute('data-cinema-reveal')) return;
        node.setAttribute('data-cinema-reveal', '');
        if (reduceMotion || !('IntersectionObserver' in window)) {
          node.classList.add('is-in-view');
          return;
        }
        observer.observe(node);
      });
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in-view');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    reveal();

    // Cards rendered by the existing inspiration/project filters join the same reveal flow.
    const grids = document.querySelectorAll('#styleGrid, #projectGrid');
    if ('MutationObserver' in window) {
      const mutations = new MutationObserver((records) => {
        records.forEach((record) => record.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (node.matches?.(revealSelector)) reveal(node.parentElement || document);
            reveal(node);
          }
        }));
      });
      grids.forEach((grid) => mutations.observe(grid, { childList: true, subtree: true }));
    }

    if (reduceMotion) return;
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        if (hero && heroImage && y < hero.offsetHeight) {
          heroImage.style.transform = `scale(1.06) translate3d(0,${y * .16}px,-80px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Restrained pointer tilt adds depth on desktop without affecting touch layouts.
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll('.service-card, .style-card, .project-card, .maintenance-card').forEach((card) => {
        card.addEventListener('pointermove', (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - .5;
          const y = (event.clientY - rect.top) / rect.height - .5;
          card.style.transform = `translateY(-8px) perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateZ(12px)`;
        });
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
      });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootCinema, { once: true });
  else bootCinema();
})();
