const PRACTICE_DOMAINS = {
  siem: {
    code: '01 / SIEM & PERIMETER',
    context: 'Purple Synspz Labs & Lab Environments',
    title: 'Threat Monitoring & Firewall Policy',
    summary:
      'Configured SIEM and firewall controls to strengthen visibility across simulated networks and enforce access restrictions at the perimeter.',
    points: [
      'Configured IBM QRadar and Check Point for threat detection and network monitoring to improve security visibility.',
      'Designed and implemented firewall rules for URL filtering, restricting unauthorized access to social media platforms.',
      'Built virtual machine environments to examine network communication paths and access control behavior.'
    ],
    tags: ['IBM QRadar', 'Splunk', 'Check Point', 'pfSense', 'Snort', 'URL Filtering', 'Access Control']
  },
  packets: {
    code: '02 / WIRE & PROTOCOLS',
    context: 'Packet Inspection & Network Foundations',
    title: 'Packet Inspection & Network Foundations',
    summary:
      'Analyzed live packet captures alongside deep protocol instruction covering addressing, name resolution, transport reliability, and routing.',
    points: [
      'Analyzed network traffic with Wireshark to identify potential security threats and protocol anomalies.',
      'Grounded in DNS and DHCP server operations, OSI & TCP/IP models, TCP 3-way handshake, and IPv4/IPv6 addressing.',
      'Worked across core network components including hubs, switches, routers, and NS2/NS3 simulations.'
    ],
    tags: ['Wireshark', 'DNS', 'DHCP', 'TCP 3-Way Handshake', 'OSI & TCP/IP', 'IPv4/IPv6', 'NS2/NS3']
  },
  web: {
    code: '03 / APPLICATION (L7)',
    context: 'Wipfli India — Cyber Advisory Team',
    title: 'OWASP Testing & Automated Recon',
    summary:
      'Performed supervised web application vulnerability testing and automated service discovery mapped against OWASP Top 10 risk categories.',
    points: [
      'Conducted guided hands-on testing of key web application vulnerabilities under supervision at Wipfli India.',
      'Automated reconnaissance and security checks using Nmap, DirBuster, Hydra, SQLmap, Sn1per, and Burp Suite.',
      'Paired vulnerability testing with secure coding concepts, HTML/CSS structure, and SQL query understanding.'
    ],
    tags: ['Burp Suite', 'SQLmap', 'DirBuster', 'Nmap', 'Sn1per', 'Hydra', 'OWASP Top 10', 'SQL']
  },
  host: {
    code: '04 / HOST & SANDBOX',
    context: 'Controlled VM Labs & Binary Inspection',
    title: 'Vulnerability Exploitation & Malware Debug',
    summary:
      'Practiced controlled vulnerability exploitation across Windows and Linux targets alongside introductory executable debugging inside isolated sandboxes.',
    points: [
      'Practiced exploiting vulnerabilities on Windows 7 and Ubuntu lab systems using Metasploit and John the Ripper.',
      'Performed basic malware analysis with OllyDbg, inspecting malicious executables to identify behavioral patterns.',
      'Maintained safe, sandboxed virtual machine setups for repeatable analysis without risking host environments.'
    ],
    tags: ['OllyDbg', 'Metasploit', 'John the Ripper', 'Windows 7 Lab', 'Ubuntu Linux', 'Sandbox VMs']
  },
  redteam: {
    code: '05 / ADVERSARIAL & TEACHING',
    context: 'Jain Institute of Technology & Red Team Learning',
    title: 'Threat Modeling, CTFs & Lab Instruction',
    summary:
      'Combined classroom instruction in Computer Networks with CTF problem-solving and threat-modeling exploration.',
    points: [
      'Taught Computer Networks (OSI/TCP-IP, HTTP/HTTPS, transport protocols, routing) as Assistant Professor in CSE.',
      'Explored AI and IA methodologies in Red Team operations to strengthen attack simulations and threat modeling.',
      'Reinforced security fundamentals through Capture The Flag (CTF) exercises and Cyber Kill Chain analysis.'
    ],
    tags: ['Computer Networks', 'Cyber Kill Chain', 'Threat Modeling', 'CTF Exercises', 'Red Team Learning', 'Python']
  }
};

function initPracticeMatrix() {
  const tabs = document.querySelectorAll('.matrix-tab');
  const codeEl = document.getElementById('panel-code');
  const contextEl = document.getElementById('panel-context');
  const titleEl = document.getElementById('panel-title');
  const summaryEl = document.getElementById('panel-summary');
  const pointsEl = document.getElementById('panel-points');
  const tagsEl = document.getElementById('panel-tags');

  if (!tabs.length || !codeEl || !pointsEl || !tagsEl) return;

  function renderDomain(key) {
    const data = PRACTICE_DOMAINS[key];
    if (!data) return;

    codeEl.textContent = data.code;
    contextEl.textContent = data.context;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;

    pointsEl.replaceChildren(
      ...data.points.map((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        return li;
      })
    );

    tagsEl.replaceChildren(
      ...data.tags.map((tag) => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag;
        return span;
      })
    );

    tabs.forEach((tab) => {
      const active = tab.dataset.domain === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderDomain(tab.dataset.domain));
  });
}

function initToolFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.tool-card');

  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = 'Copied';
        window.setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = text;
      }
    });
  });
}

function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav a');
  const printBtn = document.getElementById('print-btn');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const sections = document.querySelectorAll('main section[id]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

document.addEventListener('DOMContentLoaded', () => {
  initPracticeMatrix();
  initToolFilters();
  initCopyButtons();
  initNavigation();
});
