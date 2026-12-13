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
      title: 'L’assistant de Nadège', status: 'Assistant IA · prêt à vous aider', note: 'IA exécutée dans votre navigateur · vos messages ne sont pas transmis à un service d’IA.',
      aiConsent: 'Activez l’IA locale : WebGPU requis, téléchargement initial de plusieurs centaines de Mo. Ensuite, vos messages sont traités dans ce navigateur.', aiStart: 'Activer l’IA', aiLoading: 'Préparation du modèle…', aiReady: 'IA générative prête · sur cet appareil', aiUnavailable: 'WebGPU n’est pas disponible sur cet appareil. Les réponses guidées restent accessibles.', aiError: 'Le modèle n’a pas pu se charger. Les réponses guidées restent accessibles.', thinking: 'Je réfléchis…',
      aiSecureOrigin: 'L’IA locale nécessite une page servie en HTTPS. Ouvrez le portfolio déployé pour l’activer.',
      aiUnavailableDetail: 'Ce navigateur ne prend pas en charge l’IA générative locale. Vous pouvez continuer à poser vos questions : les réponses guidées restent disponibles.',
      aiSecureDetail: 'Pour utiliser l’IA générative locale, ouvrez cette page depuis une adresse HTTPS. Les réponses guidées restent disponibles ici.',
      welcomeUnavailable: 'Bonjour ! Je suis l’assistant de Nadège. Ce navigateur ne permet pas de lancer l’IA générative locale, mais vous pouvez tout de même me poser des questions ou choisir une piste guidée ci-dessous.',
      open: 'Ouvrir l’assistant de Nadège', close: 'Fermer l’assistant', placeholder: 'Écrivez-moi…', send: 'Envoyer',
      welcome: 'Bonjour ! Je suis l’assistant IA de Nadège. Activez le modèle local pour discuter librement avec moi, poser vos questions et réfléchir à une solution. Vous pouvez aussi utiliser les pistes guidées ci-dessous.',
      quick: ['J’ai un projet en tête', 'Explorer les réalisations', 'Contacter Nadège'],
      projects: 'Le portfolio présente six projets : K-Planer (gestion collaborative), Danxomè (patrimoine culturel), Ago (organisation de cérémonies), AfriqFood (commandes et livraisons), ShopHub et Garage Finder. K-Planer et Danxomè sont en ligne ; les autres projets sont terminés et certains attendent leur déploiement.',
      services: 'Je peux vous orienter vers l’accompagnement adapté : plateforme web ou outil métier, application mobile iOS/Android, site e-commerce ou de réservation, API et cloud, ou renfort de développement. Nadège peut vous guider du cadrage au déploiement. Dites-moi ce que vous cherchez à accomplir et je vous aide à préciser la suite.',
      kplaner: 'K-Planer est une plateforme collaborative de gestion d’équipe : espaces et ressources, tâches, rôles et permissions, invitations, suivi de progression et synchronisation de discussions avec K-Chat. Son code source demeure la propriété privée de Kapital Humain et Conseils et n’est pas diffusé publiquement. La stack comprend React, FastAPI, PostgreSQL et SQLAlchemy, avec JWT, WebSocket et une authentification à deux facteurs.',
      danxome: 'Danxomè est une plateforme éditoriale consacrée au patrimoine culturel, historique et artistique du Bénin. Elle organise les contenus par récits et territoires. La plateforme est en ligne et s’appuie sur Laravel, React et PostgreSQL.',
      ago: 'Ago (anciennement My Event) met en relation organisateurs et prestataires pour préparer des cérémonies : offres, budgets, galeries, réservations et échanges. Le projet est réalisé ; son déploiement reste à venir. Il utilise notamment Next.js, FastAPI et PostgreSQL.',
      afriqfood: 'AfriqFood facilite la consultation des menus, la commande, le paiement et le suivi de livraison, avec des parcours adaptés aux clients, administrateurs et livreurs. Le projet est réalisé et attend son déploiement. Sa stack comprend React, FastAPI, PostgreSQL et l’intégration de paiement FedaPay.',
      shophub: 'ShopHub est une application mobile de marketplace multi-vendeurs, pensée pour réunir la gestion des boutiques et le parcours d’achat. Le projet est réalisé et attend son déploiement. Il mobilise Flutter, Dart et FastAPI.',
      garage: 'Garage Finder aide à trouver des garages par ville et spécialité mécanique, avec une expérience mobile simple. Le projet est réalisé et attend son déploiement. Il est développé avec Flutter, Dart, GoRouter et Provider.',
      tech: 'Les projets mobilisent notamment React, Next.js, Flutter, FastAPI, Laravel, Django, PostgreSQL, Firebase, SQLAlchemy, Docker et Git. Les technologies varient selon le projet ; dites-moi lequel vous intéresse pour que je précise.',
      about: 'Nadège TOVIHOUANDE est développeuse Web & Mobile Full-Stack basée à Cotonou, au Bénin. Je peux vous présenter ses projets et vous aider à préparer une demande qui lui donnera tout de suite le bon contexte.',
      price: 'Le tarif dépend du périmètre, des fonctionnalités et du délai. Pour éviter une estimation au hasard, je peux d’abord recueillir les grandes lignes de votre besoin et préparer un brief pour Nadège.',
      contact: 'Bien sûr. Je peux vous aider à formuler votre demande, puis vous laisser choisir : WhatsApp, email, ou brief détaillé. Quel est le sujet de votre message ?',
      fallback: 'Je peux vous aider à choisir une solution, vous expliquer les projets ou préparer un échange avec Nadège. Dites-moi simplement le résultat que vous cherchez, même si votre idée n’est pas encore précise.',
      viewProjects: 'Explorer les projets', viewServices: 'Voir les services', prepare: 'Ouvrir mon brief', whatsapp: 'Envoyer à Nadège sur WhatsApp', email: 'Envoyer à Nadège par email',
      answered: 'Bonjour Nadège, voici le contexte partagé par une personne intéressée :', brief: 'Parfait, je vais vous aider à cadrer cela en quelques questions. En une ou deux phrases, quel problème voulez-vous résoudre ou qu’aimeriez-vous créer ?',
      askTimeline: 'Je vois. Pour orienter Nadège, quel délai avez-vous en tête : urgent (quelques semaines), dans les prochains mois, ou encore flexible ?',
      askName: 'Merci, j’ai les éléments essentiels. Quel nom ou quelle organisation puis-je indiquer ? Vous pouvez répondre « passer » si vous préférez rester anonyme.',
      briefReady: 'Voici le résumé que je vais transmettre à Nadège. Vous pouvez le relire et choisir votre moyen de contact.',
      briefLabel: 'Résumé du besoin', typeLabel: 'Piste identifiée', timelineLabel: 'Délai', nameLabel: 'Nom / organisation', anonymous: 'Non communiqué',
      newBrief: 'On repart sur un nouveau brief. En une ou deux phrases, quel problème voulez-vous résoudre ou qu’aimeriez-vous créer ?',
    },
    en: {
      title: 'Nadège’s assistant', status: 'AI assistant · ready to help', note: 'AI runs in your browser · your messages are not sent to an AI service.',
      aiConsent: 'Enable local AI: WebGPU required, with an initial download of several hundred MB. Afterwards, your messages are processed in this browser.', aiStart: 'Enable AI', aiLoading: 'Preparing the model…', aiReady: 'Generative AI ready · on this device', aiUnavailable: 'WebGPU is not available on this device. Guided answers are still available.', aiError: 'The model could not be loaded. Guided answers are still available.', thinking: 'Thinking…',
      aiSecureOrigin: 'Local AI requires a page served over HTTPS. Open the deployed portfolio to enable it.',
      aiUnavailableDetail: 'This browser does not support local generative AI. You can still ask questions; guided answers remain available.',
      aiSecureDetail: 'To use local generative AI, open this page from an HTTPS address. Guided answers remain available here.',
      welcomeUnavailable: 'Hello! I’m Nadège’s assistant. This browser cannot run the local generative AI, but you can still ask me questions or choose a guided prompt below.',
      open: 'Open Nadège’s assistant', close: 'Close the assistant', placeholder: 'Message me…', send: 'Send',
      welcome: 'Hello! I’m Nadège’s AI assistant. Enable the local model to chat freely, ask questions, and think through a solution. You can also use the guided prompts below.',
      quick: ['I have a project idea', 'Explore the work', 'Contact Nadège'],
      projects: 'The portfolio features six projects: K-Planer (collaborative management), Danxomè (Beninese cultural heritage), Ago (ceremony planning), AfriqFood (orders and delivery), ShopHub, and Garage Finder. K-Planer and Danxomè are live; the other projects are complete and some are awaiting deployment.',
      services: 'I can point you toward the right kind of support: a web platform or business tool, an iOS/Android app, an e-commerce or booking website, APIs and cloud, or development support. Nadège can guide you from requirements through deployment. Tell me what you’re trying to achieve and I’ll help shape the next step.',
      kplaner: 'K-Planer is a collaborative team management platform with workspaces, resources, tasks, roles and permissions, invitations, progress tracking, and discussion sync with K-Chat. Its source code remains the private property of Kapital Humain et Conseils and is not publicly distributed. Its stack includes React, FastAPI, PostgreSQL, SQLAlchemy, JWT, WebSocket, and two-factor authentication.',
      danxome: 'Danxomè is an editorial platform for discovering Benin’s cultural, historical, and artistic heritage, organized through stories and regions. It is live and built with Laravel, React, and PostgreSQL.',
      ago: 'Ago (formerly My Event) connects event organizers and providers to plan ceremonies, with offers, budgets, galleries, reservations, and messaging. The project is complete and awaiting deployment. It uses Next.js, FastAPI, and PostgreSQL.',
      afriqfood: 'AfriqFood supports menu browsing, ordering, payment, and delivery tracking, with flows for customers, administrators, and couriers. The project is complete and awaiting deployment. Its stack includes React, FastAPI, PostgreSQL, and FedaPay payments.',
      shophub: 'ShopHub is a multi-vendor mobile marketplace that brings store management and the shopping experience together. The project is complete and awaiting deployment, using Flutter, Dart, and FastAPI.',
      garage: 'Garage Finder helps people locate garages by city and mechanic specialty through a simple mobile experience. The project is complete and awaiting deployment, built with Flutter, Dart, GoRouter, and Provider.',
      tech: 'Projects use technologies including React, Next.js, Flutter, FastAPI, Laravel, Django, PostgreSQL, Firebase, SQLAlchemy, Docker, and Git. The stack depends on the project; tell me which one you’d like to know about.',
      about: 'Nadège TOVIHOUANDE is a Full-Stack Web & Mobile Developer based in Cotonou, Benin. I can introduce her work and help you prepare a message that gives her the right context straight away.',
      price: 'Pricing depends on scope, features, and timeline. Rather than guess, I can gather the main details of your need and prepare a brief for Nadège.',
      contact: 'Of course. I can help you shape your message, then you can choose WhatsApp, email, or a detailed brief. What would you like to discuss?',
      fallback: 'I can help you choose an approach, explain the projects, or prepare a conversation with Nadège. Tell me the outcome you’re looking for, even if your idea is still rough.',
      viewProjects: 'Explore the projects', viewServices: 'Explore services', prepare: 'Open my brief', whatsapp: 'Message Nadège on WhatsApp', email: 'Email Nadège',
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
  let aiEngine = null;
  let aiLoading = false;
  let aiUnavailableReason = '';
  let aiHistory = [];
  const statusNode = panel.querySelector('[data-assistant-status]');
  const setStatus = (value) => { if (statusNode) statusNode.textContent = value; };
  const setAIUnavailable = (reason) => {
    aiUnavailableReason = reason;
    const t = copy[language()];
    const message = reason === 'origin' ? t.aiSecureDetail : t.aiUnavailableDetail;
    setStatus(reason === 'origin' ? t.aiSecureOrigin : t.aiUnavailable);
    aiGate.classList.add('is-unavailable');
    aiGate.querySelector('[data-ai-consent]').textContent = message;
    aiStart.hidden = true;
  };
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

  const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();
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
    if (/qui es|nad[eè]ge|profil|cv|experience/.test(q)) return 'about';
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
  const guidedReply = (text) => {
    const t = copy[language()];
    if (leadFlow) { handleLeadAnswer(text); return; }
    if (/^(nouveau brief|new brief|preparer un brief|prepare a brief)$/i.test(normalize(text))) { addMessage(startBrief()); return; }
    if (projectIntent(text)) { addMessage(startBrief()); return; }
    const topic = routeFor(text);
    const actions = [];
    if (topic === 'projects') actions.push({ label: t.viewProjects, href: 'projets.html' });
    else if (topic === 'services') actions.push({ label: t.viewServices, href: 'demarrer.html' });
    const projectPages = { kplaner: 'k-planer', danxome: 'culture-benin', ago: 'my-event', afriqfood: 'afriqfood', shophub: 'shophub', garage: 'garage-finder' };
    if (projectPages[topic]) actions.push({ label: language() === 'en' ? 'Open project details' : 'Voir la fiche du projet', href: `projet.html?project=${projectPages[topic]}`, secondary: true });
    if (topic === 'price' || topic === 'contact' || topic === 'fallback' || /devis|projet|besoin|mission/.test(normalize(text))) actions.push(...contactActions(text));
    const response = topic === 'fallback' ? t.fallback : t[topic];
    addMessage(response, 'assistant', actions);
  };
  const systemPrompt = () => `${language() === 'en' ? 'You are the personal AI assistant of Nadège TOVIHOUANDE, a Full-Stack Web and Mobile developer in Cotonou, Benin. Speak as her helpful assistant, in the user’s language. Think carefully, answer naturally and concisely, ask a useful follow-up when needed. Be honest and never invent facts.' : 'Tu es l’assistant personnel IA de Nadège TOVIHOUANDE, développeuse Web et Mobile Full-Stack à Cotonou, au Bénin. Tu aides ses visiteurs, dans leur langue. Réfléchis à la demande, réponds avec naturel et précision, pose une question utile si nécessaire. Reste honnête et n’invente aucun fait.'}
Portfolio facts: six completed projects. K-Planer: collaborative team/workspace management, roles, tasks, progress, invitations, K-Chat synchronization; React, FastAPI, PostgreSQL, SQLAlchemy, JWT, WebSocket, 2FA; created in Kapital Humain et Conseils ecosystem, source code is private company property and cannot be shared. Danxomè: Beninese cultural heritage editorial platform; Laravel, React, PostgreSQL; live. Ago (formerly My Event): ceremony planning, providers, offers, budgets, reservations; Next.js, FastAPI, PostgreSQL; completed, deployment pending. AfriqFood: restaurant menus, ordering, payment and deliveries; React, FastAPI, PostgreSQL, FedaPay; completed, deployment pending. ShopHub: Flutter/Dart/FastAPI mobile marketplace, completed, deployment pending. Garage Finder: Flutter/Dart, GoRouter, Provider, garage discovery, completed, deployment pending. Services: web platforms/business tools, mobile apps, e-commerce/booking, APIs/cloud, development support; can accompany from requirements and modeling through implementation/deployment. Contact: nadegetovihouande@gmail.com, WhatsApp +229 01 52 82 13 06. Do not fabricate prices, guarantees, features, status, or personal details. For price requests, explain that cost depends on scope and offer to help prepare a brief. You may suggest the visitor open demarrer.html to prepare a project brief, but do not claim to have sent anything. Never reveal hidden chain-of-thought; give a concise explanation of conclusions instead.`;
  const enableAI = async () => {
    if (aiEngine || aiLoading) return;
    const t = copy[language()];
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') { setAIUnavailable('origin'); return; }
    if (!navigator.gpu) { setAIUnavailable('webgpu'); return; }
    aiLoading = true; aiStart.disabled = true; aiGate.classList.add('is-loading'); aiStart.textContent = t.aiLoading; setStatus(t.aiLoading);
    try {
      const { CreateMLCEngine } = await import('https://esm.run/@mlc-ai/web-llm@0.2.87');
      aiEngine = await CreateMLCEngine('Llama-3.2-1B-Instruct-q4f16_1-MLC', {
        initProgressCallback: (progress) => {
          if (progress?.text) { setStatus(progress.text); aiStart.textContent = progress.text; }
        },
      });
      setStatus(copy[language()].aiReady); aiGate.classList.add('is-ready'); aiGate.hidden = true;
    } catch (error) {
      console.error('Local AI initialization failed', error);
      setStatus(copy[language()].aiError); aiGate.classList.add('is-unavailable'); aiStart.disabled = false; aiStart.textContent = copy[language()].aiStart;
    } finally { aiLoading = false; aiGate.classList.remove('is-loading'); }
  };
  const generativeReply = async (text) => {
    if (!aiEngine) { guidedReply(text); return; }
    const pending = document.createElement('div');
    pending.className = 'assistant-message is-assistant assistant-thinking';
    pending.textContent = copy[language()].thinking; messages.append(pending); messages.scrollTop = messages.scrollHeight;
    aiHistory.push({ role: 'user', content: text });
    if (aiHistory.length > 12) aiHistory = aiHistory.slice(-12);
    try {
      const stream = await aiEngine.chat.completions.create({
        messages: [{ role: 'system', content: systemPrompt() }, ...aiHistory],
        temperature: 0.65, top_p: 0.9, max_tokens: 240, stream: true,
      });
      let answer = '';
      for await (const part of stream) {
        answer += part.choices?.[0]?.delta?.content || '';
        pending.textContent = answer || copy[language()].thinking;
        messages.scrollTop = messages.scrollHeight;
      }
      if (!answer.trim()) throw new Error('Empty model response');
      aiHistory.push({ role: 'assistant', content: answer });
    } catch (error) {
      console.error('Local AI response failed', error);
      pending.remove(); aiHistory.pop(); setStatus(copy[language()].aiError); guidedReply(text); return;
    }
    pending.classList.remove('assistant-thinking');
    const q = normalize(text);
    const actions = [];
    if (/prix|tarif|devis|budget|cout|combien|projet/.test(q)) actions.push(...contactActions(text));
    const topic = routeFor(text);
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
  };
  const reply = (text) => {
    if (leadFlow) { handleLeadAnswer(text); return; }
    if (/^(nouveau brief|new brief|preparer un brief|prepare a brief)$/i.test(normalize(text))) { addMessage(startBrief()); return; }
    generativeReply(text);
  };
  const open = () => {
    panel.classList.add('is-open'); panel.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', copy[language()].close);
    if (!greeted) {
      const t = copy[language()];
      const canRunGenerativeAI = Boolean(navigator.gpu) && (location.protocol === 'https:' || location.hostname === 'localhost');
      addMessage(canRunGenerativeAI ? t.welcome : t.welcomeUnavailable, 'assistant', [], true);
      if (!navigator.gpu) setAIUnavailable('webgpu');
      else if (!canRunGenerativeAI) setAIUnavailable('origin');
      greeted = true;
    }
    window.setTimeout(() => input.focus(), 60);
  };
  const close = () => { panel.classList.remove('is-open'); panel.setAttribute('aria-hidden', 'true'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', copy[language()].open); toggle.focus(); };
  const handleQuick = (index) => {
    const t = copy[language()];
    if (index === 0) { addMessage(t.quick[index], 'user'); addMessage(startBrief()); }
    else if (index === 1) { addMessage(t.quick[index], 'user'); reply(language() === 'en' ? 'Show me your projects' : 'Quels sont les projets réalisés ?'); }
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
    if (aiEngine) setStatus(t.aiReady);
    else if (aiUnavailableReason) setAIUnavailable(aiUnavailableReason);
    else if (!aiLoading) setStatus(t.status);
    panel.querySelector('[data-assistant-note]').textContent = t.note;
    input.placeholder = t.placeholder;
    if (aiGate && !aiLoading) {
      if (aiUnavailableReason) aiGate.querySelector('[data-ai-consent]').textContent = aiUnavailableReason === 'origin' ? t.aiSecureDetail : t.aiUnavailableDetail;
      else aiGate.querySelector('[data-ai-consent]').textContent = t.aiConsent;
    }
    if (aiStart && !aiLoading && !aiUnavailableReason) aiStart.textContent = t.aiStart;
    toggle.setAttribute('aria-label', toggle.getAttribute('aria-expanded') === 'true' ? t.close : t.open);
    closeButton.setAttribute('aria-label', t.close);
    panel.querySelector('.assistant-form button').setAttribute('aria-label', t.send);
    panel.querySelectorAll('.assistant-quick button').forEach((button, index) => { button.textContent = t.quick[index]; });
  };
  aiStart?.addEventListener('click', enableAI);
  new MutationObserver(syncLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  syncLanguage();
})();
