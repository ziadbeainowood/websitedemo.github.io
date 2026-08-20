/* ==========================================================================
   ELEGANZA INTERIORS — script.js
   Vanilla JS: language toggle, galleries, lightbox, nav & reveal animations
   ========================================================================== */
(function(){
  "use strict";

  /* ------------------------------------------------------------------
     1. TRANSLATIONS
     ------------------------------------------------------------------ */
  const translations = {
    en: {
      nav_home: "Home", nav_about: "About", nav_kitchen: "Kitchen", nav_bedroom: "Bedroom",
      nav_livingroom: "Living Room", nav_wallunit: "Wall Unit", nav_furnitures: "Furnitures", nav_contact: "Contact us",
      hero_eyebrow: "Interior Design & Custom Furniture",
      hero_title: "Spaces Designed<br>Around Your Life",
      hero_sub: "Kitchens, bedrooms, living rooms and bespoke furniture — crafted with precision, finished with care.",
      hero_cta1: "View Our Work", hero_cta2: "Get In Touch",
      about_eyebrow: "Who We Are", about_title: "Crafting Interiors That Last",
      about_p1: "ELEGANZA INTERIORS specializes in creating exceptional interior spaces tailored to your lifestyle and needs. We design and manufacture high-quality kitchens, bedrooms, living rooms, office furniture, wardrobes, and custom furniture solutions.",
      about_p2: "Combining creativity, functionality, and premium craftsmanship, every project reflects our commitment to excellence, attention to detail, and modern design. From concept to installation, we transform your vision into elegant, comfortable, and timeless interiors.",
      about_p3: "Every project is designed to exceed expectations and bring your vision to life.",
      send_feedback: "Send Feedback",
      gallery_eyebrow: "Our Portfolio",
      contact_eyebrow: "Let's Talk", contact_title: "Start Your Project",
      contact_sub: "Tell us about your space and we'll get back to you shortly.",
      footer_addr_label: "Address:", footer_addr_val: "XXXXXXXXXXX",
      footer_tel_label: "Tel:", footer_contact: "Contact", footer_links: "Quick Links",
      footer_rights: "© 2026 ELEGANZA INTERIORS. All rights reserved.",
      form_name: "Name", form_email: "Email", form_message: "Message", form_send: "Send Message",
      form_note: "Thank you — your message has been noted."
    },
    ar: {
      nav_home: "الرئيسية", nav_about: "من نحن", nav_kitchen: "المطبخ", nav_bedroom: "غرفة النوم",
      nav_livingroom: "غرفة المعيشة", nav_wallunit: "وحدة الحائط", nav_furnitures: "الأثاث", nav_contact: "اتصل بنا",
      hero_eyebrow: "تصميم داخلي وأثاث حسب الطلب",
      hero_title: "مساحات مصممة<br>حول أسلوب حياتك",
      hero_sub: "مطابخ وغرف نوم وصالات وأثاث مخصص — بدقة في الصنع وعناية في التشطيب.",
      hero_cta1: "شاهد أعمالنا", hero_cta2: "تواصل معنا",
      about_eyebrow: "من نحن", about_title: "نصمّم ديكورات تدوم",
      about_p1: "تختص إليغانزا إنتيريورز بإنشاء مساحات داخلية استثنائية مصمّمة خصيصاً لأسلوب حياتك واحتياجاتك. نقوم بتصميم وتصنيع مطابخ وغرف نوم وصالات وأثاث مكتبي وخزائن وحلول أثاث مخصصة عالية الجودة.",
      about_p2: "من خلال الجمع بين الإبداع والوظيفية والحرفية الراقية، يعكس كل مشروع التزامنا بالتميز والاهتمام بالتفاصيل والتصميم العصري. من الفكرة إلى التركيب، نحوّل رؤيتك إلى ديكورات أنيقة ومريحة وخالدة.",
      about_p3: "كل مشروع مصمم لتجاوز التوقعات وتحويل رؤيتك إلى واقع.",
      send_feedback: "أرسل ملاحظاتك",
      gallery_eyebrow: "أعمالنا",
      contact_eyebrow: "لنتحدث", contact_title: "ابدأ مشروعك",
      contact_sub: "أخبرنا عن مساحتك وسنتواصل معك في أقرب وقت.",
      footer_addr_label: "العنوان:", footer_addr_val: "XXXXXXXXXXX",
      footer_tel_label: "هاتف:", footer_contact: "تواصل", footer_links: "روابط سريعة",
      footer_rights: "© 2026 إليغانزا إنتيريورز. جميع الحقوق محفوظة.",
      form_name: "الاسم", form_email: "البريد الإلكتروني", form_message: "الرسالة", form_send: "إرسال الرسالة",
      form_note: "شكراً لك — تم استلام رسالتك."
    }
  };

  const langBtnLabel = { en: "العربية", ar: "English" };

  function applyLanguage(lang){
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      const key = el.getAttribute("data-i18n");
      const val = translations[lang][key];
      if(val !== undefined) el.innerHTML = val;
    });
    document.getElementById("langBtnText").textContent = langBtnLabel[lang];
    try{ localStorage.setItem("eleganza_lang", lang); }catch(e){}
  }

  function initLanguage(){
    let lang = "en";
    try{ lang = localStorage.getItem("eleganza_lang") || "en"; }catch(e){}
    applyLanguage(lang);
    document.getElementById("langToggle").addEventListener("click", ()=>{
      const current = document.documentElement.lang === "ar" ? "ar" : "en";
      applyLanguage(current === "ar" ? "en" : "ar");
    });
  }

  /* ------------------------------------------------------------------
     2. GALLERY DATA
     Place your photos inside image/<Category>/ using these exact
     file names (edit this list if your files differ).
     ------------------------------------------------------------------ */
  const galleries = {
    kitchen: {
      folder: "image/Kitchen/", target: "grid-kitchen", label: "Kitchen",
      files: ["00.jpeg","01.jpg","02.png","03.png","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg","09.jpg",
              "10.jpg","11.jpg","12.png","13.jpeg","14.jpg","15.jpg","16.png","17.jpg","18.jpg","19.png","20.jpeg"]
    },
    bedroom: {
      folder: "image/Bedroom/", target: "grid-bedroom", label: "Bedroom",
      files: ["01.png","02.png","03.png","04.png","05.png","06.png","07.png","08.png","09.jpg","10.jpg",
              "11.jpg","12.jpeg","13.jpg","14.jpeg","15.jpeg","16.jpeg","17.jpg","18.jpg","19.png","20.png"]
    },
    livingroom: {
      folder: "image/Living Room/", target: "grid-livingroom", label: "Living Room",
      files: ["01.jpg","02.jpeg","03.jpg","05.jpeg","06.jpeg","07.png","08.jpg","09.jpg","10.jpg","11.jpg",
              "12.jpg","13.jpg","14.jpg","15.jpeg","16.png","17.jpeg","18.jpeg","19.jpeg","20.jpeg"]
    },
    wallunit: {
      folder: "image/Wall Unit/", target: "grid-wallunit", label: "Wall Unit",
      files: ["01.jpg","02.png","03.png","04.jpg","05.png","06.png","07.png","08.png","09.jpg","10.jpg",
              "11.jpg","12.jpg","13.jpg","14.jpg","15.jfif","16.jfif","17.jpg","18.jpg","19.jpg","20.jpg"]
    },
    furnitures: {
      folder: "image/Furnitures/", target: "grid-furnitures", label: "Furnitures",
      files: ["01.jpg","02.jpg","03.jpeg","04.png","05.jpg","06.jpeg","07.png","08.png","09.jpeg","10.png",
              "11.png","12.png","13.png","14.png","15.png","16.png","17.png","18.png","19.png","20.png"]
    }
  };

  // Flat list used for lightbox prev/next navigation within a category
  let currentSet = [];
  let currentIndex = 0;

  function buildGalleries(){
    Object.values(galleries).forEach(cat=>{
      const grid = document.getElementById(cat.target);
      if(!grid) return;
      const frag = document.createDocumentFragment();
      cat.files.forEach((file, i)=>{
        const src = cat.folder + file;
        const fig = document.createElement("figure");
        fig.className = "gallery-item";
        fig.innerHTML =
          '<img src="' + src + '" alt="' + cat.label + ' ' + (i+1) + '" loading="lazy">' +
          '<div class="gi-overlay"><span>' + cat.label + ' — ' + (i+1) + '</span></div>';
        fig.addEventListener("click", ()=> openLightbox(cat, i));
        frag.appendChild(fig);
      });
      grid.appendChild(frag);
    });
  }

  /* ------------------------------------------------------------------
     3. LIGHTBOX (click an image to view it full-size, with prev/next)
     ------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function openLightbox(cat, index){
    currentSet = cat.files.map((f,i)=>({ src: cat.folder + f, label: cat.label + " — " + (i+1) }));
    currentIndex = index;
    renderLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
  }

  function renderLightbox(){
    const item = currentSet[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.label;
    lightboxCaption.textContent = item.label;
  }

  function closeLightbox(){
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
  }

  function stepLightbox(dir){
    currentIndex = (currentIndex + dir + currentSet.length) % currentSet.length;
    renderLightbox();
  }

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", ()=> stepLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", ()=> stepLightbox(1));
  lightbox.addEventListener("click", (e)=>{ if(e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e)=>{
    if(!lightbox.classList.contains("open")) return;
    if(e.key === "Escape") closeLightbox();
    if(e.key === "ArrowRight") stepLightbox(document.documentElement.dir === "rtl" ? -1 : 1);
    if(e.key === "ArrowLeft") stepLightbox(document.documentElement.dir === "rtl" ? 1 : -1);
  });

  /* ------------------------------------------------------------------
     4. NAVBAR — scroll shadow, mobile menu, active link highlight
     ------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const backToTop = document.getElementById("backToTop");

  function onScroll(){
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 30);
    backToTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  hamburger.addEventListener("click", ()=>{
    const open = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a=>{
    a.addEventListener("click", ()=>{
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded","false");
    });
  });

  backToTop.addEventListener("click", ()=> window.scrollTo({ top:0, behavior:"smooth" }));

  // Highlight nav link matching the section currently in view
  const sections = document.querySelectorAll("section[id], .hero[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");
  const sectionObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navAnchors.forEach(a=>{
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s=> sectionObserver.observe(s));

  /* ------------------------------------------------------------------
     5. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold:0.15 });
  document.querySelectorAll("[data-reveal]").forEach(el=> revealObserver.observe(el));

  /* ------------------------------------------------------------------
     6. CONTACT FORM (front-end only — wire to your backend / mail service)
     ------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  if(contactForm){
    contactForm.addEventListener("submit", (e)=>{
      e.preventDefault();
      formNote.hidden = false;
      contactForm.reset();
      setTimeout(()=>{ formNote.hidden = true; }, 5000);
    });
  }

  /* ------------------------------------------------------------------
     7. FEEDBACK BUTTONS
     ------------------------------------------------------------------ */
  function focusContactForm(){
    document.getElementById("contact").scrollIntoView({ behavior:"smooth" });
    setTimeout(()=> document.getElementById("cMsg").focus(), 500);
  }
  const fbAbout = document.getElementById("feedbackBtnAbout");
  const fbFooter = document.getElementById("feedbackBtnFooter");
  if(fbAbout) fbAbout.addEventListener("click", focusContactForm);
  if(fbFooter) fbFooter.addEventListener("click", focusContactForm);

  /* ------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", ()=>{
    buildGalleries();
    initLanguage();
  });
})();
