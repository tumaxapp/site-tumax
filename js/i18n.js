(function () {
  var STORAGE_KEY = "tumax-lang";
  var SUPPORTED = { es: true, en: true, pt: true };
  var APP_STORE_ID = "6782212658";
  var APPLE = {
    es: "https://apps.apple.com/es/app/id" + APP_STORE_ID,
    en: "https://apps.apple.com/app/id" + APP_STORE_ID,
    pt: "https://apps.apple.com/br/app/id" + APP_STORE_ID
  };
  var PLAY = "https://play.google.com/store/apps/details?id=com.tumaxapp.tumax";
  var PLAY_HL = { es: "es", en: "en", pt: "pt-BR" };
  var TIKTOK = {
    es: "https://www.tiktok.com/@tumax?lang=es",
    en: "https://www.tiktok.com/@tumax?lang=en",
    pt: "https://www.tiktok.com/@tumax?lang=pt-BR"
  };
  var BADGES = {
    apple: {
      es: "images/badges/apple-es.svg",
      en: "images/badges/apple-en.svg",
      pt: "images/badges/apple-pt.svg"
    },
    play: {
      es: "images/badges/play-es.png",
      en: "images/badges/play-en.png",
      pt: "images/badges/play-pt.png"
    }
  };

  var strings = {
    es: {
      "meta.home": "TuMax — Maximiza tu potencial",
      "meta.terms": "Términos de Uso - TuMax",
      "meta.privacy": "Política de Privacidad - TuMax",
      "meta.description": "TuMax analiza tu rostro, cuerpo y estilo, y te da una rutina de mejora personalizada con un coach de IA.",
      "nav.terms": "Términos",
      "nav.privacy": "Privacidad",
      "nav.contact": "Contacto",
      "nav.open": "Abrir menú",
      "nav.close": "Cerrar menú",
      "lang.label": "Idioma",
      "hero.eyebrow": "MAXIMIZA TU POTENCIAL",
      "hero.title": "Descubre tu puntuación y empieza a mejorar",
      "hero.lede": "Sube unos selfies y TuMax analiza tu rostro, cuerpo y estilo. Recibe tus puntuaciones, una rutina personalizada y un coach de IA que responde tus dudas.",
      "store.app": "Consíguelo en el App Store",
      "store.play": "Consíguelo en Google Play",
      "phone.label": "Pantallas de TuMax",
      "phone.role": "carrusel",
      "screen.ratings.kicker": "SUBE DE NIVEL",
      "screen.ratings.title": "Obtén tus puntuaciones",
      "score.overall": "General",
      "score.potential": "Potencial",
      "score.jawline": "Mandíbula",
      "score.masculinity": "Masculinidad",
      "score.skin": "Calidad de piel",
      "score.cheekbones": "Pómulos",
      "screen.coach.kicker": "TU COACH",
      "screen.coach.title": "Tu coach de mejora",
      "screen.coach.m1": "¡Hola! Soy tu coach personal de looksmaxxing. ¿Qué quieres aprender?",
      "screen.coach.m2": "¿Cómo puedo ser más atractivo?",
      "screen.coach.m3": "Ser más atractivo implica varios pasos. Puedes empezar mejorando tu piel, mandíbula y hábitos diarios.",
      "screen.routine.kicker": "DIARIO",
      "screen.routine.title": "Tu rutina de mejora",
      "routine.p1": "PRIMERA PRIORIDAD",
      "routine.p2": "SEGUNDA PRIORIDAD",
      "routine.p3": "HAZ ESTO TERCERO",
      "routine.p4": "HAZ ESTO CUARTO",
      "routine.i1": "Reduce tu porcentaje de grasa corporal",
      "routine.i2": "Crecer una barba más poblada",
      "routine.i3": "Salud de labios",
      "routine.i4": "Estilizado de rostro corazón",
      "screen.select.kicker": "ESCANEAR",
      "screen.select.title": "Selecciona tu escaneo",
      "scan.basic": "Análisis Facial",
      "scan.attractive": "¿Quién es el más atractivo?",
      "scan.colorStyle": "Análisis de color y estilo",
      "scan.ten": "Tú como un 10/10",
      "modes.title": "Elige tu escaneo",
      "modes.sub": "Cuatro análisis reales de la app. Empieza por tu rostro y ve más allá.",
      "mode.basicBody": "Puntuaciones de tu rostro: mandíbula, piel, pómulos, potencial y más.",
      "mode.attractiveBody": "Sube una foto de grupo y descubre cómo se ubica cada uno.",
      "mode.colorStyleBody": "Los colores, cortes y estilos que mejor te quedan.",
      "mode.tenBody": "Mira tu mejor versión y lo que te falta para llegar.",
      "features.title": "Aprende más sobre ti",
      "features.sub": "Rutinas personalizadas según tus resultados de escaneo.",
      "feature.skin": "Consigue piel más clara",
      "feature.skinBody": "Rutinas de skincare adaptadas a tu análisis facial.",
      "feature.jaw": "Define tu mandíbula",
      "feature.jawBody": "Ejercicios y consejos de grooming para rasgos más marcados.",
      "feature.routine": "Construye tu rutina diaria",
      "feature.routineBody": "Registra hábitos en tu diario y mantén la constancia.",
      "pricing.title": "Precios de TuMax Pro",
      "pricing.sub": "Desbloquea todos tus resultados, el coach y tus rutinas completas.",
      "pricing.weekly": "Semanal",
      "pricing.annual": "Anual",
      "pricing.perWeek": "/ semana",
      "pricing.perYear": "/ año",
      "pricing.best": "Mejor valor",
      "pricing.note": "Precios en dólares estadounidenses. El precio en tu moneda se muestra en el App Store o Google Play antes de pagar. Cancela cuando quieras desde los ajustes de tu tienda.",
      "faq.title": "Preguntas frecuentes",
      "faq.sub": "Lo esencial para empezar a usarla con confianza.",
      "faq.q1": "¿Cómo funciona el escaneo?",
      "faq.a1": "Sube selfies de frente y de perfil siguiendo las instrucciones de la app. TuMax analiza tus rasgos y te muestra tus puntuaciones y una rutina ordenada por prioridad.",
      "faq.q2": "¿Qué incluye mi rutina?",
      "faq.a2": "Pasos ordenados por prioridad según tus resultados: piel, mandíbula, cabello y barba, grasa corporal, músculo y estilo. Los registras en tu diario para ver tu progreso.",
      "faq.q3": "¿Qué puedo preguntarle al coach?",
      "faq.a3": "Lo que quieras sobre looksmaxxing, fitness, skincare, mandíbula y hábitos. También puedes adjuntar una imagen a tu pregunta.",
      "faq.q4": "¿Es gratis?",
      "faq.a4": "Puedes descargar la app y empezar gratis. Para ver todos tus resultados, el coach y las rutinas completas puedes suscribirte a TuMax Pro o hacer una recarga única desde la app.",
      "faq.q5": "¿Qué pasa con mis fotos y mi privacidad?",
      "faq.a5": "Tus fotos se usan para analizar tu escaneo. Puedes eliminar tu cuenta y tus datos desde Ajustes en la app. Si tienes dudas, escríbenos a <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a> o revisa la <a href=\"politica-de-privacidad.html\">política de privacidad</a>.",
      "cta.title": "Empieza a maximizar tu potencial hoy",
      "cta.sub": "Descarga TuMax en iOS o Android y haz tu primer escaneo.",
      "footer.privacy": "Privacidad",
      "footer.terms": "Términos",
      "footer.contact": "Contacto",
      "footer.copy": "Propiedad y operado por GGGAM Enterprises LLC",
      "meta.delete": "Eliminar Cuenta - TuMax",
      "footer.delete": "Eliminar cuenta",
      "delete.h1": "Eliminar Cuenta y Datos",
      "delete.updated": "Última actualización: 8 de diciembre de 2026",
      "delete.intro": "Esta página explica cómo eliminar tu cuenta de TuMax (app de GGGAM Enterprises LLC) y qué datos se eliminan.",
      "delete.h2app": "Opción 1: Eliminar desde la app (inmediato)",
      "delete.app1": "Abre la app TuMax e inicia sesión.",
      "delete.app2": "Ve a <strong>Ajustes</strong>.",
      "delete.app3": "Toca <strong>Cancelar Cuenta</strong> y confirma la eliminación.",
      "delete.h2mail": "Opción 2: Solicitar por correo electrónico",
      "delete.mail1": "<strong>Envía un correo electrónico</strong> a <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a> con el asunto \"Solicitud de Eliminación de Cuenta\"",
      "delete.mail2": "<strong>Incluye</strong> la dirección de correo electrónico asociada a tu cuenta y una confirmación de que deseas eliminarla permanentemente",
      "delete.mail3": "<strong>Espera nuestra confirmación</strong>: procesaremos tu solicitud dentro de 30 días",
      "delete.h2removed": "Datos que se Eliminarán",
      "delete.liAccount": "Los datos de tu cuenta en nuestros servidores (correo electrónico, nombre, perfil y datos de inicio de sesión)",
      "delete.liCoach": "Tus conversaciones guardadas con el coach de IA (solicitamos a OpenAI que las elimine)",
      "delete.liPurchase": "Tu perfil de compras en RevenueCat (solicitamos su eliminación)",
      "delete.liDevice": "Tus fotos y resultados de escaneos se guardan solo en tu dispositivo; puedes borrarlos eliminando tus escaneos o desinstalando la app",
      "delete.h2kept": "Datos que se Pueden Retener",
      "delete.liStore": "<strong>Compras:</strong> Apple App Store y Google Play conservan sus propios registros de compra según sus políticas",
      "delete.liLegal": "<strong>Obligaciones legales:</strong> podemos conservar la información mínima que la ley nos exija, durante el tiempo que la ley lo requiera",
      "delete.liBackup": "<strong>Copias de seguridad:</strong> los datos en copias de seguridad se aíslan y se eliminan en el siguiente ciclo de borrado",
      "delete.warn": "<strong>⚠️ Importante:</strong> La eliminación de tu cuenta es permanente. Eliminar la cuenta no cancela una suscripción activa: cancélala en App Store o Google Play.",
      "delete.contact": "¿Preguntas? Escríbenos a <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a>.",
      "delete.cta": "Solicitar Eliminación de Cuenta",
      "delete.mailSubject": "Solicitud de Eliminación de Cuenta"
    },
    en: {
      "meta.home": "TuMax — Maximize your potential",
      "meta.terms": "Terms of Use - TuMax",
      "meta.privacy": "Privacy Policy - TuMax",
      "meta.description": "TuMax analyzes your face, body, and style, then gives you a personalized improvement routine with an AI coach.",
      "nav.terms": "Terms",
      "nav.privacy": "Privacy",
      "nav.contact": "Contact",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "lang.label": "Language",
      "hero.eyebrow": "MAXIMIZE YOUR POTENTIAL",
      "hero.title": "Discover your score and start improving",
      "hero.lede": "Upload a few selfies and TuMax analyzes your face, body, and style. Get your ratings, a personalized routine, and an AI coach that answers your questions.",
      "store.app": "Download on the App Store",
      "store.play": "Get it on Google Play",
      "phone.label": "TuMax screens",
      "phone.role": "carousel",
      "screen.ratings.kicker": "LEVEL UP",
      "screen.ratings.title": "Get your ratings",
      "score.overall": "Overall",
      "score.potential": "Potential",
      "score.jawline": "Jawline",
      "score.masculinity": "Masculinity",
      "score.skin": "Skin quality",
      "score.cheekbones": "Cheekbones",
      "screen.coach.kicker": "YOUR COACH",
      "screen.coach.title": "Your improvement coach",
      "screen.coach.m1": "Hi! I'm your personal looksmaxxing coach. What do you want to learn?",
      "screen.coach.m2": "How can I be more attractive?",
      "screen.coach.m3": "Being more attractive involves several steps. You can start by improving your skin, jawline, and daily habits.",
      "screen.routine.kicker": "DIARY",
      "screen.routine.title": "Your improvement routine",
      "routine.p1": "TOP PRIORITY",
      "routine.p2": "SECOND PRIORITY",
      "routine.p3": "DO THIS THIRD",
      "routine.p4": "DO THIS FOURTH",
      "routine.i1": "Reduce your body fat percentage",
      "routine.i2": "Grow a fuller beard",
      "routine.i3": "Lip health",
      "routine.i4": "Heart face styling",
      "screen.select.kicker": "SCAN",
      "screen.select.title": "Select your scan",
      "scan.basic": "Facial Analysis",
      "scan.attractive": "Who is the most attractive?",
      "scan.colorStyle": "Color and style analysis",
      "scan.ten": "You as a 10/10",
      "modes.title": "Pick your scan",
      "modes.sub": "Four real in-app analyses. Start with your face and go further.",
      "mode.basicBody": "Ratings for your face: jawline, skin, cheekbones, potential, and more.",
      "mode.attractiveBody": "Upload a group photo and see how everyone ranks.",
      "mode.colorStyleBody": "The colors, cuts, and styles that suit you best.",
      "mode.tenBody": "See your best version and what it takes to get there.",
      "features.title": "Learn more about yourself",
      "features.sub": "Personalized routines based on your scan results.",
      "feature.skin": "Get clearer skin",
      "feature.skinBody": "Skincare routines tailored to your face analysis.",
      "feature.jaw": "Define your jawline",
      "feature.jawBody": "Exercises and grooming tips for sharper features.",
      "feature.routine": "Build your daily routine",
      "feature.routineBody": "Track habits in your diary and stay consistent.",
      "pricing.title": "TuMax Pro pricing",
      "pricing.sub": "Unlock all your results, the coach, and your full routines.",
      "pricing.weekly": "Weekly",
      "pricing.annual": "Annual",
      "pricing.perWeek": "/ week",
      "pricing.perYear": "/ year",
      "pricing.best": "Best value",
      "pricing.note": "Prices in US dollars. Your local price is shown in the App Store or Google Play before you pay. Cancel anytime in your store settings.",
      "faq.title": "Frequently asked questions",
      "faq.sub": "The essentials so you can start with confidence.",
      "faq.q1": "How does the scan work?",
      "faq.a1": "Upload front and side selfies following the in-app instructions. TuMax analyzes your features and shows your ratings plus a routine ordered by priority.",
      "faq.q2": "What's in my routine?",
      "faq.a2": "Steps ranked by priority from your results: skin, jawline, hair and beard, body fat, muscle, and style. Log them in your diary to track your progress.",
      "faq.q3": "What can I ask the coach?",
      "faq.a3": "Anything about looksmaxxing, fitness, skincare, jawline, and habits. You can also attach an image to your question.",
      "faq.q4": "Is it free?",
      "faq.a4": "You can download the app and start for free. To unlock all your results, the coach, and full routines, subscribe to TuMax Pro or make a one-time recharge in the app.",
      "faq.q5": "What about my photos and privacy?",
      "faq.a5": "Your photos are used to analyze your scan. You can delete your account and data from Settings in the app. Questions? Email <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a> or read the <a href=\"politica-de-privacidad.html\">privacy policy</a>.",
      "cta.title": "Start maximizing your potential today",
      "cta.sub": "Download TuMax on iOS or Android and take your first scan.",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.contact": "Contact",
      "footer.copy": "Owned and operated by GGGAM Enterprises LLC",
      "meta.delete": "Delete Account - TuMax",
      "footer.delete": "Delete account",
      "delete.h1": "Delete Account and Data",
      "delete.updated": "Last updated: December 8, 2026",
      "delete.intro": "This page explains how to delete your TuMax account (an app by GGGAM Enterprises LLC) and which data is deleted.",
      "delete.h2app": "Option 1: Delete in the app (immediate)",
      "delete.app1": "Open the TuMax app and sign in.",
      "delete.app2": "Go to <strong>Settings</strong>.",
      "delete.app3": "Tap <strong>Delete Account</strong> and confirm.",
      "delete.h2mail": "Option 2: Request by email",
      "delete.mail1": "<strong>Send an email</strong> to <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a> with the subject \"Account Deletion Request\"",
      "delete.mail2": "<strong>Include</strong> the email address linked to your account and confirmation that you want it permanently deleted",
      "delete.mail3": "<strong>Wait for our confirmation</strong>: we will process your request within 30 days",
      "delete.h2removed": "Data we delete",
      "delete.liAccount": "Your account data on our servers (email, name, profile and sign-in data)",
      "delete.liCoach": "Your saved AI coach conversations (we ask OpenAI to delete them)",
      "delete.liPurchase": "Your RevenueCat purchase profile (we request its deletion)",
      "delete.liDevice": "Your photos and scan results are stored only on your device; remove them by deleting your scans or uninstalling the app",
      "delete.h2kept": "Data that may be retained",
      "delete.liStore": "<strong>Purchases:</strong> the Apple App Store and Google Play keep their own purchase records under their own policies",
      "delete.liLegal": "<strong>Legal obligations:</strong> we may keep the minimum information the law requires, for as long as it requires",
      "delete.liBackup": "<strong>Backups:</strong> data in backups is isolated and removed in the next deletion cycle",
      "delete.warn": "<strong>⚠️ Important:</strong> Account deletion is permanent. Deleting your account does not cancel an active subscription: cancel it in the App Store or Google Play.",
      "delete.contact": "Questions? Email us at <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a>.",
      "delete.cta": "Request account deletion",
      "delete.mailSubject": "Account Deletion Request"
    },
    pt: {
      "meta.home": "TuMax — Maximize seu potencial",
      "meta.terms": "Termos de Uso - TuMax",
      "meta.privacy": "Política de Privacidade - TuMax",
      "meta.description": "O TuMax analisa seu rosto, corpo e estilo e te dá uma rotina de melhoria personalizada com um coach de IA.",
      "nav.terms": "Termos",
      "nav.privacy": "Privacidade",
      "nav.contact": "Contato",
      "nav.open": "Abrir menu",
      "nav.close": "Fechar menu",
      "lang.label": "Idioma",
      "hero.eyebrow": "MAXIMIZE SEU POTENCIAL",
      "hero.title": "Descubra sua nota e comece a evoluir",
      "hero.lede": "Envie algumas selfies e o TuMax analisa seu rosto, corpo e estilo. Receba suas notas, uma rotina personalizada e um coach de IA que tira suas dúvidas.",
      "store.app": "Baixar na App Store",
      "store.play": "Disponível no Google Play",
      "phone.label": "Telas do TuMax",
      "phone.role": "carrossel",
      "screen.ratings.kicker": "SUBA DE NÍVEL",
      "screen.ratings.title": "Obtenha suas notas",
      "score.overall": "Geral",
      "score.potential": "Potencial",
      "score.jawline": "Mandíbula",
      "score.masculinity": "Masculinidade",
      "score.skin": "Qualidade da pele",
      "score.cheekbones": "Maçãs do rosto",
      "screen.coach.kicker": "SEU COACH",
      "screen.coach.title": "Seu coach de evolução",
      "screen.coach.m1": "Oi! Sou seu coach pessoal de looksmaxxing. O que você quer aprender?",
      "screen.coach.m2": "Como posso ficar mais atraente?",
      "screen.coach.m3": "Ficar mais atraente envolve vários passos. Você pode começar melhorando sua pele, mandíbula e hábitos diários.",
      "screen.routine.kicker": "DIÁRIO",
      "screen.routine.title": "Sua rotina de melhoria",
      "routine.p1": "PRIMEIRA PRIORIDADE",
      "routine.p2": "SEGUNDA PRIORIDADE",
      "routine.p3": "FAÇA ISSO EM TERCEIRO",
      "routine.p4": "FAÇA ISSO EM QUARTO",
      "routine.i1": "Reduza seu percentual de gordura corporal",
      "routine.i2": "Crescer uma barba mais cheia",
      "routine.i3": "Saúde dos lábios",
      "routine.i4": "Estilização de rosto coração",
      "screen.select.kicker": "ESCANEAR",
      "screen.select.title": "Selecione seu scan",
      "scan.basic": "Análise Facial",
      "scan.attractive": "Quem é o mais atraente?",
      "scan.colorStyle": "Análise de cor e estilo",
      "scan.ten": "Você como um 10/10",
      "modes.title": "Escolha seu scan",
      "modes.sub": "Quatro análises reais do app. Comece pelo seu rosto e vá além.",
      "mode.basicBody": "Notas do seu rosto: mandíbula, pele, maçãs do rosto, potencial e mais.",
      "mode.attractiveBody": "Envie uma foto em grupo e veja como cada um se classifica.",
      "mode.colorStyleBody": "As cores, cortes e estilos que mais combinam com você.",
      "mode.tenBody": "Veja sua melhor versão e o que falta para chegar lá.",
      "features.title": "Aprenda mais sobre você",
      "features.sub": "Rotinas personalizadas com base nos seus resultados de scan.",
      "feature.skin": "Tenha pele mais clara",
      "feature.skinBody": "Rotinas de skincare adaptadas à sua análise facial.",
      "feature.jaw": "Defina sua mandíbula",
      "feature.jawBody": "Exercícios e dicas de grooming para traços mais definidos.",
      "feature.routine": "Monte sua rotina diária",
      "feature.routineBody": "Acompanhe hábitos no diário e mantenha a consistência.",
      "pricing.title": "Preços do TuMax Pro",
      "pricing.sub": "Desbloqueie todos os seus resultados, o coach e suas rotinas completas.",
      "pricing.weekly": "Semanal",
      "pricing.annual": "Anual",
      "pricing.perWeek": "/ semana",
      "pricing.perYear": "/ ano",
      "pricing.best": "Melhor valor",
      "pricing.note": "Preços em dólares americanos. O preço na sua moeda aparece na App Store ou no Google Play antes de pagar. Cancele quando quiser nas configurações da sua loja.",
      "faq.title": "Perguntas frequentes",
      "faq.sub": "O essencial para começar a usar com confiança.",
      "faq.q1": "Como funciona o scan?",
      "faq.a1": "Envie selfies de frente e de perfil seguindo as instruções do app. O TuMax analisa seus traços e mostra suas notas e uma rotina ordenada por prioridade.",
      "faq.q2": "O que inclui minha rotina?",
      "faq.a2": "Passos ordenados por prioridade com base nos seus resultados: pele, mandíbula, cabelo e barba, gordura corporal, músculo e estilo. Registre no diário para acompanhar seu progresso.",
      "faq.q3": "O que posso perguntar ao coach?",
      "faq.a3": "O que quiser sobre looksmaxxing, fitness, skincare, mandíbula e hábitos. Você também pode anexar uma imagem à sua pergunta.",
      "faq.q4": "É grátis?",
      "faq.a4": "Você pode baixar o app e começar grátis. Para ver todos os seus resultados, o coach e as rotinas completas, assine o TuMax Pro ou faça uma recarga única no app.",
      "faq.q5": "E as minhas fotos e a minha privacidade?",
      "faq.a5": "Suas fotos são usadas para analisar seu scan. Você pode excluir sua conta e seus dados em Ajustes no app. Dúvidas? Escreva para <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a> ou veja a <a href=\"politica-de-privacidad.html\">política de privacidade</a>.",
      "cta.title": "Comece a maximizar seu potencial hoje",
      "cta.sub": "Baixe o TuMax no iOS ou Android e faça seu primeiro scan.",
      "footer.privacy": "Privacidade",
      "footer.terms": "Termos",
      "footer.contact": "Contato",
      "footer.copy": "Propriedade e operação de GGGAM Enterprises LLC",
      "meta.delete": "Excluir Conta - TuMax",
      "footer.delete": "Excluir conta",
      "delete.h1": "Excluir Conta e Dados",
      "delete.updated": "Última atualização: 8 de dezembro de 2026",
      "delete.intro": "Esta página explica como excluir sua conta do TuMax (app da GGGAM Enterprises LLC) e quais dados são excluídos.",
      "delete.h2app": "Opção 1: Excluir pelo app (imediato)",
      "delete.app1": "Abra o app TuMax e entre na sua conta.",
      "delete.app2": "Vá em <strong>Configurações</strong>.",
      "delete.app3": "Toque em <strong>Cancelar Conta</strong> e confirme a exclusão.",
      "delete.h2mail": "Opção 2: Pedir por e-mail",
      "delete.mail1": "<strong>Envie um e-mail</strong> para <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a> com o assunto \"Pedido de exclusão de conta\"",
      "delete.mail2": "<strong>Inclua</strong> o e-mail associado à sua conta e a confirmação de que deseja excluí-la permanentemente",
      "delete.mail3": "<strong>Aguarde nossa confirmação</strong>: processaremos seu pedido em até 30 dias",
      "delete.h2removed": "Dados que serão excluídos",
      "delete.liAccount": "Os dados da sua conta em nossos servidores (e-mail, nome, perfil e dados de login)",
      "delete.liCoach": "Suas conversas salvas com o coach de IA (pedimos à OpenAI que as exclua)",
      "delete.liPurchase": "Seu perfil de compras no RevenueCat (pedimos a exclusão)",
      "delete.liDevice": "Suas fotos e resultados de análises ficam apenas no seu dispositivo; apague-os excluindo as análises ou desinstalando o app",
      "delete.h2kept": "Dados que podem ser mantidos",
      "delete.liStore": "<strong>Compras:</strong> a Apple App Store e o Google Play mantêm seus próprios registros de compra conforme suas políticas",
      "delete.liLegal": "<strong>Obrigações legais:</strong> podemos manter as informações mínimas exigidas por lei, pelo tempo exigido",
      "delete.liBackup": "<strong>Backups:</strong> dados em backups ficam isolados e são removidos no próximo ciclo de exclusão",
      "delete.warn": "<strong>⚠️ Importante:</strong> A exclusão da conta é permanente. Excluir a conta não cancela uma assinatura ativa: cancele-a na App Store ou no Google Play.",
      "delete.contact": "Dúvidas? Escreva para <a href=\"mailto:main@tumaxapp.com\">main@tumaxapp.com</a>.",
      "delete.cta": "Solicitar exclusão de conta",
      "delete.mailSubject": "Pedido de exclusão de conta"
    }
  };

  function normalize(code) {
    var value = (code || "").toLowerCase();
    if (value.indexOf("pt") === 0) return "pt";
    if (value.indexOf("es") === 0) return "es";
    if (value.indexOf("en") === 0) return "en";
    return "";
  }

  function detect() {
    var booted = normalize(document.documentElement.getAttribute("data-lang"));
    if (SUPPORTED[booted]) return booted;

    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalize(params.get("lang"));
      if (SUPPORTED[fromQuery]) return fromQuery;
    } catch (e) {}

    try {
      var stored = normalize(window.localStorage.getItem(STORAGE_KEY));
      if (SUPPORTED[stored]) return stored;
    } catch (e2) {}

    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage];
    for (var i = 0; i < list.length; i++) {
      var match = normalize(list[i]);
      if (SUPPORTED[match]) return match;
    }
    return "es";
  }

  function t(lang, key) {
    return (strings[lang] && strings[lang][key]) || strings.es[key] || "";
  }

  function applyAttributes(el, lang) {
    var spec = el.getAttribute("data-i18n-attr");
    if (!spec) return;
    spec.split(",").forEach(function (part) {
      var bits = part.split(":");
      if (bits.length < 2) return;
      el.setAttribute(bits[0].trim(), t(lang, bits[1].trim()));
    });
  }

  function apply(lang) {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.documentElement.setAttribute("data-lang", lang);

    var page = document.documentElement.getAttribute("data-page") || "home";
    document.title = t(lang, "meta." + page);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(lang, el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(lang, el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      applyAttributes(el, lang);
    });
    document.querySelectorAll("[data-store=apple]").forEach(function (el) {
      el.href = APPLE[lang] || APPLE.es;
    });
    document.querySelectorAll("[data-store=play]").forEach(function (el) {
      el.href = PLAY + "&hl=" + (PLAY_HL[lang] || "es");
    });
    document.querySelectorAll("[data-badge]").forEach(function (img) {
      var kind = img.getAttribute("data-badge");
      if (BADGES[kind] && BADGES[kind][lang]) img.src = BADGES[kind][lang];
    });
    document.querySelectorAll("[data-social='tiktok']").forEach(function (el) {
      el.href = TIKTOK[lang] || TIKTOK.es;
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    var mailCta = document.querySelector("[data-delete-mail]");
    if (mailCta) {
      mailCta.href =
        "mailto:main@tumaxapp.com?subject=" +
        encodeURIComponent(t(lang, "delete.mailSubject"));
    }
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (header && toggle) {
      var open = header.classList.contains("is-open");
      toggle.setAttribute("aria-label", t(lang, open ? "nav.close" : "nav.open"));
    }
  }

  function setLang(lang) {
    if (!SUPPORTED[lang]) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url);
    } catch (e2) {}
    apply(lang);
  }

  var current = detect();
  try {
    window.localStorage.setItem(STORAGE_KEY, current);
  } catch (e3) {}

  window.TuMax = {
    lang: function () {
      return current;
    },
    t: function (key) {
      return t(current, key);
    },
    setLang: function (lang) {
      current = lang;
      setLang(lang);
    }
  };

  apply(current);

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.TuMax.setLang(btn.getAttribute("data-set-lang"));
    });
  });
})();
