/* ==========================================================================
   Paraíso Villas & Spa — traduções da interface
   Deteta a língua do dispositivo (pt/en/fr/es), aplica as traduções a todos
   os elementos com data-i18n e guarda a escolha do hóspede.
   ========================================================================== */

(function () {
  "use strict";

  const SUPPORTED = ["pt", "en", "fr", "es"];
  const HTML_LANG = { pt: "pt-PT", en: "en", fr: "fr", es: "es" };
  const STORAGE_KEY = "paraiso-lang";

  const PAGE_META = {
    index: { title: "index.title", description: "index.desc" },
    eventos: { title: "eventos.title", description: "eventos.desc" },
    especiais: { title: "esp.title", description: "esp.desc" }
  };

  const DICT = {
    pt: {
      "lang.label": "Idioma",
      "nav.main": "Navegação principal",
      "nav.mobile": "Navegação móvel",
      "nav.openMenu": "Abrir menu",
      "nav.home": "Início",
      "nav.allEvents": "Todos os eventos",
      "nav.special": "Eventos especiais",
      "nav.villas": "Villas",
      "nav.reception": "Recepção",
      "nav.restaurantMenu": "Carta do restaurante",
      "nav.spaMenu": "Carta do spa",
      "nav.agenda": "Agende a sua reunião",
      "nav.callReception": "Chamar a receção",
      "nav.eventContacts": "Contactos para eventos",
      "nav.receptionBookings": "Recepção & reservas",

      "footer.tagline": "Um lugar para ficar, respirar e estar presente. Villas, restaurante, spa e eventos num só refúgio.",
      "footer.about": "O Paraíso",
      "footer.services": "Serviços",
      "footer.contacts": "Contactos",
      "footer.information": "Informação",
      "footer.events": "Eventos",
      "footer.eventsBiz": "Eventos empresariais",
      "footer.celebrations": "Celebrações",
      "footer.catering": "Catering",
      "footer.hen": "Despedidas de solteira",
      "footer.wellness": "Wellness",
      "footer.languages": "Idiomas",
      "footer.callReception": "Chamar a receção",
      "footer.executiveMenu": "Menu executivo",
      "footer.exhibition": "Exposição atual",
      "footer.rnet": "Empreendimento Turístico · RNET 1461",
      "footer.privacy": "Política de Privacidade",
      "footer.terms": "Termos e Condições",
      "footer.complaints": "Livro de Reclamações",
      "footer.legal": "Informação legal",
      "footer.aboutNav": "O Paraíso",
      "footer.eventsNav": "Eventos",
      "footer.servicesNav": "Serviços",
      "footer.contactsNav": "Contactos",
      "footer.location": "Pevidém · Guimarães",

      "index.title": "Informação | Paraíso Villas & Spa",
      "index.desc": "Informação para hóspedes do Paraíso Villas & Spa, em Guimarães. Escolha a sua língua e consulte os serviços, as cartas e os eventos.",
      "home.hero.title": "Bem-vindo",
      "home.hero.lead": "Informação para hóspedes. Escolha a sua língua e descubra tudo o que precisa para a sua estadia no Paraíso.",
      "home.hero.cta": "Escolher idioma",
      "home.hero.call": "Chamar a receção",
      "home.hero.meta.restaurant": "Restaurante",
      "home.hero.meta.spa": "Health Club & Spa",
      "home.lang.kicker": "Informação / Information",
      "home.lang.title": "Escolha a sua língua",
      "home.lang.sub": "Choose your language · Choisissez votre langue · Elige tu idioma",
      "home.help.kicker": "Precisa de ajuda?",
      "home.help.title": "Chame um colaborador",
      "home.help.text": "Não está ninguém na receção? Deixe o número do quarto ou o seu nome e avisamos a equipa.",
      "home.help.placeholder": "Nº do quarto ou nome (opcional)",
      "home.help.button": "Chamar rececionista",
      "home.help.cooldown": "Já chamámos a receção. Aguarde um momento, por favor.",
      "home.help.sending": "A enviar...",
      "home.help.success": "Já avisámos a receção. Aguarde um momento, por favor.",
      "home.help.error": "Não foi possível avisar ({error}). Por favor, tente novamente dentro de instantes.",
      "home.services.kicker": "Durante a estadia",
      "home.services.title": "Tudo à distância de um toque",
      "home.services.text": "Consulte as cartas, descubra os eventos e conheça as experiências que o Paraíso tem para si.",
      "home.card.events.title": "Eventos",
      "home.card.events.text": "Celebrações, eventos empresariais, catering e experiências de bem-estar num cenário único.",
      "home.card.events.link": "Descobrir eventos",
      "home.card.special.title": "Eventos especiais",
      "home.card.special.text": "Jantares vínicos e encontros que já aconteceram no Paraíso. Inspiração para o seu próximo evento.",
      "home.card.special.link": "Ver galeria",
      "home.card.restaurant.title": "Carta do restaurante",
      "home.card.restaurant.text": "Cozinha da avó feita pelo neto. Sabores portugueses com uma leitura contemporânea.",
      "home.card.restaurant.link": "Ver carta",
      "home.card.spa.title": "Carta do spa",
      "home.card.spa.text": "Massagens, tratamentos e rituais de bem-estar para desacelerar e recuperar o equilíbrio.",
      "home.card.spa.link": "Ver carta",
      "home.card.executive.title": "Menu executivo",
      "home.card.executive.text": "Uma proposta prática e cuidada para almoços de trabalho e pausas mais demoradas.",
      "home.card.executive.link": "Ver menu",
      "home.contact.kicker": "Recepção & reservas",
      "home.contact.title": "Estamos aqui para si",
      "home.contact.text": "Para qualquer dúvida durante a sua estadia, fale com a nossa receção. Teremos todo o gosto em ajudar.",
      "home.contact.button": "Ligar à receção",
      "info.lead": "Tudo o que precisa de saber para aproveitar a sua estadia.",
      "info.subtitle": "Informações para hóspedes",
      "info.hotelAlt": "Informações do hotel em português",
      "info.restaurantAlt": "Informações do restaurante em português",
      "info.gymAlt": "Informações do ginásio em português",
      "info.exhibitionTitle": "Exposição atual",
      "info.exhibitionAlt": "Exposição atual de quadros no hotel",
      "info.downloadMenu": "Descarregue a carta",
      "info.downloadSpa": "Descarregue a lista de massagens",
      "info.viewMenu": "Ver Menu Executivo",
      "info.back": "← Escolher outro idioma",
      "alert.menu": "Menu Executivo\n\nInformamos que o Menu Executivo está disponível de terça-feira a sexta-feira.\n\nObrigado pela compreensão.",

      "eventos.title": "Eventos | Paraíso Villas & Spa",
      "eventos.desc": "Descubra os eventos do Paraíso Villas & Spa, em Guimarães: eventos empresariais, celebrações, catering, despedidas de solteira e experiências wellness.",
      "eventos.hero.lead": "Momentos especiais merecem um lugar à altura. Descubra as possibilidades que temos para si.",
      "eventos.hero.alt": "Celebração no Paraíso Villas & Spa",
      "eventos.intro.kicker": "O seu evento",
      "eventos.intro.title": "Feito à medida",
      "eventos.intro.text": "Do primeiro esboço ao último brinde, criamos experiências com identidade, cuidado e tempo. Conheça as ocasiões que podemos ajudar a organizar.",
      "eventos.nav.empresariais": "Empresariais",
      "eventos.nav.aniversarios": "Aniversários",
      "eventos.nav.brunch": "Brunch & Coffee Break",
      "ev.empresariais.index": "01 / Eventos",
      "ev.empresariais.title": "Reuniões e Eventos Empresariais",
      "ev.empresariais.body": "O Paraíso combina natureza, conforto e versatilidade para criar eventos corporativos memoráveis. Com espaços exclusivos, alojamento, gastronomia e uma equipa dedicada, oferecemos soluções completas para reuniões, formações, lançamentos de produto, team buildings e outros eventos empresariais, proporcionando uma experiência personalizada.",
      "ev.celebracoes.index": "02 / Celebrações",
      "ev.celebracoes.title": "Batizados, Comunhões e Casamentos",
      "ev.celebracoes.body": "Há dias que merecem ser celebrados com todo o carinho. Criamos o ambiente perfeito para reunir família e amigos, celebrar novas etapas e transformar momentos especiais em recordações inesquecíveis. Da decoração à gastronomia, cada detalhe é pensado para tornar o dia verdadeiramente único.",
      "ev.aniversarios.index": "03 / Celebrações",
      "ev.aniversarios.title": "Aniversários e Celebrações",
      "ev.aniversarios.lead": "Mais um ano. Mil razões para celebrar.",
      "ev.aniversarios.body": "Há momentos que pedem uma celebração à altura. Um aniversário especial, uma data marcante ou simplesmente a vontade de juntar quem mais importa. No Paraíso Villas & Spa, cada festa ganha personalidade, encanto e o cenário ideal para celebrar sem pressa.",
      "ev.catering.index": "04 / Gastronomia",
      "ev.catering.title": "Catering e Gastronomia",
      "ev.catering.lead": "Sabores que reúnem. Experiências que surpreendem.",
      "ev.catering.body": "Porque todos os grandes momentos também se celebram à mesa. Uma proposta gastronómica pensada para surpreender, com sabores que despertam os sentidos e soluções adaptadas à natureza de cada evento. Levamos o prazer de bem receber a cada ocasião, com atenção ao detalhe e ao gosto de cada anfitrião. Podemos recebê-lo na nossa casa ou ir até à sua.",
      "ev.despedidas.index": "05 / Momentos especiais",
      "ev.despedidas.title": "Despedidas de solteira",
      "ev.despedidas.lead": "Uma amizade. Uma nova aventura. Mil histórias para contar.",
      "ev.despedidas.body": "Antes do grande dia, celebrem tudo o que vos une. Um encontro entre amigas, momentos de descontração, experiências especiais e tempo para aproveitar cada instante. Criamos o cenário ideal para uma despedida de solteira com personalidade, cumplicidade e aquele toque de magia que faz toda a diferença.",
      "ev.wellness.index": "06 / Bem-estar",
      "ev.wellness.title": "Retiros e Experiências Wellness",
      "ev.wellness.lead": "Abrande. Respire. Reconecte-se.",
      "ev.wellness.body": "Há momentos em que o melhor plano é parar. Encontre espaço para respirar, recuperar o equilíbrio e voltar ao essencial. O Paraíso Villas & Spa convida à criação de retiros e experiências de bem-estar onde a tranquilidade do ambiente, o cuidado e o tempo para si ganham um novo significado.",
      "ev.brunch.index": "07 / Gastronomia",
      "ev.brunch.title": "Brunch, Coffee Break & Lunch Box",
      "ev.brunch.lead": "Bons momentos. Grandes ideias.",
      "ev.brunch.body1": "Elevamos cada pausa a uma experiência de sabor. Do brunch ao coffee break, passando pelas lunch boxes, criamos soluções gastronómicas práticas e cuidadas para reuniões, eventos corporativos, encontros profissionais, momentos em família ou entre amigos.",
      "ev.brunch.body2": "Porque os grandes negócios e amizades também se fazem à mesa.",
      "eventos.talk": "Fale connosco",
      "eventos.contact.kicker": "Vamos planear juntos",
      "eventos.contact.title": "O seu evento começa aqui",
      "eventos.contact.text": "Entre em contacto connosco para partilhar a sua ideia e descobrir as possibilidades para o seu evento.",
      "eventos.contact.personalize": "Personalize o seu evento",

      "esp.title": "Eventos Especiais | Paraíso Villas & Spa",
      "esp.desc": "Galeria de eventos especiais do Paraíso Villas & Spa. Jantares vínicos, celebrações e experiências que já aconteceram no Paraíso.",
      "esp.hero.lead": "Momentos únicos. Experiências memoráveis. Uma memória de alguns dos encontros que já aconteceram no Paraíso.",
      "esp.hero.alt": "Champanhe preparado para um evento especial no Paraíso",
      "esp.hero.cta": "Ver galeria",
      "esp.gallery.kicker": "Galeria",
      "esp.gallery.title": "Experiências que ficaram",
      "esp.gallery.text": "Jantares vínicos, celebrações privadas e encontros à mesa. Cada imagem é um convite para imaginar o seu próximo evento no Paraíso.",
      "esp.gallery.loading": "A procurar fotografias...",
      "esp.gallery.empty": "Ainda não existem fotografias nesta secção. Volte mais tarde para descobrir os nossos eventos.",
      "esp.gallery.imageError": "Não foi possível carregar esta fotografia.",
      "esp.gallery.viewProgram": "Ver programa",
      "esp.gallery.openAria": "Abrir o programa de {title}",
      "esp.note": "Quer organizar um evento especial connosco? Escreva para",
      "esp.photo1.title": "Jantar Vínico · Novembro",
      "esp.photo1.date": "19 de novembro · 20h00",
      "esp.photo1.desc": "Uma noite de vinho, gastronomia e boa companhia, com menu de harmonização da Quinta do Fojo."
    },

    en: {
      "lang.label": "Language",
      "nav.main": "Main navigation",
      "nav.mobile": "Mobile navigation",
      "nav.openMenu": "Open menu",
      "nav.home": "Home",
      "nav.allEvents": "All events",
      "nav.special": "Special events",
      "nav.villas": "Villas",
      "nav.reception": "Reception",
      "nav.restaurantMenu": "Restaurant menu",
      "nav.spaMenu": "Spa menu",
      "nav.agenda": "Book a meeting",
      "nav.callReception": "Call reception",
      "nav.eventContacts": "Event contacts",
      "nav.receptionBookings": "Reception & bookings",

      "footer.tagline": "A place to stay, breathe and be present. Villas, restaurant, spa and events in one retreat.",
      "footer.about": "The Paraíso",
      "footer.services": "Services",
      "footer.contacts": "Contacts",
      "footer.information": "Information",
      "footer.events": "Events",
      "footer.eventsBiz": "Corporate events",
      "footer.celebrations": "Celebrations",
      "footer.catering": "Catering",
      "footer.hen": "Hen parties",
      "footer.wellness": "Wellness",
      "footer.languages": "Languages",
      "footer.callReception": "Call reception",
      "footer.executiveMenu": "Executive menu",
      "footer.exhibition": "Current exhibition",
      "footer.rnet": "Tourist development · RNET 1461",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms & Conditions",
      "footer.complaints": "Complaints Book",
      "footer.legal": "Legal information",
      "footer.aboutNav": "The Paraíso",
      "footer.eventsNav": "Events",
      "footer.servicesNav": "Services",
      "footer.contactsNav": "Contacts",
      "footer.location": "Pevidém · Guimarães",

      "index.title": "Information | Paraíso Villas & Spa",
      "index.desc": "Guest information for Paraíso Villas & Spa in Guimarães. Choose your language and browse services, menus and events.",
      "home.hero.title": "Welcome",
      "home.hero.lead": "Guest information. Choose your language and find everything you need for your stay at Paraíso.",
      "home.hero.cta": "Choose your language",
      "home.hero.call": "Call reception",
      "home.hero.meta.restaurant": "Restaurant",
      "home.hero.meta.spa": "Health Club & Spa",
      "home.lang.kicker": "Information / Information",
      "home.lang.title": "Choose your language",
      "home.lang.sub": "Choose your language · Choisissez votre langue · Elige tu idioma",
      "home.help.kicker": "Need help?",
      "home.help.title": "Call a team member",
      "home.help.text": "Nobody at reception? Leave your room number or name and we will let the team know.",
      "home.help.placeholder": "Room number or name (optional)",
      "home.help.button": "Call receptionist",
      "home.help.cooldown": "We have already called reception. Please wait a moment.",
      "home.help.sending": "Sending...",
      "home.help.success": "We have let reception know. Please wait a moment.",
      "home.help.error": "We could not send the request ({error}). Please try again in a moment.",
      "home.services.kicker": "During your stay",
      "home.services.title": "Everything within a tap",
      "home.services.text": "Browse the menus, discover the events and explore the experiences Paraíso has for you.",
      "home.card.events.title": "Events",
      "home.card.events.text": "Celebrations, corporate events, catering and wellness experiences in a unique setting.",
      "home.card.events.link": "Discover events",
      "home.card.special.title": "Special events",
      "home.card.special.text": "Wine dinners and gatherings that have taken place at Paraíso. Inspiration for your next event.",
      "home.card.special.link": "View gallery",
      "home.card.restaurant.title": "Restaurant menu",
      "home.card.restaurant.text": "Grandmother's cooking made by her grandson. Portuguese flavours with a contemporary touch.",
      "home.card.restaurant.link": "View menu",
      "home.card.spa.title": "Spa menu",
      "home.card.spa.text": "Massages, treatments and wellness rituals to slow down and restore balance.",
      "home.card.spa.link": "View menu",
      "home.card.executive.title": "Executive menu",
      "home.card.executive.text": "A practical, carefully prepared option for working lunches and longer breaks.",
      "home.card.executive.link": "View menu",
      "home.contact.kicker": "Reception & bookings",
      "home.contact.title": "We are here for you",
      "home.contact.text": "For any questions during your stay, speak to our reception. We will be glad to help.",
      "home.contact.button": "Call reception",
      "info.lead": "Everything you need to know to enjoy your stay.",
      "info.subtitle": "Guest information",
      "info.hotelAlt": "Hotel information in English",
      "info.restaurantAlt": "Restaurant information in English",
      "info.gymAlt": "Gym information in English",
      "info.exhibitionTitle": "Current exhibition",
      "info.exhibitionAlt": "Current art exhibition at the hotel",
      "info.downloadMenu": "Download the menu",
      "info.downloadSpa": "Download the massage list",
      "info.viewMenu": "View Executive Menu",
      "info.back": "← Choose another language",
      "alert.menu": "Executive Menu\n\nThe Executive Menu is available from Tuesday to Friday.\n\nThank you for your understanding.",

      "eventos.title": "Events | Paraíso Villas & Spa",
      "eventos.desc": "Discover the events at Paraíso Villas & Spa in Guimarães: corporate events, celebrations, catering, hen parties and wellness experiences.",
      "eventos.hero.lead": "Special moments deserve a setting to match. Discover the possibilities we have for you.",
      "eventos.hero.alt": "Celebration at Paraíso Villas & Spa",
      "eventos.intro.kicker": "Your event",
      "eventos.intro.title": "Tailor-made",
      "eventos.intro.text": "From the first sketch to the final toast, we create experiences with identity, care and time. Discover the occasions we can help you organise.",
      "eventos.nav.empresariais": "Corporate",
      "eventos.nav.aniversarios": "Birthdays",
      "eventos.nav.brunch": "Brunch & Coffee Break",
      "ev.empresariais.index": "01 / Events",
      "ev.empresariais.title": "Meetings & Corporate Events",
      "ev.empresariais.body": "Paraíso combines nature, comfort and versatility to create memorable corporate events. With exclusive spaces, accommodation, gastronomy and a dedicated team, we offer complete solutions for meetings, training sessions, product launches, team building and other corporate events, delivering a personalised experience.",
      "ev.celebracoes.index": "02 / Celebrations",
      "ev.celebracoes.title": "Christenings, First Communions & Weddings",
      "ev.celebracoes.body": "Some days deserve to be celebrated with all our care. We create the perfect setting to bring family and friends together, celebrate new chapters and turn special moments into unforgettable memories. From decoration to gastronomy, every detail is designed to make the day truly unique.",
      "ev.aniversarios.index": "03 / Celebrations",
      "ev.aniversarios.title": "Birthdays & Celebrations",
      "ev.aniversarios.lead": "One more year. A thousand reasons to celebrate.",
      "ev.aniversarios.body": "Some moments call for a celebration to match. A special birthday, a milestone date, or simply the wish to gather the people who matter most. At Paraíso Villas & Spa, every party gains personality, charm and the ideal setting to celebrate without rushing.",
      "ev.catering.index": "04 / Gastronomy",
      "ev.catering.title": "Catering & Gastronomy",
      "ev.catering.lead": "Flavours that bring people together. Experiences that surprise.",
      "ev.catering.body": "Because every great moment is also celebrated at the table. A gastronomic proposal designed to surprise, with flavours that awaken the senses and solutions tailored to the nature of each event. We bring the pleasure of welcoming to every occasion, with attention to detail and to each host's taste. We can welcome you in our home or come to yours.",
      "ev.despedidas.index": "05 / Special moments",
      "ev.despedidas.title": "Hen Parties",
      "ev.despedidas.lead": "A friendship. A new adventure. A thousand stories to tell.",
      "ev.despedidas.body": "Before the big day, celebrate everything that brings you together. A gathering of friends, relaxed moments, special experiences and time to enjoy every instant. We create the ideal setting for a hen party with personality, closeness and that touch of magic that makes all the difference.",
      "ev.wellness.index": "06 / Wellness",
      "ev.wellness.title": "Retreats & Wellness Experiences",
      "ev.wellness.lead": "Slow down. Breathe. Reconnect.",
      "ev.wellness.body": "There are moments when the best plan is to stop. Find space to breathe, regain balance and return to what matters. Paraíso Villas & Spa invites you to create retreats and wellness experiences where the tranquillity of the setting, care and time for yourself take on new meaning.",
      "ev.brunch.index": "07 / Gastronomy",
      "ev.brunch.title": "Brunch, Coffee Break & Lunch Box",
      "ev.brunch.lead": "Good moments. Great ideas.",
      "ev.brunch.body1": "We turn every break into a flavour experience. From brunch to coffee breaks and lunch boxes, we create practical, carefully prepared food solutions for meetings, corporate events, professional gatherings, family moments or time with friends.",
      "ev.brunch.body2": "Because great business and friendships are also made at the table.",
      "eventos.talk": "Talk to us",
      "eventos.contact.kicker": "Let's plan together",
      "eventos.contact.title": "Your event starts here",
      "eventos.contact.text": "Get in touch to share your idea and discover the possibilities for your event.",
      "eventos.contact.personalize": "Personalise your event",

      "esp.title": "Special Events | Paraíso Villas & Spa",
      "esp.desc": "Special events gallery at Paraíso Villas & Spa. Wine dinners, celebrations and experiences that have already taken place at Paraíso.",
      "esp.hero.lead": "Unique moments. Memorable experiences. A glimpse of some of the gatherings that have already taken place at Paraíso.",
      "esp.hero.alt": "Champagne prepared for a special event at Paraíso",
      "esp.hero.cta": "View gallery",
      "esp.gallery.kicker": "Gallery",
      "esp.gallery.title": "Experiences that stay with us",
      "esp.gallery.text": "Wine dinners, private celebrations and gatherings around the table. Each image is an invitation to imagine your next event at Paraíso.",
      "esp.gallery.loading": "Loading photos...",
      "esp.gallery.empty": "There are no photos in this section yet. Come back later to discover our events.",
      "esp.gallery.imageError": "This photo could not be loaded.",
      "esp.gallery.viewProgram": "View programme",
      "esp.gallery.openAria": "Open the programme for {title}",
      "esp.note": "Would you like to host a special event with us? Write to",
      "esp.photo1.title": "Wine Dinner · November",
      "esp.photo1.date": "19 November · 8 pm",
      "esp.photo1.desc": "An evening of wine, gastronomy and good company, with a pairing menu from Quinta do Fojo."
    },

    fr: {
      "lang.label": "Langue",
      "nav.main": "Navigation principale",
      "nav.mobile": "Navigation mobile",
      "nav.openMenu": "Ouvrir le menu",
      "nav.home": "Accueil",
      "nav.allEvents": "Tous les événements",
      "nav.special": "Événements spéciaux",
      "nav.villas": "Villas",
      "nav.reception": "Réception",
      "nav.restaurantMenu": "Carte du restaurant",
      "nav.spaMenu": "Carte du spa",
      "nav.agenda": "Planifiez votre rendez-vous",
      "nav.callReception": "Appeler la réception",
      "nav.eventContacts": "Contacts événements",
      "nav.receptionBookings": "Réception et réservations",

      "footer.tagline": "Un lieu pour séjourner, respirer et être présent. Villas, restaurant, spa et événements en un seul refuge.",
      "footer.about": "Le Paraíso",
      "footer.services": "Services",
      "footer.contacts": "Contacts",
      "footer.information": "Informations",
      "footer.events": "Événements",
      "footer.eventsBiz": "Événements d'entreprise",
      "footer.celebrations": "Célébrations",
      "footer.catering": "Traiteur",
      "footer.hen": "Enterrements de vie de jeune fille",
      "footer.wellness": "Bien-être",
      "footer.languages": "Langues",
      "footer.callReception": "Appeler la réception",
      "footer.executiveMenu": "Menu exécutif",
      "footer.exhibition": "Exposition actuelle",
      "footer.rnet": "Établissement touristique · RNET 1461",
      "footer.privacy": "Politique de confidentialité",
      "footer.terms": "Termes et conditions",
      "footer.complaints": "Livre de réclamations",
      "footer.legal": "Informations légales",
      "footer.aboutNav": "Le Paraíso",
      "footer.eventsNav": "Événements",
      "footer.servicesNav": "Services",
      "footer.contactsNav": "Contacts",
      "footer.location": "Pevidém · Guimarães",

      "index.title": "Informations | Paraíso Villas & Spa",
      "index.desc": "Informations pour les clients du Paraíso Villas & Spa, à Guimarães. Choisissez votre langue et consultez les services, les cartes et les événements.",
      "home.hero.title": "Bienvenue",
      "home.hero.lead": "Informations pour les clients. Choisissez votre langue et découvrez tout ce qu'il vous faut pour votre séjour au Paraíso.",
      "home.hero.cta": "Choisissez votre langue",
      "home.hero.call": "Appeler la réception",
      "home.hero.meta.restaurant": "Restaurant",
      "home.hero.meta.spa": "Health Club & Spa",
      "home.lang.kicker": "Informations / Information",
      "home.lang.title": "Choisissez votre langue",
      "home.lang.sub": "Choose your language · Choisissez votre langue · Elige tu idioma",
      "home.help.kicker": "Besoin d'aide ?",
      "home.help.title": "Appelez un collaborateur",
      "home.help.text": "Personne à la réception ? Indiquez le numéro de votre chambre ou votre nom et nous préviendrons l'équipe.",
      "home.help.placeholder": "N° de chambre ou nom (facultatif)",
      "home.help.button": "Appeler la réception",
      "home.help.cooldown": "Nous avons déjà appelé la réception. Veuillez patienter un instant.",
      "home.help.sending": "Envoi...",
      "home.help.success": "Nous avons prévenu la réception. Veuillez patienter un instant.",
      "home.help.error": "Impossible d'envoyer la demande ({error}). Veuillez réessayer dans un instant.",
      "home.services.kicker": "Pendant votre séjour",
      "home.services.title": "Tout à portée de main",
      "home.services.text": "Consultez les cartes, découvrez les événements et les expériences que le Paraíso vous réserve.",
      "home.card.events.title": "Événements",
      "home.card.events.text": "Célébrations, événements d'entreprise, traiteur et expériences bien-être dans un cadre unique.",
      "home.card.events.link": "Découvrir les événements",
      "home.card.special.title": "Événements spéciaux",
      "home.card.special.text": "Dîners des vins et rencontres déjà organisés au Paraíso. Une source d'inspiration pour votre prochain événement.",
      "home.card.special.link": "Voir la galerie",
      "home.card.restaurant.title": "Carte du restaurant",
      "home.card.restaurant.text": "La cuisine de la grand-mère préparée par son petit-fils. Des saveurs portugaises à la lecture contemporaine.",
      "home.card.restaurant.link": "Voir la carte",
      "home.card.spa.title": "Carte du spa",
      "home.card.spa.text": "Massages, soins et rituels bien-être pour ralentir et retrouver l'équilibre.",
      "home.card.spa.link": "Voir la carte",
      "home.card.executive.title": "Menu exécutif",
      "home.card.executive.text": "Une proposition pratique et soignée pour les déjeuners de travail et les pauses prolongées.",
      "home.card.executive.link": "Voir le menu",
      "home.contact.kicker": "Réception et réservations",
      "home.contact.title": "Nous sommes là pour vous",
      "home.contact.text": "Pour toute question pendant votre séjour, contactez notre réception. Nous serons ravis de vous aider.",
      "home.contact.button": "Appeler la réception",
      "info.lead": "Tout ce que vous devez savoir pour profiter de votre séjour.",
      "info.subtitle": "Informations pour les clients",
      "info.hotelAlt": "Informations de l'hôtel en français",
      "info.restaurantAlt": "Informations du restaurant en français",
      "info.gymAlt": "Informations de la salle de sport en français",
      "info.exhibitionTitle": "Exposition actuelle",
      "info.exhibitionAlt": "Exposition actuelle de tableaux à l'hôtel",
      "info.downloadMenu": "Télécharger la carte",
      "info.downloadSpa": "Télécharger la liste des massages",
      "info.viewMenu": "Voir le menu exécutif",
      "info.back": "← Choisir une autre langue",
      "alert.menu": "Menu Exécutif\n\nLe Menu Exécutif est disponible du mardi au vendredi.\n\nMerci de votre compréhension.",

      "eventos.title": "Événements | Paraíso Villas & Spa",
      "eventos.desc": "Découvrez les événements du Paraíso Villas & Spa, à Guimarães : événements d'entreprise, célébrations, traiteur, enterrements de vie de jeune fille et expériences bien-être.",
      "eventos.hero.lead": "Les moments spéciaux méritent un cadre à la hauteur. Découvrez les possibilités que nous vous offrons.",
      "eventos.hero.alt": "Célébration au Paraíso Villas & Spa",
      "eventos.intro.kicker": "Votre événement",
      "eventos.intro.title": "Sur mesure",
      "eventos.intro.text": "De la première esquisse au dernier toast, nous créons des expériences avec identité, soin et temps. Découvrez les occasions que nous pouvons vous aider à organiser.",
      "eventos.nav.empresariais": "Entreprises",
      "eventos.nav.aniversarios": "Anniversaires",
      "eventos.nav.brunch": "Brunch & Coffee Break",
      "ev.empresariais.index": "01 / Événements",
      "ev.empresariais.title": "Réunions et événements d'entreprise",
      "ev.empresariais.body": "Le Paraíso allie nature, confort et polyvalence pour créer des événements d'entreprise mémorables. Avec des espaces exclusifs, de l'hébergement, une gastronomie et une équipe dédiée, nous proposons des solutions complètes pour les réunions, formations, lancements de produits, team buildings et autres événements d'entreprise, dans une expérience personnalisée.",
      "ev.celebracoes.index": "02 / Célébrations",
      "ev.celebracoes.title": "Baptêmes, communions et mariages",
      "ev.celebracoes.body": "Certains jours méritent d'être célébrés avec tout notre soin. Nous créons le cadre idéal pour réunir famille et amis, célébrer de nouvelles étapes et transformer des moments spéciaux en souvenirs inoubliables. De la décoration à la gastronomie, chaque détail est pensé pour rendre la journée véritablement unique.",
      "ev.aniversarios.index": "03 / Célébrations",
      "ev.aniversarios.title": "Anniversaires et célébrations",
      "ev.aniversarios.lead": "Une année de plus. Mille raisons de célébrer.",
      "ev.aniversarios.body": "Certains moments appellent une célébration à la hauteur. Un anniversaire spécial, une date marquante ou simplement l'envie de réunir ceux qui comptent le plus. Au Paraíso Villas & Spa, chaque fête gagne en personnalité, en charme et dispose du cadre idéal pour célébrer sans se presser.",
      "ev.catering.index": "04 / Gastronomie",
      "ev.catering.title": "Traiteur et gastronomie",
      "ev.catering.lead": "Des saveurs qui rassemblent. Des expériences qui surprennent.",
      "ev.catering.body": "Parce que les grands moments se célèbrent aussi à table. Une proposition gastronomique pensée pour surprendre, avec des saveurs qui éveillent les sens et des solutions adaptées à la nature de chaque événement. Nous apportons le plaisir de bien recevoir à chaque occasion, avec attention au détail et au goût de chaque hôte. Nous pouvons vous recevoir chez nous ou venir chez vous.",
      "ev.despedidas.index": "05 / Moments spéciaux",
      "ev.despedidas.title": "Enterrements de vie de jeune fille",
      "ev.despedidas.lead": "Une amitié. Une nouvelle aventure. Mille histoires à raconter.",
      "ev.despedidas.body": "Avant le grand jour, célébrez tout ce qui vous unit. Une rencontre entre amies, des moments de détente, des expériences spéciales et du temps pour profiter de chaque instant. Nous créons le cadre idéal pour un enterrement de vie de jeune fille avec personnalité, complicité et cette touche de magie qui fait toute la différence.",
      "ev.wellness.index": "06 / Bien-être",
      "ev.wellness.title": "Retraites et expériences bien-être",
      "ev.wellness.lead": "Ralentir. Respirer. Se reconnecter.",
      "ev.wellness.body": "Il y a des moments où le meilleur plan est de s'arrêter. Trouvez l'espace pour respirer, retrouver l'équilibre et revenir à l'essentiel. Le Paraíso Villas & Spa vous invite à créer des retraites et des expériences de bien-être où la tranquillité du lieu, le soin et le temps pour soi prennent un nouveau sens.",
      "ev.brunch.index": "07 / Gastronomie",
      "ev.brunch.title": "Brunch, pause café et lunch box",
      "ev.brunch.lead": "De bons moments. De grandes idées.",
      "ev.brunch.body1": "Nous transformons chaque pause en une expérience de saveurs. Du brunch à la pause café en passant par les lunch boxes, nous créons des solutions gastronomiques pratiques et soignées pour les réunions, les événements d'entreprise, les rencontres professionnelles, les moments en famille ou entre amis.",
      "ev.brunch.body2": "Parce que les grandes affaires et les amitiés se font aussi à table.",
      "eventos.talk": "Parlons ensemble",
      "eventos.contact.kicker": "Planifions ensemble",
      "eventos.contact.title": "Votre événement commence ici",
      "eventos.contact.text": "Contactez-nous pour partager votre idée et découvrir les possibilités pour votre événement.",
      "eventos.contact.personalize": "Personnalisez votre événement",

      "esp.title": "Événements spéciaux | Paraíso Villas & Spa",
      "esp.desc": "Galerie des événements spéciaux du Paraíso Villas & Spa. Dîners des vins, célébrations et expériences déjà vécues au Paraíso.",
      "esp.hero.lead": "Des moments uniques. Des expériences mémorables. Un aperçu de quelques rencontres déjà vécues au Paraíso.",
      "esp.hero.alt": "Champagne préparé pour un événement spécial au Paraíso",
      "esp.hero.cta": "Voir la galerie",
      "esp.gallery.kicker": "Galerie",
      "esp.gallery.title": "Des expériences inoubliables",
      "esp.gallery.text": "Dîners des vins, célébrations privées et rencontres à table. Chaque image est une invitation à imaginer votre prochain événement au Paraíso.",
      "esp.gallery.loading": "Chargement des photos...",
      "esp.gallery.empty": "Il n'y a pas encore de photos dans cette section. Revenez plus tard pour découvrir nos événements.",
      "esp.gallery.imageError": "Impossible de charger cette photo.",
      "esp.gallery.viewProgram": "Voir le programme",
      "esp.gallery.openAria": "Ouvrir le programme de {title}",
      "esp.note": "Vous souhaitez organiser un événement spécial chez nous ? Écrivez à",
      "esp.photo1.title": "Dîner des vins · Novembre",
      "esp.photo1.date": "19 novembre · 20 h",
      "esp.photo1.desc": "Une soirée de vin, de gastronomie et de bonne compagnie, avec un menu d'accords de la Quinta do Fojo."
    },

    es: {
      "lang.label": "Idioma",
      "nav.main": "Navegación principal",
      "nav.mobile": "Navegación móvil",
      "nav.openMenu": "Abrir menú",
      "nav.home": "Inicio",
      "nav.allEvents": "Todos los eventos",
      "nav.special": "Eventos especiales",
      "nav.villas": "Villas",
      "nav.reception": "Recepción",
      "nav.restaurantMenu": "Carta del restaurante",
      "nav.spaMenu": "Carta del spa",
      "nav.agenda": "Agende su reunión",
      "nav.callReception": "Llamar a recepción",
      "nav.eventContacts": "Contactos para eventos",
      "nav.receptionBookings": "Recepción y reservas",

      "footer.tagline": "Un lugar para alojarse, respirar y estar presente. Villas, restaurante, spa y eventos en un solo refugio.",
      "footer.about": "El Paraíso",
      "footer.services": "Servicios",
      "footer.contacts": "Contactos",
      "footer.information": "Información",
      "footer.events": "Eventos",
      "footer.eventsBiz": "Eventos de empresa",
      "footer.celebrations": "Celebraciones",
      "footer.catering": "Catering",
      "footer.hen": "Despedidas de soltera",
      "footer.wellness": "Bienestar",
      "footer.languages": "Idiomas",
      "footer.callReception": "Llamar a recepción",
      "footer.executiveMenu": "Menú ejecutivo",
      "footer.exhibition": "Exposición actual",
      "footer.rnet": "Establecimiento turístico · RNET 1461",
      "footer.privacy": "Política de privacidad",
      "footer.terms": "Términos y condiciones",
      "footer.complaints": "Libro de reclamaciones",
      "footer.legal": "Información legal",
      "footer.aboutNav": "El Paraíso",
      "footer.eventsNav": "Eventos",
      "footer.servicesNav": "Servicios",
      "footer.contactsNav": "Contactos",
      "footer.location": "Pevidém · Guimarães",

      "index.title": "Información | Paraíso Villas & Spa",
      "index.desc": "Información para huéspedes de Paraíso Villas & Spa, en Guimarães. Elija su idioma y consulte los servicios, las cartas y los eventos.",
      "home.hero.title": "Bienvenido",
      "home.hero.lead": "Información para huéspedes. Elija su idioma y descubra todo lo que necesita para su estancia en Paraíso.",
      "home.hero.cta": "Elija su idioma",
      "home.hero.call": "Llamar a recepción",
      "home.hero.meta.restaurant": "Restaurante",
      "home.hero.meta.spa": "Health Club & Spa",
      "home.lang.kicker": "Información / Information",
      "home.lang.title": "Elija su idioma",
      "home.lang.sub": "Choose your language · Choisissez votre langue · Elige tu idioma",
      "home.help.kicker": "¿Necesita ayuda?",
      "home.help.title": "Llame a un colaborador",
      "home.help.text": "¿No hay nadie en recepción? Deje el número de su habitación o su nombre y avisaremos al equipo.",
      "home.help.placeholder": "Nº de habitación o nombre (opcional)",
      "home.help.button": "Llamar a recepción",
      "home.help.cooldown": "Ya hemos llamado a recepción. Espere un momento, por favor.",
      "home.help.sending": "Enviando...",
      "home.help.success": "Ya hemos avisado a recepción. Espere un momento, por favor.",
      "home.help.error": "No se pudo enviar el aviso ({error}). Vuelva a intentarlo en un momento.",
      "home.services.kicker": "Durante la estancia",
      "home.services.title": "Todo a un toque",
      "home.services.text": "Consulte las cartas, descubra los eventos y conozca las experiencias que Paraíso tiene para usted.",
      "home.card.events.title": "Eventos",
      "home.card.events.text": "Celebraciones, eventos de empresa, catering y experiencias de bienestar en un entorno único.",
      "home.card.events.link": "Descubrir eventos",
      "home.card.special.title": "Eventos especiales",
      "home.card.special.text": "Cenas vinícolas y encuentros que ya han tenido lugar en Paraíso. Inspiración para su próximo evento.",
      "home.card.special.link": "Ver galería",
      "home.card.restaurant.title": "Carta del restaurante",
      "home.card.restaurant.text": "Cocina de la abuela hecha por el nieto. Sabores portugueses con una mirada contemporánea.",
      "home.card.restaurant.link": "Ver carta",
      "home.card.spa.title": "Carta del spa",
      "home.card.spa.text": "Masajes, tratamientos y rituales de bienestar para bajar el ritmo y recuperar el equilibrio.",
      "home.card.spa.link": "Ver carta",
      "home.card.executive.title": "Menú ejecutivo",
      "home.card.executive.text": "Una propuesta práctica y cuidada para almuerzos de trabajo y pausas más largas.",
      "home.card.executive.link": "Ver menú",
      "home.contact.kicker": "Recepción y reservas",
      "home.contact.title": "Estamos aquí para usted",
      "home.contact.text": "Para cualquier duda durante su estancia, hable con nuestra recepción. Estaremos encantados de ayudar.",
      "home.contact.button": "Llamar a recepción",
      "info.lead": "Todo lo que necesita saber para disfrutar de su estancia.",
      "info.subtitle": "Información para huéspedes",
      "info.hotelAlt": "Información del hotel en español",
      "info.restaurantAlt": "Información del restaurante en español",
      "info.gymAlt": "Información del gimnasio en español",
      "info.exhibitionTitle": "Exposición actual",
      "info.exhibitionAlt": "Exposición actual de cuadros en el hotel",
      "info.downloadMenu": "Descargar la carta",
      "info.downloadSpa": "Descargar la lista de masajes",
      "info.viewMenu": "Ver menú ejecutivo",
      "info.back": "← Elegir otro idioma",
      "alert.menu": "Menú Ejecutivo\n\nEl Menú Ejecutivo está disponible de martes a viernes.\n\nGracias por su comprensión.",

      "eventos.title": "Eventos | Paraíso Villas & Spa",
      "eventos.desc": "Descubra los eventos de Paraíso Villas & Spa, en Guimarães: eventos de empresa, celebraciones, catering, despedidas de soltera y experiencias de bienestar.",
      "eventos.hero.lead": "Los momentos especiales merecen un lugar a la altura. Descubra las posibilidades que tenemos para usted.",
      "eventos.hero.alt": "Celebración en Paraíso Villas & Spa",
      "eventos.intro.kicker": "Su evento",
      "eventos.intro.title": "A medida",
      "eventos.intro.text": "Desde el primer boceto hasta el último brindis, creamos experiencias con identidad, cuidado y tiempo. Descubra las ocasiones que podemos ayudarle a organizar.",
      "eventos.nav.empresariais": "Empresas",
      "eventos.nav.aniversarios": "Cumpleaños",
      "eventos.nav.brunch": "Brunch & Coffee Break",
      "ev.empresariais.index": "01 / Eventos",
      "ev.empresariais.title": "Reuniones y eventos de empresa",
      "ev.empresariais.body": "Paraíso combina naturaleza, confort y versatilidad para crear eventos de empresa memorables. Con espacios exclusivos, alojamiento, gastronomía y un equipo dedicado, ofrecemos soluciones completas para reuniones, formaciones, lanzamientos de producto, team building y otros eventos de empresa, con una experiencia personalizada.",
      "ev.celebracoes.index": "02 / Celebraciones",
      "ev.celebracoes.title": "Bautizos, comuniones y bodas",
      "ev.celebracoes.body": "Hay días que merecen celebrarse con todo el cariño. Creamos el ambiente perfecto para reunir a familiares y amigos, celebrar nuevas etapas y transformar momentos especiales en recuerdos inolvidables. Desde la decoración hasta la gastronomía, cada detalle está pensado para hacer que el día sea verdaderamente único.",
      "ev.aniversarios.index": "03 / Celebraciones",
      "ev.aniversarios.title": "Cumpleaños y celebraciones",
      "ev.aniversarios.lead": "Un año más. Mil razones para celebrar.",
      "ev.aniversarios.body": "Hay momentos que piden una celebración a la altura. Un cumpleaños especial, una fecha señalada o simplemente las ganas de reunir a quienes más importan. En Paraíso Villas & Spa, cada fiesta gana personalidad, encanto y el escenario ideal para celebrar sin prisas.",
      "ev.catering.index": "04 / Gastronomía",
      "ev.catering.title": "Catering y gastronomía",
      "ev.catering.lead": "Sabores que reúnen. Experiencias que sorprenden.",
      "ev.catering.body": "Porque todos los grandes momentos también se celebran a la mesa. Una propuesta gastronómica pensada para sorprender, con sabores que despiertan los sentidos y soluciones adaptadas a la naturaleza de cada evento. Llevamos el placer de recibir bien a cada ocasión, con atención al detalle y al gusto de cada anfitrión. Podemos recibirle en nuestra casa o ir hasta la suya.",
      "ev.despedidas.index": "05 / Momentos especiales",
      "ev.despedidas.title": "Despedidas de soltera",
      "ev.despedidas.lead": "Una amistad. Una nueva aventura. Mil historias que contar.",
      "ev.despedidas.body": "Antes del gran día, celebren todo lo que las une. Un encuentro entre amigas, momentos de distensión, experiencias especiales y tiempo para disfrutar de cada instante. Creamos el escenario ideal para una despedida de soltera con personalidad, complicidad y ese toque de magia que marca la diferencia.",
      "ev.wellness.index": "06 / Bienestar",
      "ev.wellness.title": "Retiros y experiencias de bienestar",
      "ev.wellness.lead": "Baje el ritmo. Respire. Reconecte.",
      "ev.wellness.body": "Hay momentos en los que el mejor plan es parar. Encuentre espacio para respirar, recuperar el equilibrio y volver a lo esencial. Paraíso Villas & Spa le invita a crear retiros y experiencias de bienestar donde la tranquilidad del entorno, el cuidado y el tiempo para sí mismo adquieren un nuevo significado.",
      "ev.brunch.index": "07 / Gastronomía",
      "ev.brunch.title": "Brunch, coffee break y lunch box",
      "ev.brunch.lead": "Buenos momentos. Grandes ideas.",
      "ev.brunch.body1": "Convertimos cada pausa en una experiencia de sabor. Desde el brunch al coffee break, pasando por las lunch boxes, creamos soluciones gastronómicas prácticas y cuidadas para reuniones, eventos de empresa, encuentros profesionales, momentos en familia o entre amigos.",
      "ev.brunch.body2": "Porque los grandes negocios y las amistades también se hacen a la mesa.",
      "eventos.talk": "Hable con nosotros",
      "eventos.contact.kicker": "Planifiquemos juntos",
      "eventos.contact.title": "Su evento empieza aquí",
      "eventos.contact.text": "Póngase en contacto con nosotros para compartir su idea y descubrir las posibilidades para su evento.",
      "eventos.contact.personalize": "Personalice su evento",

      "esp.title": "Eventos especiales | Paraíso Villas & Spa",
      "esp.desc": "Galería de eventos especiales de Paraíso Villas & Spa. Cenas vinícolas, celebraciones y experiencias que ya han tenido lugar en Paraíso.",
      "esp.hero.lead": "Momentos únicos. Experiencias memorables. Un recuerdo de algunos de los encuentros que ya han tenido lugar en Paraíso.",
      "esp.hero.alt": "Champán preparado para un evento especial en Paraíso",
      "esp.hero.cta": "Ver galería",
      "esp.gallery.kicker": "Galería",
      "esp.gallery.title": "Experiencias que perduran",
      "esp.gallery.text": "Cenas vinícolas, celebraciones privadas y encuentros a la mesa. Cada imagen es una invitación a imaginar su próximo evento en Paraíso.",
      "esp.gallery.loading": "Cargando fotografías...",
      "esp.gallery.empty": "Aún no hay fotografías en esta sección. Vuelva más tarde para descubrir nuestros eventos.",
      "esp.gallery.imageError": "No se pudo cargar esta fotografía.",
      "esp.gallery.viewProgram": "Ver programa",
      "esp.gallery.openAria": "Abrir el programa de {title}",
      "esp.note": "¿Quiere organizar un evento especial con nosotros? Escriba a",
      "esp.photo1.title": "Cena vinícola · Noviembre",
      "esp.photo1.date": "19 de noviembre · 20:00",
      "esp.photo1.desc": "Una noche de vino, gastronomía y buena compañía, con un menú de maridaje de Quinta do Fojo."
    }
  };

  let current = "pt";

  function isSupported(code) {
    return SUPPORTED.indexOf(code) !== -1;
  }

  function detect() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = (params.get("lang") || "").toLowerCase().slice(0, 2);
      if (isSupported(fromUrl)) return { lang: fromUrl, persist: true };
    } catch (e) {}

    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (isSupported(saved)) return { lang: saved, persist: false };
    } catch (e) {}

    const list =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "pt"];

    for (let i = 0; i < list.length; i += 1) {
      const code = String(list[i] || "").toLowerCase().slice(0, 2);
      if (isSupported(code)) return { lang: code, persist: false };
    }

    return { lang: "pt", persist: false };
  }

  function t(key, vars) {
    const table = DICT[current] || DICT.pt;
    let value = table[key];
    if (value === undefined) value = DICT.pt[key];
    if (value === undefined) value = key;

    if (vars) {
      Object.keys(vars).forEach((name) => {
        value = value.replace(new RegExp("\\{" + name + "\\}", "g"), vars[name]);
      });
    }

    return value;
  }

  function apply(lang, options) {
    const opts = options || {};
    current = isSupported(lang) ? lang : "pt";

    if (opts.persist) {
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch (e) {}
    }

    const htmlLang = HTML_LANG[current] || "pt-PT";
    document.documentElement.setAttribute("lang", htmlLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    const page = document.body.getAttribute("data-page");
    const meta = page && PAGE_META[page];
    if (meta) {
      document.title = t(meta.title);
      const description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute("content", t(meta.description));
    }

    document.querySelectorAll("[data-set-lang]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.getAttribute("data-set-lang") === current)
      );
    });

    document.querySelectorAll("[data-language-card]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.getAttribute("data-language-card") === current)
      );
    });

    document.querySelectorAll("[data-lang-code]").forEach((el) => {
      el.textContent = current.toUpperCase();
    });

    closeLanguageMenus();

    document.dispatchEvent(
      new CustomEvent("languagechange", { detail: { lang: current } })
    );
  }

  function closeLanguageMenus() {
    document.querySelectorAll("[data-lang-menu]").forEach((menu) => {
      const panel = menu.querySelector(".lang-menu__panel");
      const toggle = menu.querySelector(".lang-menu__toggle");
      if (panel) panel.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  }

  function setupLanguageMenus() {
    document.querySelectorAll("[data-lang-menu]").forEach((menu) => {
      const panel = menu.querySelector(".lang-menu__panel");
      const toggle = menu.querySelector(".lang-menu__toggle");
      if (!panel || !toggle) return;

      toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const willOpen = panel.hidden;
        closeLanguageMenus();
        if (willOpen) {
          panel.hidden = false;
          toggle.setAttribute("aria-expanded", "true");
        }
      });

      panel.addEventListener("click", (event) => {
        event.stopPropagation();
      });
    });

    document.addEventListener("click", closeLanguageMenus);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLanguageMenus();
    });

    document.querySelectorAll("[data-set-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        apply(button.getAttribute("data-set-lang"), { persist: true });
      });
    });
  }

  function init() {
    const detected = detect();
    setupLanguageMenus();
    apply(detected.lang, { persist: detected.persist });
  }

  window.ParaisoI18N = {
    apply: apply,
    t: t,
    detect: detect,
    dictionary: DICT,
    get current() {
      return current;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
