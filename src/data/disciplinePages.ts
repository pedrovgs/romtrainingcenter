import type { LanguageCode } from './translations';

export const disciplineSlugs = ['cross-traing', 'strength-training', 'skills', 'functional-training', 'yoga'] as const;
export type DisciplineSlug = (typeof disciplineSlugs)[number];

type DisciplinePageCopy = {
  name: string;
  title: string;
  description: string;
  intro: string;
  focusTitle: string;
  focus: string;
  formatTitle: string;
  format: string;
  faq: [string, string][];
};

export const disciplinePages: Record<LanguageCode, Record<DisciplineSlug, DisciplinePageCopy>> = {
  es: {
    'cross-traing': {
      name: 'CrossTraing', title: 'CrossTraing en Málaga | R.O.M Training Center',
      description: 'Entrena fuerza, gimnasia y resistencia con CrossTraing en R.O.M Training Center, Málaga. Clases en grupos reducidos y primera clase gratis.',
      intro: 'En R.O.M Training Center combinamos movimientos funcionales, fuerza, gimnasia y resistencia en sesiones guiadas y adaptadas a cada persona.',
      focusTitle: 'Fuerza, técnica y acondicionamiento', focus: 'La programación incluye WOD, sesiones de fuerza y clases de técnica o habilidades. El entrenador adapta ejercicios y progresiones a tu nivel.',
      formatTitle: 'Formato y disponibilidad en R.O.M', format: 'Las clases se realizan en grupos reducidos con supervisión del entrenador. Consulta por WhatsApp los horarios y sesiones disponibles.',
      faq: [['¿Puedo empezar CrossTraing como principiante?', 'Sí. El entrenador adapta los ejercicios a tu nivel y te acompaña durante la clase. La primera clase es gratis.'], ['¿Cómo consulto los horarios?', 'Escríbenos por WhatsApp para confirmar horarios y disponibilidad actuales.']],
    },
    'strength-training': {
      name: 'Strength Training', title: 'Entrenamiento de fuerza en Málaga | R.O.M Training Center',
      description: 'Desarrolla fuerza y técnica en R.O.M Training Center, Málaga, con sesiones guiadas y adaptadas a tu nivel. Primera clase gratis.',
      intro: 'Las sesiones de Strength Training trabajan la fuerza y la técnica con movimientos y cargas ajustados a cada persona.',
      focusTitle: 'Fuerza y progresión', focus: 'El entrenador te ayuda a practicar los movimientos con una progresión adecuada a tu experiencia y objetivos.',
      formatTitle: 'Clases y disponibilidad en R.O.M', format: 'Consulta por WhatsApp las sesiones y horarios de entrenamiento de fuerza disponibles actualmente.',
      faq: [['¿Necesito experiencia para empezar?', 'No. El entrenador adapta los ejercicios a tu nivel y experiencia.'], ['¿Cómo consulto los horarios?', 'Escríbenos para confirmar las sesiones y disponibilidad actuales.']],
    },
    skills: {
      name: 'Skills', title: 'Skills y técnica en Málaga | R.O.M Training Center',
      description: 'Practica técnica y habilidades de entrenamiento en R.O.M Training Center, Málaga, con progresiones guiadas por un entrenador.',
      intro: 'Las sesiones de Skills se centran en practicar movimientos, técnica y progresiones con la guía del entrenador.',
      focusTitle: 'Técnica y habilidades', focus: 'Trabaja movimientos concretos a tu ritmo, con ejercicios y progresiones adaptados a tu nivel.',
      formatTitle: 'Sesiones y disponibilidad', format: 'Pregunta al equipo por las sesiones de Skills y los horarios disponibles actualmente.',
      faq: [['¿Qué se trabaja en Skills?', 'Las sesiones se centran en técnica, movimientos y progresiones. El contenido depende de la programación actual.'], ['¿Cómo consulto la disponibilidad?', 'Escríbenos por WhatsApp para confirmar horarios y plazas.']],
    },
    'functional-training': {
      name: 'Entrenamiento funcional', title: 'Entrenamiento funcional en Málaga | R.O.M Training Center',
      description: 'Entrenamiento funcional en grupos reducidos en R.O.M Training Center, Málaga. Sesiones guiadas y primera clase gratis.',
      intro: 'Entrena con movimientos funcionales y sesiones guiadas en grupos reducidos. El entrenador adapta el trabajo a tu nivel.',
      focusTitle: 'Movimientos para desarrollar tus capacidades', focus: 'Las sesiones pueden combinar calentamiento, fuerza y ejercicios variados, con movimientos y progresiones adaptados a cada persona.',
      formatTitle: 'Clases y disponibilidad', format: 'Consulta por WhatsApp los horarios, el formato de cada sesión y las plazas disponibles.',
      faq: [['¿El entrenamiento funcional es adecuado para principiantes?', 'Sí. Los ejercicios y las progresiones se adaptan a tu experiencia y condición física.'], ['¿Cómo consulto las clases?', 'Contacta con R.O.M por WhatsApp para consultar horarios y disponibilidad.']],
    },
    yoga: {
      name: 'Yoga', title: 'Yoga en Málaga | R.O.M Training Center',
      description: 'Descubre las sesiones de yoga de R.O.M Training Center en Málaga para trabajar movilidad, flexibilidad, equilibrio y control corporal.',
      intro: 'Yoga forma parte de la oferta de entrenamiento integral de R.O.M Training Center. Consulta con el equipo el formato de las sesiones actuales.',
      focusTitle: 'Movilidad y equilibrio', focus: 'Las sesiones de yoga ayudan a practicar movilidad, flexibilidad, equilibrio y control del cuerpo.',
      formatTitle: 'Sesiones y disponibilidad', format: 'Consulta por WhatsApp los horarios de yoga y la disponibilidad actuales.',
      faq: [['¿Hay sesiones de yoga disponibles?', 'Consulta con el centro el horario y la disponibilidad actuales.'], ['¿Cómo puedo probar una clase?', 'Escríbenos para organizar tu primera visita. Tu primera clase es gratis.']],
    },
  },
  en: {
    'cross-traing': {
      name: 'CrossTraing', title: 'CrossTraing in Málaga | R.O.M Training Center',
      description: 'Train strength, gymnastics and endurance with CrossTraing at R.O.M Training Center in Málaga. Small groups; your first class is free.',
      intro: 'At R.O.M Training Center, coached sessions combine functional movements, strength, gymnastics and endurance, adapted to each person.',
      focusTitle: 'Strength, skills and conditioning', focus: 'The programme includes WOD, strength sessions and skills or technique classes. A coach adapts exercises and progressions to your level.',
      formatTitle: 'R.O.M class format and availability', format: 'Classes run in small groups with coach supervision. Message us to confirm current times and availability.',
      faq: [['Can beginners start CrossTraing?', 'Yes. The coach adapts exercises to your level and guides you during class. Your first class is free.'], ['How do I check class times?', 'Message us on WhatsApp to confirm current times and availability.']],
    },
    'strength-training': {
      name: 'Strength Training', title: 'Strength Training in Málaga | R.O.M Training Center',
      description: 'Build strength and technique at R.O.M Training Center in Málaga with coached sessions adapted to your level. Your first class is free.',
      intro: 'Strength Training sessions focus on strength and technique, with movements and loads adapted to each person.',
      focusTitle: 'Strength and progression', focus: 'A coach helps you practise movements with progressions suited to your experience and goals.',
      formatTitle: 'Classes and availability at R.O.M', format: 'Message us to ask about current strength-training sessions and class times.',
      faq: [['Do I need experience to start?', 'No. The coach adapts exercises to your level and experience.'], ['How do I check class times?', 'Contact us to confirm current sessions and availability.']],
    },
    skills: {
      name: 'Skills', title: 'Skills and Technique in Málaga | R.O.M Training Center',
      description: 'Practise training technique and skills at R.O.M Training Center in Málaga with coach-guided progressions.',
      intro: 'Skills sessions focus on practising movements, technique and progressions with guidance from a coach.',
      focusTitle: 'Technique and skills', focus: 'Work on specific movements at your pace with exercises and progressions adapted to your level.',
      formatTitle: 'Sessions and availability', format: 'Ask the team about current Skills sessions and class times.',
      faq: [['What do Skills sessions cover?', 'Sessions focus on technique, movements and progressions. Content depends on the current programme.'], ['How do I check availability?', 'Message us on WhatsApp to confirm class times and places.']],
    },
    'functional-training': {
      name: 'Functional Training', title: 'Functional Training in Málaga | R.O.M Training Center',
      description: 'Small-group functional training at R.O.M Training Center in Málaga. Coached sessions; your first class is free.',
      intro: 'Train with functional movements in coached small-group sessions. The coach adapts the work to your level.',
      focusTitle: 'Movement to build useful fitness', focus: 'Sessions can combine a warm-up, strength work and varied exercises, with movements and progressions adapted to each person.',
      formatTitle: 'Classes and availability', format: 'Message us to ask about class times, session formats and available places.',
      faq: [['Is functional training suitable for beginners?', 'Yes. Exercises and progressions are adapted to your experience and fitness level.'], ['How do I check classes?', 'Contact R.O.M on WhatsApp to check class times and availability.']],
    },
    yoga: {
      name: 'Yoga', title: 'Yoga in Málaga | R.O.M Training Center',
      description: 'Explore yoga sessions at R.O.M Training Center in Málaga to work on mobility, flexibility, balance and body control.',
      intro: 'Yoga is part of the holistic training offer at R.O.M Training Center. Contact the team for the current session format.',
      focusTitle: 'Mobility and balance', focus: 'Yoga sessions help you practise mobility, flexibility, balance and body control.',
      formatTitle: 'Sessions and availability', format: 'Message us on WhatsApp to ask about current yoga class times and availability.',
      faq: [['Are yoga sessions available?', 'Contact the center for the current schedule and availability.'], ['How can I try a class?', 'Message us to arrange your first visit. Your first class is free.']],
    },
  },
  de: {
    'cross-traing': {
      name: 'CrossTraing', title: 'CrossTraing in Málaga | R.O.M Training Center',
      description: 'Trainiere Kraft, Gymnastik und Ausdauer mit CrossTraing im R.O.M Training Center in Málaga. Kleingruppen; erste Stunde gratis.',
      intro: 'Bei R.O.M Training Center verbinden betreute Einheiten funktionelle Bewegungen, Kraft, Gymnastik und Ausdauer – angepasst an jede Person.',
      focusTitle: 'Kraft, Technik und Kondition', focus: 'Das Programm umfasst WOD, Krafteinheiten sowie Technik- und Skill-Kurse. Ein Coach passt Übungen und Progressionen an dein Niveau an.',
      formatTitle: 'Kursformat und Verfügbarkeit bei R.O.M', format: 'Die Kurse finden in kleinen Gruppen und mit Betreuung statt. Kontaktiere uns für aktuelle Zeiten und freie Plätze.',
      faq: [['Können Anfänger mit CrossTraing anfangen?', 'Ja. Der Coach passt die Übungen an dein Niveau an und begleitet dich. Deine erste Stunde ist kostenlos.'], ['Wie erfahre ich die Kurszeiten?', 'Schreib uns per WhatsApp, um aktuelle Zeiten und Verfügbarkeit zu bestätigen.']],
    },
    'strength-training': {
      name: 'Krafttraining', title: 'Krafttraining in Málaga | R.O.M Training Center',
      description: 'Entwickle Kraft und Technik im R.O.M Training Center in Málaga mit betreuten Einheiten passend zu deinem Niveau. Erste Stunde gratis.',
      intro: 'Krafteinheiten konzentrieren sich auf Kraft und Technik. Bewegungen und Gewichte werden an die Person angepasst.',
      focusTitle: 'Kraft und Fortschritt', focus: 'Ein Coach unterstützt dich mit passenden Progressionen für deine Erfahrung und Ziele.',
      formatTitle: 'Kurse und Verfügbarkeit bei R.O.M', format: 'Kontaktiere uns zu aktuellen Krafteinheiten und Kurszeiten.',
      faq: [['Brauche ich Erfahrung für den Einstieg?', 'Nein. Der Coach passt Übungen an dein Niveau und deine Erfahrung an.'], ['Wie erfahre ich die Kurszeiten?', 'Kontaktiere uns, um aktuelle Einheiten und Verfügbarkeit zu bestätigen.']],
    },
    skills: {
      name: 'Skills', title: 'Skills und Technik in Málaga | R.O.M Training Center',
      description: 'Übe Trainingstechnik und Skills im R.O.M Training Center in Málaga mit Progressionen unter Anleitung eines Coaches.',
      intro: 'Skills-Einheiten konzentrieren sich auf Bewegungen, Technik und Progressionen mit Unterstützung des Coaches.',
      focusTitle: 'Technik und Skills', focus: 'Übe bestimmte Bewegungen in deinem Tempo mit Übungen passend zu deinem Niveau.',
      formatTitle: 'Einheiten und Verfügbarkeit', format: 'Frage das Team nach aktuellen Skills-Einheiten und Kurszeiten.',
      faq: [['Was beinhaltet Skills?', 'Die Einheiten konzentrieren sich auf Technik, Bewegungen und Progressionen. Die Inhalte hängen vom aktuellen Programm ab.'], ['Wie prüfe ich die Verfügbarkeit?', 'Schreib uns per WhatsApp, um Kurszeiten und freie Plätze zu bestätigen.']],
    },
    'functional-training': {
      name: 'Funktionelles Training', title: 'Funktionelles Training in Málaga | R.O.M Training Center',
      description: 'Funktionelles Kleingruppentraining im R.O.M Training Center in Málaga. Betreute Einheiten; erste Stunde gratis.',
      intro: 'Trainiere mit funktionellen Bewegungen in betreuten Kleingruppen. Der Coach passt das Training an dein Niveau an.',
      focusTitle: 'Bewegungen für alltagstaugliche Fitness', focus: 'Einheiten können Aufwärmen, Krafttraining und abwechslungsreiche Übungen verbinden. Bewegungen und Progressionen werden angepasst.',
      formatTitle: 'Kurse und Verfügbarkeit', format: 'Frage per WhatsApp nach Kurszeiten, Format und verfügbaren Plätzen.',
      faq: [['Ist funktionelles Training für Anfänger geeignet?', 'Ja. Übungen und Progressionen werden an deine Erfahrung und körperliche Verfassung angepasst.'], ['Wie erfahre ich die Kurszeiten?', 'Kontaktiere R.O.M per WhatsApp, um Zeiten und Verfügbarkeit zu prüfen.']],
    },
    yoga: {
      name: 'Yoga', title: 'Yoga in Málaga | R.O.M Training Center',
      description: 'Entdecke Yoga im R.O.M Training Center in Málaga für Beweglichkeit, Flexibilität, Gleichgewicht und Körperkontrolle.',
      intro: 'Yoga gehört zum ganzheitlichen Trainingsangebot von R.O.M Training Center. Das Team informiert über das aktuelle Kursformat.',
      focusTitle: 'Beweglichkeit und Gleichgewicht', focus: 'Yoga-Einheiten fördern Beweglichkeit, Flexibilität, Gleichgewicht und Körperkontrolle.',
      formatTitle: 'Einheiten und Verfügbarkeit', format: 'Frage per WhatsApp nach aktuellen Yoga-Kurszeiten und freien Plätzen.',
      faq: [['Gibt es Yoga-Einheiten?', 'Kontaktiere das Studio für den aktuellen Kursplan und die Verfügbarkeit.'], ['Wie kann ich eine Stunde ausprobieren?', 'Schreib uns, um deinen ersten Besuch zu vereinbaren. Deine erste Stunde ist kostenlos.']],
    },
  },
  it: {
    'cross-traing': {
      name: 'CrossTraing', title: 'CrossTraing a Málaga | R.O.M Training Center',
      description: 'Allenati su forza, ginnastica e resistenza con CrossTraing da R.O.M Training Center a Málaga. Piccoli gruppi; prima lezione gratis.',
      intro: 'Da R.O.M Training Center le lezioni guidate combinano movimenti funzionali, forza, ginnastica e resistenza, adattati a ogni persona.',
      focusTitle: 'Forza, tecnica e condizionamento', focus: 'Il programma comprende WOD, sessioni di forza e lezioni di tecnica o abilità. Il coach adatta esercizi e progressioni al tuo livello.',
      formatTitle: 'Formato e disponibilità da R.O.M', format: 'Le lezioni si svolgono in piccoli gruppi con la supervisione del coach. Scrivici per confermare orari e disponibilità.',
      faq: [['Posso iniziare CrossTraing da principiante?', 'Sì. Il coach adatta gli esercizi al tuo livello e ti segue durante la lezione. La prima lezione è gratis.'], ['Come consulto gli orari?', 'Scrivici su WhatsApp per confermare gli orari e la disponibilità attuali.']],
    },
    'strength-training': {
      name: 'Allenamento della forza', title: 'Allenamento della forza a Málaga | R.O.M Training Center',
      description: 'Sviluppa forza e tecnica da R.O.M Training Center a Málaga con sessioni guidate adatte al tuo livello. Prima lezione gratis.',
      intro: 'Le sessioni di forza si concentrano su tecnica e sviluppo della forza, con movimenti e carichi adattati a ogni persona.',
      focusTitle: 'Forza e progressione', focus: 'Il coach ti aiuta a praticare i movimenti con progressioni adatte alla tua esperienza e ai tuoi obiettivi.',
      formatTitle: 'Lezioni e disponibilità da R.O.M', format: 'Scrivici per informazioni sulle sessioni di forza e gli orari attuali.',
      faq: [['Serve esperienza per iniziare?', 'No. Il coach adatta gli esercizi al tuo livello e alla tua esperienza.'], ['Come consulto gli orari?', 'Contattaci per confermare sessioni e disponibilità attuali.']],
    },
    skills: {
      name: 'Skills', title: 'Skills e tecnica a Málaga | R.O.M Training Center',
      description: 'Pratica tecnica e skills di allenamento da R.O.M Training Center a Málaga con progressioni guidate dal coach.',
      intro: 'Le sessioni Skills si concentrano su movimenti, tecnica e progressioni con la guida del coach.',
      focusTitle: 'Tecnica e abilità', focus: 'Lavora su movimenti specifici al tuo ritmo con esercizi e progressioni adatti al tuo livello.',
      formatTitle: 'Sessioni e disponibilità', format: 'Chiedi al team informazioni sulle sessioni Skills e gli orari attuali.',
      faq: [['Cosa si fa nelle sessioni Skills?', 'Le sessioni si concentrano su tecnica, movimenti e progressioni. I contenuti dipendono dal programma attuale.'], ['Come verifico la disponibilità?', 'Scrivici su WhatsApp per confermare orari e posti disponibili.']],
    },
    'functional-training': {
      name: 'Allenamento funzionale', title: 'Allenamento funzionale a Málaga | R.O.M Training Center',
      description: 'Allenamento funzionale in piccoli gruppi da R.O.M Training Center a Málaga. Sessioni guidate e prima lezione gratis.',
      intro: 'Allenati con movimenti funzionali e lezioni guidate in piccoli gruppi. Il coach adatta il lavoro al tuo livello.',
      focusTitle: 'Movimenti per sviluppare capacità utili', focus: 'Le sessioni possono combinare riscaldamento, forza ed esercizi vari, con movimenti e progressioni adattati a ogni persona.',
      formatTitle: 'Lezioni e disponibilità', format: 'Scrivici per chiedere orari, formato delle sessioni e posti disponibili.',
      faq: [['L’allenamento funzionale è adatto ai principianti?', 'Sì. Esercizi e progressioni si adattano alla tua esperienza e condizione fisica.'], ['Come consulto le lezioni?', 'Contatta R.O.M su WhatsApp per verificare orari e disponibilità.']],
    },
    yoga: {
      name: 'Yoga', title: 'Yoga a Málaga | R.O.M Training Center',
      description: 'Scopri le sessioni di yoga da R.O.M Training Center a Málaga per lavorare su mobilità, flessibilità, equilibrio e controllo del corpo.',
      intro: 'Lo yoga fa parte dell’offerta di allenamento completa di R.O.M Training Center. Chiedi al team il formato attuale delle sessioni.',
      focusTitle: 'Mobilità ed equilibrio', focus: 'Le sessioni di yoga aiutano a praticare mobilità, flessibilità, equilibrio e controllo del corpo.',
      formatTitle: 'Sessioni e disponibilità', format: 'Scrivici su WhatsApp per conoscere gli orari e la disponibilità attuali delle lezioni di yoga.',
      faq: [['Ci sono sessioni di yoga?', 'Contatta il centro per conoscere il programma e la disponibilità attuali.'], ['Come posso provare una lezione?', 'Scrivici per organizzare la prima visita. La prima lezione è gratis.']],
    },
  },
  fr: {
    'cross-traing': {
      name: 'CrossTraing', title: 'CrossTraing à Málaga | R.O.M Training Center',
      description: 'Travaillez force, gymnastique et endurance avec le CrossTraing chez R.O.M Training Center à Málaga. Petits groupes ; premier cours gratuit.',
      intro: 'Chez R.O.M Training Center, les cours encadrés associent mouvements fonctionnels, force, gymnastique et endurance, adaptés à chacun.',
      focusTitle: 'Force, technique et conditionnement', focus: 'Le programme comprend des WOD, des séances de force et des cours de technique ou de skills. Le coach adapte les exercices à votre niveau.',
      formatTitle: 'Format et disponibilités chez R.O.M', format: 'Les cours se déroulent en petits groupes sous la supervision d’un coach. Contactez-nous pour confirmer horaires et disponibilités.',
      faq: [['Peut-on commencer le CrossTraing quand on débute ?', 'Oui. Le coach adapte les exercices à votre niveau et vous accompagne. Votre premier cours est gratuit.'], ['Comment consulter les horaires ?', 'Écrivez-nous sur WhatsApp pour confirmer les horaires et disponibilités actuels.']],
    },
    'strength-training': {
      name: 'Renforcement musculaire', title: 'Renforcement musculaire à Málaga | R.O.M Training Center',
      description: 'Développez force et technique chez R.O.M Training Center à Málaga avec des séances encadrées adaptées à votre niveau. Premier cours gratuit.',
      intro: 'Les séances de renforcement musculaire travaillent la force et la technique, avec des mouvements et charges adaptés à chacun.',
      focusTitle: 'Force et progression', focus: 'Un coach vous accompagne avec des progressions adaptées à votre expérience et à vos objectifs.',
      formatTitle: 'Cours et disponibilités chez R.O.M', format: 'Contactez-nous pour connaître les séances et horaires de renforcement actuels.',
      faq: [['Faut-il de l’expérience pour commencer ?', 'Non. Le coach adapte les exercices à votre niveau et votre expérience.'], ['Comment consulter les horaires ?', 'Contactez-nous pour confirmer les séances et disponibilités actuelles.']],
    },
    skills: {
      name: 'Skills', title: 'Skills et technique à Málaga | R.O.M Training Center',
      description: 'Pratiquez technique et skills chez R.O.M Training Center à Málaga avec des progressions guidées par un coach.',
      intro: 'Les séances de Skills se concentrent sur les mouvements, la technique et les progressions avec l’accompagnement du coach.',
      focusTitle: 'Technique et skills', focus: 'Travaillez des mouvements précis à votre rythme avec des exercices adaptés à votre niveau.',
      formatTitle: 'Séances et disponibilités', format: 'Demandez à l’équipe les séances Skills et horaires actuellement proposés.',
      faq: [['Que travaille-t-on pendant Skills ?', 'Les séances portent sur la technique, les mouvements et les progressions. Le contenu dépend du programme actuel.'], ['Comment vérifier les disponibilités ?', 'Écrivez-nous sur WhatsApp pour confirmer les horaires et les places.']],
    },
    'functional-training': {
      name: 'Entraînement fonctionnel', title: 'Entraînement fonctionnel à Málaga | R.O.M Training Center',
      description: 'Cours d’entraînement fonctionnel en petits groupes chez R.O.M Training Center à Málaga. Séances encadrées ; premier cours gratuit.',
      intro: 'Entraînez-vous avec des mouvements fonctionnels en petits groupes. Le coach adapte la séance à votre niveau.',
      focusTitle: 'Des mouvements pour développer vos capacités', focus: 'Les séances peuvent associer échauffement, force et exercices variés, avec des mouvements adaptés à chacun.',
      formatTitle: 'Cours et disponibilités', format: 'Contactez-nous pour connaître les horaires, le format et les places disponibles.',
      faq: [['L’entraînement fonctionnel convient-il aux débutants ?', 'Oui. Les exercices et progressions sont adaptés à votre expérience et condition physique.'], ['Comment consulter les cours ?', 'Contactez R.O.M sur WhatsApp pour vérifier horaires et disponibilités.']],
    },
    yoga: {
      name: 'Yoga', title: 'Yoga à Málaga | R.O.M Training Center',
      description: 'Découvrez les séances de yoga chez R.O.M Training Center à Málaga pour travailler mobilité, souplesse, équilibre et maîtrise du corps.',
      intro: 'Le yoga fait partie de l’offre d’entraînement complète de R.O.M Training Center. Contactez l’équipe pour connaître le format actuel.',
      focusTitle: 'Mobilité et équilibre', focus: 'Les séances de yoga vous aident à travailler mobilité, souplesse, équilibre et maîtrise du corps.',
      formatTitle: 'Séances et disponibilités', format: 'Écrivez-nous sur WhatsApp pour connaître les horaires et disponibilités des cours de yoga.',
      faq: [['Y a-t-il des cours de yoga ?', 'Contactez le centre pour connaître le programme et les disponibilités actuels.'], ['Comment essayer un cours ?', 'Écrivez-nous pour organiser votre première visite. Votre premier cours est gratuit.']],
    },
  },
  nl: {
    'cross-traing': {
      name: 'CrossTraing', title: 'CrossTraing in Málaga | R.O.M Training Center',
      description: 'Train kracht, gymnastiek en uithoudingsvermogen met CrossTraing bij R.O.M Training Center in Málaga. Kleine groepen; je eerste les is gratis.',
      intro: 'Bij R.O.M Training Center combineren begeleide lessen functionele bewegingen, kracht, gymnastiek en conditie, aangepast aan iedereen.',
      focusTitle: 'Kracht, skills en conditie', focus: 'Het programma omvat WOD, krachttraining en lessen in skills of techniek. De coach past oefeningen en progressies aan jouw niveau aan.',
      formatTitle: 'Lessen en beschikbaarheid bij R.O.M', format: 'De lessen zijn in kleine groepen met begeleiding van een coach. Neem contact op voor actuele tijden en beschikbaarheid.',
      faq: [['Kan ik als beginner met CrossTraing starten?', 'Ja. De coach past de oefeningen aan jouw niveau aan en begeleidt je tijdens de les. Je eerste les is gratis.'], ['Hoe vraag ik de lestijden op?', 'Stuur ons een WhatsApp om de actuele lestijden en beschikbaarheid te controleren.']],
    },
    'strength-training': {
      name: 'Krachttraining', title: 'Krachttraining in Málaga | R.O.M Training Center',
      description: 'Bouw kracht en techniek op bij R.O.M Training Center in Málaga met begeleide lessen op jouw niveau. Je eerste les is gratis.',
      intro: 'Krachttraining richt zich op kracht en techniek, met bewegingen en gewichten aangepast aan iedere sporter.',
      focusTitle: 'Kracht en progressie', focus: 'Een coach begeleidt je met progressies die passen bij jouw ervaring en doelen.',
      formatTitle: 'Lessen en beschikbaarheid bij R.O.M', format: 'Vraag ons naar de actuele krachtlessen en lestijden.',
      faq: [['Heb ik ervaring nodig om te beginnen?', 'Nee. De coach past oefeningen aan jouw niveau en ervaring aan.'], ['Hoe vraag ik de lestijden op?', 'Neem contact met ons op om actuele lessen en beschikbaarheid te bevestigen.']],
    },
    skills: {
      name: 'Skills', title: 'Skills en techniek in Málaga | R.O.M Training Center',
      description: 'Oefen trainingstechniek en skills bij R.O.M Training Center in Málaga met progressies onder begeleiding van een coach.',
      intro: 'Skills-lessen richten zich op het oefenen van bewegingen, techniek en progressies met hulp van een coach.',
      focusTitle: 'Techniek en skills', focus: 'Werk in je eigen tempo aan specifieke bewegingen met oefeningen en progressies op jouw niveau.',
      formatTitle: 'Lessen en beschikbaarheid', format: 'Vraag het team naar actuele Skills-lessen en lestijden.',
      faq: [['Wat doe je bij Skills?', 'De lessen richten zich op techniek, bewegingen en progressies. De inhoud hangt af van het actuele programma.'], ['Hoe controleer ik de beschikbaarheid?', 'Stuur ons een WhatsApp om tijden en beschikbare plekken te bevestigen.']],
    },
    'functional-training': {
      name: 'Functionele training', title: 'Functionele training in Málaga | R.O.M Training Center',
      description: 'Functionele training in kleine groepen bij R.O.M Training Center in Málaga. Begeleide lessen; eerste les gratis.',
      intro: 'Train met functionele bewegingen in begeleide kleine groepen. De coach past de training aan jouw niveau aan.',
      focusTitle: 'Beweging voor praktische fitheid', focus: 'Lessen kunnen een warming-up, krachttraining en gevarieerde oefeningen combineren, aangepast aan de sporter.',
      formatTitle: 'Lessen en beschikbaarheid', format: 'Vraag ons naar lestijden, lesvormen en beschikbare plekken.',
      faq: [['Is functionele training geschikt voor beginners?', 'Ja. Oefeningen en progressies worden aangepast aan je ervaring en conditie.'], ['Hoe vraag ik lessen op?', 'Neem contact op met R.O.M via WhatsApp voor tijden en beschikbaarheid.']],
    },
    yoga: {
      name: 'Yoga', title: 'Yoga in Málaga | R.O.M Training Center',
      description: 'Ontdek yoga bij R.O.M Training Center in Málaga voor mobiliteit, flexibiliteit, balans en lichaamscontrole.',
      intro: 'Yoga hoort bij het complete trainingsaanbod van R.O.M Training Center. Vraag het team naar de actuele lesvorm.',
      focusTitle: 'Mobiliteit en balans', focus: 'Yogalessen helpen je mobiliteit, flexibiliteit, balans en lichaamscontrole te oefenen.',
      formatTitle: 'Lessen en beschikbaarheid', format: 'Stuur ons een WhatsApp voor actuele yogalestijden en beschikbaarheid.',
      faq: [['Zijn er yogalessen?', 'Neem contact op met de gym voor het actuele rooster en de beschikbaarheid.'], ['Hoe kan ik een les proberen?', 'Stuur ons een bericht om je eerste bezoek te regelen. Je eerste les is gratis.']],
    },
  },
};
