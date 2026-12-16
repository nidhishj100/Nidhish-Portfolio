/* Portfolio CMS content loader: keeps the existing visual design and reads editable content from JSON. */
(async function () {
  "use strict";
  try {
    const response = await fetch("/content/portfolio.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load portfolio content");
    const data = await response.json();
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const txt = v => v == null ? "" : String(v);
    const el = (tag, cls, value) => { const n = document.createElement(tag); if (cls) n.className = cls; if (value !== undefined) n.textContent = txt(value); return n; };
    const gridAfter = label => {
      const h = $$("h2, .section-heading").find(n => n.textContent.toLowerCase().includes(label.toLowerCase()));
      if (!h) return null;
      let n = h.nextElementSibling;
      while (n && !n.classList.contains("grid") && !n.classList.contains("intern-grid")) n = n.nextElementSibling;
      return n;
    };
    const card = (title, description, icon, cls = "pro-card") => {
      const c = el("div", cls);
      if (icon) c.appendChild(el("div", "card-icon", icon));
      c.appendChild(el("h3", "", title));
      if (description) c.appendChild(el("p", "", description));
      return c;
    };
    const imageCard = item => {
      const c = card(item.title, item.description, item.icon);
      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.title ? txt(item.title) + " certificate or achievement proof" : "Achievement proof";
        img.loading = "lazy";
        img.style.cssText = "display:block;width:100%;max-height:260px;object-fit:contain;border-radius:10px;margin:0 0 16px;background:rgba(255,255,255,.04);";
        c.insertBefore(img, c.firstChild);
      }
      return c;
    };

    if (data.profile) {
      const p = data.profile;
      const heading = $(".main-title");
      if (heading) heading.textContent = p.name || "Nidhish J";
      const tagline = $(".tagline");
      if (tagline && p.tagline) tagline.textContent = p.tagline;
      const photo = $(".profile-img");
      if (photo && p.photo) photo.src = p.photo;
      $$('a[href*="drive.google.com"]').forEach(a => { if (p.resume_url) a.href = p.resume_url; });
    }

    const stats = $(".stat-strip");
    if (stats && Array.isArray(data.stats)) {
      stats.replaceChildren();
      data.stats.forEach(item => {
        const c = el("div", "pro-card stat-box");
        c.appendChild(el("div", "stat-num", item.value));
        c.appendChild(el("div", "stat-label", item.label));
        stats.appendChild(c);
      });
    }

    const domains = gridAfter("Core Domains");
    if (domains && Array.isArray(data.domains)) {
      domains.replaceChildren();
      data.domains.forEach(item => {
        const c = el("div", "pro-card functional");
        c.appendChild(el("div", "card-icon", item.icon || "✦"));
        c.appendChild(el("h3", "", item.title));
        c.appendChild(el("p", "", item.description));
        domains.appendChild(c);
      });
    }

    const featured = gridAfter("Featured Projects");
    if (featured && Array.isArray(data.projects)) {
      featured.replaceChildren();
      data.projects.forEach(item => {
        const c = el("div", "pro-card featured-project");
        const top = el("div", "project-top");
        top.appendChild(el("div", "card-icon", item.icon || "✦"));
        top.appendChild(el("span", "project-status", item.status || ""));
        c.appendChild(top); c.appendChild(el("h3", "", item.title)); c.appendChild(el("p", "", item.description));
        const tags = el("div", "tech-tags");
        (item.technologies || []).forEach(t => tags.appendChild(el("span", "", t)));
        c.appendChild(tags); featured.appendChild(c);
      });
    }

    const experience = gridAfter("Professional Experience");
    if (experience && Array.isArray(data.internships)) {
      experience.replaceChildren();
      data.internships.forEach(item => experience.appendChild(card(item.role, [item.organization, item.duration, item.status, item.description].filter(Boolean).join(" • "), "💼")));
    }
    if (location.pathname.endsWith("index.html") || location.pathname === "/") {
      const experienceHeading = $("h2").find(n => n.textContent.toLowerCase().includes("professional experience"));
      const experienceSubtitle = experienceHeading && experienceHeading.nextElementSibling;
      if (experienceSubtitle && experienceSubtitle.classList.contains("section-subtitle")) experienceSubtitle.textContent = `${(data.internships || []).length} internships across full stack, AI, IoT, design, and data — building practical experience across different areas of technology.`;
      const homeAchievements = gridAfter("Achievements");
      if (homeAchievements && Array.isArray(data.achievements)) { homeAchievements.replaceChildren(); data.achievements.forEach(item => homeAchievements.appendChild(imageCard(item))); }
    }
    const aboutStats = $(".stats-grid");
    if (aboutStats) {
      aboutStats.replaceChildren();
      [
        [txt(data.profile?.cgpa || ""), "CGPA"],
        [String((data.internships || []).length), "Internships"],
        [String((data.certifications || []).length), "Certifications & Courses"],
        [String((data.projects || []).length), "Major Projects"],
        [String((data.achievements || []).length), "Awards"],
        [String((data.events || []).filter(x => x.type === "Conference").length), "Conference Entries"]
      ].forEach(([value, label]) => {
        const c = el("div", "stat-card");
        c.appendChild(el("div", "stat-num", value));
        c.appendChild(el("div", "stat-label", label));
        aboutStats.appendChild(c);
      });
    }
    const education = $(".edu-grid .edu-card");
    if (education && data.profile) {
      const name = $(".edu-name", education);
      const details = $(".edu-detail", education);
      if (name && data.profile.college) name.textContent = data.profile.college;
      if (details[0] && data.profile.degree) details[0].textContent = data.profile.degree;
      if (details[1] && data.profile.cgpa) details[1].textContent = "CGPA: " + data.profile.cgpa + " / 10 · Coimbatore, Tamil Nadu";
    }
    const aboutInternships = $(".intern-grid");
    if (aboutInternships && Array.isArray(data.internships)) {
      aboutInternships.replaceChildren();
      data.internships.forEach(item => {
        const c = el("div", "intern-card");
        c.appendChild(el("div", "intern-icon", "💼"));
        c.appendChild(el("div", "intern-title", item.role));
        c.appendChild(el("div", "intern-org", item.organization));
        c.appendChild(el("div", "intern-date", [item.duration, item.status].filter(Boolean).join(" · ")));
        c.appendChild(el("div", "intern-desc", item.description));
        aboutInternships.appendChild(c);
      });
    }

    if (location.pathname.endsWith("projects.html")) {
      const title = $(".page-title");
      const grid = title && title.parentElement.querySelector(".grid");
      if (grid && Array.isArray(data.projects)) {
        grid.replaceChildren();
        data.projects.forEach(item => {
          const c = el("div", "project-card"), body = el("div", "project-body");
          if (item.image) { const wrap = el("div", "project-img-container"), img = document.createElement("img"); img.src = item.image; img.alt = item.title; wrap.appendChild(img); body.appendChild(wrap); }
          body.appendChild(el("h2", "", (item.icon ? item.icon + " " : "") + item.title));
          const desc = el("p", ""); desc.style.marginTop = "15px"; desc.style.lineHeight = "1.8"; desc.style.color = "var(--muted)"; desc.textContent = txt(item.description); body.appendChild(desc);
          const tags = el("div", "tech-tags"); (item.technologies || []).forEach(t => tags.appendChild(el("span", "", t))); body.appendChild(tags);
          if (item.status) { const s = el("p", ""); s.appendChild(el("strong", "", "Status: ")); s.append(txt(item.status)); body.appendChild(s); }
          const links = el("div", "project-links");
          [["GitHub", item.github_url], ["Live Demo", item.live_url]].forEach(([label, url]) => { if (url) { const a = el("a", "btn btn-secondary", label); a.href = url; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); } });
          if (links.childElementCount) body.appendChild(links);
          c.appendChild(body); grid.appendChild(c);
        });
      }
    }

    if (location.pathname.endsWith("skills.html")) {
      const title = $(".page-title"), container = title && title.parentElement;
      if (container && Array.isArray(data.skills)) {
        let n = title.nextElementSibling;
        while (n) { const next = n.nextElementSibling; n.remove(); n = next; }
        data.skills.forEach(group => {
          container.appendChild(el("h2", "section-title", group.category));
          const grid = el("div", "grid");
          (group.items || []).forEach(skill => grid.appendChild(card(skill, "", "", "pro-card")));
          container.appendChild(grid); container.appendChild(el("br", ""));
        });
      }
    }

    if (location.pathname.endsWith("certifications.html")) {
      const awards = gridAfter("Awards & Achievements");
      if (awards && Array.isArray(data.achievements)) {
        awards.replaceChildren();
        data.achievements.forEach(item => awards.appendChild(imageCard(item)));
      }
      const certs = gridAfter("Professional Certifications");
      if (certs && Array.isArray(data.certifications)) {
        certs.replaceChildren();
        data.certifications.forEach(item => {
          const c = el("div", "pro-card");
          if (item.image) { const img = document.createElement("img"); img.src = item.image; img.alt = item.title; img.className = "cert-img"; c.appendChild(img); }
          c.appendChild(el("h3", "", item.title));
          if (item.provider) c.appendChild(el("p", "", item.provider));
          if (item.description) c.appendChild(el("p", "", item.description));
          if (item.url) { const a = el("a", "btn btn-secondary", "View Credential"); a.href = item.url; a.target = "_blank"; a.rel = "noopener"; c.appendChild(a); }
          certs.appendChild(c);
        });
      }
      const summary = gridAfter("Achievement Summary");
      if (summary) {
        summary.replaceChildren();
        [[String((data.certifications || []).length), "Professional Certifications & Courses"],[String((data.internships || []).length), "Internships"],[String((data.events || []).filter(x => x.type === "Conference").length), "Conference Entries"],[String((data.projects || []).length), "Major Technical Projects"],[String((data.achievements || []).length), "Awards & Recognitions"],[String((data.events || []).filter(x => x.type === "Hackathon").length), "Hackathon Entries"]].forEach(([value,label]) => { const c=el("div","pro-card"); c.appendChild(el("h2","",value)); c.appendChild(el("p","",label)); summary.appendChild(c); });
      }
      const eventSections = [
        { heading: "Conferences & Research", types: ["Conference"], icon: "🌍" },
        { heading: "Workshops & FDP", types: ["Workshop", "FDP"], icon: "💻" },
        { heading: "Hackathons", types: ["Hackathon"], icon: "🚀" }
      ];
      if (Array.isArray(data.events)) {
        eventSections.forEach(section => {
          const grid = gridAfter(section.heading);
          if (!grid) return;
          grid.replaceChildren();
          data.events.filter(item => section.types.includes(item.type)).forEach(item => {
            grid.appendChild(card(item.title, item.description || "", section.icon));
          });
        });
      }
    }

    if (location.pathname.endsWith("contact.html")) {
      const academicCard = $(".pro-card").find(x => $("h2", x)?.textContent.includes("Academic Profile"));
      if (academicCard && data.profile) { const p=$("p",academicCard); if(p){p.replaceChildren();p.append("CGPA: "+txt(data.profile.cgpa));p.appendChild(document.createElement("br"));p.append("Graduation Year: "+txt(data.profile.graduation_year));} }
      const experienceCard = $(".pro-card").find(x => $("h2", x)?.textContent.includes("Experience"));
      if(experienceCard){const p=$("p",experienceCard);if(p){p.replaceChildren();p.append(txt((data.internships||[]).length)+" Internships");p.appendChild(document.createElement("br"));p.append(txt((data.projects||[]).length)+" Projects");p.appendChild(document.createElement("br"));p.append(txt((data.certifications||[]).length)+" Certifications & Courses");}}
    }
    if (data.contact) {
      const c = data.contact;
      const email = $$(".contact-card").find(x => x.textContent.includes("Email"));
      if (email && c.email) { const p = $("p", email), a = $("a", email); if (p) p.textContent = c.email; if (a) a.href = "mailto:" + c.email; }
      const github = $$(".contact-card").find(x => x.textContent.includes("GitHub"));
      if (github && c.github) { const p = $("p", github), a = $("a", github); if (p) p.textContent = c.github.replace(/^https?:\/\//, ""); if (a) a.href = c.github; }
      const linkedin = $$(".contact-card").find(x => x.textContent.includes("LinkedIn"));
      if (linkedin && c.linkedin) { const p = $("p", linkedin), a = $("a", linkedin); if (p) p.textContent = c.linkedin.replace(/^https?:\/\//, ""); if (a) a.href = c.linkedin; }
      const resume = $$(".contact-card").find(x => x.textContent.includes("Resume"));
      if (resume && c.resume_url) { const a = $("a", resume); if (a) a.href = c.resume_url; }
      const phone = $$(".contact-card").find(x => x.textContent.includes("Phone"));
      if (phone && c.phone) { const p = $("p", phone), a = $("a", phone); if (p) p.textContent = c.phone; if (a) a.href = "tel:" + c.phone.replace(/[^\d+]/g, ""); }
    }
  } catch (error) {
    console.warn("Portfolio CMS content was not applied; original page content remains visible.", error);
  }
})();