/* Cheng Tai Interior — site interactions. Update CONFIG before launch. */
const CONFIG = {
  whatsappNumber: '6591263923', // Singapore number in international digits-only format.
  whatsappGreeting: 'Hello Cheng Tai Interior, I would like to enquire about your services.'
};
const styles = [
  {name:'Modern Minimalist',group:'minimal',desc:'',img:'projects/hdb-minimalist-all-white-living'},
  {name:'Scandinavian',group:'warm',desc:'',img:'projects/hdb-scandinavian-scandinavian-living'},
  {name:'Japandi',group:'warm',desc:'',img:'projects/hdb-japandi-japandi-living'},
  {name:'Modern Luxury',group:'classic',desc:'',img:'projects/hdb-modern-luxury-luxury-marble-living'},
  {name:'Contemporary',group:'minimal',desc:'',img:'projects/hdb-contemporary-korean-cream-living'},
  {name:'Industrial',group:'bold',desc:'',img:'projects/hdb-industrial-concrete-living'},
  {name:'Modern Classic',group:'classic',desc:'',img:'projects/hdb-modern-classic-classic-bedroom-wardrobe'},
  {name:'European',group:'classic',desc:'',img:'projects/landed-modern-classic-french-provincial-bath'},
  {name:'Hotel-Inspired',group:'classic',desc:'',img:'projects/commercial-modern-luxury-hotel-suite-concept'},
  {name:'Organic Modern',group:'warm',desc:'',img:'projects/landed-japandi-forest-timber-bath'},
  {name:'Mid-Century Modern',group:'bold',desc:'',img:'projects/condominium-japandi-warm-walnut-living'},
  {name:'Coastal',group:'warm',desc:'',img:'projects/condominium-scandinavian-coastal-scandinavian-bath'},
  {name:'Modern Dark',group:'bold',desc:'',img:'projects/condominium-industrial-charcoal-dark-living'},
  {name:'Muji',group:'minimal',desc:'',img:'projects/hdb-japandi-japandi-bathroom'},
  {name:'Transitional',group:'classic',desc:'',img:'projects/condominium-modern-classic-travertine-living'},
  {name:'Monochrome',group:'bold',desc:'',img:'projects/condominium-industrial-monochrome-living'}
];
const projects = [
  {title:'Japandi living room',type:'HDB',style:'Japandi',desc:'',img:'projects/hdb-japandi-japandi-living'},
  {title:'Scandinavian living room',type:'HDB',style:'Scandinavian',desc:'',img:'projects/hdb-scandinavian-scandinavian-living'},
  {title:'Condo living room',type:'Condominium',style:'Modern Luxury',desc:'',img:'projects/hdb-modern-luxury-hotel-style-living'},
  {title:'Landed kitchen',type:'Landed',style:'Contemporary',desc:'',img:'kitchen'},
  {title:'Office interior',type:'Commercial',style:'Contemporary',desc:'',img:'home-office'},
  {title:'Industrial kitchen',type:'Commercial',style:'Industrial',desc:'',img:'projects/commercial-industrial-dark-timber-kitchen'},
  {title:'Minimalist living room',type:'HDB',style:'Minimalist',desc:'',img:'living-room'},
  {title:'Classic condo living',type:'Condominium',style:'Modern Classic',desc:'',img:'projects/condominium-modern-classic-travertine-living'},
  {title:'Landed living room',type:'Landed',style:'Japandi',desc:'',img:'projects/landed-scandinavian-bay-window-living'},
  {title:'All-White Living',type:'HDB',style:'Minimalist',desc:'',img:'projects/hdb-minimalist-all-white-living'},
  {title:'Compact HDB Living',type:'HDB',style:'Minimalist',desc:'',img:'projects/hdb-minimalist-compact-hdb-living'},
  {title:'Soft Grey Living',type:'Condominium',style:'Minimalist',desc:'',img:'projects/condominium-minimalist-soft-grey-living'},
  {title:'Open-Concept Living',type:'Condominium',style:'Minimalist',desc:'',img:'projects/condominium-minimalist-open-concept-living'},
  {title:'Long & Narrow Living',type:'Landed',style:'Minimalist',desc:'',img:'projects/landed-minimalist-long-narrow-living'},
  {title:'Minimal Showroom',type:'Commercial',style:'Minimalist',desc:'',img:'projects/commercial-minimalist-minimal-showroom'},
  {title:'Scandinavian Living',type:'HDB',style:'Scandinavian',desc:'',img:'projects/hdb-scandinavian-scandinavian-living'},
  {title:'Scandinavian Bathroom',type:'HDB',style:'Scandinavian',desc:'',img:'projects/hdb-scandinavian-scandinavian-bathroom'},
  {title:'Sage Scandinavian Living',type:'Condominium',style:'Scandinavian',desc:'',img:'projects/condominium-scandinavian-sage-scandinavian-living'},
  {title:'Coastal Scandinavian Bath',type:'Condominium',style:'Scandinavian',desc:'',img:'projects/condominium-scandinavian-coastal-scandinavian-bath'},
  {title:'Bay-Window Living',type:'Landed',style:'Scandinavian',desc:'',img:'projects/landed-scandinavian-bay-window-living'},
  {title:'Balcony-Facing Lounge',type:'Commercial',style:'Scandinavian',desc:'',img:'projects/commercial-scandinavian-balcony-facing-lounge'},
  {title:'Japandi Living',type:'HDB',style:'Japandi',desc:'',img:'projects/hdb-japandi-japandi-living'},
  {title:'Japandi Bathroom',type:'HDB',style:'Japandi',desc:'',img:'projects/hdb-japandi-japandi-bathroom'},
  {title:'Warm Walnut Living',type:'Condominium',style:'Japandi',desc:'',img:'projects/condominium-japandi-warm-walnut-living'},
  {title:'Rattan Japandi Living',type:'Condominium',style:'Japandi',desc:'',img:'projects/condominium-japandi-rattan-japandi-living'},
  {title:'Forest Timber Bath',type:'Landed',style:'Japandi',desc:'',img:'projects/landed-japandi-forest-timber-bath'},
  {title:'Oriental Walnut Bath',type:'Commercial',style:'Japandi',desc:'',img:'projects/commercial-japandi-oriental-walnut-bath'},
  {title:'Luxury Marble Living',type:'HDB',style:'Modern Luxury',desc:'',img:'projects/hdb-modern-luxury-luxury-marble-living'},
  {title:'Hotel-Style Living',type:'HDB',style:'Modern Luxury',desc:'',img:'projects/hdb-modern-luxury-hotel-style-living'},
  {title:'Art Deco Bathroom',type:'Condominium',style:'Modern Luxury',desc:'',img:'projects/condominium-modern-luxury-art-deco-bathroom'},
  {title:'Spa Travertine Bath',type:'Condominium',style:'Modern Luxury',desc:'',img:'projects/condominium-modern-luxury-spa-travertine-bath'},
  {title:'Semi-D Master Bath',type:'Landed',style:'Modern Luxury',desc:'',img:'projects/landed-modern-luxury-semi-d-master-bath'},
  {title:'Hotel Suite Concept',type:'Commercial',style:'Modern Luxury',desc:'',img:'projects/commercial-modern-luxury-hotel-suite-concept'},
  {title:'Korean Cream Living',type:'HDB',style:'Contemporary',desc:'',img:'projects/hdb-contemporary-korean-cream-living'},
  {title:'Beige Bouclé Living',type:'HDB',style:'Contemporary',desc:'',img:'projects/hdb-contemporary-beige-boucle-living'},
  {title:'Terracotta Living',type:'Condominium',style:'Contemporary',desc:'',img:'projects/condominium-contemporary-terracotta-living'},
  {title:'Blush Contemporary Living',type:'Condominium',style:'Contemporary',desc:'',img:'projects/condominium-contemporary-blush-contemporary-living'},
  {title:'Terrazzo Coral Bath',type:'Landed',style:'Contemporary',desc:'',img:'projects/landed-contemporary-terrazzo-coral-bath'},
  {title:'Sunset Ombré Bath',type:'Commercial',style:'Contemporary',desc:'',img:'projects/commercial-contemporary-sunset-ombre-bath'},
  {title:'Concrete Living',type:'HDB',style:'Industrial',desc:'',img:'projects/hdb-industrial-concrete-living'},
  {title:'Industrial Bathroom',type:'HDB',style:'Industrial',desc:'',img:'projects/hdb-industrial-industrial-bathroom'},
  {title:'Charcoal Dark Living',type:'Condominium',style:'Industrial',desc:'',img:'projects/condominium-industrial-charcoal-dark-living'},
  {title:'Monochrome Living',type:'Condominium',style:'Industrial',desc:'',img:'projects/condominium-industrial-monochrome-living'},
  {title:'Brutalist Concrete Bath',type:'Landed',style:'Industrial',desc:'',img:'projects/landed-industrial-brutalist-concrete-bath'},
  {title:'Dark Timber Kitchen',type:'Commercial',style:'Industrial',desc:'',img:'projects/commercial-industrial-dark-timber-kitchen'},
  {title:'Classic Bedroom & Wardrobe',type:'HDB',style:'Modern Classic',desc:'',img:'projects/hdb-modern-classic-classic-bedroom-wardrobe'},
  {title:'Classic Kitchen',type:'HDB',style:'Modern Classic',desc:'',img:'projects/hdb-modern-classic-classic-kitchen'},
  {title:'Classic Bathroom',type:'Condominium',style:'Modern Classic',desc:'',img:'projects/condominium-modern-classic-classic-bathroom'},
  {title:'Travertine Living',type:'Condominium',style:'Modern Classic',desc:'',img:'projects/condominium-modern-classic-travertine-living'},
  {title:'French Provincial Bath',type:'Landed',style:'Modern Classic',desc:'',img:'projects/landed-modern-classic-french-provincial-bath'},
  {title:'Victorian Burgundy Bath',type:'Commercial',style:'Modern Classic',desc:'',img:'projects/commercial-modern-classic-victorian-burgundy-bath'}
];
const imageUrl=(id,w=900)=>`assets/${id}.jpg`;
function renderStyles(filter='all'){
  const grid=document.getElementById('styleGrid');
  grid.innerHTML=styles.filter(s=>filter==='all'||s.group===filter).map(s=>`<article class="style-card" tabindex="0" role="button" aria-label="${s.name} design inspiration" data-style="${s.name}"><img loading="lazy" src="${imageUrl(s.img,700)}" alt="${s.name} interior inspiration"/><h3>${s.name}</h3><p></p></article>`).join('');
}
let projectLimit=12;
function renderProjects(type='all',style='all',resetLimit=true){
  if(resetLimit)projectLimit=12;
  const matches=projects.filter(p=>(type==='all'||p.type===type)&&(style==='all'||p.style===style));
  document.getElementById('projectGrid').innerHTML=matches.slice(0,projectLimit).map(p=>`<article class="project-card"><img loading="lazy" src="${imageUrl(p.img,850)}" alt="Illustrative ${p.style} ${p.type} interior concept"/><div class="project-info"><span>${p.type.toUpperCase()}</span><h3>${p.title}</h3><p>${p.style}</p></div></article>`).join('')||'<p>No concepts match those filters. Try another selection.</p>';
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
