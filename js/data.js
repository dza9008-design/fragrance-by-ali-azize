const STORAGE_KEYS = {
  products: 'maison_oliva_products_v2',
  orders: 'maison_oliva_orders_v2',
  lang: 'maison_oliva_lang_v2'
};

const COLOR_SWATCHES = {
  'أخضر زيتوني': '#3D4A3A',
  'Olive': '#3D4A3A',
  'بيج فاتح': '#EFEAE0',
  'Beige Clair': '#EFEAE0',
  'أسود مطفي': '#1E241D',
  'Noir Mat': '#1E241D',
  'ذهبي عتيق': '#A68A56',
  'Or Vieilli': '#A68A56'
};

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    category: 'unisex',
    price: 145,
    name: { ar: 'أوليفا نوار إكستريه', fr: 'Oliva Noir Extrait' },
    desc: {
      ar: 'مزيج راقٍ من أوراق الزيتون، البخور المدخن، والعنبر الدافئ بثبات طويل.',
      fr: 'Un accord raffiné de feuille d’olivier, encens fumé et ambre chaud.'
    },
    volumes: ['50ml', '100ml', '150ml'],
    concentrations: ['EDP', 'Extrait'],
    boxColors: ['أخضر زيتوني', 'بيج فاتح', 'أسود مطفي'],
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'p2',
    category: 'men',
    price: 130,
    name: { ar: 'سدر الأطلس الرجالي', fr: 'Cèdre de l’Atlas Homme' },
    desc: {
      ar: 'افتتاحية حمضية من البرغموت تتطور إلى قلب خشبي من الأرز والنجيل الهندي.',
      fr: 'Ouverture hespéridée de bergamote évoluant vers un cœur boisé de cèdre.'
    },
    volumes: ['50ml', '100ml', '150ml'],
    concentrations: ['EDT', 'EDP', 'Extrait'],
    boxColors: ['أخضر زيتوني', 'أسود مطفي', 'بيج فاتح'],
    images: [
      'https://images.unsplash.com/photo-1587017536413-d8e5b6f3f6c6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80'
    ]
  },
  {
    id: 'p3',
    category: 'women',
    price: 138,
    name: { ar: 'زهر اللوز والياسمين', fr: 'Fleur d’Amande & Jasmin' },
    desc: {
      ar: 'أنوثة ناعمة تجمع بين زهر اللوز الأبيض، الفانيليا الطبيعية، والمسك الكريمي.',
      fr: 'Féminité délicate mêlant fleur d’amande blanche, vanille et musc.'
    },
    volumes: ['50ml', '100ml'],
    concentrations: ['EDP', 'Extrait'],
    boxColors: ['بيج فاتح', 'أخضر زيتوني', 'ذهبي عتيق'],
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=80'
    ]
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'MO-1042',
    customer: 'ياسين بن علي',
    phone: '0550123456',
    city: 'الجزائر العاصمة',
    productName: 'أوليفا نوار إكستريه',
    volume: '100ml',
    concentration: 'Extrait',
    boxColor: 'أخضر زيتوني',
    qty: 1,
    total: 190,
    status: 'pending'
  },
  {
    id: 'MO-1041',
    customer: 'أمينة منصوري',
    phone: '0661987654',
    city: 'وهران',
    productName: 'زهر اللوز والياسمين',
    volume: '50ml',
    concentration: 'EDP',
    boxColor: 'بيج فاتح',
    qty: 2,
    total: 276,
    status: 'delivered'
  }
];

const STATUS_META = {
  pending: { key: 'statusPending', cls: 'st-pending' },
  confirmed: { key: 'statusConfirmed', cls: 'st-confirmed' },
  shipped: { key: 'statusShipped', cls: 'st-shipped' },
  delivered: { key: 'statusDelivered', cls: 'st-delivered' },
  cancelled: { key: 'statusCancelled', cls: 'st-cancelled' }
};

const I18N = {
  ar: {
    brandSub: 'دار أوليفا للعطور',
    heroEyebrow: 'إصدارات زيتونية فاخرة',
    heroTitle: 'عطور تُصاغ بهدوء وتبقى في الذاكرة',
    heroDesc: 'تشكيلة مختارة من العطور الرجالية والنسائية والأونيساكس مع تخصيص السعة والتركيز ولون العلبة عند الطلب.',
    exploreCatalog: 'تصفح المجموعة',
    catalogTitle: 'المجموعة العطرية',
    catAll: 'الكل',
    catMen: 'عطور رجالية',
    catWomen: 'عطور نسائية',
    catUnisex: 'أونيساكس',
    orderNow: 'اطلب الآن',
    chooseVolume: 'سعة العطر',
    chooseConcentration: 'درجة التركيز',
    chooseBoxColor: 'لون العلبة',
    customerName: 'الاسم الكامل',
    customerPhone: 'رقم الهاتف',
    customerCity: 'المدينة / العنوان',
    qty: 'الكمية',
    totalPrice: 'الإجمالي المستحق',
    confirmOrder: 'تأكيد الطلب الآن',
    currency: 'د.ج',
    dashTitle: 'لوحة التحكم والمبيعات',
    dashSub: 'مراقبة الطلبات حسب الحالة، تتبع الإيرادات، وإضافة أو حذف المنتجات.',
    ordersTab: 'الطلبات والمبيعات',
    productsTab: 'المنتجات',
    addProductBtn: '+ إضافة منتج',
    addProductTitle: 'إضافة عطر جديد',
    prodNameAr: 'اسم العطر (عربي)',
    prodNameFr: 'اسم العطر (فرنسي)',
    prodCategory: 'القسم',
    prodPrice: 'السعر الأساسي',
    prodVolumes: 'متغيرات السعة (مفصولة بفاصلة)',
    prodConcentrations: 'درجات التركيز (مفصولة بفاصلة)',
    prodBoxColors: 'ألوان العلبة (مفصولة بفاصلة)',
    prodImages: 'صور العطر (رفع عدة صور أو روابط)',
    prodDescAr: 'الوصف (عربي)',
    prodDescFr: 'الوصف (فرنسي)',
    saveProduct: 'حفظ المنتج في المتجر',
    colOrder: '#',
    colCustomer: 'العميل',
    colPerfume: 'العطر والتخصيص',
    colTotal: 'الإجمالي',
    colStatus: 'الحالة',
    colAction: 'تحديث الحالة',
    colProduct: 'العطر',
    colCategory: 'القسم',
    colPrice: 'السعر',
    colDelete: 'حذف',
    statusAll: 'الكل',
    statusPending: 'قيد الانتظار',
    statusConfirmed: 'مؤكد',
    statusShipped: 'قيد التوصيل',
    statusDelivered: 'تم التسليم',
    statusCancelled: 'ملغى',
    kpiRevenue: 'إجمالي المبيعات',
    kpiOrders: 'عدد الطلبات',
    kpiPending: 'قيد الانتظار',
    kpiProducts: 'عدد العطور',
    toastOrderSaved: 'تم تسجيل طلبك بنجاح',
    toastProductSaved: 'تمت إضافة العطر إلى المتجر',
    toastProductDeleted: 'تم حذف المنتج',
    toastStatusUpdated: 'تم تحديث حالة الطلب'
  },
  fr: {
    brandSub: 'Maison de Parfumerie',
    heroEyebrow: 'Créations Olivées d’Exception',
    heroTitle: 'Des parfums composés avec calme, gravés dans la mémoire',
    heroDesc: 'Une sélection masculine, féminine et unisexe avec personnalisation du flacon, de la concentration et du coffret.',
    exploreCatalog: 'Découvrir la collection',
    catalogTitle: 'Collection Olfactive',
    catAll: 'Tous',
    catMen: 'Hommes',
    catWomen: 'Femmes',
    catUnisex: 'Unisexe',
    orderNow: 'Commander',
    chooseVolume: 'Contenance',
    chooseConcentration: 'Concentration',
    chooseBoxColor: 'Couleur du coffret',
    customerName: 'Nom complet',
    customerPhone: 'Téléphone',
    customerCity: 'Ville / Adresse',
    qty: 'Quantité',
    totalPrice: 'Total estimé',
    confirmOrder: 'Confirmer la commande',
    currency: 'EUR',
    dashTitle: 'Tableau de bord & Ventes',
    dashSub: 'Suivi des commandes par statut, chiffre d’affaires et gestion des parfums.',
    ordersTab: 'Commandes & Ventes',
    productsTab: 'Parfums',
    addProductBtn: '+ Ajouter un parfum',
    addProductTitle: 'Ajouter un nouveau parfum',
    prodNameAr: 'Nom du parfum (Arabe)',
    prodNameFr: 'Nom du parfum (Français)',
    prodCategory: 'Catégorie',
    prodPrice: 'Prix de base',
    prodVolumes: 'Contenances (séparées par virgule)',
    prodConcentrations: 'Concentrations (séparées par virgule)',
    prodBoxColors: 'Couleurs du coffret (séparées par virgule)',
    prodImages: 'Photos (fichiers multiples ou URLs)',
    prodDescAr: 'Description (Arabe)',
    prodDescFr: 'Description (Français)',
    saveProduct: 'Enregistrer dans la boutique',
    colOrder: '#',
    colCustomer: 'Client',
    colPerfume: 'Parfum & Options',
    colTotal: 'Total',
    colStatus: 'Statut',
    colAction: 'Statut',
    colProduct: 'Parfum',
    colCategory: 'Catégorie',
    colPrice: 'Prix',
    colDelete: 'Supprimer',
    statusAll: 'Tous',
    statusPending: 'En attente',
    statusConfirmed: 'Confirmée',
    statusShipped: 'En livraison',
    statusDelivered: 'Livrée',
    statusCancelled: 'Annulée',
    kpiRevenue: 'Chiffre d’affaires',
    kpiOrders: 'Commandes',
    kpiPending: 'En attente',
    kpiProducts: 'Parfums',
    toastOrderSaved: 'Commande enregistrée avec succès',
    toastProductSaved: 'Parfum ajouté à la boutique',
    toastProductDeleted: 'Parfum supprimé',
    toastStatusUpdated: 'Statut mis à jour'
  }
};

function loadProducts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.products)) || DEFAULT_PRODUCTS;
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.orders)) || DEFAULT_ORDERS;
  } catch {
    return DEFAULT_ORDERS;
  }
}

function saveProducts(list) {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(list));
}

function saveOrders(list) {
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(list));
}

function getLang() {
  return localStorage.getItem(STORAGE_KEYS.lang) || 'ar';
}

function setLang(newLang) {
  localStorage.setItem(STORAGE_KEYS.lang, newLang);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}