(function () {
    'use strict';

    const THEME_KEY = 'elsabeel.theme';
    const PROGRESS_KEY = 'elsabeel.progress.v1';
    const VALID_STATES = ['explored', 'completed'];
    const TRACKS = {
    "frontend": {
        "title": "Frontend Developer",
        "href": "frontend.html",
        "description": "Learn to build accessible, responsive interfaces for the web, from HTML and CSS to modern frameworks, testing, and performance.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Responsive Design",
                    "Preprocessors (Sass/SCSS)",
                    "Build Tools (Webpack, Vite)",
                    "Testing (Jest, Cypress)"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "Modern Frameworks (React, Vue, Angular)",
                    "State Management (Redux, Zustand)",
                    "Performance Optimization",
                    "Web Security (CORS, XSS, etc.)"
                ]
            }
        ]
    },
    "backend": {
        "title": "Backend Developer",
        "href": "backend.html",
        "description": "Design and build reliable servers, APIs, databases, and distributed systems with modern backend tooling.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Programming Language (Node.js, Python, Java, etc.)",
                    "HTTP & REST APIs",
                    "Git & GitHub",
                    "Databases (SQL & NoSQL)"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Authentication & Authorization",
                    "Server Architecture (Monolith, Microservices)",
                    "Message Queues (RabbitMQ, Kafka)",
                    "Caching (Redis, Memcached)"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "DevOps & CI/CD",
                    "System Design",
                    "Security (OWASP, JWT, etc.)",
                    "Performance & Monitoring"
                ]
            }
        ]
    },
    "cs": {
        "title": "Computer Science",
        "href": "cs.html",
        "description": "Build strong foundations in programming, data structures, algorithms, operating systems, networks, and compilers.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Programming Fundamentals",
                    "Data Structures",
                    "Algorithms",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Object-Oriented Programming (OOP)",
                    "Database Systems",
                    "Operating Systems",
                    "Computer Networks"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "System Design",
                    "Compilers",
                    "Artificial Intelligence",
                    "Security"
                ]
            }
        ]
    },
    "ai": {
        "title": "AI Engineer",
        "href": "ai.html",
        "description": "Explore the math, Python tooling, and applied skills needed to build and deploy AI systems responsibly.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Mathematics for AI",
                    "Programming (Python)",
                    "Machine Learning Fundamentals",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Deep Learning",
                    "Natural Language Processing (NLP)",
                    "Computer Vision",
                    "Data Preprocessing & Feature Engineering"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "Generative AI (GPT, DALL-E, etc.)",
                    "MLOps & Model Deployment",
                    "Ethics in AI",
                    "Reinforcement Learning"
                ]
            }
        ]
    },
    "ml": {
        "title": "Machine Learning",
        "href": "ml.html",
        "description": "Learn core machine learning concepts, from data preparation and model evaluation to tuning and deployment.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Mathematics for ML",
                    "Programming (Python)",
                    "ML Algorithms (Supervised & Unsupervised)",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Model Evaluation & Validation",
                    "Feature Engineering",
                    "Ensemble Methods",
                    "Hyperparameter Tuning"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "Deep Learning",
                    "MLOps & Model Deployment",
                    "Time Series Forecasting",
                    "Reinforcement Learning"
                ]
            }
        ]
    },
    "dl": {
        "title": "Deep Learning",
        "href": "dl.html",
        "description": "Go deeper into neural networks, CNNs, RNNs, transformers, and generative models with hands-on frameworks.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Mathematics for Deep Learning",
                    "Programming (Python)",
                    "Neural Networks Fundamentals",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Deep Learning Frameworks (TensorFlow/PyTorch)",
                    "Convolutional Neural Networks (CNN)",
                    "Recurrent Neural Networks (RNN/LSTM)",
                    "Transfer Learning"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "Generative Adversarial Networks (GANs)",
                    "Transformers & NLP",
                    "Reinforcement Learning",
                    "MLOps & Model Deployment"
                ]
            }
        ]
    },
    "security": {
        "title": "Cyber Security",
        "href": "security.html",
        "description": "Develop practical skills in networking, cryptography, web security, penetration testing, and incident response.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Computer Networks",
                    "Operating Systems",
                    "Basic Cryptography",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Web Application Security",
                    "Network Security",
                    "Vulnerability Assessment & Penetration Testing (VAPT)",
                    "Security Tools (Nmap, Wireshark, Burp Suite)"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "Reverse Engineering",
                    "Malware Analysis",
                    "Incident Response & Digital Forensics",
                    "Security Compliance & Standards (ISO 27001, NIST)"
                ]
            }
        ]
    },
    "ds": {
        "title": "Data Science",
        "href": "ds.html",
        "description": "Learn to turn data into insight using statistics, Python, visualization, machine learning, and big data tools.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Mathematics for Data Science",
                    "Programming (Python)",
                    "Data Manipulation & Analysis",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Statistical Analysis",
                    "Data Visualization",
                    "Machine Learning Fundamentals",
                    "Data Cleaning & Preprocessing"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "Deep Learning",
                    "Big Data Technologies (Spark, Hadoop)",
                    "Cloud Platforms (AWS, GCP, Azure)",
                    "Production & MLOps"
                ]
            }
        ]
    },
    "da": {
        "title": "Data Analysis",
        "href": "da.html",
        "description": "Analyze and communicate data effectively with statistics, spreadsheets, SQL, visualization, and BI tools.",
        "levels": [
            {
                "name": "Basic Level",
                "topics": [
                    "Statistics Fundamentals",
                    "Programming (Python/R)",
                    "Data Manipulation",
                    "Git & GitHub"
                ]
            },
            {
                "name": "Beyond Basic",
                "topics": [
                    "Data Visualization",
                    "SQL for Data Analysis",
                    "Hypothesis Testing",
                    "Excel for Data Analysis"
                ]
            },
            {
                "name": "Advanced Level",
                "topics": [
                    "Machine Learning for Analysis",
                    "Business Intelligence Tools",
                    "Statistical Software (SPSS, SAS)",
                    "Data Storytelling"
                ]
            }
        ]
    }
};

    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let themePreference = 'system';
    let pendingStorageWarning = null;

    function showStorageWarning(message) {
        if (!document.body) return;
        let warning = document.querySelector('.storage-warning');
        if (!warning) {
            warning = document.createElement('p');
            warning.className = 'storage-warning';
            warning.setAttribute('role', 'status');
            document.body.appendChild(warning);
        }
        warning.textContent = message || 'Your browser is blocking local storage, so preferences and progress may not persist.';
    }

    function reportStorageIssue(message) {
        const text = message || 'Your browser is blocking local storage, so preferences and progress may not persist.';
        if (document.body) showStorageWarning(text);
        else pendingStorageWarning = text;
    }

    function readThemePreference() {
        try {
            const stored = window.localStorage.getItem(THEME_KEY);
            return stored === 'light' || stored === 'dark' ? stored : 'system';
        } catch (err) {
            reportStorageIssue();
            return 'system';
        }
    }

    function resolveTheme(preference) {
        if (preference === 'light' || preference === 'dark') return preference;
        return systemTheme.matches ? 'dark' : 'light';
    }

    function updateThemeToggle() {
        const button = document.getElementById('themeToggle');
        if (!button) return;
        const labels = { system: 'System', light: 'Light', dark: 'Dark' };
        const icons = { system: '◐', light: '☀', dark: '☾' };
        const label = labels[themePreference];
        button.setAttribute('aria-label', `Theme: ${label}. Activate to change theme.`);
        button.title = `Theme: ${label}`;
        const iconEl = button.querySelector('[data-theme-icon]');
        const labelEl = button.querySelector('[data-theme-label]');
        if (iconEl) iconEl.textContent = icons[themePreference];
        if (labelEl) labelEl.textContent = label;
    }

    function applyTheme(preference) {
        const resolved = resolveTheme(preference);
        root.dataset.theme = resolved;
        root.style.colorScheme = resolved;
        updateThemeToggle();
    }

    function setThemePreference(preference) {
        themePreference = preference;
        try {
            if (preference === 'system') window.localStorage.removeItem(THEME_KEY);
            else window.localStorage.setItem(THEME_KEY, preference);
        } catch (err) {
            reportStorageIssue();
        }
        applyTheme(preference);
    }

    function readProgress() {
        let raw;
        try {
            raw = window.localStorage.getItem(PROGRESS_KEY);
        } catch (err) {
            reportStorageIssue();
            return {};
        }
        if (!raw) return {};
        let parsed;
        try {
            parsed = JSON.parse(raw);
        } catch (err) {
            showStorageWarning('Saved progress could not be read and has been reset.');
            try {
                window.localStorage.removeItem(PROGRESS_KEY);
            } catch (removeErr) {
                reportStorageIssue();
            }
            return {};
        }
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            showStorageWarning('Saved progress could not be read and has been reset.');
            try {
                window.localStorage.removeItem(PROGRESS_KEY);
            } catch (removeErr) {
                reportStorageIssue();
            }
            return {};
        }
        const clean = {};
        Object.keys(parsed).forEach((key) => {
            const value = parsed[key];
            if (typeof key === 'string' && key.length <= 200 && VALID_STATES.includes(value)) {
                clean[key] = value;
            }
        });
        return clean;
    }

    function writeProgress(progress) {
        try {
            window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
        } catch (err) {
            reportStorageIssue();
        }
    }

    function summarizeTrack(progress, trackId, total) {
        let completed = 0;
        let explored = 0;
        const prefix = `${trackId}::`;
        Object.keys(progress).forEach((key) => {
            if (!key.startsWith(prefix)) return;
            if (progress[key] === 'completed') completed += 1;
            else if (progress[key] === 'explored') explored += 1;
        });
        const safeTotal = Math.max(total, completed + explored, 1);
        const percent = Math.round((completed / safeTotal) * 100);
        return { completed, explored, total: safeTotal, percent };
    }

    function renderCardProgress(container, summary) {
        const textEl = container.querySelector('[data-progress-text]');
        const percentEl = container.querySelector('[data-progress-percent]');
        const barEl = container.querySelector('.progress-bar');
        const fillEl = container.querySelector('.progress-fill');
        if (textEl) {
            if (summary.completed === 0 && summary.explored === 0) {
                textEl.textContent = 'Not started';
            } else {
                const exploredPart = summary.explored > 0 ? ` · ${summary.explored} explored` : '';
                textEl.textContent = `${summary.completed} of ${summary.total} completed${exploredPart}`;
            }
        }
        if (percentEl) percentEl.textContent = `${summary.percent}%`;
        if (barEl) barEl.setAttribute('aria-valuenow', String(summary.percent));
        if (fillEl) fillEl.style.width = `${summary.percent}%`;
    }

    function initTheme() {
        updateThemeToggle();
        const button = document.getElementById('themeToggle');
        if (button) {
            button.addEventListener('click', () => {
                const order = ['system', 'light', 'dark'];
                const next = order[(order.indexOf(themePreference) + 1) % order.length];
                setThemePreference(next);
            });
        }
        const onSystemChange = () => {
            if (themePreference === 'system') applyTheme('system');
        };
        if (typeof systemTheme.addEventListener === 'function') systemTheme.addEventListener('change', onSystemChange);
        else if (typeof systemTheme.addListener === 'function') systemTheme.addListener(onSystemChange);
        window.addEventListener('storage', (event) => {
            if (event.key !== THEME_KEY && event.key !== null) return;
            themePreference = readThemePreference();
            applyTheme(themePreference);
        });
    }

    function initDrawer() {
        const drawer = document.getElementById('trackDrawer');
        const backdrop = document.getElementById('drawerBackdrop');
        const closeButton = document.getElementById('drawerClose');
        const titleEl = document.getElementById('drawerTitle');
        const descriptionEl = document.getElementById('drawerDescription');
        const levelsEl = document.getElementById('drawerLevels');
        const progressEl = document.getElementById('drawerProgress');
        const openLink = document.getElementById('drawerOpen');
        if (!drawer || !backdrop) return { refresh: function () {} };
        let lastTrigger = null;
        let activeTrack = null;

        const renderProgress = (progress, trackId) => {
            if (!progressEl) return;
            const track = TRACKS[trackId];
            if (!track) {
                progressEl.hidden = true;
                return;
            }
            const total = track.levels.reduce((sum, level) => sum + level.topics.length, 0);
            const summary = summarizeTrack(progress, trackId, total);
            progressEl.hidden = false;
            progressEl.textContent = '';
            const row = document.createElement('div');
            row.className = 'progress-row';
            const text = document.createElement('span');
            if (summary.completed === 0 && summary.explored === 0) {
                text.textContent = `Not started · ${total} topics`;
            } else {
                const exploredPart = summary.explored > 0 ? ` · ${summary.explored} explored` : '';
                text.textContent = `${summary.completed} of ${total} completed${exploredPart}`;
            }
            const pct = document.createElement('span');
            pct.className = 'progress-pct';
            pct.textContent = `${summary.percent}%`;
            row.append(text, pct);
            const bar = document.createElement('div');
            bar.className = 'progress-bar';
            bar.setAttribute('role', 'progressbar');
            bar.setAttribute('aria-valuemin', '0');
            bar.setAttribute('aria-valuemax', '100');
            bar.setAttribute('aria-valuenow', String(summary.percent));
            bar.setAttribute('aria-label', `${track.title} progress`);
            const fill = document.createElement('span');
            fill.className = 'progress-fill';
            fill.style.width = `${summary.percent}%`;
            bar.appendChild(fill);
            progressEl.append(row, bar);
        };

        const openDrawer = (trackId, trigger) => {
            const track = TRACKS[trackId];
            if (!track) return;
            activeTrack = trackId;
            lastTrigger = trigger || null;
            if (titleEl) titleEl.textContent = track.title;
            if (descriptionEl) descriptionEl.textContent = track.description;
            if (openLink) openLink.href = track.href;
            if (levelsEl) {
                levelsEl.textContent = '';
                track.levels.forEach((level) => {
                    const section = document.createElement('section');
                    section.className = 'drawer-level';
                    const heading = document.createElement('h3');
                    heading.textContent = level.name;
                    const list = document.createElement('ul');
                    level.topics.forEach((topic) => {
                        const item = document.createElement('li');
                        item.textContent = topic;
                        list.appendChild(item);
                    });
                    section.append(heading, list);
                    levelsEl.appendChild(section);
                });
            }
            renderProgress(readProgress(), trackId);
            backdrop.hidden = false;
            drawer.hidden = false;
            document.body.classList.add('drawer-open');
            if (trigger) trigger.setAttribute('aria-expanded', 'true');
            if (closeButton) closeButton.focus();
        };

        const closeDrawer = () => {
            if (drawer.hidden) return;
            drawer.hidden = true;
            backdrop.hidden = true;
            document.body.classList.remove('drawer-open');
            if (lastTrigger) {
                lastTrigger.setAttribute('aria-expanded', 'false');
                lastTrigger.focus();
            }
            lastTrigger = null;
            activeTrack = null;
        };

        document.querySelectorAll('[data-preview]').forEach((button) => {
            button.setAttribute('aria-expanded', 'false');
            button.addEventListener('click', () => openDrawer(button.dataset.preview, button));
        });
        if (closeButton) closeButton.addEventListener('click', closeDrawer);
        backdrop.addEventListener('click', closeDrawer);
        document.addEventListener('keydown', (event) => {
            if (drawer.hidden) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                closeDrawer();
                return;
            }
            if (event.key !== 'Tab') return;
            const focusables = Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'));
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

        return {
            refresh: (progress) => {
                if (!drawer.hidden && activeTrack) renderProgress(progress, activeTrack);
            }
        };
    }

    function initHome() {
        const searchInput = document.getElementById('searchInput');
        const cards = Array.from(document.querySelectorAll('.track-card'));
        if (!searchInput && cards.length === 0) return;
        const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
        const resultCount = document.getElementById('resultCount');
        const emptyState = document.getElementById('emptyState');
        let activeFilter = 'all';

        const applyFilters = () => {
            const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
            const tokens = query.split(/\s+/).filter(Boolean);
            let visible = 0;
            cards.forEach((card) => {
                const category = card.dataset.category || '';
                const haystack = `${card.dataset.search || ''} ${card.textContent}`.toLowerCase();
                const matchesFilter = activeFilter === 'all' || category === activeFilter;
                const matchesQuery = tokens.every((token) => haystack.includes(token));
                const show = matchesFilter && matchesQuery;
                card.hidden = !show;
                if (show) visible += 1;
            });
            if (resultCount) resultCount.textContent = `${visible} of ${cards.length} roadmaps`;
            if (emptyState) emptyState.hidden = visible !== 0;
        };

        if (searchInput) {
            searchInput.addEventListener('input', applyFilters);
            searchInput.addEventListener('keydown', (event) => {
                if (event.key !== 'Escape') return;
                if (searchInput.value) {
                    searchInput.value = '';
                    applyFilters();
                } else {
                    searchInput.blur();
                }
            });
        }

        filterButtons.forEach((button) => {
            button.addEventListener('click', () => {
                activeFilter = button.dataset.filter || 'all';
                filterButtons.forEach((chip) => chip.setAttribute('aria-pressed', String(chip === button)));
                applyFilters();
            });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
            if (document.body.classList.contains('drawer-open')) return;
            const target = event.target;
            const isTyping = target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
            if (isTyping) return;
            event.preventDefault();
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        });

        const drawer = initDrawer();
        const refreshProgress = () => {
            const progress = readProgress();
            document.querySelectorAll('[data-track-progress]').forEach((el) => {
                const trackId = el.dataset.trackProgress;
                const total = Number.parseInt(el.dataset.total || '12', 10) || 12;
                renderCardProgress(el, summarizeTrack(progress, trackId, total));
            });
            drawer.refresh(progress);
        };

        refreshProgress();
        applyFilters();
        window.addEventListener('storage', (event) => {
            if (event.key !== PROGRESS_KEY && event.key !== null) return;
            refreshProgress();
        });
    }

    function initRoadmap() {
        const roadmap = document.querySelector('[data-track-id]');
        if (!roadmap) return;
        const trackId = roadmap.dataset.trackId;
        const topics = Array.from(roadmap.querySelectorAll('.topic'));
        const progress = readProgress();
        const summaryEl = document.querySelector('[data-progress-summary]');
        const percentEl = document.querySelector('[data-progress-percent]');
        const exploredEl = document.querySelector('[data-progress-explored]');
        const barEl = document.querySelector('[data-roadmap-progress] .progress-bar');
        const fillEl = barEl ? barEl.querySelector('.progress-fill') : null;
        const resetButton = document.getElementById('resetProgress');

        const topicKey = (topic) => `${trackId}::${topic.dataset.topic}`;

        const renderTopic = (topic) => {
            const state = progress[topicKey(topic)] || 'none';
            topic.dataset.state = state;
            topic.querySelectorAll('.status-btn').forEach((button) => {
                button.setAttribute('aria-pressed', String(button.dataset.state === state));
            });
        };

        const renderOverall = () => {
            let completed = 0;
            let explored = 0;
            topics.forEach((topic) => {
                const state = progress[topicKey(topic)];
                if (state === 'completed') completed += 1;
                else if (state === 'explored') explored += 1;
            });
            const total = topics.length || 1;
            const percent = Math.round((completed / total) * 100);
            if (summaryEl) summaryEl.textContent = `${completed} of ${topics.length} topics completed`;
            if (percentEl) percentEl.textContent = `${percent}%`;
            if (exploredEl) exploredEl.textContent = `${explored} explored · ${topics.length - completed - explored} not started`;
            if (barEl) barEl.setAttribute('aria-valuenow', String(percent));
            if (fillEl) fillEl.style.width = `${percent}%`;
            if (resetButton) resetButton.disabled = completed === 0 && explored === 0;
        };

        topics.forEach((topic) => {
            renderTopic(topic);
            topic.querySelectorAll('.status-btn').forEach((button) => {
                button.addEventListener('click', () => {
                    const key = topicKey(topic);
                    const nextState = button.dataset.state;
                    if (progress[key] === nextState) delete progress[key];
                    else progress[key] = nextState;
                    writeProgress(progress);
                    renderTopic(topic);
                    renderOverall();
                });
            });
        });

        const expandButtons = Array.from(roadmap.querySelectorAll('.expand-btn'));
        const toggleAllButton = document.getElementById('toggleAllResources');

        const updateExpandButton = (button, expanded, count) => {
            button.setAttribute('aria-expanded', String(expanded));
            button.textContent = `${expanded ? 'Hide' : 'Show'} resources (${count})`;
        };

        const setPanelExpanded = (button, panel, expanded) => {
            panel.hidden = !expanded;
            updateExpandButton(button, expanded, panel.querySelectorAll('.resource').length);
        };

        const updateToggleAllLabel = () => {
            if (!toggleAllButton) return;
            const allExpanded = expandButtons.length > 0 && expandButtons.every((button) => button.getAttribute('aria-expanded') === 'true');
            toggleAllButton.textContent = allExpanded ? 'Collapse all resources' : 'Expand all resources';
        };

        expandButtons.forEach((button) => {
            const panelId = button.getAttribute('aria-controls');
            const panel = panelId ? document.getElementById(panelId) : null;
            if (!panel) return;
            setPanelExpanded(button, panel, !panel.hidden);
            button.addEventListener('click', () => {
                setPanelExpanded(button, panel, panel.hidden);
                updateToggleAllLabel();
            });
        });

        if (toggleAllButton) {
            toggleAllButton.addEventListener('click', () => {
                const allExpanded = expandButtons.length > 0 && expandButtons.every((button) => button.getAttribute('aria-expanded') === 'true');
                expandButtons.forEach((button) => {
                    const panelId = button.getAttribute('aria-controls');
                    const panel = panelId ? document.getElementById(panelId) : null;
                    if (panel) setPanelExpanded(button, panel, !allExpanded);
                });
                updateToggleAllLabel();
            });
        }
        updateToggleAllLabel();

        if (resetButton) {
            resetButton.addEventListener('click', () => {
                const prefix = `${trackId}::`;
                const keys = Object.keys(progress).filter((key) => key.startsWith(prefix));
                if (keys.length === 0) return;
                if (!window.confirm('Reset progress for this roadmap?')) return;
                keys.forEach((key) => {
                    delete progress[key];
                });
                writeProgress(progress);
                topics.forEach(renderTopic);
                renderOverall();
            });
        }

        renderOverall();
        window.addEventListener('storage', (event) => {
            if (event.key !== PROGRESS_KEY && event.key !== null) return;
            const fresh = readProgress();
            Object.keys(progress).forEach((key) => {
                delete progress[key];
            });
            Object.assign(progress, fresh);
            topics.forEach(renderTopic);
            renderOverall();
        });
    }

    function init() {
        initTheme();
        if (pendingStorageWarning !== null) showStorageWarning(pendingStorageWarning);
        initHome();
        initRoadmap();
    }

    themePreference = readThemePreference();
    applyTheme(themePreference);

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
