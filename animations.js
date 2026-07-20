/* ============================================================
   Wheeler High School FBLA — animations.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Sticky Navbar ────────────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  /* ── 2. Mobile hamburger ─────────────────────────────────── */
  const hamburger  = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      }
    });
  }

  /* ── 3. Scroll-reveal ────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(el => obs.observe(el));
  }

  /* ── 4. Leadership Profile Modal ────────────────────────── */
  const backdrop = document.getElementById('profileModal');
  if (backdrop) {
    const modalName   = backdrop.querySelector('#modalName');
    const modalRole   = backdrop.querySelector('#modalRole');
    const modalImg    = backdrop.querySelector('#modalImg');
    const modalBio    = backdrop.querySelector('#modalBio');
    const modalDuties = backdrop.querySelector('#modalDuties');
    const closeBtn    = backdrop.querySelector('.modal-close');

    const profileData = {
      state_officer: {
        name: 'Aditya Khanolkar', role: 'Region Officer', img: 'Aditya Headshot.png',
        bio: "Hey guys, my name is Aditya Khanolkar and I’m your 26-27 Regional Officer. This will be my 4th year in FBLA and I’m beyond excited to work with everybody. A bit about me—I love plane spotting, reading the business section in the news, and playing almost any racket sport. Looking forward to the upcoming year!",
        duties: ['Represent Wheeler FBLA and Georgia FBLA at state events','Mentor chapter members competing at higher levels','Assist with chapter recruitment and engagement','Liaise between the chapter and state FBLA leadership'],
      },
      co_president_1: {
        name: 'Davin Stuart', role: 'Co-President', img: 'Davin Headshot.png',
        bio: "Hey, I'm Davin Stuart and I'm really excited to be one of your FBLA Co-Presidents this year. I can't wait to build on last year's momentum and help lead our chapter forward. Outside of FBLA, I spend most of my time as a track athlete and creative writer. I'm looking forward to working with everyone and seeing what we can accomplish!",
        duties: ['Co-preside over all chapter and officer meetings','Represent the chapter at district and state events','Coordinate with advisors on chapter goals and strategies','Motivate and support all officer positions'],
      },
      co_president_2: {
        name: 'Ella Ugwuadu', role: 'Co-President', img: 'Ella Headshot.png',
        bio: "Hey guys! My name is Ella Ugwuadu, and I’m so excited to break even more records this year as your 2026-27 Co-President. A few things I enjoy are running cross country, playing saxophone, and hanging out with friends. I’m so excited to meet you all, and I welcome everyone to the club!",
        duties: ['Co-preside over all chapter and officer meetings','Represent the chapter at district and state events','Coordinate chapter partnerships and outreach','Support and develop officer team cohesion'],
      },
      vice_president: {
        name: 'Aarav Balaji', role: 'Vice President', img: 'Aarav Headshot.png',
        bio: "Hey! I'm Aarav and I'm excited to be your Vice President this year. I look forward to getting to know everyone and making the chapter even better this year! In my free time I like to hang out with friends and run.",
        duties: ['Assist the Co-Presidents with chapter initiatives','Oversee committee assignments and progress','Help organize community service and outreach events','Facilitate communication between officer teams'],
      },
      treasurer: {
        name: 'Shashank Jha', role: 'Treasurer', img: 'Shashank Headshot.png',
        bio: "Hey! I'm Shashank and I am excited to be your treasurer for the 2026-2027 school year. I am very excited to grow our chapter this year. Some fun facts about me are that I like pickleball, traveling, and running.",
        duties: ['Maintain and report on the chapter budget','Collect dues and track all transactions','Coordinate with the Fundraising Director on revenue goals','Prepare financial reports for officers and advisors'],
      },
      secretary: {
        name: 'Alina Hatia', role: 'Secretary', img: 'Alina Headshot.png',
        bio: "Hi! I'm Alina Hatia and I'm so excited to serve as secretary for Wheeler FBLA this year! I love dancing, listening to music, and hanging out with friends and family. I'm excited to see how our chapter continues to grow through leadership conferences and more!",
        duties: ['Record and distribute meeting minutes','Maintain accurate member attendance records','Handle chapter correspondence and email communications','Assist with registration for events and conferences'],
      },
      historian: {
        name: 'Simran Melinamani', role: 'Historian', img: 'Simran Headshot.png',
        bio: "Hey, my name is Simran Melinamani and I'm so excited to be the Historian for Wheeler FBLA this year! In my free time I like to listen to music, play tennis, and watch Netflix. I can't wait to share my love for FBLA and have a great year!",
        duties: ['Document meetings, events, and competitions','Manage photo and media archives','Create the end-of-year chapter scrapbook or recap','Assist with visual content for social media'],
      },
      ce_director_head: {
        name: 'Ben Phan', role: 'Competitive Events Director', img: 'Ben Headshot.png',
        bio: "The Competitive Events Director leads the charge on preparing Wheeler FBLA members for competitions at the district, state, and national level. They oversee the entire competitive events program.",
        duties: ['Oversee all competitive event preparation and strategy','Coordinate with CE Coordinators to support members','Track competition registrations and deadlines','Organize mock judging sessions and practice rounds','Communicate competitive results and updates to chapter'],
      },
      reporter: {
        name: 'Elvira Anggraeni', role: 'Reporter', img: 'Elvira Headshot.png',
        bio: "Hey! My name is Elvira Anggraeni and I’ll be serving as Wheeler FBLA’s Reporter for the 26-27 school year. It will be my third and last year in FBLA and I’m looking forward to attend more conferences and make this season super exciting. Apart from FBLA, I love playing instruments, painting, and reading up on ancient history.",
        duties: ['Write and distribute the chapter newsletter','Prepare press releases for local media and school','Announce upcoming events and results on school channels','Collaborate with the Historian on content creation'],
      },
      programs_director: {
        name: 'Akshay Chauhan', role: 'Programs Director', img: 'Akshay Headshot.png',
        bio: "Hi, my name is Akshay Chauhan, and I am excited to be serving as this year's Programs Director. I'm excited to create weekly activities and develop the SLC workshop alongside my other peers. In my free time, I love playing sports and hanging out with my friends. I'm honored to serve as the 2026-2027 year FBLA Programs Director.",
        duties: ['Schedule and coordinate guest speakers and workshops','Plan meeting agendas and educational programming','Organize practice rounds and competitive event prep','Survey members to identify learning interests and needs'],
      },
      fundraising_director: {
        name: 'Ivan Francis', role: 'Fundraising Director', img: 'Ivan Headshot.png',
        bio: "Hi, my name is Ivan Francis, and I am excited to be serving as this year's fundraising director. I can't wait to facilitate Krispy Kreme fundraisers and more so that our club can prosper with lower costs. In my free time, I enjoy activities such as playing basketball and hanging out with my friends. I look forward to the opportunities ahead!",
        duties: ['Plan and manage fundraising campaigns','Coordinate with sponsors and local businesses','Track fundraising progress and report to Treasurer','Motivate members to participate in fundraising efforts'],
      },
      ce_engagement_director: {
        name: 'Manasvini Padmanabhan', role: 'Community Engagement Director', img: 'Manasvini Headshot.png',
        bio: "Hey! I’m Manasvini Padmanabhan and I’m FBLA’s Community Engagement Director for the 2026-2027 chapter. I’m very excited to attend more conferences this year! I like listening to music, hanging out with friends, and reading.",
        duties: ['Plan and execute community service events','Build partnerships with local businesses and nonprofits','Track and report volunteer hours for members','Represent FBLA in school and community initiatives'],
      },
      ce_coordinator_1: {
        name: 'Neha Rao', role: 'CE Coordinator', img: 'Neha Headshot.png',
        bio: "Hi! I’m Neha Rao and I’m thrilled to be one of your Competitive Events Coordinators this year. I really love meeting and talking to new people, and I can’t wait to work with all of you! In my free time, I love drawing, writing and baking. I can’t wait to see how much our chapter grows and succeeds!",
        duties: ['Support members preparing for competitive events','Assist with practice sessions and feedback','Help track member event registrations','Coordinate with CE Director on preparation strategies'],
      },
      ce_coordinator_2: {
        name: 'Ally Dillbeck', role: 'CE Coordinator', img: 'Ally Headshot.png',
        bio: "Hello! I'm Ally, & I'm so excited to be part of this team! I love helping & getting to know others, along with figure skating, film, and traveling. I'm looking forward to a great and successful year :)",
        duties: ['Support members preparing for competitive events','Assist with practice sessions and feedback','Help track member event registrations','Coordinate with CE Director on preparation strategies'],
      },
    };

    function openModal(key) {
      const data = profileData[key]; if (!data) return;
      modalName.textContent  = data.name;
      modalRole.textContent  = data.role;
      modalImg.src           = data.img;
      modalImg.alt           = data.name;
      modalBio.textContent   = data.bio;
      modalDuties.innerHTML  = data.duties.map(d => `<li>${d}</li>`).join('');
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() { backdrop.classList.remove('open'); document.body.style.overflow = ''; }
    document.querySelectorAll('.profile-card[data-key]').forEach(c => c.addEventListener('click', () => openModal(c.dataset.key)));
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  /* ── 5. Button ripple ────────────────────────────────────── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = btn.getBoundingClientRect();
      const r = document.createElement('span');
      r.style.cssText=`position:absolute;border-radius:50%;background:rgba(255,255,255,.3);width:0;height:0;left:${e.clientX-rect.left}px;top:${e.clientY-rect.top}px;transform:translate(-50%,-50%);animation:ripple-anim .55s ease-out forwards;pointer-events:none;`;
      if (!btn.style.position||btn.style.position==='static'){btn.style.position='relative';btn.style.overflow='hidden';}
      btn.appendChild(r); setTimeout(()=>r.remove(),600);
    });
  });
  if (!document.getElementById('rippleStyle')) {
    const s=document.createElement('style'); s.id='rippleStyle';
    s.textContent=`@keyframes ripple-anim{to{width:200px;height:200px;opacity:0;}}`;
    document.head.appendChild(s);
  }

  /* ── 6. Hero stagger ─────────────────────────────────────── */
  document.querySelectorAll('.stagger-children > *').forEach((el,i) => {
    el.style.animationDelay=`${i*0.12}s`; el.classList.add('anim-fade-up');
  });

});