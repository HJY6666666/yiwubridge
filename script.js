const WHATSAPP_CONFIG = {
  phoneNumber: "8618626859896",
  defaultMessage: "Hello YiwuBridge, I want help with Yiwu sourcing.",
  inlineDefaultMessage: "Hello YiwuBridge, I read your sourcing guide and want help with my product list.",
  floatingMessage: "Hello YiwuBridge, I want help with Yiwu sourcing.",
  replyLabel: "Online | Reply within 5 mins"
};

const visitorGreeter = document.querySelector(".visitor-greeter");
if (visitorGreeter && window.matchMedia("(min-width: 768px)").matches) {
  visitorGreeter.open = true;
}

const translations = {
  en: {
    nav: { services: "Services", sourcing: "Yiwu sourcing", supplier: "Supplier matching", logistics: "Warehouse and logistics", products: "Products", support: "Support", audit: "Supplier audit", quality: "Quality control", photo: "Product photography", blog: "Blog", cases: "Cases", contact: "Contact", language: "Language" },
    hero: {
      eyebrow: "Yiwu sourcing agent for global buyers",
      title: "Yiwu sourcing agent for supplier quotes, QC and shipping",
      subtitle: "Send a product link or reference, your order quantity and destination country. Our Yiwu team compares suppliers, checks quality and coordinates consolidated shipping.",
      cta: "Get a free sourcing quote",
      secondary: "Explore categories"
    },
    stats: { suppliers: "10,000+", suppliersLabel: "Verified suppliers", categories: "50,000+", categoriesLabel: "Product options", response: "2h", responseLabel: "Business-hour reply" },
    services: { eyebrow: "Built around the Yiwu market", title: "A practical Yiwu agent between buyers and China supply", body: "YiwuBridge gives importers, retailers, wholesalers, and e-commerce sellers a local team that can move from product discovery to shipment without losing control of cost, quality, or timing." },
    products: { eyebrow: "Product categories", title: "Source across Yiwu's strongest categories", body: "From small commodities to private-label collections, we match your target price, quality level, packaging, and compliance requirements." },
    callout: { title: "Can't find your desired category?", body: "Send us your product photos, links, or specs. A sourcing specialist will reply with the next step.", cta: "Get sourcing help" },
    compare: { eyebrow: "More than an online marketplace", title: "We do what listings cannot do for you", body: "Your Yiwu team checks suppliers offline, negotiates details in Chinese, handles samples, inspects goods, and consolidates mixed orders before export." },
    value: { eyebrow: "Value-added support", title: "Services that reduce hidden supply-chain costs" },
    cases: { eyebrow: "Buyer stories", title: "Trusted by importers building repeat China supply", body: "We help new buyers start carefully and experienced buyers regain visibility across price, production, packaging, and shipment." },
    contact: { eyebrow: "Start sourcing", title: "Request a Yiwu sourcing quote for supplier verification, QC and shipping", body: "Send product links, photos or an RFQ with your quantity, destination and packaging needs. We will recommend the practical sourcing route.", point1: "Yiwu Market, 1688 and Taobao supplier verification with quotation comparison", point2: "Sample approval, quality control inspection, private-label packaging and warehouse consolidation", point3: "Amazon FBA preparation and China export shipping support for global buyers" },
    form: { name: "Full name", email: "Email", whatsapp: "WhatsApp", country: "Country", category: "Interested categories", budget: "Purchase budget", links: "Product links or reference URLs", files: "Upload product photos or specs", message: "Inquiry details", submit: "Submit inquiry", success: "Thanks. Your inquiry has been sent to YiwuBridge." },
    footer: { body: "Yiwu sourcing, supplier management, inspection, consolidation, and export support for global buyers.", office: "Yiwu Office", address: "No. 2, Building 22, Xingzhong Community, Chouzhou North Road, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province, China", languages: "Support Languages" }
  },
  es: {
    nav: { services: "Servicios", sourcing: "Compras en Yiwu", supplier: "Matching proveedores", logistics: "Almacén y logística", products: "Productos", support: "Soporte", audit: "Auditoría proveedor", quality: "Control de calidad", photo: "Fotografía producto", blog: "Blog", cases: "Casos", contact: "Contacto", language: "Idioma" },
    hero: { eyebrow: "Agente de compras en Yiwu", title: "Compra millones de productos desde Yiwu y China", subtitle: "Un solo equipo para buscar proveedores, negociar precios, controlar calidad, consolidar almacén y enviar al exterior.", cta: "Cuéntanos tu necesidad", secondary: "Ver categorías" },
    stats: { suppliers: "10.000+", suppliersLabel: "Proveedores verificados", categories: "50,000+", categoriesLabel: "Opciones de producto", response: "2 h", responseLabel: "Respuesta laboral" },
    services: { eyebrow: "Basado en el mercado de Yiwu", title: "Un agente práctico entre compradores y suministro chino", body: "YiwuBridge ofrece a importadores, minoristas, mayoristas y e-commerce un equipo local que gestiona desde la búsqueda hasta el envío." },
    products: { eyebrow: "Categorías", title: "Compra en las categorías fuertes de Yiwu", body: "Ajustamos precio objetivo, calidad, empaque y requisitos de cumplimiento para productos pequeños y marcas privadas." },
    callout: { title: "¿No encuentras tu categoría?", body: "Envíanos fotos, enlaces o especificaciones. Un especialista responderá con el siguiente paso.", cta: "Pedir ayuda" },
    compare: { eyebrow: "Más que un marketplace", title: "Hacemos lo que una ficha no puede hacer", body: "El equipo revisa proveedores offline, negocia en chino, gestiona muestras, inspecciona y consolida pedidos mixtos." },
    value: { eyebrow: "Soporte adicional", title: "Servicios que reducen costes ocultos" },
    cases: { eyebrow: "Historias de compradores", title: "Confianza para importadores con compras recurrentes", body: "Ayudamos a nuevos compradores a empezar con cuidado y a compradores expertos a recuperar visibilidad." },
    contact: { eyebrow: "Empieza a comprar", title: "Cuéntale a YiwuBridge qué necesitas", body: "Comparte categoría, mercado, presupuesto y fecha. Prepararemos un plan práctico.", point1: "Búsqueda de proveedores y comparación de cotizaciones", point2: "Muestras, inspección y consolidación", point3: "Soporte en EN, ES, PT, FR, JA, RU y chino" },
    form: { name: "Nombre completo", email: "Email", whatsapp: "WhatsApp", country: "País", category: "Categorías de interés", budget: "Presupuesto", links: "Enlaces de producto o referencias", files: "Subir fotos o especificaciones", message: "Detalles", submit: "Enviar consulta", success: "Gracias. Tu consulta está lista para seguimiento." },
    footer: { body: "Compras en Yiwu, gestión de proveedores, inspección, consolidación y exportación.", office: "Oficina en Yiwu", address: "No. 2, Building 22, Xingzhong Community, Chouzhou North Road, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province, China", languages: "Idiomas de soporte" }
  },
  pt: {
    nav: { services: "Serviços", sourcing: "Compras em Yiwu", supplier: "Matching fornecedor", logistics: "Armazém e logística", products: "Produtos", support: "Suporte", audit: "Auditoria fornecedor", quality: "Controle qualidade", photo: "Foto de produto", blog: "Blog", cases: "Casos", contact: "Contato", language: "Idioma" },
    hero: { eyebrow: "Agente de compras em Yiwu", title: "Compre milhões de produtos de Yiwu e da China", subtitle: "Uma equipe para fornecedores, negociação, qualidade, consolidação em armazém e envio internacional.", cta: "Conte sua necessidade", secondary: "Ver categorias" },
    stats: { suppliers: "10.000+", suppliersLabel: "Fornecedores verificados", categories: "50,000+", categoriesLabel: "Opções de produto", response: "2 h", responseLabel: "Resposta em horário comercial" },
    services: { eyebrow: "Criado para o mercado de Yiwu", title: "Um agente prático entre compradores e a cadeia chinesa", body: "A YiwuBridge dá a importadores, varejistas, atacadistas e e-commerces uma equipe local do produto ao embarque." },
    products: { eyebrow: "Categorias", title: "Compre nas categorias fortes de Yiwu", body: "Atendemos preço-alvo, nível de qualidade, embalagem e conformidade para commodities e private label." },
    callout: { title: "Não encontrou sua categoria?", body: "Envie fotos, links ou especificações. Um especialista responderá com o próximo passo.", cta: "Pedir ajuda" },
    compare: { eyebrow: "Mais que marketplace", title: "Fazemos o que anúncios não fazem", body: "Verificamos fornecedores offline, negociamos em chinês, cuidamos de amostras, inspeção e consolidação." },
    value: { eyebrow: "Suporte adicional", title: "Serviços que reduzem custos ocultos" },
    cases: { eyebrow: "Histórias de compradores", title: "Confiança para importadores com compras recorrentes", body: "Ajudamos novos compradores a começar com cuidado e compradores experientes a ter mais visibilidade." },
    contact: { eyebrow: "Comece a comprar", title: "Conte à YiwuBridge o que você precisa", body: "Compartilhe categoria, mercado, orçamento e prazo. Prepararemos um plano prático.", point1: "Busca de fornecedores e comparação de preços", point2: "Amostras, inspeção e consolidação", point3: "Suporte em EN, ES, PT, FR, JA, RU e chinês" },
    form: { name: "Nome completo", email: "Email", whatsapp: "WhatsApp", country: "País", category: "Categorias de interesse", budget: "Orçamento", links: "Links do produto ou referencias", files: "Enviar fotos ou especificacoes", message: "Detalhes", submit: "Enviar consulta", success: "Obrigado. Sua consulta está pronta para acompanhamento." },
    footer: { body: "Compras em Yiwu, fornecedores, inspeção, consolidação e exportação.", office: "Escritório em Yiwu", address: "No. 2, Building 22, Xingzhong Community, Chouzhou North Road, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province, China", languages: "Idiomas de suporte" }
  },
  fr: {
    nav: { services: "Services", sourcing: "Sourcing Yiwu", supplier: "Matching fournisseur", logistics: "Entrepot et logistique", products: "Produits", support: "Support", audit: "Audit fournisseur", quality: "Controle qualite", photo: "Photo produit", blog: "Blog", cases: "Cas", contact: "Contact", language: "Langue" },
    hero: { eyebrow: "Agent sourcing a Yiwu", title: "Sourcez des millions de produits a Yiwu et en Chine", subtitle: "Une equipe pour fournisseurs, prix, qualite, consolidation et transport international.", cta: "Partager votre besoin", secondary: "Voir les categories" },
    stats: { suppliers: "10 000+", suppliersLabel: "Fournisseurs verifies", categories: "50,000+", categoriesLabel: "Options produit", response: "2 h", responseLabel: "Reponse ouvrable" },
    services: { eyebrow: "Ancre dans le marche de Yiwu", title: "Un agent pratique entre acheteurs et supply chain chinoise", body: "YiwuBridge accompagne importateurs, distributeurs, grossistes et e-commerces avec une equipe locale du sourcing a l'expedition." },
    products: { eyebrow: "Categories", title: "Sourcez dans les categories fortes de Yiwu", body: "Nous alignons prix cible, qualite, emballage et conformite pour produits courants et marques privees." },
    callout: { title: "Votre categorie n'est pas la?", body: "Envoyez photos, liens ou specs. Un specialiste repondra avec la prochaine etape.", cta: "Demander aide" },
    compare: { eyebrow: "Plus qu'une marketplace", title: "Nous faisons ce qu'une fiche ne fait pas", body: "Nous verifions hors ligne, negocions en chinois, gerons echantillons, inspections et consolidation." },
    value: { eyebrow: "Support additionnel", title: "Services qui reduisent les couts caches" },
    cases: { eyebrow: "Histoires acheteurs", title: "Un partenaire pour importateurs reguliers", body: "Nous aidons les nouveaux acheteurs a commencer prudemment et les plus experimentes a retrouver de la visibilite." },
    contact: { eyebrow: "Demarrer", title: "Dites a YiwuBridge ce qu'il vous faut", body: "Partagez categorie, marche, budget et delai. Nous preparons un plan pratique.", point1: "Recherche fournisseurs et comparaison devis", point2: "Echantillons, inspection et consolidation", point3: "Support EN, ES, PT, FR, JA, RU et chinois" },
    form: { name: "Nom complet", email: "Email", whatsapp: "WhatsApp", country: "Pays", category: "Categories visees", budget: "Budget", links: "Liens produit ou references", files: "Importer photos ou specifications", message: "Details", submit: "Envoyer", success: "Merci. Votre demande est prete pour suivi." },
    footer: { body: "Sourcing Yiwu, gestion fournisseurs, inspection, consolidation et export.", office: "Bureau Yiwu", address: "No. 2, Building 22, Xingzhong Community, Chouzhou North Road, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province, China", languages: "Langues de support" }
  },
  ja: {
    nav: { services: "サービス", sourcing: "義烏仕入れ", supplier: "仕入先マッチング", logistics: "倉庫と物流", products: "商品", support: "サポート", audit: "仕入先監査", quality: "品質管理", photo: "商品撮影", blog: "ブログ", cases: "事例", contact: "連絡先", language: "言語" },
    hero: { eyebrow: "義烏仕入れ代行", title: "義烏と中国から数百万点の商品を調達", subtitle: "仕入先探し、価格交渉、品質管理、倉庫集約、国際配送まで一つのチームで対応します。", cta: "要望を送る", secondary: "カテゴリを見る" },
    stats: { suppliers: "10,000+", suppliersLabel: "確認済み仕入先", categories: "50,000+", categoriesLabel: "調達可能商品", response: "2時間", responseLabel: "営業時間内返信" },
    services: { eyebrow: "義烏市場を中心に", title: "海外バイヤーと中国供給をつなぐ実務型エージェント", body: "YiwuBridgeは輸入業者、小売、卸、EC事業者に、商品発見から出荷まで現地チームを提供します。" },
    products: { eyebrow: "商品カテゴリ", title: "義烏の強いカテゴリで調達", body: "目標価格、品質、包装、規制要件に合わせて商品を探します。" },
    callout: { title: "希望カテゴリがありませんか？", body: "写真、リンク、仕様を送ってください。担当者が次のステップを返信します。", cta: "相談する" },
    compare: { eyebrow: "オンライン市場以上", title: "商品ページだけではできない仕事をします", body: "仕入先確認、中国語交渉、サンプル、検品、混載出荷を現地で管理します。" },
    value: { eyebrow: "付加サービス", title: "隠れたコストを抑えるサポート" },
    cases: { eyebrow: "バイヤー事例", title: "継続的な中国仕入れを支えるパートナー", body: "初めての買い付けも、既存サプライチェーンの見直しもサポートします。" },
    contact: { eyebrow: "仕入れ開始", title: "YiwuBridgeにご要望をお知らせください", body: "カテゴリ、市場、予算、希望時期を共有してください。実務的な調達案を作成します。", point1: "仕入先検索と見積比較", point2: "サンプル、検品、倉庫集約", point3: "EN / ES / PT / FR / JA / RU / 中文対応" },
    form: { name: "氏名", email: "メール", whatsapp: "WhatsApp", country: "国", category: "希望カテゴリ", budget: "予算", links: "商品リンクまたは参考URL", files: "商品写真または仕様書をアップロード", message: "詳細", submit: "送信", success: "ありがとうございます。お問い合わせ内容を確認します。" },
    footer: { body: "義烏仕入れ、仕入先管理、検品、集約、輸出サポート。", office: "義烏オフィス", address: "No. 2, Building 22, Xingzhong Community, Chouzhou North Road, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province, China", languages: "対応言語" }
  },
  ru: {
    nav: { services: "Услуги", sourcing: "Закупки в Иу", supplier: "Подбор поставщика", logistics: "Склад и логистика", products: "Товары", support: "Поддержка", audit: "Аудит поставщика", quality: "Контроль качества", photo: "Фото товаров", blog: "Блог", cases: "Кейсы", contact: "Контакты", language: "Язык" },
    hero: { eyebrow: "Агент по закупкам в Иу", title: "Закупайте миллионы товаров из Иу и Китая", subtitle: "Одна команда для поиска поставщиков, переговоров, контроля качества, консолидации и международной доставки.", cta: "Описать запрос", secondary: "Категории" },
    stats: { suppliers: "10 000+", suppliersLabel: "Проверенных поставщиков", categories: "50,000+", categoriesLabel: "Вариантов товаров", response: "2 ч", responseLabel: "Ответ в рабочее время" },
    services: { eyebrow: "Вокруг рынка Иу", title: "Практичный агент между покупателями и поставками из Китая", body: "YiwuBridge помогает импортерам, ритейлу, оптовикам и e-commerce пройти путь от поиска товара до отгрузки." },
    products: { eyebrow: "Категории", title: "Закупки в сильных категориях Иу", body: "Подбираем товары под целевую цену, качество, упаковку и требования рынка." },
    callout: { title: "Не нашли категорию?", body: "Отправьте фото, ссылки или спецификации. Специалист ответит с дальнейшими шагами.", cta: "Получить помощь" },
    compare: { eyebrow: "Больше, чем маркетплейс", title: "Мы делаем то, чего не делает карточка товара", body: "Проверяем поставщиков офлайн, ведем переговоры на китайском, работаем с образцами, инспекцией и консолидацией." },
    value: { eyebrow: "Дополнительная поддержка", title: "Услуги, снижающие скрытые расходы" },
    cases: { eyebrow: "Истории покупателей", title: "Надежный партнер для регулярных закупок", body: "Помогаем новым покупателям начать аккуратно, а опытным вернуть прозрачность цепочки поставок." },
    contact: { eyebrow: "Начать закупку", title: "Расскажите YiwuBridge, что вам нужно", body: "Укажите категорию, рынок, бюджет и сроки. Мы подготовим практичный план.", point1: "Поиск поставщиков и сравнение цен", point2: "Образцы, инспекция и консолидация", point3: "Поддержка на EN, ES, PT, FR, JA, RU и китайском" },
    form: { name: "Полное имя", email: "Email", whatsapp: "WhatsApp", country: "Страна", category: "Категории", budget: "Бюджет", links: "Ссылки на товар или примеры", files: "Загрузить фото или спецификации", message: "Детали", submit: "Отправить", success: "Спасибо. Запрос готов к обработке." },
    footer: { body: "Закупки в Иу, управление поставщиками, инспекция, консолидация и экспорт.", office: "Офис в Иу", address: "No. 2, Building 22, Xingzhong Community, Chouzhou North Road, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province, China", languages: "Языки поддержки" }
  },
  zh: {
    nav: { services: "服务", sourcing: "义乌采购", supplier: "供应商匹配", logistics: "仓储物流", products: "产品", support: "支持", audit: "供应商审核", quality: "质量控制", photo: "产品拍摄", blog: "博客", cases: "案例", contact: "联系", language: "语言" },
    hero: { eyebrow: "面向全球买家的义乌采购代理", title: "从义乌和中国采购海量产品", subtitle: "一个本地团队，帮你完成找货、询价议价、验货、仓储集货和国际物流。", cta: "告诉我们你的需求", secondary: "查看产品类目" },
    stats: { suppliers: "10,000+", suppliersLabel: "认证供应商", categories: "50,000+", categoriesLabel: "可采购产品", response: "2小时", responseLabel: "工作时间响应" },
    services: { eyebrow: "围绕义乌市场打造", title: "连接海外买家与中国供应链的实战采购代理", body: "YiwuBridge 为进口商、零售商、批发商和电商卖家提供在义乌的本地采购团队，从找品到出货都有人盯进度、控成本、守质量。" },
    products: { eyebrow: "产品类目", title: "覆盖义乌优势采购类目", body: "无论是小商品、日用百货还是自有品牌，我们都会按你的目标价、质量等级、包装和合规要求匹配供应商。" },
    callout: { title: "没有看到想采购的类目？", body: "把产品图片、链接或规格发给我们，采购专员会给你下一步建议。", cta: "获取采购帮助" },
    compare: { eyebrow: "不只是线上平台", title: "我们能做产品列表做不到的事", body: "义乌本地团队线下核厂、中文议价、跟样品、做验货，并在出口前完成多供应商集货。" },
    value: { eyebrow: "增值支持", title: "帮你降低隐藏供应链成本" },
    cases: { eyebrow: "买家案例", title: "被长期从中国采购的进口商信任", body: "我们帮助新买家稳妥起步，也帮助成熟买家重新掌握价格、生产、包装和出货的透明度。" },
    contact: { eyebrow: "开始采购", title: "告诉 YiwuBridge 你想采购什么", body: "提交产品类目、目标市场、预算和时间计划，我们会整理一份可执行的采购方案。", point1: "供应商搜索与报价对比", point2: "样品、验货与仓储集货", point3: "英语、西语、葡语、法语、日语、俄语和中文支持" },
    form: { name: "姓名", email: "邮箱", whatsapp: "WhatsApp", country: "国家/地区", category: "感兴趣类目", budget: "采购预算", links: "产品链接或参考网址", files: "上传产品图片或规格文件", message: "询盘详情", submit: "提交询盘", success: "已生成询盘草稿，YiwuBridge 可据此跟进。" },
    footer: { body: "为全球买家提供义乌采购、供应商管理、验货、集货和出口支持。", office: "义乌办公室", address: "中国浙江省金华市义乌市稠城街道稠州北路兴中小区22幢2号", languages: "支持语言" }
  }
};

const categoryNames = {
  en: ["Kitchenware", "Household items", "Bathroom", "Shoes and hats", "Fashion accessories", "Home textiles", "Luggage", "Tools", "Lighting and electronics", "Garden and outdoor", "Automotive", "Stationery and sports", "Beauty and personal care", "Mother and baby", "Toys and pets", "Home decor", "Seasonal gifts", "Travel products", "Packaging", "Custom products"],
  es: ["Cocina", "Hogar", "Baño", "Zapatos y sombreros", "Accesorios", "Textiles hogar", "Equipaje", "Herramientas", "Iluminación y electrónica", "Jardín y exterior", "Auto", "Papelería y deportes", "Belleza", "Madre y bebé", "Juguetes y mascotas", "Decoración", "Regalos de temporada", "Viaje", "Empaque", "Productos personalizados"],
  pt: ["Cozinha", "Casa", "Banheiro", "Calçados e chapéus", "Acessórios", "Têxteis lar", "Malas", "Ferramentas", "Iluminação e eletrônicos", "Jardim e outdoor", "Automotivo", "Papelaria e esportes", "Beleza", "Mãe e bebê", "Brinquedos e pets", "Decoração", "Sazonais", "Viagem", "Embalagem", "Personalizados"],
  fr: ["Cuisine", "Maison", "Salle de bain", "Chaussures et chapeaux", "Accessoires mode", "Textile maison", "Bagagerie", "Outils", "Luminaire et electronique", "Jardin et outdoor", "Auto", "Papeterie et sport", "Beaute", "Mere et bebe", "Jouets et animaux", "Decoration", "Saisonnier", "Voyage", "Emballage", "Produits custom"],
  ja: ["キッチン用品", "日用品", "バス用品", "靴と帽子", "ファッション小物", "ホームテキスタイル", "バッグ", "工具", "照明と電子", "ガーデン用品", "自動車用品", "文具とスポーツ", "美容用品", "ママとベビー", "玩具とペット", "インテリア", "季節商品", "旅行用品", "包装", "カスタム商品"],
  ru: ["Кухня", "Дом", "Ванная", "Обувь и шляпы", "Аксессуары", "Домашний текстиль", "Багаж", "Инструменты", "Свет и электроника", "Сад и outdoor", "Авто", "Канцелярия и спорт", "Красота", "Мама и ребенок", "Игрушки и питомцы", "Декор", "Сезонные товары", "Товары для поездок", "Упаковка", "Кастомные товары"],
  zh: ["厨具", "日用百货", "卫浴用品", "鞋帽", "服饰配件", "家纺", "箱包", "工具", "灯具电子", "花园户外", "汽车用品", "文具运动", "美妆个护", "母婴用品", "玩具宠物", "家居装饰", "节日礼品", "旅行用品", "包装耗材", "定制产品"]
};

const productExamples = [
  { moq: "300-1,000 pcs", lead: "7-20 days", products: ["Stainless steel cookware", "Silicone utensils", "Food storage boxes", "Cutting boards", "Kitchen organizers", "Lunch boxes"] },
  { moq: "500-2,000 pcs", lead: "10-25 days", products: ["Storage baskets", "Cleaning brushes", "Laundry racks", "Trash bins", "Plastic hangers", "Household hooks"] },
  { moq: "500-1,500 pcs", lead: "10-20 days", products: ["Shower caddies", "Soap dispensers", "Toilet brushes", "Bath mats", "Towel racks", "Bathroom organizers"] },
  { moq: "120-600 pairs", lead: "15-30 days", products: ["Slippers", "Canvas shoes", "Baseball caps", "Bucket hats", "Winter beanies", "Shoe accessories"] },
  { moq: "300-1,200 pcs", lead: "7-20 days", products: ["Earrings", "Hair clips", "Sunglasses", "Belts", "Scarves", "Keychains"] },
  { moq: "300-1,000 pcs", lead: "15-30 days", products: ["Towels", "Blankets", "Cushion covers", "Table runners", "Bedding sets", "Curtains"] },
  { moq: "100-500 pcs", lead: "20-35 days", products: ["Backpacks", "Cosmetic bags", "Tote bags", "Travel pouches", "Wallets", "Packing cubes"] },
  { moq: "300-1,000 pcs", lead: "15-30 days", products: ["Hand tool sets", "Measuring tapes", "Screwdrivers", "Hardware kits", "Safety gloves", "Storage boxes"] },
  { moq: "300-1,000 pcs", lead: "15-30 days", products: ["LED strips", "Desk lamps", "Night lights", "USB fans", "Phone chargers", "Small electronics"] },
  { moq: "300-1,200 pcs", lead: "15-30 days", products: ["Planters", "Garden gloves", "Watering cans", "Outdoor lights", "Picnic mats", "BBQ tools"] },
  { moq: "300-1,000 pcs", lead: "15-30 days", products: ["Car organizers", "Phone holders", "Cleaning cloths", "Seat hooks", "Air fresheners", "Sun shades"] },
  { moq: "500-3,000 pcs", lead: "10-25 days", products: ["Notebooks", "Pens", "Desk organizers", "Sports bottles", "Yoga bands", "Fitness accessories"] },
  { moq: "500-2,000 pcs", lead: "10-25 days", products: ["Makeup brushes", "Cosmetic mirrors", "Beauty bags", "Nail tools", "Hair combs", "Personal care tools"] },
  { moq: "300-1,000 pcs", lead: "15-30 days", products: ["Baby bibs", "Feeding bottles", "Diaper bags", "Baby toys", "Maternity belts", "Kids tableware"] },
  { moq: "500-2,000 pcs", lead: "10-25 days", products: ["Plush toys", "Educational toys", "Pet collars", "Pet bowls", "Pet grooming tools", "Toy sets"] },
  { moq: "300-1,000 pcs", lead: "15-30 days", products: ["Wall decor", "Photo frames", "Candles", "Artificial flowers", "Vases", "Decor trays"] },
  { moq: "500-2,000 pcs", lead: "20-40 days", products: ["Christmas decor", "Party supplies", "Gift boxes", "Festival lights", "Balloons", "Promotional gifts"] },
  { moq: "300-1,000 pcs", lead: "15-30 days", products: ["Travel pillows", "Luggage tags", "Passport holders", "Toiletry bags", "Travel bottles", "Eye masks"] },
  { moq: "1,000-5,000 pcs", lead: "10-25 days", products: ["Paper bags", "Gift boxes", "Mailer bags", "Labels", "Hang tags", "Product pouches"] },
  { moq: "Depends on item", lead: "20-45 days", products: ["Private label items", "Logo printing", "Custom packaging", "Promotional sets", "OEM products", "Sample development"] }
];

const showcaseCopy = {
  en: {
    title: "Popular products in",
    body: "Click a category to see common products we can source, compare, inspect, consolidate, and ship from Yiwu or nearby China supply hubs.",
    moq: "Typical MOQ",
    lead: "Sample or production lead time",
    cta: "Ask us to source this category"
  },
  zh: {
    title: "热门产品类目",
    body: "点击类目即可查看常见可采购产品。我们可以帮你找供应商、比价、验货、集货并安排出口。",
    moq: "常见起订量",
    lead: "样品或生产周期",
    cta: "咨询这个类目"
  }
};

const categoryIconPaths = [
  `<rect class="line" x="11" y="19" width="25" height="23" rx="3"/><path class="line" d="M15 19v-7h17v7"/><path class="pink" d="M20 29c3-5 8-5 11 0-3 5-8 5-11 0Z"/><path class="spark" d="M43 14v5M40.5 16.5h5"/>`,
  `<path class="line" d="M12 40V15h25v25M16 20h17M16 26h17M16 32h9"/><path class="pink" d="M37 22h10v18H37z"/><path class="line" d="M42 15v7M39 15h6"/><path class="spark" d="M49 12v5M46.5 14.5h5"/>`,
  `<path class="line" d="M15 42V25h30v17"/><path class="pink" d="M22 25c-2-9 4-15 13-13 1 8-5 14-13 13Z"/><path class="line" d="M30 25c2-8 8-11 14-9"/><path class="spark" d="M48 16v5M45.5 18.5h5"/>`,
  `<path class="pink" d="M17 33c-4-5-2-12 4-12 3 0 5 2 7 5 2-3 4-5 7-5 6 0 8 7 4 12L28 44 17 33Z"/><path class="line" d="M41 18h10v22H41zM47 18v-5M44 13h6M11 40h41"/><path class="spark" d="M13 19v5M10.5 21.5h5"/>`,
  `<path class="line" d="M15 20h15l6 7v15H15zM30 20v22"/><path class="pink" d="M36 28h12v14H36z"/><path class="line" d="M39 28c0-5 6-5 6 0M20 18c2-7 10-7 12 0"/><path class="spark" d="M50 20v5M47.5 22.5h5"/>`,
  `<path class="line" d="M12 35h8l3-12h20l3 12h8"/><path class="pink" d="M23 23c2-7 13-7 15 0"/><path class="line" d="M18 35v7M48 35v7M25 42h16"/><path class="spark" d="M48 15v5M45.5 17.5h5"/>`,
  `<path class="pink" d="M16 20h28v22H16z"/><path class="line" d="M22 20v-6h16v6M23 28h14M23 35h20"/><path class="spark" d="M48 17v5M45.5 19.5h5"/>`,
  `<path class="line" d="M18 17h15v29H18zM23 22h5M39 14l8 8-4 4-8-8zM31 36l6 6"/><path class="pink" d="M40 27h10v16H40z"/><path class="spark" d="M14 35v5M11.5 37.5h5"/>`,
  `<path class="line" d="M15 16h26v18H15zM20 42h16M28 34v8"/><path class="pink" d="M41 22h8v12h-8z"/><path class="line" d="M47 17v5M44.5 19.5h5"/><path class="spark" d="M14 42h4"/>`,
  `<path class="line" d="M17 43V28h28v15M22 28V18h18v10"/><path class="pink" d="M25 18c-1-7 4-10 11-8 1 7-4 10-11 8Z"/><path class="line" d="M31 28V14M20 43h28"/><path class="spark" d="M48 20v5M45.5 22.5h5"/>`,
  `<path class="line" d="M16 33h27l-3-10H21zM20 33v7M40 33v7M23 40h14"/><circle class="pink" cx="22" cy="42" r="3"/><circle class="pink" cx="40" cy="42" r="3"/><path class="line" d="M43 23l7-4M15 25l-4-3"/><path class="spark" d="M48 14v5M45.5 16.5h5"/>`,
  `<path class="line" d="M15 18h22v26H15zM21 24h10M21 31h10M21 38h6"/><path class="pink" d="M38 28h10v16H38z"/><path class="line" d="M43 20v8M40 20h6"/><path class="spark" d="M49 16v5M46.5 18.5h5"/>`,
  `<rect class="line" x="13" y="17" width="24" height="25" rx="3"/><path class="pink" d="M19 30c2-4 7-4 9 0-2 4-7 4-9 0Z"/><path class="line" d="M42 16v26M46 18v22M10 42h40"/><path class="spark" d="M48 12v5M45.5 14.5h5"/>`,
  `<path class="line" d="M22 42c-5-4-8-9-8-15 0-7 5-12 12-12 5 0 9 3 11 8"/><path class="pink" d="M31 31h14v12H31z"/><path class="line" d="M35 31v-5h6v5M20 24h6"/><path class="spark" d="M47 22v5M44.5 24.5h5"/>`,
  `<circle class="line" cx="25" cy="24" r="10"/><path class="line" d="M18 38c4-7 18-7 22 0M20 22h.1M30 22h.1"/><path class="pink" d="M36 30h12v12H36z"/><path class="spark" d="M47 16v5M44.5 18.5h5"/>`,
  `<path class="line" d="M16 42V24l14-10 14 10v18"/><path class="pink" d="M24 42V31h12v11"/><path class="line" d="M20 25h20M12 42h38"/><path class="spark" d="M47 21v5M44.5 23.5h5"/>`,
  `<path class="pink" d="M18 25h28v18H18z"/><path class="line" d="M18 25h28M32 25v18M24 25c-7-8 2-13 8 0M40 25c7-8-2-13-8 0"/><path class="spark" d="M49 18v5M46.5 20.5h5"/>`,
  `<path class="line" d="M18 16h21v27H18zM39 23h7v20h-7M23 21h9M23 28h9M23 35h9"/><path class="pink" d="M45 30h7v13h-7z"/><path class="spark" d="M50 18v5M47.5 20.5h5"/>`,
  `<path class="line" d="M15 21h30v22H15zM20 21v-6h20v6M15 29h30"/><path class="pink" d="M25 33h10v7H25z"/><path class="spark" d="M48 17v5M45.5 19.5h5"/>`,
  `<path class="line" d="M15 25h22l8 8v10H15zM37 25v8h8"/><path class="pink" d="M21 18h14v7H21z"/><path class="line" d="M20 43h24M22 31h9"/><path class="spark" d="M47 18v5M44.5 20.5h5"/>`
];

function categoryIcon(index) {
  const path = categoryIconPaths[index % categoryIconPaths.length];
  return `<span class="category-icon" aria-hidden="true"><svg viewBox="0 0 64 56">${path}</svg></span>`;
}

const contentSets = {
  service: {
    en: [["01", "Product sourcing", "Find factories and trading suppliers that match your target market."], ["02", "Price negotiation", "Compare quotations and negotiate MOQ, packaging, terms, and lead time."], ["03", "Quality control", "Manage samples, pre-shipment inspection, and issue follow-up."], ["04", "Export logistics", "Consolidate mixed orders and coordinate sea, air, rail, or express shipping."]],
    zh: [["01", "产品采购", "按目标市场寻找合适工厂和贸易供应商。"], ["02", "价格谈判", "对比报价并谈判起订量、包装、账期和交期。"], ["03", "质量控制", "管理样品、出货前验货和问题跟进。"], ["04", "出口物流", "整合多供应商订单并协调海运、空运、铁路或快递。"]]
  },
  proof: {
    en: [["Flexible order sizes", "Support trial orders, mixed containers, and repeat purchase programs."], ["Factory-level visibility", "See who makes the product, where it is made, and what risks exist."], ["Dedicated sourcing specialist", "A one-on-one buyer assistant tracks your project from inquiry to shipment."], ["Quality first", "Inspection plans help catch defects before products leave China."]],
    zh: [["灵活采购量", "支持试单、混柜和长期复购项目。"], ["工厂级透明度", "了解谁生产、在哪里生产、可能有哪些风险。"], ["专属采购专员", "一对一跟进从询盘到出货的整个流程。"], ["质量优先", "通过验货计划在离开中国前发现问题。"]]
  },
  value: {
    en: [["Efficient sourcing", "Save time with a local team screening suppliers first.", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"], ["Supplier audit", "Visit or verify factories, showrooms, and warehouses in China.", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"], ["Warehousing", "Store, label, repack, and consolidate goods before shipment.", "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=900&q=80"], ["Product photography", "Create clean product images for catalogs, stores, and listings.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"]],
    zh: [["高效找货", "本地团队先筛供应商，节省沟通和试错时间。", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"], ["供应商审核", "实地或远程核验工厂、展厅和仓库。", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"], ["仓储集货", "发货前完成存储、贴标、换包装和集货。", "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=900&q=80"], ["产品拍摄", "为目录、独立站和电商平台制作干净产品图。", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"]]
  },
  cases: {
    en: [["Urgent seasonal sourcing", "Helped a European retailer shortlist suppliers, arrange samples, and confirm production within one week."], ["Retail chain consolidation", "Merged goods from 12 suppliers into one shipment with unified labels and export documents."]],
    zh: [["紧急季节品采购", "帮助欧洲零售客户一周内筛选供应商、安排样品并确认生产。"], ["连锁零售集货", "将 12 家供应商货物整合为一票出口，统一标签和单证。"]]
  },
  why: {
    en: [["10+ years", "Yiwu sourcing experience"], ["50,000+ products", "Daily-use sourcing options"], ["50+ countries", "Buyer service coverage"], ["1-on-1", "Sourcing assistant"], ["7 languages", "Multilingual support"]],
    zh: [["10+ 年", "义乌采购经验"], ["50,000+ 款", "日用百货可采购产品"], ["50+ 国", "买家服务范围"], ["1 对 1", "采购专员服务"], ["7 种语言", "多语言支持"]]
  }
};

contentSets.service.es = [["01", "Búsqueda de productos", "Encontramos fábricas y proveedores que encajan con tu mercado."], ["02", "Negociación de precios", "Comparamos cotizaciones y negociamos MOQ, empaque, condiciones y plazo."], ["03", "Control de calidad", "Gestionamos muestras, inspección previa al envío y seguimiento de incidencias."], ["04", "Logística de exportación", "Consolidamos pedidos mixtos y coordinamos mar, aire, tren o express."]];
contentSets.service.pt = [["01", "Busca de produtos", "Encontramos fábricas e fornecedores adequados ao seu mercado."], ["02", "Negociação de preço", "Comparamos cotações e negociamos MOQ, embalagem, termos e prazo."], ["03", "Controle de qualidade", "Gerenciamos amostras, inspeção pré-embarque e resolução de problemas."], ["04", "Logística de exportação", "Consolidamos pedidos mistos e coordenamos marítimo, aéreo, trem ou express."]];
contentSets.service.fr = [["01", "Sourcing produit", "Nous trouvons usines et fournisseurs adaptes a votre marche."], ["02", "Negociation prix", "Nous comparons les devis et negocions MOQ, emballage, conditions et delais."], ["03", "Controle qualite", "Nous gerons echantillons, inspection avant expedition et suivi des problemes."], ["04", "Logistique export", "Nous consolidons les commandes mixtes et coordonnons mer, air, rail ou express."]];
contentSets.service.ja = [["01", "商品調達", "市場に合う工場と仕入先を探します。"], ["02", "価格交渉", "見積、MOQ、包装、条件、納期を比較交渉します。"], ["03", "品質管理", "サンプル、出荷前検品、不具合対応を管理します。"], ["04", "輸出物流", "複数仕入先の商品を集約し、海運、空運、鉄道、国際便を手配します。"]];
contentSets.service.ru = [["01", "Поиск товаров", "Находим фабрики и поставщиков под ваш рынок."], ["02", "Переговоры по цене", "Сравниваем предложения и согласуем MOQ, упаковку, условия и сроки."], ["03", "Контроль качества", "Ведем образцы, инспекцию перед отгрузкой и работу с проблемами."], ["04", "Экспортная логистика", "Консолидируем смешанные заказы и координируем море, авиа, ж/д или express."]];

contentSets.proof.es = [["Tamaños flexibles", "Soporte para pruebas, contenedores mixtos y compras recurrentes."], ["Visibilidad de fábrica", "Ves quién fabrica, dónde y qué riesgos existen."], ["Especialista dedicado", "Un asistente de compras sigue tu proyecto de consulta a envío."], ["Calidad primero", "Los planes de inspección detectan defectos antes de salir de China."]];
contentSets.proof.pt = [["Pedidos flexíveis", "Suporte a pedidos teste, contêiner misto e recompras."], ["Visibilidade de fábrica", "Você sabe quem produz, onde produz e quais riscos existem."], ["Especialista dedicado", "Um assistente acompanha o projeto da consulta ao embarque."], ["Qualidade primeiro", "Inspeções ajudam a detectar defeitos antes da saída da China."]];
contentSets.proof.fr = [["Volumes flexibles", "Essais, conteneurs mixtes et achats recurrents."], ["Visibilite usine", "Vous voyez qui fabrique, ou, et les risques."], ["Specialiste dedie", "Un assistant suit le projet de la demande a l'expedition."], ["Qualite d'abord", "Les inspections reperent les defauts avant sortie de Chine."]];
contentSets.proof.ja = [["柔軟な発注量", "試験注文、混載、継続購入に対応します。"], ["工場レベルの可視化", "誰がどこで作り、どんなリスクがあるか確認します。"], ["専任担当", "問い合わせから出荷まで一対一で追跡します。"], ["品質優先", "中国出荷前に不良を見つける検品計画を立てます。"]];
contentSets.proof.ru = [["Гибкие объемы", "Пробные заказы, смешанные контейнеры и повторные закупки."], ["Прозрачность фабрики", "Понимание, кто производит, где и какие есть риски."], ["Личный специалист", "Ассистент ведет проект от запроса до отгрузки."], ["Качество прежде всего", "Инспекции помогают выявить дефекты до отправки из Китая."]];

contentSets.value.es = [["Sourcing eficiente", "Ahorra tiempo con un equipo local que filtra proveedores primero.", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"], ["Auditoría de proveedor", "Verifica fábricas, salas de muestra y almacenes en China.", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"], ["Almacenaje", "Almacena, etiqueta, reempaca y consolida antes del envío.", "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=900&q=80"], ["Fotografía de producto", "Crea imágenes limpias para catálogos, tiendas y listings.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"]];
contentSets.value.pt = [["Sourcing eficiente", "Economize tempo com uma equipe local filtrando fornecedores.", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"], ["Auditoria de fornecedor", "Verifique fábricas, showrooms e armazéns na China.", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"], ["Armazenagem", "Armazene, etiquete, reembale e consolide antes do envio.", "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=900&q=80"], ["Fotografia de produto", "Crie imagens limpas para catálogos, lojas e anúncios.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"]];
contentSets.value.fr = [["Sourcing efficace", "Gagnez du temps avec une equipe locale qui filtre d'abord.", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"], ["Audit fournisseur", "Verifiez usines, showrooms et entrepots en Chine.", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"], ["Entreposage", "Stockage, etiquetage, reconditionnement et consolidation.", "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=900&q=80"], ["Photo produit", "Images propres pour catalogues, boutiques et listings.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"]];
contentSets.value.ja = [["効率的な調達", "現地チームが先に仕入先を絞り込みます。", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"], ["仕入先監査", "中国の工場、ショールーム、倉庫を確認します。", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"], ["倉庫保管", "保管、ラベル、再包装、出荷前集約に対応します。", "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=900&q=80"], ["商品撮影", "カタログ、店舗、商品ページ用の写真を作成します。", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"]];
contentSets.value.ru = [["Эффективный sourcing", "Экономьте время: местная команда сначала фильтрует поставщиков.", "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"], ["Аудит поставщика", "Проверка фабрик, шоурумов и складов в Китае.", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"], ["Склад", "Хранение, маркировка, переупаковка и консолидация.", "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=900&q=80"], ["Фото товаров", "Чистые изображения для каталогов, магазинов и карточек.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"]];

contentSets.cases.es = [["Sourcing urgente de temporada", "Ayudamos a un retailer europeo a validar proveedores, muestras y producción en una semana."], ["Consolidación retail", "Unimos mercancía de 12 proveedores en un envío con etiquetas y documentos unificados."]];
contentSets.cases.pt = [["Sourcing sazonal urgente", "Ajudamos um varejista europeu a validar fornecedores, amostras e produção em uma semana."], ["Consolidação varejo", "Unimos produtos de 12 fornecedores em um envio com etiquetas e documentos padronizados."]];
contentSets.cases.fr = [["Sourcing saisonnier urgent", "Un retailer europeen a valide fournisseurs, echantillons et production en une semaine."], ["Consolidation retail", "Marchandises de 12 fournisseurs reunies avec etiquettes et documents unifies."]];
contentSets.cases.ja = [["緊急季節品調達", "欧州小売業者の仕入先選定、サンプル、量産確認を一週間で支援。"], ["小売チェーン集約", "12社の商品を一つの出荷にまとめ、ラベルと輸出書類を統一。"]];
contentSets.cases.ru = [["Срочные сезонные закупки", "Европейский ритейлер подтвердил поставщиков, образцы и производство за неделю."], ["Консолидация для сети", "Товары 12 поставщиков объединены в одну отгрузку с едиными ярлыками и документами."]];

contentSets.why.es = [["10+ años", "Experiencia en Yiwu"], ["50,000+ productos", "Opciones de uso diario"], ["50+ países", "Cobertura compradores"], ["1 a 1", "Asistente de compras"], ["7 idiomas", "Soporte multilingüe"]];
contentSets.why.pt = [["10+ anos", "Experiência em Yiwu"], ["50,000+ produtos", "Opções de uso diário"], ["50+ países", "Cobertura de compradores"], ["1 a 1", "Assistente de compras"], ["7 idiomas", "Suporte multilíngue"]];
contentSets.why.fr = [["10+ ans", "Experience Yiwu"], ["50,000+ produits", "Options quotidiennes"], ["50+ pays", "Couverture acheteurs"], ["1 a 1", "Assistant sourcing"], ["7 langues", "Support multilingue"]];
contentSets.why.ja = [["10+ 年", "義烏仕入れ経験"], ["50,000+ 商品", "日用品調達に対応"], ["50+ 国", "買い手対応範囲"], ["1対1", "調達アシスタント"], ["7言語", "多言語サポート"]];
contentSets.why.ru = [["10+ лет", "Опыт закупок в Иу"], ["50,000+ товаров", "Ежедневные категории"], ["50+ стран", "Покрытие покупателей"], ["1-на-1", "Ассистент по закупкам"], ["7 языков", "Мультиязычная поддержка"]];

const fallbackLangs = new Set(["es", "pt", "fr", "ja", "ru"]);
const languageSelect = document.querySelector("#languageSelect");
const navToggle = document.querySelector("#navToggle");
const navLinks = document.querySelector("#navLinks");
const categoryParam = new URLSearchParams(window.location.search).get("category");
let activeCategoryIndex = Math.min(Math.max(Number.parseInt(categoryParam || "0", 10) || 0, 0), productExamples.length - 1);
let heroStatsAnimated = false;

function t(lang, path) {
  return path.split(".").reduce((obj, key) => obj && obj[key], translations[lang]) || path.split(".").reduce((obj, key) => obj && obj[key], translations.en) || "";
}

function setLanguage(lang) {
  document.documentElement.lang = lang;
  if (languageSelect) {
    languageSelect.value = lang;
  }
  localStorage.setItem("yiwuGoAgentLang", lang);
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(lang, node.dataset.i18n);
  });
  renderDynamic(lang);
  animateHeroStats();
}

function animateHeroStats() {
  if (heroStatsAnimated) return;
  const stats = document.querySelectorAll("[data-count-up]");
  if (!stats.length) return;

  heroStatsAnimated = true;
  const duration = 1500;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const numberFormatter = new Intl.NumberFormat(document.documentElement.lang || "en");

  stats.forEach((stat) => {
    const target = Number.parseInt(stat.dataset.countTarget || "0", 10);
    const suffix = stat.dataset.countSuffix || "";

    if (prefersReducedMotion) {
      stat.textContent = `${numberFormatter.format(target)}${suffix}`;
      return;
    }

    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);

      stat.textContent = `${numberFormatter.format(current)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    stat.textContent = `0${suffix}`;
    requestAnimationFrame(tick);
  });
}

function localizedSet(name, lang) {
  if (contentSets[name][lang]) return contentSets[name][lang];
  if (fallbackLangs.has(lang)) return contentSets[name].en;
  return contentSets[name].zh || contentSets[name].en;
}

function renderCards(containerId, rows, className) {
  const container = document.querySelector(containerId);
  if (!container) return;
  container.innerHTML = rows
    .map((row) => `<article class="${className}"><span class="card-icon">${row[0]}</span><h3>${row[1]}</h3><p>${row[2]}</p></article>`)
    .join("");
}

function renderDynamic(lang) {
  renderCards("#serviceGrid", localizedSet("service", lang), "service-card");
  renderCards("#proofGrid", localizedSet("proof", lang).map((row, index) => [String(index + 1).padStart(2, "0"), ...row]), "proof-card");

  const names = categoryNames[lang] || categoryNames.en;
  const categoryGrid = document.querySelector("#categoryGrid");
  const hasProductShowcase = Boolean(document.querySelector("#productShowcase"));
  if (categoryGrid) {
    categoryGrid.innerHTML = names
      .map(
        (name, index) =>
          `<button class="category-card ${index === activeCategoryIndex ? "active" : ""}" type="button" data-category-index="${index}" aria-pressed="${index === activeCategoryIndex}">${categoryIcon(index)}<h3>${name}</h3></button>`
      )
      .join("");
  }

  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      activeCategoryIndex = Number(card.dataset.categoryIndex);
      if (!hasProductShowcase) {
        window.location.href = `./products.html?category=${activeCategoryIndex}`;
        return;
      }
      renderProductShowcase(languageSelect.value);
      document.querySelectorAll(".category-card").forEach((item) => {
        const active = Number(item.dataset.categoryIndex) === activeCategoryIndex;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const showcase = document.querySelector("#productShowcase");
      showcase.classList.remove("pulse");
      window.requestAnimationFrame(() => {
        showcase.classList.add("pulse");
        showcase.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  });

  if (hasProductShowcase) {
    renderProductShowcase(lang);
  }

  const categorySelect = document.querySelector("#categorySelect");
  if (categorySelect) {
    categorySelect.innerHTML = names.map((name) => `<option>${name}</option>`).join("");
  }

  const valueGrid = document.querySelector("#valueGrid");
  if (valueGrid) {
    valueGrid.innerHTML = localizedSet("value", lang)
      .map(
        ([title, body, image]) =>
          `<article class="value-card"><div class="value-image" style="background-image:url('${image}')"></div><div><h3>${title}</h3><p>${body}</p></div></article>`
      )
      .join("");
  }

  const caseList = document.querySelector("#caseList");
  if (caseList) {
    caseList.innerHTML = localizedSet("cases", lang)
      .map(([title, body]) => `<article class="case-card"><h3>${title}</h3><p>${body}</p></article>`)
      .join("");
  }

  const whyGrid = document.querySelector("#whyGrid");
  if (whyGrid) {
    whyGrid.innerHTML = localizedSet("why", lang)
      .map(([title, body]) => `<article class="why-card"><h3>${title}</h3><p>${body}</p></article>`)
      .join("");
  }
}

function renderProductShowcase(lang) {
  const showcase = document.querySelector("#productShowcase");
  if (!showcase) return;
  const names = categoryNames[lang] || categoryNames.en;
  const example = productExamples[activeCategoryIndex] || productExamples[0];
  const copy = showcaseCopy[lang] || showcaseCopy.en;
  const categoryName = names[activeCategoryIndex] || categoryNames.en[activeCategoryIndex];
  const contactHref = document.querySelector("#contact") ? "#contact" : "./index.html#contact";

  if (categoryParam) {
    document.title = `${categoryName} Sourcing | YiwuBridge`;
  }
  showcase.innerHTML = `
    <div class="showcase-summary">
      <div>
        <p class="eyebrow">${copy.title}</p>
        <h3>${categoryName}</h3>
        <p>${copy.body}</p>
      </div>
      <dl class="showcase-meta">
        <div>
          <dt>${copy.moq}</dt>
          <dd>${example.moq}</dd>
        </div>
        <div>
          <dt>${copy.lead}</dt>
          <dd>${example.lead}</dd>
        </div>
      </dl>
      <a class="button primary" href="${contactHref}">${copy.cta}</a>
    </div>
    <div class="product-grid">
      ${example.products
        .map(
          (product) =>
            `<article class="product-card"><span class="product-chip">${categoryName}</span><h4>${product}</h4><p>Supplier search, quotation comparison, sample check, inspection, and consolidation support.</p></article>`
        )
        .join("")}
    </div>
  `;
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (languageSelect) {
  languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
}

document.querySelectorAll(".faq-card").forEach((card) => {
  const answer = card.querySelector("p");
  if (!answer) return;

  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-expanded", "false");

  const toggleCard = () => {
    const isOpen = card.classList.toggle("open");
    card.setAttribute("aria-expanded", String(isOpen));
  };

  card.addEventListener("click", toggleCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard();
    }
  });
});

const revealItems = document.querySelectorAll("[data-reveal]");
if (revealItems.length) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
}

const quoteTopics = new Map([
  ["drinkware", { label: "Water bottles and tumblers", example: "e.g. 500 ml stainless steel tumbler or supplier link" }],
  ["jewelry-accessories", { label: "Yiwu District 1 jewelry and accessories", example: "e.g. stainless steel charm bracelet or supplier link" }],
  ["fba-trial", { label: "Amazon FBA sourcing and prep", example: "e.g. product link, SKU, marketplace", details: "Target price, trial quantity per SKU, marketplace, label or packaging needs, target date." }],
  ["supplier-audit", { label: "Supplier verification", example: "e.g. supplier store URL and product link", details: "Supplier name, quoted MOQ and price, product specs, payment stage and checks needed." }],
  ["mixed-sku", { label: "Mixed-SKU consolidation", example: "e.g. SKU list or multiple supplier links", details: "Supplier count, carton dimensions and quantities, destination, readiness dates and shipping needs." }]
]);

const rfqEntryTopics = new Map([
  ["home-fba", "fba-trial"], ["fba-service", "fba-trial"], ["fba-guide", "fba-trial"],
  ["home-supplier", "supplier-audit"], ["audit-service", "supplier-audit"],
  ["home-mixed", "mixed-sku"], ["mixed-guide", "mixed-sku"]
]);

const leadParams = new URLSearchParams(window.location.search);
const campaignKeys = ["utm_source", "utm_medium", "utm_campaign"];
// Preserve intended campaign labels across same-tab internal navigation, not arbitrary URL parameters.
function safeCampaignLabel(value) {
  const label = typeof value === "string" ? value.trim() : "";
  return /^[A-Za-z0-9_.~+ -]{1,100}$/.test(label) ? label : "";
}
const pageCampaign = Object.fromEntries(campaignKeys.map((key) => [key, safeCampaignLabel(leadParams.get(key))]));
let leadCampaign = pageCampaign;
try {
  if (Object.values(pageCampaign).some(Boolean)) {
    sessionStorage.setItem("yiwubridgeRfqCampaign", JSON.stringify(pageCampaign));
  } else {
    const saved = JSON.parse(sessionStorage.getItem("yiwubridgeRfqCampaign") || "{}");
    leadCampaign = Object.fromEntries(campaignKeys.map((key) => [key, safeCampaignLabel(saved?.[key])]));
  }
} catch {
  // The form remains usable in browsers that disable session storage.
}
const internalQaRun = leadCampaign.utm_source === "internal_qa";

function safePagePath(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.origin + parsed.pathname : "";
  } catch {
    return "";
  }
}

function trackAdEvent(eventName, eventParams = {}) {
  if (internalQaRun || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, {
    event_category: "lead",
    transport_type: "beacon",
    ...eventParams
  });
}

const leadForms = document.querySelectorAll("#rfq-form, [data-lead-magnet-form]");
if (leadForms.length) {
  const sourceFields = {
    leadPageUrl: safePagePath(window.location.href),
    leadReferrer: safePagePath(document.referrer) || "Direct / no referrer",
    leadUtmSource: leadCampaign.utm_source,
    leadUtmMedium: leadCampaign.utm_medium,
    leadUtmCampaign: leadCampaign.utm_campaign
  };

  leadForms.forEach((form) => {
    Object.entries(sourceFields).forEach(([id, value]) => {
      const field = form.querySelector(`[data-lead-context="${id}"]`) || document.getElementById(id);
      if (field) field.value = value;
    });

    if (form.id === "rfq-form") {
      const topic = leadParams.get("quote");
      const guide = quoteTopics.get(topic);
      const entry = leadParams.get("entry");
      const knownEntry = guide && rfqEntryTopics.get(entry) === topic ? entry : "";
      if (guide) {
        const guideField = form.elements.namedItem("Guide Topic");
        const productsField = form.elements.namedItem("Target Products");
        const messageField = form.elements.namedItem("Message");
        if (guideField) {
          guideField.value = guide.label;
          guideField.disabled = false;
        }
        if (productsField) productsField.placeholder = guide.example;
        if (messageField && guide.details) messageField.placeholder = guide.details;
        const topicNote = form.querySelector("#rfq-topic-note");
        if (topicNote && guide.details) {
          topicNote.textContent = `Request type: ${guide.label}. Share any available details below; we will review your specific requirements.`;
          topicNote.hidden = false;
        }
      }
      if (knownEntry) {
        const entryField = form.elements.namedItem("Entry Route");
        if (entryField) {
          entryField.value = knownEntry;
          entryField.disabled = false;
        }
      }

      const submitButton = form.querySelector('button[type="submit"]');
      const formStatus = form.querySelector(".form-status");

      form.addEventListener("submit", async (event) => {
        if (typeof window.fetch !== "function") return;
        event.preventDefault();
        if (submitButton.disabled) return;

        const formData = new FormData(form);
        submitButton.disabled = true;
        formStatus.textContent = "Sending your quote request…";

        try {
          const response = await window.fetch(form.action, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: formData
          });

          if (!response.ok) {
            formStatus.textContent = response.status === 429
              ? "Too many requests. Please wait a moment, or send your inquiry on WhatsApp."
              : "We couldn't send your request. Please try again or contact us on WhatsApp.";
            submitButton.disabled = false;
            return;
          }
        } catch {
          formStatus.textContent = "We couldn't confirm delivery. You can follow up on WhatsApp.";
          submitButton.disabled = false;
          return;
        }

        trackAdEvent("generate_lead", {
          event_label: "contact_form",
          form_id: form.id,
          ...(guide ? { guide_topic: topic } : {}),
          ...(knownEntry ? { entry_route: knownEntry } : {})
        });
        window.location.assign(formData.get("_next"));
      });
      return;
    }

    // A checklist request is not an RFQ or a qualified lead. Keep the original Formspree
    // submission and download behavior; this event explicitly records initiation only.
    form.addEventListener("submit", () => {
      trackAdEvent("checklist_request_started", {
        event_label: "supplier_qc_checklist",
        form_id: form.id || "lead_magnet_form"
      });
      const formStatus = form.querySelector(".form-status");
      if (formStatus) formStatus.textContent = "Sending your checklist request…";
    });
  });
}

function getWhatsappCtaPosition(link) {
  if (link.dataset.ctaPosition) return link.dataset.ctaPosition;
  if (link.classList.contains("whatsapp-float")) return "floating_button";
  if (link.closest(".article-contact-strip, .article-cta")) return "inline_card";
  if (link.closest(".footer")) return "footer";
  return "content_link";
}

function getWhatsappPrefilledText(link) {
  if (link.dataset.whatsappMessage) return link.dataset.whatsappMessage;
  try {
    const url = new URL(link.href);
    return decodeURIComponent(url.searchParams.get("text") || WHATSAPP_CONFIG.defaultMessage);
  } catch (error) {
    return WHATSAPP_CONFIG.defaultMessage;
  }
}

function prepareWhatsappLink(link) {
  const ctaPosition = getWhatsappCtaPosition(link);
  let prefilledText = getWhatsappPrefilledText(link);

  if (link.classList.contains("whatsapp-float")) {
    link.href = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(WHATSAPP_CONFIG.floatingMessage)}`;
    prefilledText = WHATSAPP_CONFIG.floatingMessage;
    const label = link.querySelector("span");
    if (label) label.textContent = WHATSAPP_CONFIG.replyLabel;
  }

  link.dataset.ctaPosition = ctaPosition;
  link.dataset.whatsappMessage = prefilledText;
}

document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]').forEach(prepareWhatsappLink);

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
  if (!link) return;

  prepareWhatsappLink(link);

  const ctaPosition = getWhatsappCtaPosition(link);
  const pageServiceTopics = new Map([
    ["/amazon-fba-prep-china.html", "fba-trial"],
    ["/blog/first-amazon-fba-test-order-china-2027.html", "fba-trial"],
    ["/supplier-audit.html", "supplier-audit"],
    ["/blog/mixed-supplier-procurement-agent-china-2026.html", "mixed-sku"]
  ]);
  const topic = link.dataset.serviceTopic || pageServiceTopics.get(window.location.pathname);
  const whatsappEventParams = {
    event_category: "lead",
    event_label: ctaPosition,
    page_path: window.location.pathname,
    cta_position: ctaPosition,
    ...(quoteTopics.has(topic) ? { guide_topic: topic } : {})
  };

  // One canonical click event; a click is not confirmation of a WhatsApp inquiry.
  if (!internalQaRun) {
    if (typeof window.gtag === "function") {
      trackAdEvent("click_whatsapp", whatsappEventParams);
    } else {
      // Preserve a dataLayer-only integration as fallback, without sending a second event.
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "click_whatsapp", ...whatsappEventParams });
    }
  }
});

document.querySelectorAll("[data-track-intent]").forEach((link) => {
  link.addEventListener("click", () => {
    trackAdEvent("select_content", {
      event_category: "navigation",
      event_label: link.getAttribute("data-track-intent"),
      link_url: link.href
    });
  });
});

const blogSearch = document.querySelector("#blogSearch");
if (blogSearch) {
  const blogCards = Array.from(document.querySelectorAll(".blog-list .blog-card"));
  const blogEmptyState = document.querySelector("#blogEmptyState");
  const blogQuery = new URLSearchParams(window.location.search).get("q");
  if (blogQuery) blogSearch.value = blogQuery;
  blogSearch.addEventListener("input", () => {
    const query = blogSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    blogCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const isHidden = Boolean(query) && !text.includes(query);
      card.hidden = isHidden;
      if (!isHidden) {
        visibleCount += 1;
      }
    });
    if (blogEmptyState) {
      blogEmptyState.hidden = !query || visibleCount > 0;
    }
  });

  if (blogQuery) blogSearch.dispatchEvent(new Event("input", { bubbles: true }));

  document.querySelectorAll("[data-blog-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      blogSearch.value = button.getAttribute("data-blog-topic") || "";
      blogSearch.dispatchEvent(new Event("input", { bubbles: true }));
      blogSearch.focus();
    });
  });
}

setLanguage(localStorage.getItem("yiwuGoAgentLang") || "en");
