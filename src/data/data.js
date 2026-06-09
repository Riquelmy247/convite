const weddingData = {
  couple: {
    bride: "Annaylle",
    groom: "Riquelmy",
    initials: "AR",
    fullNames: "Annaylle & Riquelmy",
  },

  hero: {
    quote:
      "O amor não consiste em olhar um para o outro, mas sim em olhar juntos na mesma direção.",
    invitation: "Convidam você para celebrar este momento tão especial.",
    date: "13 de Março de 2027",
    time: "16h00",
  },

  event: {
    dateISO: "2027-03-13T16:00:00",
    ceremony: {
      title: "Recepção e Cerimônia",
      venue: "Spaço Verde",
      address: "Anel Viário St. Oeste - Luizote de Freitas, Uberlândia - MG, 38400-402",
      time: "16h00",
    },
  },

  story: {
    title: "Nossa História",
    text: "Uma história que começou na adolescência, quando dois corações se encontraram e descobriram que o amor podia ser lar. Entre sonhos, risadas e planos, fomos crescendo juntos e aprendendo que o melhor de nós só existe quando estamos um ao lado do outro. Celebramos não apenas um dia, mas a promessa de uma vida inteira feita de amor e fé.",
    imageAlt: "Annaylle e Riquelmy em um momento especial",
  },

  photoSections: [
    {
      id: "section1",
      layout: "image-left",
      title: "Um amor que floresce",
      text: "Como as flores que desabrocham na primavera, nosso amor cresceu com delicadeza e intensidade, enraizado na confiança e no respeito mútuo.",
      imageKey: "section1",
      imageAlt: "Casal em momento romântico",
    },
    {
      id: "section2",
      layout: "image-right",
      title: "Juntos, sempre",
      text: "Cada sorriso, cada abraço e cada conquista nos trouxe até aqui. Agora, queremos celebrar essa união cercados das pessoas que amamos.",
      imageKey: "section2",
      imageAlt: "Casal celebrando juntos",
    },
  ],

  photos: {
    hero: "./images/casal1.jpg",
    story: "./images/foto.jpg",
    section1: "./images/casal3.jpg",
    section2: "./images/casal4.jpg",
    fullWidth: "./images/casal1.jpg",
  },

  countdown: {
    title: "Contagem Regressiva",
    labels: {
      days: "Dias",
      hours: "Horas",
      minutes: "Minutos",
      seconds: "Segundos",
    },
  },

  actions: {
    title: "Informações",
    cards: [
      {
        id: "location",
        icon: "MapPin",
        title: "Localização",
        description: "Veja como chegar ao local do evento",
      },
      {
        id: "confirmation",
        icon: "CheckCircle",
        title: "Confirmar Presença",
        description: "Envie sua confirmação pelo WhatsApp",
      },
      {
        id: "giftList",
        icon: "Gift",
        title: "Lista de Presentes",
        description: "Escolha um presente especial para nós",
      },
      {
        id: "pix",
        icon: "Heart",
        title: "PIX",
        description: "Contribua com nossa nova jornada",
      },
    ],
  },

  location: {
    mapsUrl:
      "https://maps.app.goo.gl/nzTMehMBGW4YCMWH8",
  },

  confirmation: {
    whatsappUrl:
      "https://wa.me/5534992308318?text=Olá!%20Confirmo%20minha%20presença%20no%20casamento%20de%20Annaylle%20e%20Riquelmy.%20🎉",
    shareMessage:
      "Você está convidado(a) para o casamento de Annaylle & Riquelmy! 💚 13 de Março de 2027 às 16h00.",
  },

  giftList: {
    url: "https://www.exemplo.com/lista-de-presentes",
  },

  pix: {
    beneficiary: "Annaylle & Riquelmy",
    beneficiaryLabel: "Favorecido",
    key: "34992308318",
    keyLabel: "Chave PIX",
    qrCode: "/images/pix-qrcode.png",
    qrCodeAlt: "QR Code PIX",
    copySuccess: "Chave PIX copiada com sucesso!",
    modalTitle: "Contribua via PIX",
    copyButton: "Copiar chave",
    closeButton: "Fechar",
  },

  navbar: {
    links: [
      { id: "hero", label: "Início", icon: "Home" },
      { id: "countdown", label: "Contagem", icon: "Clock" },
      { id: "story", label: "História", icon: "Heart" },
      { id: "actions", label: "Informações", icon: "Info" },
      { id: "event", label: "Evento", icon: "MapPin" },
    ],
  },

  footer: {
    message:
      "Estamos ansiosos para celebrar esse dia inesquecível com você.",
    copyright: "Annaylle & Riquelmy — 2027",
  },

  loading: {
    text: "Carregando convite...",
  },

  backToTop: {
    label: "Voltar ao topo",
  },

  seo: {
    title: "Annaylle & Riquelmy — Casamento",
    description:
      "Convite de casamento de Annaylle & Riquelmy — 13 de Março de 2027. Celebre conosco este momento especial.",
  },

  colors: {
    primary: "#2F4F3E",
    secondary: "#94b08c",
    white: "#FFFFFF",
  },
};

export default weddingData;
