import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
export type Lang = 'fr' | 'en' | 'ar'
export type L = Record<Lang, string>
export const langs: Lang[] = ['fr', 'en', 'ar']
const ui = {
  about:{fr:'À propos',en:'About',ar:'نبذة'}, projects:{fr:'Projets',en:'Projects',ar:'المشاريع'},
  career:{fr:'Parcours',en:'Career',ar:'المسار المهني'}, contact:{fr:'Contact',en:'Contact',ar:'تواصل'},
  talk:{fr:'Parlons-en',en:"Let's talk",ar:'لنتحدث'}, badge:{fr:'Développeur logiciel & mobile',en:'Software & Mobile Developer',ar:'مطوّر برمجيات وتطبيقات الجوال'},
  hi:{fr:'Bonjour, je suis',en:"Hi, I'm",ar:'مرحباً، أنا'},
  intro:{fr:"Ingénieur logiciel spécialisé dans le développement mobile et les technologies full-stack modernes. J'aime concevoir des applications propres, évolutives et centrées utilisateur avec Kotlin, Flutter, React, NestJS et des architectures modernes.",
    en:"I'm a Software Engineer specialized in mobile application development and modern full-stack technologies. I enjoy building clean, scalable and user-focused applications using Kotlin, Flutter, React, NestJS and modern software architectures.",
    ar:'مهندس برمجيات متخصص في تطوير تطبيقات الجوال وتقنيات full-stack الحديثة. أحب بناء تطبيقات نظيفة وقابلة للتوسع وتركّز على المستخدم باستخدام Kotlin وFlutter وReact وNestJS وهندسات برمجية حديثة.'},
  viewProjects:{fr:'Voir mes projets',en:'View my projects',ar:'شاهد مشاريعي'}, contactMe:{fr:'Me contacter',en:'Contact me',ar:'تواصل معي'},
  scroll:{fr:'Défiler pour explorer',en:'Scroll to explore',ar:'مرّر للاستكشاف'},
  aboutTitle:{fr:'À propos de moi',en:'About Me',ar:'نبذة عني'},
  about1:{fr:"Je suis un ingénieur logiciel passionné par le développement mobile et full-stack. J'aime transformer des idées en produits numériques utiles, évolutifs et intuitifs.",en:"I'm a software engineer passionate about mobile and full-stack development. I like transforming ideas into useful, scalable and intuitive digital products.",ar:'أنا مهندس برمجيات شغوف بتطوير الجوال والـ full-stack. أحب تحويل الأفكار إلى منتجات رقمية مفيدة وقابلة للتوسع وسهلة الاستخدام.'},
  about2:{fr:"Mon expertise principale : le mobile avec Kotlin, Jetpack Compose et Flutter, associé à des backends NestJS et Spring Boot. J'explore aussi les applications basées sur l'IA.",en:'My main expertise is mobile development with Kotlin, Jetpack Compose and Flutter, combined with backend technologies such as NestJS and Spring Boot. I also enjoy exploring AI-powered applications.',ar:'خبرتي الأساسية في تطوير الجوال باستخدام Kotlin وJetpack Compose وFlutter مع تقنيات الخلفية مثل NestJS وSpring Boot. كما أستمتع باستكشاف التطبيقات المدعومة بالذكاء الاصطناعي.'},
  c1:{fr:'Développement mobile',en:'Mobile Development',ar:'تطوير الجوال'}, c1d:{fr:'Android, iOS et cross-platform.',en:'Android, iOS and cross-platform.',ar:'أندرويد وiOS ومتعدد المنصات.'},
  c2:{fr:'Développement full-stack',en:'Full-Stack Development',ar:'تطوير Full-Stack'}, c2d:{fr:'APIs REST, bases de données, web.',en:'REST APIs, databases, web.',ar:'واجهات REST وقواعد بيانات وويب.'},
  c3:{fr:'Intégration IA',en:'AI Integration',ar:'دمج الذكاء الاصطناعي'}, c3d:{fr:"Claude API, reconnaissance vocale, OCR.",en:'Claude API, speech recognition, OCR.',ar:'Claude API والتعرف على الصوت وOCR.'},
  c4:{fr:'Architecture logicielle',en:'Software Architecture',ar:'هندسة البرمجيات'}, c4d:{fr:'MVVM, microservices, code maintenable.',en:'MVVM, microservices, maintainable code.',ar:'MVVM وخدمات مصغّرة وكود قابل للصيانة.'},
  stack:{fr:'Stack technique',en:'Tech Stack',ar:'التقنيات'},
  featured:{fr:'Projets à la une',en:'Featured Projects',ar:'أبرز المشاريع'},
  featuredSub:{fr:'Quelques applications et produits numériques que j\'ai conçus et développés.',en:"Some of the applications and digital products I've designed and developed.",ar:'بعض التطبيقات والمنتجات الرقمية التي صممتها وطورتها.'},
  view:{fr:'Voir le projet',en:'View project',ar:'عرض المشروع'}, back:{fr:'Retour',en:'Back',ar:'رجوع'}, next:{fr:'Projet suivant',en:'Next project',ar:'المشروع التالي'},
  highlights:{fr:'Points clés',en:'Highlights',ar:'أبرز النقاط'}, techs:{fr:'Technologies',en:'Technologies',ar:'التقنيات'},
  myCareer:{fr:'Mon parcours professionnel',en:'My Career',ar:'مساري المهني'}, academic:{fr:'Parcours académique',en:'Academic Journey',ar:'المسار الأكاديمي'},
  cert:{fr:'Certification',en:'Certification',ar:'شهادة'},
  pfe:{fr:'PFE',en:'PFE',ar:'مشروع التخرج'}, internship:{fr:'Stage',en:'Internship',ar:'تدريب'}, freelance:{fr:'Freelance',en:'Freelance',ar:'عمل حر'}, job:{fr:'Expérience',en:'Experience',ar:'خبرة'},
  letsBuild:{fr:'Construisons quelque chose ensemble.',en:"Let's build something together.",ar:'لنبنِ شيئاً معاً.'},
  letsSub:{fr:'Un projet, une opportunité ou une idée ? N\'hésitez pas à me écrire.',en:'Have a project, opportunity or idea? Feel free to reach out.',ar:'لديك مشروع أو فرصة أو فكرة؟ لا تتردد في التواصل.'},
  name:{fr:'Nom',en:'Name',ar:'الاسم'}, email:{fr:'E-mail',en:'Email',ar:'البريد الإلكتروني'}, subject:{fr:'Sujet',en:'Subject',ar:'الموضوع'}, message:{fr:'Message',en:'Message',ar:'الرسالة'},
  send:{fr:'Envoyer le message',en:'Send Message',ar:'إرسال الرسالة'}, sending:{fr:'Envoi…',en:'Sending…',ar:'جارٍ الإرسال…'},
  ok:{fr:'Message envoyé, merci !',en:'Message sent, thank you!',ar:'تم الإرسال، شكراً!'}, err:{fr:"Échec de l'envoi. Réessayez.",en:'Sending failed. Please retry.',ar:'فشل الإرسال. حاول مجدداً.'},
  vReq:{fr:'Champ requis',en:'Required field',ar:'حقل مطلوب'}, vMail:{fr:'E-mail invalide',en:'Invalid email',ar:'بريد غير صالح'}, vLen:{fr:'Message trop court (10 car. min.)',en:'Message too short (min 10 chars)',ar:'الرسالة قصيرة جداً (10 أحرف على الأقل)'},
  rights:{fr:'© 2026 Khaloui Yesser. Tous droits réservés.',en:'© 2026 Khaloui Yesser. All rights reserved.',ar:'© 2026 Khaloui Yesser. جميع الحقوق محفوظة.'},
  notFound:{fr:'Projet introuvable',en:'Project not found',ar:'المشروع غير موجود'},
} satisfies Record<string, L>
export type Key = keyof typeof ui
interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; l: (x: L) => string }
const C = createContext<Ctx>(null as unknown as Ctx)
export const useI18n = () => useContext(C)
export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'fr')
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem('lang', lang) }, [lang])
  return <C.Provider value={{ lang, setLang, t: k => ui[k][lang], l: x => x[lang] }}>{children}</C.Provider>
}
