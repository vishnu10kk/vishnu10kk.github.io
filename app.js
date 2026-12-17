(() => {
  // 1. Mobile navigation toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // 2. Interactive Stack Filter Tabs
  const stackTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const skillPills = Array.from(document.querySelectorAll('.skill-pill'));

  const applyStackFilter = (selectedTab) => {
    const filter = selectedTab.dataset.filter || 'all';
    stackTabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });

    skillPills.forEach((pill) => {
      const matches = filter === 'all' || pill.dataset.cat === filter;
      pill.classList.toggle('is-dimmed', !matches);
      pill.classList.toggle('is-highlighted', filter !== 'all' && matches);
    });
  };

  stackTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => applyStackFilter(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % stackTabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + stackTabs.length) % stackTabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = stackTabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        stackTabs[nextIndex].focus();
        applyStackFilter(stackTabs[nextIndex]);
      }
    });
  });

  // 3. Project Filter Tabs (All / Production / Personal Labs)
  const projectTabs = Array.from(document.querySelectorAll('.project-filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  const applyProjectFilter = (selectedTab) => {
    const filter = selectedTab.dataset.projectFilter || 'all';
    projectTabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });

    projectCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.projectType === filter;
      card.hidden = !matches;
    });
  };

  projectTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => applyProjectFilter(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % projectTabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + projectTabs.length) % projectTabs.length;
      if (nextIndex !== null) {
        event.preventDefault();
        projectTabs[nextIndex].focus();
        applyProjectFilter(projectTabs[nextIndex]);
      }
    });
  });

  // 4. Interactive Mini CLI Terminal
  const cliForm = document.getElementById('cli-form');
  const cliInput = document.getElementById('cli-input');
  const cliOutput = document.getElementById('cli-output');
  const cliChips = Array.from(document.querySelectorAll('.cli-chip'));

  const commands = {
    help: 'Available commands: whoami, skills, projects, experience, contact, download, clear',
    whoami: 'Vishnu K K — Senior Full Stack Software Engineer (6+ yrs) | Kochi, India | Ubuntu Linux',
    skills: 'PHP (OOP, MVC), Laravel, Symfony, CakePHP, MySQL/MariaDB, Vue.js, React, PHPUnit, Cypress, Docker, AWS EC2, Claude, Antigravity CLI, MCP',
    projects: '10 total: 6 Production (UK NHS Healthcare, Aviation, Medicine E-Com, AdTech PM, Event/Chat, EdTech) + 4 Labs (Symfony & React). Jumping to #projects...',
    experience: 'Cubet (2025–Present) -> Innovature (2022–2025) -> Accoty (2021–2022) -> EnigmaX (2020–2021) -> Freelance (2020). Jumping to #experience...',
    contact: 'Email: vishnukk10kk@gmail.com | Phone: +91 9539092273 | LinkedIn: linkedin.com/in/vishnu-kk'
  };

  const appendCliLine = (text, className = '') => {
    if (!cliOutput) return;
    const p = document.createElement('p');
    p.className = `cli-line ${className}`.trim();
    p.textContent = text;
    cliOutput.appendChild(p);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  };

  const runCliCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    appendCliLine(`vishnu.kk@portfolio:~$ ${cmd}`, 'accent');

    if (cmd === 'clear') {
      if (cliOutput) cliOutput.innerHTML = '';
      return;
    }

    if (cmd === 'download') {
      appendCliLine('Initiating resume download: assets/vishnukk-resume.pdf');
      const link = document.createElement('a');
      link.href = 'assets/vishnukk-resume.pdf';
      link.download = 'vishnukk-resume.pdf';
      link.click();
      return;
    }

    if (commands[cmd]) {
      appendCliLine(commands[cmd]);
      if (['projects', 'experience', 'contact'].includes(cmd)) {
        if (cmd === 'projects' || cmd === 'experience') {
          setSectionExpanded(cmd, true);
        }
        document.getElementById(cmd)?.scrollIntoView({ behavior: 'smooth' });
      }
      if (cmd === 'skills') {
        document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      appendCliLine(`bash: ${cmd}: command not found. Type "help" for available commands.`, 'muted');
    }
  };

  if (cliForm && cliInput) {
    cliForm.addEventListener('submit', (event) => {
      event.preventDefault();
      runCliCommand(cliInput.value);
      cliInput.value = '';
    });
  }

  cliChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.dataset.cmd || '';
      runCliCommand(cmd);
    });
  });

  // 5. Copy to clipboard buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = 'Failed';
      }
    });
  });

  // 6. Contact form validation & mailto handler
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorMessage) => {
    if (!input) return;
    const errorEl = document.getElementById(`${input.id}-error`);
    const hasError = Boolean(errorMessage);
    input.setAttribute('aria-invalid', String(hasError));
    if (errorEl) errorEl.textContent = errorMessage || '';
  };

  const validateField = (input) => {
    if (!input) return true;
    const value = input.value.trim();

    if (input === nameInput) {
      if (!value) {
        setFieldError(input, 'ERR: Name is required.');
        return false;
      }
      if (value.length < 2) {
        setFieldError(input, 'ERR: Name must be at least 2 characters.');
        return false;
      }
    }

    if (input === emailInput) {
      if (!value) {
        setFieldError(input, 'ERR: Email address is required.');
        return false;
      }
      if (!emailPattern.test(value)) {
        setFieldError(input, 'ERR: Enter a valid email address (e.g. name@domain.com).');
        return false;
      }
    }

    if (input === messageInput) {
      if (!value) {
        setFieldError(input, 'ERR: Message cannot be empty.');
        return false;
      }
      if (value.length < 10) {
        setFieldError(input, 'ERR: Message must be at least 10 characters.');
        return false;
      }
    }

    setFieldError(input, '');
    return true;
  };

  if (contactForm) {
    [nameInput, emailInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(input);
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fields = [nameInput, emailInput, messageInput];
      const results = fields.map((field) => validateField(field));
      const firstInvalidIndex = results.indexOf(false);

      if (firstInvalidIndex !== -1) {
        fields[firstInvalidIndex]?.focus();
        if (formStatus) {
          formStatus.classList.add('is-error');
          formStatus.textContent = 'Validation failed: please fix the highlighted field(s).';
        }
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:vishnukk10kk@gmail.com?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.classList.remove('is-error');
        formStatus.textContent = 'Opening your email client with the pre-filled message...';
      }
    });
  }

  // 7. Highlight active section in sticky nav
  const navLinks = Array.from(document.querySelectorAll('.cli-nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }
  // 8. Collapsible Projects & Experience sections (minimized by default)
  const toggleButtons = Array.from(document.querySelectorAll('.section-toggle-btn'));

  const setSectionExpanded = (sectionId, expand) => {
    const section = document.getElementById(sectionId);
    const btn = section?.querySelector('.section-toggle-btn');
    const panelId = btn?.dataset.target;
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!section || !btn || !panel) return;

    const label = btn.dataset.label || 'Expand';
    panel.hidden = !expand;
    btn.setAttribute('aria-expanded', String(expand));
    btn.textContent = expand ? '[ - Minimize ]' : `[ + ${label} ]`;
    section.classList.toggle('is-collapsed', !expand);
  };

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const section = btn.closest('section');
      if (!section) return;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      setSectionExpanded(section.id, !isExpanded);
    });
  });

  // Auto-expand when clicking inline expand links or navigating directly to #projects / #experience
  document.querySelectorAll('.inline-expand-link').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.dataset.expandTarget;
      if (targetId) setSectionExpanded(targetId, true);
    });
  });

  document.querySelectorAll('a[href="#projects"], a[href="#experience"]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href')?.slice(1);
      if (targetId) setSectionExpanded(targetId, true);
    });
  });
})();
