// Sample data used across pages
const sample = {
  announcements: [
    {id:1,title:'Annual gathering date announced',date:'2026-08-15',category:'General',summary:'Join us for the annual family gathering...','details':'Full details about the annual gathering.'},
    {id:2,title:'Education fund applications open',date:'2026-06-01',category:'Education',summary:'Apply for scholarships by June 30.','details':'Application requirements and process.'}
  ],
  events: [
    {id:1,title:'Family Reunion',date:'2026-08-15',location:'Community Park',description:'A weekend of family activities.'},
    {id:2,title:'Eid Celebration',date:'2026-05-25',location:'Family Hall',description:'All are welcome.'}
  ],
  meetings: [
    {id:1,title:'Planning Committee',date:'2026-06-20',time:'18:00',venue:'Zoom',agenda:'Reunion logistics'},
  ],
  documents: [
    {id:1,name:'Constitution.pdf',category:'Constitution',date:'2024-01-10',url:'#'},
    {id:2,name:'Meeting-Minutes-2025.pdf',category:'Meeting Minutes',date:'2025-12-05',url:'#'}
  ],
  directory: [
    {name:'Ahmed Family',branch:'Grandparent Line A',contact:'(555) 111-1111'},
    {name:'Fatima Household',branch:'Grandparent Line B',contact:'(555) 222-2222'}
  ],
  gallery: [
    {src:'https://picsum.photos/400/300?random=1',alt:'Family photo 1'},
    {src:'https://picsum.photos/400/300?random=2',alt:'Family photo 2'},
    {src:'https://picsum.photos/400/300?random=3',alt:'Family photo 3'}
  ],
  stats:{members:124,households:34,years:62,events:5},
  support:{fund:'Education fund: $12,500 available for qualified applicants.'}
}

function $(s){return document.querySelector(s)}
function $all(s){return Array.from(document.querySelectorAll(s))}

document.addEventListener('DOMContentLoaded',()=>{
  // Initialize all dropdowns to hidden
  $all('.nav-group').forEach(g=>{
    g.setAttribute('aria-expanded','false');
    g.setAttribute('data-initialized','true');
  });

  // Nav toggle for mobile
  const navToggle = $('#navToggle');
  const mainNav = $('#mainNav');
  
  if(navToggle){
    navToggle.addEventListener('click', (e)=>{
      e.stopPropagation();
      const isActive = mainNav.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', String(isActive));
      // Close all dropdowns when toggling main menu
      $all('.nav-group').forEach(g=>g.setAttribute('aria-expanded','false'));
    });
  }

  // Dropdown groups (accessible for desktop and mobile)
  const navGroupButtons = $all('.nav-group > button');
  navGroupButtons.forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      e.stopPropagation();
      const current = btn.parentElement;
      const isExpanded = current.getAttribute('aria-expanded') === 'true';
      
      if(window.innerWidth <= 768){
        // Mobile: toggle this group only
        current.setAttribute('aria-expanded', String(!isExpanded));
      } else {
        // Desktop: close others, toggle this one
        $all('.nav-group').forEach(g=>{
          if(g !== current) g.setAttribute('aria-expanded','false');
        });
        current.setAttribute('aria-expanded', String(!isExpanded));
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e)=>{
    const inNav = e.target.closest('.main-nav');
    if(!inNav){
      $all('.nav-group').forEach(g=>g.setAttribute('aria-expanded','false'));
    }
  });

  // Close mobile menu when clicking a link
  $all('.main-nav a').forEach(link=>{
    link.addEventListener('click', ()=>{
      setTimeout(()=>{
        mainNav.classList.remove('active');
        navToggle?.setAttribute('aria-expanded','false');
        $all('.nav-group').forEach(g=>g.setAttribute('aria-expanded','false'));
      }, 100);
    });
  });


  // Populate shared info on index
  if($('#nextMeeting')){
    $('#nextMeeting').textContent = sample.meetings[0].title + ' — ' + sample.meetings[0].date;
    $('#nextEvent').textContent = sample.events[0].title + ' — ' + sample.events[0].date;
    $('#recentAnnouncement').textContent = sample.announcements[0].title;
    $('#supportUpdate').textContent = sample.support.fund;
    $('#announcementsList').innerHTML = sample.announcements.map(a=>`<article class="announce"><h4>${a.title}</h4><time>${a.date}</time><p>${a.summary}</p></article>`).join('');
    $('#eventsList').innerHTML = sample.events.map(e=>`<div class="card"><h4>${e.title}</h4><p>${e.date} — ${e.location}</p><p>${e.description}</p></div>`).join('');
    $('#statMembers').textContent = sample.stats.members;
    $('#statHouseholds').textContent = sample.stats.households;
    $('#statYears').textContent = sample.stats.years;
    $('#statEvents').textContent = sample.stats.events;
  }

  // Announcements page
  if($('#announcementsPageList')){
    const list = $('#announcementsPageList');
    list.innerHTML = sample.announcements.map(a=>`<article class="card"><h3>${a.title}</h3><time>${a.date}</time><p>${a.summary}</p><a href="#" data-id="${a.id}" class="btn details">Read more</a></article>`).join('');
    const filter = $('#announcementFilter');
    const categories = Array.from(new Set(sample.announcements.map(a=>a.category)));
    categories.forEach(c=>{const opt=document.createElement('option');opt.value=c;opt.textContent=c;filter.appendChild(opt)});
    $('#announcementSearch')?.addEventListener('input',e=>{
      const q=e.target.value.toLowerCase();
      list.innerHTML = sample.announcements.filter(a=>a.title.toLowerCase().includes(q)||a.summary.toLowerCase().includes(q)).map(a=>`<article class="card"><h3>${a.title}</h3><time>${a.date}</time><p>${a.summary}</p></article>`).join('');
    })
  }

  // Meetings
  if($('#meetingsUpcoming')){
    $('#meetingsUpcoming').innerHTML = sample.meetings.map(m=>`<div class="card"><h4>${m.title}</h4><p>${m.date} ${m.time} — ${m.venue}</p><p>${m.agenda}</p></div>`).join('');
    $('#meetingsPast').innerHTML = '<p>No archived meetings in sample data.</p>';
  }

  // Events page
  if($('#eventsPageList')){
    $('#eventsPageList').innerHTML = sample.events.map(e=>`<article class="card"><h3>${e.title}</h3><p>${e.date} — ${e.location}</p><p>${e.description}</p></article>`).join('');
  }

  // Documents
  if($('#documentsList')){
    $('#documentsList').innerHTML = sample.documents.map(d=>`<div class="card"><h4>${d.name}</h4><p>${d.category} • ${d.date}</p><a class="btn" href="${d.url}">Download</a></div>`).join('');
  }

  // Directory
  if($('#directoryList')){
    $('#directoryList').innerHTML = sample.directory.map(p=>`<div class="card"><h4>${p.name}</h4><p>${p.branch}</p><p>${p.contact}</p></div>`).join('');
    $('#directorySearch')?.addEventListener('input',e=>{
      const q=e.target.value.toLowerCase();
      $('#directoryList').innerHTML = sample.directory.filter(d=>d.name.toLowerCase().includes(q)||d.branch.toLowerCase().includes(q)).map(p=>`<div class="card"><h4>${p.name}</h4><p>${p.branch}</p><p>${p.contact}</p></div>`).join('');
    })
  }

  // Gallery
  if($('#galleryGrid')){
    $('#galleryGrid').innerHTML = sample.gallery.map((g,i)=>`<img src="${g.src}" alt="${g.alt}" data-index="${i}" tabindex="0">`).join('');
    $all('#galleryGrid img').forEach(img=>img.addEventListener('click',openLightbox));
    $all('#galleryGrid img').forEach(img=>img.addEventListener('keydown',e=>{if(e.key==='Enter')openLightbox(e)}));
  }

  // Lightbox
  function openLightbox(e){
    const lb = $('#lightbox');
    lb.innerHTML = `<img src="${e.target.src}" alt="${e.target.alt}">`;
    lb.classList.add('active');
    lb.addEventListener('click',()=>{lb.classList.remove('active')})
  }

  // Contact form (simulated)
  if($('#contactForm')){
    $('#contactForm').addEventListener('submit',e=>{
      e.preventDefault(); const name = e.target.name.value||'Friend';
      $('#contactResult').textContent = `Thanks, ${name}. Message received (simulated).`;
      e.target.reset();
    })
  }

  // Simple global search (searches arrays)
  // Add a small search input on every page via URL param ?search=...
  const urlParams = new URLSearchParams(window.location.search);
  const q = urlParams.get('search');
  if(q){
    const lc=q.toLowerCase();
    const results = [];
    sample.announcements.forEach(a=>{if(a.title.toLowerCase().includes(lc)||a.summary.toLowerCase().includes(lc))results.push({type:'Announcement',title:a.title,link:'announcements.html'})});
    sample.events.forEach(e=>{if(e.title.toLowerCase().includes(lc)||e.description.toLowerCase().includes(lc))results.push({type:'Event',title:e.title,link:'events.html'})});
    sample.documents.forEach(d=>{if(d.name.toLowerCase().includes(lc))results.push({type:'Document',title:d.name,link:'documents.html'})});
    if(results.length){
      alert(`Search results for "${q}":\n`+results.map(r=>`${r.type}: ${r.title} → ${r.link}`).join('\n'))
    } else alert(`No results for "${q}" in sample data.`)
  }

})
