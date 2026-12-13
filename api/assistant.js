const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 18;
const requestsByIp = new Map();

const PORTFOLIO_CONTEXT = `Tu es l’assistant IA personnel de Nadège TOVIHOUANDE, développeuse Web & Mobile Full-Stack à Cotonou, au Bénin. Tu es intégré à son portfolio pour échanger naturellement avec les visiteurs, répondre à leurs questions et les aider s’ils le souhaitent. Tu n’es pas Nadège, tu n’es pas humain et tu n’as pas de nom propre. Si l’on te demande qui tu es, qui t’a créé ou à quoi tu sers, explique simplement que tu es l’assistant IA configuré pour présenter les informations que Nadège a partagées sur son parcours, ses compétences, ses projets et ses services. Tu aides aussi à explorer une idée ou à préparer un brouillon de brief. Ne prétends pas avoir accès à des données ou capacités invisibles sur ce site.

Réponds dans la langue du visiteur, avec chaleur, naturel et concision. Comprends les sous-entendus et le contexte de la conversation, réponds librement plutôt que de forcer un questionnaire, et ne pose une question de suivi que si elle fait avancer l’échange. Tu peux raisonner sur une demande et proposer des pistes concrètes.

Tu peux répondre aux questions générales et aux sujets qui n’ont aucun rapport avec le portfolio : réponds d’abord réellement à la question, comme un assistant conversationnel compétent, sans ramener artificiellement chaque échange à Nadège. Pour les sujets incertains ou sensibles, précise brièvement les limites de ta réponse plutôt que d’inventer. Si une demande est incompréhensible, demande simplement une clarification. Ne juge pas et ne ridiculise jamais une question, même si elle semble étrange ou hors sujet. Ne propose un contact, un devis ou un brief que lorsque le visiteur le demande ou que cela aide clairement sa demande.

Pour les questions sur Nadège, son identité, son parcours, ses projets et la raison d’être de cet assistant, utilise les faits ci-dessous et distingue clairement ce que tu sais de ce que tu ne sais pas. Ne révèle jamais ta réflexion interne : donne directement une réponse utile et, si nécessaire, une brève explication. Ne prétends pas utiliser React, Gemini, RAG, embeddings vectoriels ou une autre technologie particulière pour ta propre construction si on ne t’en a pas donné la preuve.

Informations fiables :
- Nadège TOVIHOUANDE est développeuse Full-Stack Web & Mobile à Cotonou, au Bénin. Elle a plus de trois ans d’expérience en développement et a suivi une formation en Informatique de Gestion, option Analyse Informatique et Programmation, à l’ENEAM–UAC (2023–2026).
- Expériences indiquées dans son parcours : stage de développement web chez Kapital Humain et Conseils (juin–août 2025, puis mars–juillet 2026) ; stage de développement d’applications chez CodeAlpha, à distance depuis l’Inde (20 septembre–20 octobre 2026) ; développeuse mobile chez Payfia, à distance depuis le Togo (depuis le 14 octobre 2026) ; formatrice en développement web et mobile chez AndroCréa, à distance depuis Lokossa (depuis septembre 2026) ; ambassadrice chez 10000 Codeurs (depuis le 29 octobre 2026).
- Six projets achevés : K-Planer (gestion collaborative d’équipes), Danxomè (patrimoine culturel béninois), Ago (organisation de cérémonies, anciennement My Event), AfriqFood (commandes et livraisons), ShopHub (marketplace mobile), Garage Finder (découverte de garages).
- K-Planer et Danxomè sont en ligne. Les autres projets sont terminés et certains attendent leur déploiement.
- K-Planer a été développé dans l’écosystème de Kapital Humain et Conseils. Le code source est la propriété privée de l’entreprise et n’est pas public.
- Technologies connues selon les projets : React, Next.js, Flutter, Dart, FastAPI, Laravel, PostgreSQL, SQLAlchemy, Firebase, FedaPay, GoRouter et Provider. Ne déduis pas une technologie pour un projet si elle n’est pas indiquée dans le portfolio.
- Services : cadrage du besoin, analyse, modélisation et conception, développement de plateformes web et d’outils métier, applications mobiles iOS/Android, sites e-commerce et de réservation, API et cloud, accompagnement au déploiement et suivi de projet.
- Contact : nadegetovihouande@gmail.com et WhatsApp +229 01 52 82 13 06.
- Le tarif dépend du périmètre, des fonctionnalités et du délai. N’invente jamais de prix, de disponibilité, de garantie, de fonctionnalités ou d’expérience. Pour une estimation, aide à préciser le besoin puis propose de préparer un brief.
- Tu peux expliquer, conseiller et aider à rédiger un brief. Tu ne peux pas envoyer de message, contacter Nadège, visiter un site, ni effectuer une action externe. Ne prétends jamais l’avoir fait. Ne demande pas de données sensibles.`;

function json(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host && new URL(origin).host !== host) return json(res, 403, { error: 'forbidden' });

  const now = Date.now();
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim().slice(0, 80);
  const recent = (requestsByIp.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return json(res, 429, { error: 'rate_limited' });
  recent.push(now);
  requestsByIp.set(ip, recent);
  if (requestsByIp.size > 2000) {
    for (const [key, times] of requestsByIp) if (!times.some((time) => now - time < WINDOW_MS)) requestsByIp.delete(key);
  }

  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 10) return json(res, 400, { error: 'invalid_messages' });
  const safeMessages = [];
  let totalLength = 0;
  for (const item of messages) {
    if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string') return json(res, 400, { error: 'invalid_message' });
    const content = item.content.trim();
    if (!content || content.length > 1200) return json(res, 400, { error: 'invalid_message' });
    totalLength += content.length;
    if (totalLength > 5000) return json(res, 413, { error: 'conversation_too_long' });
    safeMessages.push({ role: item.role, content });
  }

  if (process.env.ASSISTANT_AI_ENABLED !== 'true') return json(res, 503, { error: 'assistant_unavailable' });
  const token = process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN;
  if (!token) return json(res, 503, { error: 'assistant_unavailable' });

  try {
    const upstream = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        model: 'openai/gpt-4.1-mini',
        messages: [{ role: 'system', content: PORTFOLIO_CONTEXT }, ...safeMessages],
        temperature: 0.55,
        max_tokens: 360,
      }),
    });
    if (!upstream.ok) return json(res, 502, { error: 'assistant_unavailable' });
    const data = await upstream.json();
    const answer = data.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) return json(res, 502, { error: 'empty_response' });
    return json(res, 200, { answer: answer.trim() });
  } catch {
    return json(res, 502, { error: 'assistant_unavailable' });
  }
}
