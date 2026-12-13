(() => {
  const toggle = document.getElementById('assistantToggle');
  const panel = document.getElementById('portfolioAssistant');
  const closeButton = panel?.querySelector('.assistant-close');
  const messages = document.getElementById('assistantMessages');
  const form = document.getElementById('assistantForm');
  const input = document.getElementById('assistantInput');
  const aiGate = document.getElementById('assistantAiGate');
  const aiStart = document.getElementById('assistantModelStart');
  if (!toggle || !panel || !messages || !form || !input) return;

  const copy = {
    fr: {
      title: 'L’assistant de Nadège', status: 'À votre écoute', note: 'Une question sur un projet ou une idée à concrétiser ? Je suis là pour vous orienter.',
      aiConsent: 'Pour discuter librement, préparez l’assistant. Le premier chargement peut prendre quelques instants.', aiStart: 'Démarrer la conversation', aiLoading: 'Je réfléchis…', aiReady: 'À votre écoute', aiUnavailable: 'À votre écoute', aiError: 'Je n’ai pas pu répondre pour le moment.', thinking: 'Je réfléchis…',
      welcome: 'Bonjour ! Je suis l’assistant IA de Nadège. Je peux vous parler de son travail, vous aider à réfléchir à une idée ou vous expliquer mon rôle. Par quoi voulez-vous commencer ?',
      open: 'Ouvrir l’assistant de Nadège', close: 'Fermer l’assistant', placeholder: 'Écrivez-moi…', send: 'Envoyer', privacy: 'Vos messages peuvent être envoyés à un service d’IA. Évitez les informations confidentielles.',
      quick: ['J’ai un projet en tête', 'Explorer les réalisations', 'Qui es-tu ?', 'Contacter Nadège'],
      identity: 'Je suis l’assistant IA de Nadège, intégré à son portfolio. Je n’ai pas de nom propre et je ne suis pas Nadège : mon rôle est de vous renseigner sur son parcours, ses compétences, ses projets et ses services, puis de vous aider à clarifier une idée si vous le souhaitez. Je m’appuie sur les informations qu’elle a partagées ici ; je peux expliquer et préparer un brouillon, mais je ne contacte personne à votre place.',
      projects: 'Le portfolio présente six projets : K-Planer (gestion collaborative), Danxomè (patrimoine culturel), Ago (organisation de cérémonies), AfriqFood (commandes et livraisons), ShopHub et Garage Finder. K-Planer et Danxomè sont en ligne ; les autres projets sont terminés et certains attendent leur déploiement.',
      services: 'Je peux vous orienter vers l’accompagnement adapté : plateforme web ou outil métier, application mobile iOS/Android, site e-commerce ou de réservation, API et cloud, ou renfort de développement. Nadège peut vous guider du cadrage au déploiement. Dites-moi ce que vous cherchez à accomplir et je vous aide à préciser la suite.',
      kplaner: 'K-Planer est une plateforme collaborative de gestion d’équipe : espaces et ressources, tâches, rôles et permissions, invitations, suivi de progression et synchronisation de discussions avec K-Chat. Son code source demeure la propriété privée de Kapital Humain et Conseils et n’est pas diffusé publiquement. La stack comprend React, FastAPI, PostgreSQL et SQLAlchemy, avec JWT, WebSocket et une authentification à deux facteurs.',
      danxome: 'Danxomè est une plateforme éditoriale consacrée au patrimoine culturel, historique et artistique du Bénin. Elle organise les contenus par récits et territoires. La plateforme est en ligne et s’appuie sur Laravel, React et PostgreSQL.',
      ago: 'Ago (anciennement My Event) met en relation organisateurs et prestataires pour préparer des cérémonies : offres, budgets, galeries, réservations et échanges. Le projet est réalisé ; son déploiement reste à venir. Il utilise notamment Next.js, FastAPI et PostgreSQL.',
      afriqfood: 'AfriqFood facilite la consultation des menus, la commande, le paiement et le suivi de livraison, avec des parcours adaptés aux clients, administrateurs et livreurs. Le projet est réalisé et attend son déploiement. Sa stack comprend React, FastAPI, PostgreSQL et l’intégration de paiement FedaPay.',
      shophub: 'ShopHub est une application mobile de marketplace multi-vendeurs, pensée pour réunir la gestion des boutiques et le parcours d’achat. Le projet est réalisé et attend son déploiement. Il mobilise Flutter, Dart et FastAPI.',
      garage: 'Garage Finder aide à trouver des garages par ville et spécialité mécanique, avec une expérience mobile simple. Le projet est réalisé et attend son déploiement. Il est développé avec Flutter, Dart, GoRouter et Provider.',
      tech: 'Les projets mobilisent notamment React, Next.js, Flutter, FastAPI, Laravel, Django, PostgreSQL, Firebase, SQLAlchemy, Docker et Git. Les technologies varient selon le projet ; dites-moi lequel vous intéresse pour que je précise.',
      about: 'Nadège TOVIHOUANDE est développeuse Full-Stack Web & Mobile à Cotonou, au Bénin. Formée en Informatique de Gestion, option Analyse Informatique et Programmation, à l’ENEAM–UAC, elle a plus de trois ans d’expérience en développement. Son parcours comprend des stages en développement web chez Kapital Humain et Conseils et en développement d’applications chez CodeAlpha, ainsi que des activités de développeuse mobile chez Payfia, de formatrice web et mobile chez AndroCréa et d’ambassadrice 10000 Codeurs. Elle peut accompagner un projet du cadrage et de la modélisation à la conception, au développement web ou mobile, aux API et au déploiement. Elle présente ici six projets réalisés. Vous pouvez consulter son parcours complet ou découvrir ses services.',
      price: 'Le tarif dépend du périmètre, des fonctionnalités et du délai. Pour éviter une estimation au hasard, je peux d’abord recueillir les grandes lignes de votre besoin et préparer un brief pour Nadège.',
      contact: 'Vous pouvez écrire directement à Nadège sur WhatsApp ou par email. Si votre demande concerne un nouveau projet, le brief vous aidera à en préciser les grandes lignes.',
      greeting: 'Bonjour ! Comment puis-je vous aider aujourd’hui ?',
      thanks: 'Avec plaisir ! Si une autre question vous vient, je suis là.',
      fallback: 'Je ne suis pas sûr d’avoir bien compris. Vous pouvez reformuler votre question ou préciser ce que vous cherchez à savoir. Je peux aussi vous renseigner sur Nadège, ses projets et les services présentés ici.',
      viewProjects: 'Explorer les projets', viewServices: 'Voir les services', viewJourney: 'Voir son parcours', prepare: 'Préparer un brief', whatsapp: 'Écrire sur WhatsApp', email: 'Écrire par email',
      answered: 'Bonjour Nadège, voici le contexte partagé par une personne intéressée :', brief: 'Parfait, je vais vous aider à cadrer cela en quelques questions. En une ou deux phrases, quel problème voulez-vous résoudre ou qu’aimeriez-vous créer ?',
      askTimeline: 'Je vois. Pour orienter Nadège, quel délai avez-vous en tête : urgent (quelques semaines), dans les prochains mois, ou encore flexible ?',
      askName: 'Merci, j’ai les éléments essentiels. Quel nom ou quelle organisation puis-je indiquer ? Vous pouvez répondre « passer » si vous préférez rester anonyme.',
      briefReady: 'Voici le résumé que je vais transmettre à Nadège. Vous pouvez le relire et choisir votre moyen de contact.',
      briefLabel: 'Résumé du besoin', typeLabel: 'Piste identifiée', timelineLabel: 'Délai', nameLabel: 'Nom / organisation', anonymous: 'Non communiqué',
      newBrief: 'On repart sur un nouveau brief. En une ou deux phrases, quel problème voulez-vous résoudre ou qu’aimeriez-vous créer ?',
    },
    en: {
      title: 'Nadège’s assistant', status: 'Here to help', note: 'A question about a project or an idea to shape? I can point you in the right direction.',
      aiConsent: 'To chat freely, get the assistant ready. The first setup may take a few moments.', aiStart: 'Start a conversation', aiLoading: 'Thinking…', aiReady: 'Here to help', aiUnavailable: 'Here to help', aiError: 'I can’t reply right now.', thinking: 'Thinking…',
      welcome: 'Hello! I’m Nadège’s AI assistant. I can tell you about her work, help you think through an idea, or explain my role. Where would you like to start?',
      open: 'Open Nadège’s assistant', close: 'Close the assistant', placeholder: 'Message me…', send: 'Send', privacy: 'Your messages may be sent to an AI service. Please avoid confidential information.',
      quick: ['I have a project idea', 'Explore the work', 'Who are you?', 'Contact Nadège'],
      identity: 'I’m Nadège’s AI assistant, built into her portfolio. I don’t have a personal name, and I’m not Nadège. My role is to answer questions about her background, skills, projects, and services, and help you shape an idea if you wish. I rely on information she has shared here; I can explain things and draft a message, but I can’t contact anyone for you.',
      projects: 'The portfolio features six projects: K-Planer (collaborative management), Danxomè (Beninese cultural heritage), Ago (ceremony planning), AfriqFood (orders and delivery), ShopHub, and Garage Finder. K-Planer and Danxomè are live; the other projects are complete and some are awaiting deployment.',
      services: 'I can point you toward the right kind of support: a web platform or business tool, an iOS/Android app, an e-commerce or booking website, APIs and cloud, or development support. Nadège can guide you from requirements through deployment. Tell me what you’re trying to achieve and I’ll help shape the next step.',
      kplaner: 'K-Planer is a collaborative team management platform with workspaces, resources, tasks, roles and permissions, invitations, progress tracking, and discussion sync with K-Chat. Its source code remains the private property of Kapital Humain et Conseils and is not publicly distributed. Its stack includes React, FastAPI, PostgreSQL, SQLAlchemy, JWT, WebSocket, and two-factor authentication.',
      danxome: 'Danxomè is an editorial platform for discovering Benin’s cultural, historical, and artistic heritage, organized through stories and regions. It is live and built with Laravel, React, and PostgreSQL.',
      ago: 'Ago (formerly My Event) connects event organizers and providers to plan ceremonies, with offers, budgets, galleries, reservations, and messaging. The project is complete and awaiting deployment. It uses Next.js, FastAPI, and PostgreSQL.',
      afriqfood: 'AfriqFood supports menu browsing, ordering, payment, and delivery tracking, with flows for customers, administrators, and couriers. The project is complete and awaiting deployment. Its stack includes React, FastAPI, PostgreSQL, and FedaPay payments.',
      shophub: 'ShopHub is a multi-vendor mobile marketplace that brings store management and the shopping experience together. The project is complete and awaiting deployment, using Flutter, Dart, and FastAPI.',
      garage: 'Garage Finder helps people locate garages by city and mechanic specialty through a simple mobile experience. The project is complete and awaiting deployment, built with Flutter, Dart, GoRouter, and Provider.',
      tech: 'Projects use technologies including React, Next.js, Flutter, FastAPI, Laravel, Django, PostgreSQL, Firebase, SQLAlchemy, Docker, and Git. The stack depends on the project; tell me which one you’d like to know about.',
      about: 'Nadège TOVIHOUANDE is a Full-Stack Web & Mobile Developer based in Cotonou, Benin. She studied Business Computing, specializing in Computer Analysis and Programming, at ENEAM–UAC, and has over three years of development experience. Her background includes web development internships at Kapital Humain et Conseils and application development at CodeAlpha, as well as mobile development with Payfia, web and mobile training with AndroCréa, and serving as an ambassador for 10000 Codeurs. She can support a project from requirements and modeling through design, web or mobile development, APIs, and deployment. She showcases six completed projects here. You can view her full experience or explore her services.',
      price: 'Pricing depends on scope, features, and timeline. Rather than guess, I can gather the main details of your need and prepare a brief for Nadège.',
      contact: 'You can write to Nadège directly on WhatsApp or by email. If you’re reaching out about a new project, the brief can help you outline the main details.',
      greeting: 'Hello! How can I help you today?',
      thanks: 'You’re welcome! I’m here if another question comes up.',
      fallback: 'I’m not sure I understood. Could you rephrase your question or tell me what you’re trying to find out? I can also tell you about Nadège, her projects, and the services featured here.',
      viewProjects: 'Explore the projects', viewServices: 'Explore services', viewJourney: 'View her experience', prepare: 'Prepare a brief', whatsapp: 'Write on WhatsApp', email: 'Write by email',
      answered: 'Hello Nadège, here’s some context from a potential client:', brief: 'Great, I’ll help you shape this in a few quick questions. In a sentence or two, what would you like to create or solve?',
      askTimeline: 'Got it. To help Nadège plan, what timeline do you have in mind: a few weeks, the next few months, or still flexible?',
      askName: 'Thanks, I have the key details. What name or organization should I include? Reply “skip” if you’d rather stay anonymous.',
      briefReady: 'Here’s the summary I’ll pass along to Nadège. Review it and choose how you’d like to get in touch.',
      briefLabel: 'Project summary', typeLabel: 'Suggested area', timelineLabel: 'Timeline', nameLabel: 'Name / organization', anonymous: 'Not provided',
      newBrief: 'Let’s start a new brief. In a sentence or two, what would you like to create or solve?',
    }
  };

  const language = () => document.documentElement.lang === 'en' ? 'en' : 'fr';
  let greeted = false;
  let leadFlow = null;
  let aiLoading = false;
  let aiHistory = [];
  const statusNode = panel.querySelector('[data-assistant-status]');
  const setStatus = (value) => { if (statusNode) statusNode.textContent = value; };
  const setAIUnavailable = () => setStatus(copy[language()].status);
  const addMessage = (text, role = 'assistant', actions = [], quick = false) => {
    const bubble = document.createElement('div');
    bubble.className = `assistant-message ${role === 'user' ? 'is-user' : 'is-assistant'}`;
    bubble.textContent = text;
    if (actions.length) {
      const links = document.createElement('div');
      links.className = 'assistant-links';
      actions.forEach(({ label, href, secondary = false }) => {
        const link = document.createElement('a');
        link.className = `assistant-link${secondary ? ' secondary' : ''}`;
        link.textContent = label;
        link.href = href;
        if (/^https?:/.test(href)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
        links.append(link);
      });
      bubble.append(links);
    }
    if (quick) {
      const choices = document.createElement('div');
      choices.className = 'assistant-quick';
      copy[language()].quick.forEach((label, index) => {
        const button = document.createElement('button');
        button.type = 'button'; button.textContent = label;
        button.addEventListener('click', () => handleQuick(index));
        choices.append(button);
      });
      bubble.append(choices);
    }
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  };

  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase().replace(/\s+/g, ' ').trim();
  const typeFrom = (text) => {
    const q = normalize(text);
    if (/mobile|flutter|android|ios|application/.test(q)) return language() === 'en' ? 'Mobile application' : 'Application mobile';
    if (/api|cloud|secur|integration|integrat/.test(q)) return language() === 'en' ? 'API, cloud, or security' : 'API, cloud ou sécurité';
    if (/commerce|boutique|reservation|booking|e-commerce|vente|catalogue/.test(q)) return language() === 'en' ? 'E-commerce or booking website' : 'Site e-commerce ou de réservation';
    if (/web|plateforme|platform|dashboard|tableau de bord|outil metier|business tool/.test(q)) return language() === 'en' ? 'Web platform or business tool' : 'Plateforme web ou outil métier';
    return language() === 'en' ? 'To be clarified together' : 'À préciser ensemble';
  };
  const projectIntent = (text) => /j'ai un projet|idee de projet|demander un devis|demande de devis|parler d'un projet|je (veux|souhaite|voudrais|aimerais) (creer|developper|lancer|une application|un site|une plateforme|un outil|un devis)|i (want|need|would like) (to build|to create|an app|a website|a platform|a quote)|besoin (de|d') (creer|developper|lancer|une application|un site|une plateforme|un outil)|\bdevis\b/.test(normalize(text));
  const startBrief = () => {
    leadFlow = { step: 'idea', idea: '', type: '', timeline: '', name: '' };
    return copy[language()].brief;
  };
  const summaryFor = (flow) => {
    const t = copy[language()];
    return `${t.briefLabel}\n${flow.idea}\n\n${t.typeLabel} : ${flow.type}\n${t.timelineLabel} : ${flow.timeline}\n${t.nameLabel} : ${flow.name || t.anonymous}`;
  };
  const handleLeadAnswer = (text) => {
    const t = copy[language()];
    if (/^(annuler|stop|arreter|cancel|stop)$/i.test(normalize(text))) {
      leadFlow = null;
      addMessage(language() === 'en' ? 'No problem. Ask me anything about Nadège’s work, services, or how to get in touch.' : 'Pas de souci. Posez-moi une question sur le travail de Nadège, ses services ou les moyens de la contacter.');
      return;
    }
    if (leadFlow.step === 'idea') {
      leadFlow.idea = text;
      leadFlow.type = typeFrom(text);
      leadFlow.step = 'timeline';
      addMessage(`${language() === 'en' ? 'Thanks, that gives me a good starting point. I’d place this under: ' : 'Merci, j’ai une première piste. Je classerais votre besoin dans : '}${leadFlow.type}.\n\n${t.askTimeline}`);
      return;
    }
    if (leadFlow.step === 'timeline') {
      leadFlow.timeline = text;
      leadFlow.step = 'name';
      addMessage(t.askName);
      return;
    }
    leadFlow.name = /^(passer|anonyme|skip|prefer not)$/i.test(normalize(text)) ? '' : text;
    const summary = summaryFor(leadFlow);
    leadFlow = null;
    addMessage(`${t.briefReady}\n\n${summary}`, 'assistant', contactActions(summary));
  };
  const routeFor = (text) => {
    const q = normalize(text);
    if (/^(bonjour|salut|hello|hi|hey|bonsoir|coucou|comment ca va|ca va)\b/.test(q)) return 'greeting';
    if (/^(merci|merci beaucoup|thanks|thank you|thx|super merci)\b/.test(q)) return 'thanks';
    if (/^(qui es[- ]tu|tu es qui|tu es quoi|qui est l'assistant|quel est ton role|a quoi sers[- ]tu|a quoi tu sers|comment (as[- ]tu ete cree|tu as ete cree|tu as ete fabrique|fonctionnes[- ]tu)|qui t'a (cree|concu)|parle[- ]moi de toi|who are you|who created you|what are you|what is your role|what can you do|why are you here|how were you created)\b/.test(q)) return 'identity';
    if (/^(qui est[- ]elle|qui est nadege|qui est cette personne|qui est la developpeuse|presente nadege|parle[- ]moi de nadege|tell me about nadege|who is she|who is nadege|introduce nadege)\b/.test(q)) return 'about';
    if (/^(qu'est[- ]ce qu'elle (a fait|s'est fait|a realise)|qu'a[- ]t[- ]elle fait|quelles sont ses realisations|ses realisations|parle[- ]moi de ses projets|what has she done|what did she build|what are her projects)\b/.test(q)) return 'projects';
    if (/prix|tarif|devis|budget|cout|combien/.test(q)) return 'price';
    if (/contact|whatsapp|email|mail|parler|joindre|ecrire/.test(q)) return 'contact';
    if (/k.?planer|kchat|khc|workspace/.test(q)) return 'kplaner';
    if (/danxome|culture|patrimoine|benin/.test(q)) return 'danxome';
    if (/afriq.?food|livraison|restaurant|commande/.test(q)) return 'afriqfood';
    if (/ago|my event|ceremon|evenement/.test(q)) return 'ago';
    if (/shophub|marketplace|multi.?vendeur/.test(q)) return 'shophub';
    if (/garage finder|garage|mecanicien/.test(q)) return 'garage';
    if (/technolog|techno|stack|framework|langage|outil/.test(q)) return 'tech';
    if (/quels projets|tes projets|mes projets|projets|portfolio|realisations|exemples de projet/.test(q)) return 'projects';
    if (/service|accompagn|develop|conce|besoin|mission|solution/.test(q)) return 'services';
    if (/nad[eè]ge|profil|cv|experience/.test(q)) return 'about';
    if (/application|site web|plateforme|mobile|creer|construire|idee/.test(q)) return 'services';
    return 'fallback';
  };
  const contactActions = (message) => {
    const t = copy[language()];
    const brief = `${t.answered}\n\n${message}`;
    const wa = `https://wa.me/2290152821306?text=${encodeURIComponent(brief)}`;
    const mail = `mailto:nadegetovihouande@gmail.com?subject=${encodeURIComponent(language() === 'en' ? 'Project inquiry from portfolio' : 'Demande de projet depuis le portfolio')}&body=${encodeURIComponent(brief)}`;
    const briefPage = `demarrer.html?brief=${encodeURIComponent(message)}`;
    return [
      { label: t.prepare, href: briefPage },
      { label: t.whatsapp, href: wa, secondary: true },
      { label: t.email, href: mail, secondary: true }
    ];
  };
  const directContactActions = () => {
    const t = copy[language()];
    const subject = language() === 'en' ? 'Hello Nadège' : 'Bonjour Nadège';
    return [
      { label: t.whatsapp, href: 'https://wa.me/2290152821306' },
      { label: t.email, href: `mailto:nadegetovihouande@gmail.com?subject=${encodeURIComponent(subject)}`, secondary: true },
      { label: t.prepare, href: 'demarrer.html', secondary: true },
    ];
  };
  const guidedReply = (text) => {
    const t = copy[language()];
    if (leadFlow) { handleLeadAnswer(text); return; }
    if (/^(nouveau brief|new brief|preparer un brief|prepare a brief)$/i.test(normalize(text))) { addMessage(startBrief()); return; }
    if (projectIntent(text)) { addMessage(startBrief()); return; }
    const topic = routeFor(text);
    if (topic === 'contact') { addMessage(t.contact, 'assistant', directContactActions()); return; }
    const actions = [];
    if (topic === 'projects') actions.push({ label: t.viewProjects, href: 'projets.html' });
    else if (topic === 'services') actions.push({ label: t.viewServices, href: 'demarrer.html' });
    else if (topic === 'about') {
      actions.push({ label: t.viewJourney, href: 'parcours.html' });
      actions.push({ label: t.viewServices, href: 'demarrer.html', secondary: true });
    }
    const projectPages = { kplaner: 'k-planer', danxome: 'culture-benin', ago: 'my-event', afriqfood: 'afriqfood', shophub: 'shophub', garage: 'garage-finder' };
    if (projectPages[topic]) actions.push({ label: language() === 'en' ? 'Open project details' : 'Voir la fiche du projet', href: `projet.html?project=${projectPages[topic]}`, secondary: true });
    if (topic === 'price') actions.push(...contactActions(text));
    const response = topic === 'fallback' ? t.fallback : t[topic];
    addMessage(response, 'assistant', actions);
  };
  const generativeReply = async (text) => {
    if (aiLoading) return;
    const pending = document.createElement('div');
    pending.className = 'assistant-message is-assistant assistant-thinking';
    pending.textContent = copy[language()].thinking; messages.append(pending); messages.scrollTop = messages.scrollHeight;
    aiLoading = true;
    input.disabled = true;
    form.querySelector('button[type="submit"]').disabled = true;
    aiHistory.push({ role: 'user', content: text });
    if (aiHistory.length > 10) aiHistory = aiHistory.slice(-10);
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: aiHistory }),
      });
      if (!response.ok) throw new Error('Assistant request failed');
      const result = await response.json();
      const answer = typeof result.answer === 'string' ? result.answer : '';
      if (!answer.trim()) throw new Error('Empty model response');
      pending.textContent = answer;
      aiHistory.push({ role: 'assistant', content: answer });
    } catch (error) {
      pending.remove(); aiHistory.pop(); setAIUnavailable(); aiLoading = false; input.disabled = false; form.querySelector('button[type="submit"]').disabled = false; guidedReply(text); return;
    }
    pending.classList.remove('assistant-thinking');
    const q = normalize(text);
    const actions = [];
    const topic = routeFor(text);
    if (topic === 'projects') actions.push({ label: copy[language()].viewProjects, href: 'projets.html' });
    if (topic === 'about') {
      actions.push({ label: copy[language()].viewJourney, href: 'parcours.html' });
      actions.push({ label: copy[language()].viewServices, href: 'demarrer.html', secondary: true });
    }
    if (/prix|tarif|devis|budget|cout|combien/.test(q)) actions.push(...contactActions(text));
    const pages = { kplaner:'k-planer', danxome:'culture-benin', ago:'my-event', afriqfood:'afriqfood', shophub:'shophub', garage:'garage-finder' };
    if (pages[topic] && /k.?planer|kchat|khc|workspace|danxome|ago|my event|ceremon|afriq.?food|shophub|garage/.test(q)) {
      actions.push({ label: language() === 'en' ? 'Open project details' : 'Voir la fiche du projet', href: `projet.html?project=${pages[topic]}`, secondary: true });
    }
    if (actions.length) {
      const links = document.createElement('div'); links.className = 'assistant-links';
      actions.forEach(({ label, href, secondary = false }) => {
        const link = document.createElement('a'); link.className = `assistant-link${secondary ? ' secondary' : ''}`; link.textContent = label; link.href = href;
        if (/^https?:/.test(href)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
        links.append(link);
      });
      pending.append(links);
    }
    aiLoading = false;
    input.disabled = false;
    form.querySelector('button[type="submit"]').disabled = false;
    input.focus();
  };
  const reply = (text) => {
    if (leadFlow) { handleLeadAnswer(text); return; }
    if (/^(nouveau brief|new brief|preparer un brief|prepare a brief)$/i.test(normalize(text))) { addMessage(startBrief()); return; }
    if (routeFor(text) === 'contact') { guidedReply(text); return; }
    generativeReply(text);
  };
  const open = () => {
    panel.classList.add('is-open'); panel.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', copy[language()].close);
    if (!greeted) {
      const t = copy[language()];
      addMessage(t.welcome, 'assistant', [], true);
      greeted = true;
    }
    window.setTimeout(() => input.focus(), 60);
  };
  const close = () => { panel.classList.remove('is-open'); panel.setAttribute('aria-hidden', 'true'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', copy[language()].open); toggle.focus(); };
  const handleQuick = (index) => {
    const t = copy[language()];
    if (index === 0) { addMessage(t.quick[index], 'user'); addMessage(startBrief()); }
    else if (index === 1) { addMessage(t.quick[index], 'user'); reply(language() === 'en' ? 'Show me your projects' : 'Quels sont les projets réalisés ?'); }
    else if (index === 2) { addMessage(t.quick[index], 'user'); reply(language() === 'en' ? 'Who are you?' : 'Qui es-tu ?'); }
    else { addMessage(t.quick[index], 'user'); reply(language() === 'en' ? 'I would like to contact Nadège' : 'Je souhaite contacter Nadège'); }
  };

  toggle.addEventListener('click', () => toggle.getAttribute('aria-expanded') === 'true' ? close() : open());
  closeButton.addEventListener('click', close);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim(); if (!value) return;
    addMessage(value, 'user'); input.value = ''; reply(value);
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && panel.classList.contains('is-open')) close(); });
  const syncLanguage = () => {
    const t = copy[language()];
    panel.querySelector('[data-assistant-title]').textContent = t.title;
    if (!aiLoading) setStatus(t.status);
    panel.querySelector('[data-assistant-note]').textContent = t.privacy;
    input.placeholder = t.placeholder;
    if (aiGate) aiGate.hidden = true;
    toggle.setAttribute('aria-label', toggle.getAttribute('aria-expanded') === 'true' ? t.close : t.open);
    closeButton.setAttribute('aria-label', t.close);
    panel.querySelector('.assistant-form button').setAttribute('aria-label', t.send);
    panel.querySelectorAll('.assistant-quick button').forEach((button, index) => { button.textContent = t.quick[index]; });
  };
  new MutationObserver(syncLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  syncLanguage();
})();
