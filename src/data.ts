import type { Project, Technology, Experience, Education } from './types'
export const social = { email: 'yesser.khaloui@esprit.tn', linkedin: 'https://linkedin.com/in/yesserkhaloui', github: 'https://github.com/khalouiyesser' }
export const stats = [
  { value: 20, suffix: '+', label: { fr: 'Projets / applications', en: 'Projects / applications', ar: 'مشاريع / تطبيقات' } },
  { value: 5, suffix: '+', label: { fr: 'Technologies', en: 'Development technologies', ar: 'تقنيات تطوير' } },
  { value: 3, suffix: '+', label: { fr: "Ans d'expérience", en: 'Years of development', ar: 'سنوات خبرة' } },
  { value: -1, suffix: '∞', label: { fr: "Curiosité d'apprendre", en: 'Curiosity for learning', ar: 'شغف التعلّم' } },
]
export const technologies: Technology[] = [
  ['Kotlin','Mobile','kotlin'],['Android','Mobile','android'],['Jetpack Compose','Mobile','jetpackcompose'],['Flutter','Mobile','flutter'],['SwiftUI','Mobile','swift'],
  ['NestJS','Backend','nestjs'],['Spring Boot','Backend','springboot'],['Symfony','Backend','symfony'],['FastAPI','Backend','fastapi'],
  ['React','Frontend','react'],['TypeScript','Frontend','typescript'],['HTML','Frontend','html5'],['CSS','Frontend','css3'],
  ['PostgreSQL','Database','postgresql'],['MySQL','Database','mysql'],['MongoDB','Database','mongodb'],['Firebase','Database','firebase'],['Redis','Database','redis'],
  ['Git','Tools','git'],['GitHub','Tools','github'],['Docker','Tools','docker'],['Postman','Tools','postman'],['Swagger','Tools','swagger'],
  ['Claude API','AI','anthropic'],['Google Speech','AI','google'],['Computer Vision','AI','opencv'],
].map(([name, category, slug]) => ({ name, category, slug }))
export const projects: Project[] = [
  { slug: 'phoenix-crm', name: 'Phoenix CRM', category: { fr: 'Mobile · CRM', en: 'Mobile · CRM', ar: 'جوال · CRM' },
    description: { fr: 'Plateforme CRM mobile pour digitaliser les RH, le recrutement, les clients, les projets et les dépenses.', en: 'A mobile CRM platform designed to digitalize HR, recruitment, client, project and expense management processes.', ar: 'منصة CRM للجوال لرقمنة الموارد البشرية والتوظيف والعملاء والمشاريع والمصاريف.' },
    tech: ['Flutter', 'Spring Boot', 'PostgreSQL', 'MySQL', 'Firebase', 'FastAPI'],
    highlights: [{ fr: 'Architecture MVVM avec Provider', en: 'MVVM architecture with Provider', ar: 'معمارية MVVM مع Provider' }, { fr: 'OCR et notifications temps réel (FCM)', en: 'OCR and real-time notifications (FCM)', ar: 'OCR وإشعارات فورية (FCM)' }, { fr: 'Authentification JWT avec rôles', en: 'JWT authentication with roles', ar: 'مصادقة JWT مع الأدوار' }, { fr: 'Serveur WebRTC pour appels vocaux', en: 'WebRTC server for voice calls', ar: 'خادم WebRTC للمكالمات الصوتية' }] },
  { slug: 'tido', name: 'TIDO', category: { fr: 'Mobile · Identité', en: 'Mobile · Identity', ar: 'جوال · هوية' },
    description: { fr: "Application mobile d'identité électronique permettant des connexions sécurisées entre utilisateurs et services bancaires.", en: 'A mobile electronic identity application enabling secure connections between users and banking services.', ar: 'تطبيق جوال للهوية الإلكترونية يتيح اتصالاً آمناً بين المستخدمين والخدمات المصرفية.' },
    tech: ['Kotlin', 'Android', 'QR Code', 'APIs'],
    highlights: [{ fr: 'Connexion au compte bancaire via QR Code et WebSocket', en: 'Bank account connection via QR Code and WebSocket', ar: 'الربط بالحساب البنكي عبر QR Code وWebSocket' }, { fr: 'Signature électronique depuis le mobile', en: 'Electronic signature approved from the mobile app', ar: 'توقيع إلكتروني عبر التطبيق' }] },
  { slug: 'echotalent', name: 'EchoTalent', category: { fr: 'Mobile · IA', en: 'Mobile · AI', ar: 'جوال · ذكاء اصطناعي' },
    description: { fr: 'Plateforme de recrutement IA : entretiens virtuels, communication temps réel, analyse de CV et évaluation des candidats.', en: 'An AI-powered recruitment platform with virtual interviews, real-time communication, CV analysis and intelligent candidate evaluation.', ar: 'منصة توظيف بالذكاء الاصطناعي: مقابلات افتراضية واتصال فوري وتحليل السير الذاتية وتقييم المرشحين.' },
    tech: ['Flutter', 'Jetpack Compose', 'SwiftUI', 'NestJS', 'MongoDB', 'Claude API', 'Google Speech'],
    highlights: [{ fr: 'Apps SwiftUI, Jetpack Compose et Flutter sur un backend NestJS + MongoDB', en: 'SwiftUI, Jetpack Compose and Flutter apps on a NestJS + MongoDB backend', ar: 'تطبيقات SwiftUI وJetpack Compose وFlutter على خلفية NestJS + MongoDB' }, { fr: 'Analyse vidéo Python + IA et scoring des réponses', en: 'Python + AI video analysis and answer scoring', ar: 'تحليل فيديو بـ Python والذكاء الاصطناعي وتقييم الإجابات' }, { fr: 'Tests API avec Postman et Swagger', en: 'API tests with Postman and Swagger', ar: 'اختبار الـ API بـ Postman وSwagger' }] },
  { slug: 'facial-emotion-shopper', name: 'AI Facial Emotion Shopper', category: { fr: 'Mobile · IA', en: 'Mobile · AI', ar: 'جوال · ذكاء اصطناعي' },
    description: { fr: "Application mobile IA explorant l'analyse des émotions faciales et le shopping personnalisé.", en: 'An AI-powered mobile application exploring facial emotion analysis and personalized shopping experiences.', ar: 'تطبيق جوال بالذكاء الاصطناعي يستكشف تحليل المشاعر من الوجه وتجارب تسوق مخصصة.' },
    tech: ['Kotlin', 'Jetpack Compose', 'Claude API', 'AI'],
    highlights: [{ fr: 'Analyse via Claude API, images converties en base64', en: 'Analysis via Claude API, images converted to base64', ar: 'تحليل عبر Claude API مع تحويل الصور إلى base64' }] },
  { slug: 'delivery-app', name: 'Delivery Application', category: { fr: 'Mobile', en: 'Mobile', ar: 'جوال' },
    description: { fr: 'Application mobile de livraison moderne avec gestion des commandes et données en temps réel.', en: 'A modern mobile delivery application with order management and real-time data.', ar: 'تطبيق توصيل حديث مع إدارة الطلبات وبيانات فورية.' },
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    highlights: [{ fr: 'Authentification multiple (JWT, e-mail, OTP)', en: 'Multiple authentication methods (JWT, email, OTP)', ar: 'طرق مصادقة متعددة (JWT، بريد، OTP)' }] },
  { slug: 'green-energy-chain', name: 'Green Energy Chain', category: { fr: 'IoT · Blockchain', en: 'IoT · Blockchain', ar: 'إنترنت الأشياء · بلوكشين' },
    description: { fr: "Projet IoT et blockchain pour surveiller et gérer l'énergie renouvelable.", en: 'An IoT and blockchain-oriented project for monitoring and managing renewable energy.', ar: 'مشروع إنترنت الأشياء والبلوكشين لمراقبة وإدارة الطاقة المتجددة.' },
    tech: ['Raspberry Pi', 'IoT', 'Hedera', 'Batteries'],
    highlights: [{ fr: "Prototype de micro-réseau d'énergie verte", en: 'Green-energy micro-grid prototype', ar: 'نموذج أولي لشبكة طاقة خضراء مصغّرة' }, { fr: 'Smart contracts Hedera Hashgraph et serveur WebSocket', en: 'Hedera Hashgraph smart contracts and WebSocket server', ar: 'عقود ذكية Hedera Hashgraph وخادم WebSocket' }] },
]
export const career: Experience[] = [
  { role: { fr: 'PFE — Développeur mobile & backend', en: 'PFE — Mobile & Backend Developer', ar: 'مشروع التخرج — مطوّر جوال وخلفية' }, company: 'Mosofty', period: '2026', kind: 'pfe',
    description: { fr: 'Conception et développement de Phoenix CRM pour digitaliser les processus RH et métier.', en: 'Designed and developed Phoenix CRM to digitalize HR and business processes.', ar: 'تصميم وتطوير Phoenix CRM لرقمنة عمليات الموارد البشرية والأعمال.' }, tech: ['Flutter', 'NestJS', 'MongoDB', 'Firebase', 'OCR', 'JWT'] },
  { role: { fr: 'Freelance — ERP web (KyPro)', en: 'Freelance — Web ERP (KyPro)', ar: 'عمل حر — نظام ERP ويب (KyPro)' }, company: 'KyPro', period: '2026', kind: 'freelance',
    description: { fr: 'ERP web React + TypeScript + NestJS, i18n FR/EN/AR avec RTL.', en: 'Web ERP with React + TypeScript + NestJS, FR/EN/AR i18n with RTL.', ar: 'نظام ERP بـ React وTypeScript وNestJS مع ترجمة FR/EN/AR ودعم RTL.' }, tech: ['React', 'TypeScript', 'Vite', 'NestJS', 'Recharts'] },
  { role: { fr: 'Développeur', en: 'Developer', ar: 'مطوّر' }, company: 'MediaNet', period: '2025', kind: 'job',
    description: { fr: 'Application mobile de livraison (Jetpack Compose) avec backend NestJS/Fastify.', en: 'Delivery mobile app (Jetpack Compose) with a NestJS/Fastify backend.', ar: 'تطبيق توصيل (Jetpack Compose) مع خلفية NestJS/Fastify.' }, tech: ['Jetpack Compose', 'NestJS', 'Fastify', 'OTP', 'SSL/TLS'] },
  { role: { fr: 'Développeur (stage)', en: 'Developer (internship)', ar: 'مطوّر (تدريب)' }, company: 'TIDO', period: '2023–2024', kind: 'internship',
    description: { fr: "Applications Kotlin / Jetpack Compose : identité électronique, analyse d'émoji via Claude API, résumé de PDF.", en: 'Kotlin / Jetpack Compose apps: electronic identity, emoji analysis via Claude API, PDF summaries.', ar: 'تطبيقات Kotlin / Jetpack Compose: هوية إلكترونية وتحليل الإيموجي عبر Claude API وتلخيص PDF.' }, tech: ['Kotlin', 'Jetpack Compose', 'Claude API', 'WebSocket'] },
]
export const education: Education[] = [
  { school: 'Esprit', degree: { fr: 'Ingénierie informatique — Systèmes d\'information & mobile', en: 'Engineering Degree in Information Systems & Mobile', ar: 'هندسة المعلوماتية — نظم المعلومات والجوال' }, period: '2023–2026' },
  { school: 'FST', degree: { fr: 'Licence en génie logiciel', en: "Bachelor's Degree in Software Engineering", ar: 'إجازة في هندسة البرمجيات' }, period: '2020–2023' },
]
export const certifications = [{ issuer: 'NVIDIA', title: 'Generative AI with Diffusion Models', year: '2025' }]
