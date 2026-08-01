const IMG_BASE = "https://prefacepallets.com/wp-content/uploads/";

const I18N = {
  "Home": "ホーム",
  "Plastic Pallets": "プラスチックパレット",
  "Containers": "コンテナ",
  "Industries": "業界",
  "About": "会社概要",
  "About Us": "会社概要",
  "Contact Us": "お問い合わせ",
  "Get a Quote": "見積もりを依頼",
  "By Feature": "特徴別",
  "By Dimensions": "寸法別",
  "By Form": "形状別",
  "By Surface": "上面別",
  "Custom Pallets": "カスタムパレット",
  "Modular Pallets": "モジュラーパレット",
  "Engineered to your exact specification.": "お客様の仕様に正確に対応するよう設計されています。",
  "View More": "もっと見る",
  "Rackable Pallets": "ラック用パレット",
  "Stackable Pallets": "スタッカブルパレット",
  "Nestable Pallets": "ネスタブルパレット",
  "Export Pallets": "輸出用パレット",
  "Heavy Duty Pallets": "ヘビーデューティーパレット",
  "Reinforced Pallets": "強化パレット",
  "Hygienic Pallets": "衛生用パレット",
  "Roll Pallets": "ロールパレット",
  "Repairable Pallets": "修理可能パレット",
  "Display Pallets": "ディスプレイ用パレット",
  "Half Pallets": "ハーフパレット",
  "Three-Runner": "三本ランナー",
  "Six-Runner": "六本ランナー",
  "Nine-Legged Pallets": "9本脚パレット",
  "Reversible Pallets": "リバーシブルパレット",
  "Open Deck": "オープンデッキ",
  "Closed Deck": "密閉デッキ",
  "Flat Top": "フラットトップ",
  "Solid Top": "ソリッドトップ",
  "Pallet Bins": "パレットビン",
  "Bulk Containers": "バルクコンテナ",
  "Sleeve Packs": "スリーブパック",
  "Insulated Containers": "断熱コンテナ",
  "Collapsible containers": "折りたたみコンテナ",
  "Rigid containers": "リジッドコンテナ",
  "Solid containers": "ソリッドコンテナ",
  "Vented contaienrs": "通気式コンテナ",
  "Reliable storage, handling, and transportation solution for various industries.": "さまざまな業界向けの信頼性の高い保管・運搬・輸送ソリューション。",
  "Heavy-duty large containers for automotive and heavy machinery parts.": "自動車部品や大型機械部品向けのヘビーデューティー大型コンテナ。",
  "Reusable and returnable. Maximize storage and transport efficiency, reduce costs, and streamline return logistics.": "再利用・返却可能。保管・輸送効率を最大化し、コスト削減と返却物流の合理化を実現します。",
  "FDA-compliant insulated containers delivering excellent temperature control for temperature-sensitive products.": "温度管理が必要な製品向けに、FDA準拠の優れた温度制御を実現する断熱コンテナ。",
  "Save space, reduce transport costs, and optimize operational efficiency.": "省スペース、輸送コスト削減、運用効率の最適化を実現します。",
  "Reinforced bulk containers engineered for excellent heavy-load performance.": "優れた重荷重性能を実現する強化バルクコンテナ。",
  "Fully enclosed walls and base protect contents inside during storage and transport.": "保管・輸送中の内容物を保護する全密閉壁と底面を備えています。",
  "Perforated boxes combine strength, efficiency, and ventilation, ideal for handling fresh produce.": "強度・効率・通気性を兼ね備えた穴あきボックスで、生鮮品の取扱いに最適です。",
  "Warehousing & Logistics": "倉庫・物流",
  "Deliver consistent results in diverse logistics environments.": "多様な物流環境で一貫した成果を実現します。",
  "Retail": "小売",
  "Engineered for smooth operation and display for retailers.": "小売業者の円滑な運用と陳列のために設計されています。",
  "Pooling": "プーリング",
  "Cost-effective, reliable, and built for the long haul.": "コスト効率に優れ、信頼性が高く、長期使用に耐える設計です。",
  "Automotive Pallets": "自動車用パレット",
  "For the secure transport of critical vehicle parts and components.": "重要な車両部品・コンポーネントの安全な輸送のために。",
  "Food Pallets": "食品用パレット",
  "Hygienic pallets ensure sanitation at every point in food handling.": "衛生的なパレットが食品取扱いのあらゆる場面で衛生を確保します。",
  "Beverage Pallets": "飲料用パレット",
  "Ensure safe, efficient storage & distribution of beverage cans and bottles": "飲料缶・ボトルの安全で効率的な保管・流通を実現します。",
  "Dairy Pallets": "乳製品用パレット",
  "Food-grade pallets for the handling and storage of dairy products.": "乳製品の取扱い・保管用のフードグレードパレット。",
  "Chemical Pallets": "化学品用パレット",
  "Ensure secure and compliant handling of chemical products in controlled environments.": "管理された環境での化学製品の安全かつ法令遵守の取扱いを実現します。",
  "Pharmaceutical Pallets": "医薬品用パレット",
  "Meet strict regulatory requirements and preserve product integrity at every turn.": "厳格な規制要件を満たし、あらゆる場面で製品の品質を維持します。",
  "Cleanroom Pallets": "クリーンルーム用パレット",
  "Ideal to use in environments with strict hygiene requirements.": "厳格な衛生要件が求められる環境での使用に最適です。",
  "Solar Panel Pallets": "太陽光パネル用パレット",
  "Reusable plastic pallets protect solar panels during storage and transport.": "再利用可能なプラスチックパレットが、保管・輸送中に太陽光パネルを保護します。",
  "Printing Pallets": "印刷用パレット",
  "Protect printing materials during storage, processing, and shipment, improving operational efficiency.": "印刷材料を保管・加工・出荷中に保護し、運用効率を向上させます。",
  "Material": "材質",
  "HDPE or PP": "HDPE または PP",
  "Static": "静荷重",
  "4000kg to 6000kg": "4000kg ～ 6000kg",
  "Dynamic": "動荷重",
  "500kg to 2000kg": "500kg ～ 2000kg",
  "Products": "製品",
  "Faq's": "FAQ",
  "Overview": "概要",
  "Explore Our Pallet Solution": "パレットソリューションをご覧ください",
  "Explore Product": "製品を見る",
  "Filter": "フィルター",
  "Remove all": "すべて解除",
  "Size": "サイズ",
  "Base": "ベース",
  "Deck": "デッキ",
  "Features": "特徴",
  "Static Capacity": "静荷重容量",
  "Dynamic Capacity": "動荷重容量",
  "Racking Capacity": "ラック荷重容量",
  "9-Legged Base": "9本脚ベース",
  "9-Legged Nestable Base": "9本脚ネスタブルベース",
  "Full Perimeter Base": "全周囲ベース",
  "Reversible": "リバーシブル",
  "Three Runner Base": "三本ランナーベース",
  "Three Runner Closed Base": "三本ランナー密閉ベース",
  "Closed Deck Pallets": "密閉デッキパレット",
  "Flat Pallets": "フラットパレット",
  "Open Deck Pallets": "オープンデッキパレット",
  "Solid Top Pallets": "ソリッドトップパレット",
  "Hygienic plastic pallets": "衛生用プラスチックパレット",
  "Nestable Plastic Pallets": "ネスタブルプラスチックパレット",
  "Stackable Plastic Pallets": "スタッカブルプラスチックパレット",
  "Plastic Pallets for Every Industry": "あらゆる業界向けプラスチックパレット",
  "Quality Material for Reliability": "信頼性のための高品質素材",
  "Precise Dimensions": "精密な寸法",
  "Heavy Load Design": "重荷重用設計",
  "High Handling Efficiency": "高い取扱い効率",
  "Rigorous Testing": "厳格なテスト",
  "Certification": "認証",
  "Custom Solutions": "カスタムソリューション",
  "Custom Plastic Pallets": "カスタムプラスチックパレット",
  "Learn More": "詳細を見る",
  "Optional Configurations": "オプション構成",
  "Safety rims": "安全リム",
  "Anti-slip coating": "滑り止めコーティング",
  "Anti-slip groomets / pads": "滑り止めグロメット／パッド",
  "Steel reinforcement bars": "スチール補強バー",
  "Reinforced corners": "補強コーナー",
  "Reinforced forklift entry ports": "補強フォーク挿入口",
  "Hygenic pallets": "衛生用パレット",
  "RFID / barcode / IoT": "RFID／バーコード／IoT",
  "Collars for plastic pallets": "パレット用カラー",
  "Fire retardant": "難燃性",
  "Antistatic": "帯電防止",
  "Typical Applications": "代表的な用途",
  "High-bay warehouse & ASRS systems": "高層倉庫・ASRSシステム",
  "Manufacturing": "製造業",
  "Warehousing & logistics": "倉庫・物流",
  "Food": "食品",
  "Medicine & pharmaceuticals": "医薬品",
  "Chemicals": "化学品",
  "Feed industry": "飼料産業",
  "Beer & beverage": "ビール・飲料",
  "Cold Storage": "冷蔵保管",
  "Automotive": "自動車",
  "Talk to an Expert": "専門家にご相談ください",
  "Get in Touch": "お問い合わせ",
  "FAQ": "よくある質問",
  "Frequently Asked Questions": "よくある質問",
  "Quick Links": "クイックリンク",
  "Pallet Containers": "パレットコンテナ",
  "Sleeve Pack Containers": "スリーブパックコンテナ",
  "Solid Pallet Boxes": "ソリッドパレットボックス",
  "Collapsible Containers": "折りたたみコンテナ",
  "Company Details": "会社情報",
  "Privacy Policy": "プライバシーポリシー",
  "Terms of Use": "利用規約",
  "Dimensions": "寸法",
  "Materials": "材質",
  "Weight": "重量",
  "We offer a wide range of plastic pallets in standard and custom designs to meet the diverse needs of industries across the globe. Manufactured from high-quality HDPE/PP, all our pallets are expertly engineered for strength and durability, offering reliable performance even in the most demanding applications. Our reusable and recyclable plastic pallets maximize efficiency and safety throughout storage, handling, and transport, while minimizing overall operational cost.": "当社は、世界中の産業の多様なニーズに応えるため、標準設計およびカスタム設計のプラスチックパレットを幅広く提供しています。高品質のHDPE/PPから製造されたすべてのパレットは、強度と耐久性に優れた設計となっており、最も過酷な用途でも信頼性の高い性能を発揮します。再利用・リサイクル可能なプラスチックパレットは、保管・取扱い・輸送の全工程で効率と安全性を最大化し、運用コスト全体を最小限に抑えます。",
  "Preface rackable pallets are rated for racking loads from 500 to 1,500 kg, with a deflection rating of 5 mm or less under full load. Precise dimensions, reinforced runners, and high ESCR make them reliable for edge racking, unsupported spans, and AS/RS automated storage environments.": "Prefaceのラック用パレットは500～1,500kgのラック荷重に対応し、満載時のたわみは5mm以下に抑えられています。精密な寸法、強化ランナー、高いESCRにより、エッジラック、無支持スパン、AS/RS自動倉庫環境で信頼性を発揮します。",
  "Preface stackable pallets support block stacking up to 6,000 kg static load, with consistent weight distribution and four-way entry for efficient handling at every stage. Reinforced construction maintains load stability through transport and storage, reducing product damage and overall handling costs across high-volume operations.": "Prefaceのスタッカブルパレットは最大6,000kgの静荷重でのブロック積みに対応し、均一な重量配分と四方向挿入口で全工程の効率的な取扱いを実現します。強化構造が輸送・保管中の荷安定性を維持し、多量運用での製品損傷と取扱いコストを削減します。",
  "Preface nestable pallets stack at a 4:1 ratio when empty, reducing return shipping volume and storage footprint across high-turnover operations. Lightweight and impact-resistant with four-way forklift access, they keep return logistics costs low across retail distribution and export operations.": "Prefaceのネスタブルパレットは、空の状態で4:1の比率で積み重ねることができ、回転率の高い運用での返送容積と保管スペースを削減します。軽量で耐衝撃性に優れ、四方向フォークアクセスを備え、小売流通や輸出運用で返却物流コストを低く抑えます。",
  "Preface export pallets are lightweight, fully recyclable, and ISPM 15 exempt, qualifying for international shipment across all major markets. Dimensions are optimized for standard container and truck configurations, maximizing cargo utilization while maintaining the structural integrity needed to protect products through international transit.": "Prefaceの輸出用パレットは軽量で100%リサイクル可能、ISPM 15免除のため、主要市場すべてで国際輸送に対応できます。寸法は標準コンテナ・トラック構成向けに最適化され、国際輸送中の製品保護に必要な構造一体性を維持しながら積載効率を最大化します。",
  "Preface heavy-duty pallets are constructed from 100% virgin HDPE or PP with reinforced deck and fork pocket support, handling dynamic loads up to 2,000 kg and static loads up to 8,000 kg. Rated for continuous use from -40 to 70°C, they maintain structural and load performance across cold chain, high-temperature, and heavy-load industrial environments": "Prefaceのヘビーデューティーパレットは、強化デッキとフォークポケットサポートを備えた100%バージンHDPEまたはPP製で、最大2,000kgの動荷重と最大8,000kgの静荷重に対応します。-40℃～70℃の連続使用に対応し、コールドチェーン、高温、重荷重の産業環境で構造性能と荷重性能を維持します。",
  "Preface hygienic pallets feature a closed-deck, smooth-surface design manufactured from food-grade virgin HDPE, engineered for direct product contact in sensitive environments. Resistant to bacteria, grease, acids, and moisture, and compliant with FDA, EU 10/2011, REACH, and GMP standards, they meet the strictest hygiene requirements in food, pharmaceutical, and healthcare applications.": "Prefaceの衛生用パレットは、食品グレードのバージンHDPE製の密閉デッキ・平滑面設計を特徴とし、敏感な環境での直接的な製品接触向けに設計されています。細菌、油脂、酸、湿気に強く、FDA、EU 10/2011、REACH、GMP基準に準拠しており、食品・医薬品・ヘルスケア用途の最も厳格な衛生要件を満たします。",
  "Preface's plastic pallet portfolio is among the most comprehensive in the industry, with over 1,000 models designed to support virtually every industry and use case. Our range includes rackable, stackable, nestable, export, and hygienic pallets offered in a wide variety of sizes, designs, and load capacities. This breadth enables us to meet your unique operational requirements while staying within your budget.": "Prefaceのプラスチックパレットの品揃えは業界でも最も充実しており、あらゆる業界と用途に対応するよう設計された1,000以上のモデルを揃えています。ラック用、スタッカブル、ネスタブル、輸出用、衛生用パレットを、幅広いサイズ・デザイン・荷重容量でご提供します。この豊富な品揃えにより、予算内でお客様独自の運用要件に応えることができます。",
  "Our plastic pallets are made of virgin HDPE and PP resin from Exxon Mobil, Sinopec and PetroChina. These plastic resins feature infrared spectral purity exceeding 99% with an ESCR of ≥500 h. As a result, our reliable, high-strength pallets can resist impacts and deliver long service life. They're also resistant to chemicals, extreme temperatures, and UV rays.": "当社のプラスチックパレットは、Exxon Mobil、Sinopec、PetroChina製のバージンHDPE・PP樹脂で作られています。これらの樹脂は、赤外線スペクトル純度99%超、ESCR 500時間以上を特徴とします。その結果、当社の信頼性の高い高強度パレットは衝撃に耐え、長い使用寿命を実現します。また、薬品、極端な温度、紫外線にも耐性があります。",
  "Our pallets are manufactured by way of high-pressure injection molding with a strict dimensional tolerance. This level of precision guarantees size consistency, safe handling, and compatibility with automated systems, resulting in maximized reusability and operational efficiency.": "当社のパレットは、厳格な寸法公差を備えた高圧射出成形で製造されています。この精度によりサイズの一貫性、安全な取扱い、自動化システムとの互換性が保証され、再利用性と運用効率を最大化します。",
  "Engineered for superior load performance, our plastic pallets feature an optimized weight-to-load ratio, delivering maximum load capacity while maintaining a lighter weight. The reinforced structure, with an even weight distribution design, minimizes deformation, ensures stability under heavy loads, and provides dependable performance in demanding handling, racking, and stacking applications.": "優れた荷重性能のために設計された当社のプラスチックパレットは、最適化された重量対荷重比を備え、より軽量なまま最大荷重容量を実現します。均一な重量配分設計の強化構造は変形を最小限に抑え、重荷重下での安定性を確保し、過酷な取扱い・ラック・積み重ね用途で信頼性の高い性能を発揮します。",
  "Designed to compatible with all pallet handling equipment (pallet jack, forklift, stacker, pallet truck, conveyor, palletizer, AGV) and automatic systems. The reinforced 2-way or 4-way entry points help to reduce damage and improve throughput.": "すべてのパレット取扱い機器（パレットジャッキ、フォークリフト、スタッカー、パレットトラック、コンベヤ、パレタイザー、AGV）および自動システムに対応するよう設計されています。強化された2方向または4方向の挿入口により、損傷を減らし、スループットを向上させます。",
  "Our pallets undergo rigorous load and environmental testing to ensure load performance, safety, and durability in demanding environments.": "当社のパレットは、過酷な環境での荷重性能・安全性・耐久性を保証するため、厳格な荷重試験と環境試験を受けています。",
  "Preface pallets are designed to meet stringent international and industrial standards, including FDA, CE, RoHS, and REACH. Our products are not only safe and environmentally responsible but also align with the highest quality benchmarks across global markets.": "Prefaceのパレットは、FDA、CE、RoHS、REACHなどの厳格な国際・産業基準を満たすよう設計されています。当社の製品は安全で環境にも配慮しており、世界市場全体の最高水準の品質基準に沿っています。",
  "To address complex operational requirements, we provide custom pallets tailored to your specific workflows. Our team evaluates your load specifications, handling processes, and operating environments before designing an appropriate solution. From prototyping to full-scale manufacturing, we deliver the most cost-efficient and reliable pallets built for your unique operation": "複雑な運用要件に対応するため、お客様の特定のワークフローに合わせたカスタムパレットを提供しています。当社のチームは、適切なソリューションを設計する前に、荷重仕様、取扱いプロセス、運用環境を評価します。試作から本格生産まで、お客様独自の運用に最適な、最もコスト効率が高く信頼性のあるパレットを納品します。",
  "Our splicing modular pallets have a snap-fit design, allowing multiple pallets to be assembled into virtually any size. They are highly flexible and easy to assemble, detach, and replace. Due to their versatility, customers find them cost-saving and space-saving.": "当社のスプライシングモジュラーパレットはスナップフィット設計で、複数のパレットを実質あらゆるサイズに組み立てることができます。柔軟性が高く、組立・分解・交換が容易です。その汎用性により、お客様はコスト削減と省スペースを実現できます。",
  "Struggling to find the perfect plastic pallets for your project? Need a professional quote? Our team is here to deliver prompt and expert solutions tailored to your pallet requirements.": "プロジェクトに最適なプラスチックパレットをお探しですか？専門的な見積もりが必要ですか？当社のチームが、お客様のパレット要件に合わせた迅速かつ専門的なソリューションをご提供します。",
  "Preface is a trusted supplier for high-quality plastic pallets and containers. We develop and manufacture high performance pallets that always tailord to your requirements.": "Prefaceは高品質のプラスチックパレットとコンテナの信頼できるサプライヤーです。お客様の要件に常に合わせて設計された高性能パレットを開発・製造しています。",
  "Why choose plastic pallets over wood pallets?": "なぜ木製パレットよりプラスチックパレットを選ぶのですか？",
  "Plastic pallets are the preferred alternative to wooden pallets for their lighter weight, ease of cleaning, dimensions stability, and extended service life.": "プラスチックパレットは、軽量で、洗浄が容易で、寸法安定性に優れ、使用寿命が長いことから、木製パレットに代わる選択肢として支持されています。",
  "Constructed from durable materials, they are resistant to chemicals, moisture, and bacterial buildup, making them well-suited for hygienic and regulated environments. With an average lifespan of 3 to 5 years, plastic pallets also offer greater long-term reliability.": "耐久性の高い素材で作られているため、薬品や湿気、細菌の蓄積に強く、衛生的で規制の厳しい環境に適しています。平均使用寿命が3～5年と、プラスチックパレットは長期的な信頼性も高くなります。",
  "Moreover, their consistent weight and dimensional accuracy improve handling efficiency and ensure compatibility with automated systems and material handling equipment. Plastic pallets are also exempt from international wood packaging regulations such as ISPM 15.": "さらに、重量と寸法精度が一定しているため、取扱い効率が向上し、自動化システムやマテリアルハンドリング機器との互換性が確保されます。また、プラスチックパレットはISPM 15などの国際的な木材梱包規制の対象外です。",
  "What material do you use for plastic pallets?": "プラスチックパレットにはどのような材料を使用していますか？",
  "We offer several pallet material options to match your performance and cost requirements:": "お客様の性能要件とコスト要件に合わせて、複数のパレット材料オプションをご用意しています：",
  "100% virgin HDPE and PP from Sinopec for hygienic use, maximum performance, and extended service life.": "衛生用途・最大性能・長寿命を実現する、Sinopec製の100%バージンHDPE・PP。",
  "Mixed (80% virgin and 20% recycled HDPE/PP) for an optimal balance between performance and cost.": "性能とコストの最適なバランスを実現する混合材（バージン80%・リサイクルHDPE/PP 20%）。",
  "100% recycled HDPE/PP material for one-way shipping or special light load applications.": "片道輸送や軽荷重の特別用途向けの100%リサイクルHDPE/PP。",
  "What kinds of plastic pallets do you offer?": "どのような種類のプラスチックパレットを提供していますか？",
  "We manufacture a diverse types of plastic pallets, including rackable, stackable, nestable, export, display, half, splicing, three runner, six runner, reversible, nine-legged in both open deck and closed deck.": "オープンデッキ・密閉デッキの両方で、ラック用、スタッカブル、ネスタブル、輸出用、ディスプレイ用、ハーフ、スプライシング、三本ランナー、六本ランナー、リバーシブル、9本脚など、多様な種類のプラスチックパレットを製造しています。",
  "What pallet sizes do you offer?": "どのようなパレットサイズを提供していますか？",
  "We offer standard dimension pallets that comply with ISO/regional standards, application-specific dimensions, and custom sizes to match your unique requirements.": "ISO・地域規格に準拠した標準寸法パレット、用途別寸法、そしてお客様の固有の要件に合わせたカスタムサイズをご用意しています。",
  "What is static load capacity?": "静荷重容量とは何ですか？",
  "Static load capacity is the maximum weight a pallet can hold when sitting stationary on a flat surface. Our standard pallets come in 1500 kg, 4000 kg, 6000 kg, and 8000 kg static load capacity.": "静荷重容量とは、平らな面に静止状態で置かれたときにパレットが支えられる最大重量のことです。標準パレットは1500kg、4000kg、6000kg、8000kgの静荷重容量に対応しています。",
  "What is dynamic load capacity?": "動荷重容量とは何ですか？",
  "Dynamic load capacity refers to the highest weight a pallet product can hold while it's in motion. Our standard pallets come in 500 kg, 1000 kg, 1500 kg, and 2000 kg dynamic load capacity.": "動荷重容量とは、パレットが移動中に支えることのできる最大重量を指します。標準パレットは500kg、1000kg、1500kg、2000kgの動荷重容量に対応しています。",
  "What is racking load capacity?": "ラック荷重容量とは何ですか？",
  "Racking load capacity is the maximum amount of weight a pallet can support while it's stored on a racking system. Our standard rackable pallets have a racking capacity of 500kg, 1000kg, or 1500kg.": "ラック荷重容量とは、パレットがラックシステムに保管されている間に支えられる最大重量のことです。標準のラック用パレットは500kg、1000kg、または1500kgのラック荷重容量を備えています。",
  "How are your plastic pallets manufactured?": "プラスチックパレットはどのように製造されていますか？",
  "We utilize two primary manufacturing processes for pallet production: high-pressure injection molding and blow molding. Blow molding is selectively used for low-cost, lightweight pallet designs.": "パレット製造には主に2つの工程を採用しています：高圧射出成形とブロー成形です。ブロー成形は低コスト・軽量なパレット設計に選択的に使用されます。",
  "What is the lifespan of your plastic pallets?": "プラスチックパレットの寿命はどのくらいですか？",
  "Our plastic pallets typically last 3 to 5 years, depending on the material formulation, manufacturing process, and pallet design. Injection-molded pallets engineered with higher-grade materials generally offer greater structural strength, wear resistance, and longevity than lightweight alternatives. Pallet lifespan is also influenced by working conditions, such as load weight, handling frequency, and cumulative exposure to extreme temperatures, moisture, or chemicals.": "当社のプラスチックパレットは、材料配合、製造工程、パレット設計に応じて通常3～5年使用できます。高グレード素材で設計された射出成形パレットは、一般的に軽量タイプよりも構造強度、耐摩耗性、寿命に優れています。パレットの寿命は、荷重、取扱い頻度、極端な温度・湿気・薬品への累積的な曝露などの使用条件にも左右されます。",
  "Can your plastic pallets be used in cold chain applications?": "コールドチェーン用途に使用できますか？",
  "our virgin HDPE pallets are engineered for use in temperatures as low as -40℃ without compromising on performance.": "当社のバージンHDPEパレットは、性能を損なうことなく-40℃までの低温での使用に対応できるよう設計されています。",
  "What is the working temperature of your plastic pallets?": "プラスチックパレットの使用温度範囲は？",
  "The working temperature depends on the chosen pallet material: HDPE offer reliable load performance and structural stability with a working temperature range of -40℃ to 80℃. PP offer excellent heat-resistance, suitable for high temperature storage and handling, able to maintain structural rigidity from -10℃ to 120℃.": "使用温度範囲は選択するパレット材料によって異なります：HDPEは-40℃～80℃の使用温度範囲で信頼性の高い荷重性能と構造安定性を提供します。PPは優れた耐熱性を持ち、高温保管・取扱いに適し、-10℃～120℃で構造剛性を維持できます。",
  "Are your pallets food-safe?": "パレットは食品に対応していますか？",
  "Yes, all of our plastic pallets comply with REACH & RoHs. We use virgin HDPE plastic pallets that are FDA approved for direct food contact. We also offer hygienic plastic pallets with a closed deck and runners for applications with the strictest hygiene standards, including food, pharma, and cleanrooms.": "はい、当社のすべてのプラスチックパレットはREACH・RoHSに準拠しています。食品への直接接触がFDA承認されたバージンHDPE製パレットを使用しています。また、食品・医薬品・クリーンルームなど最も厳格な衛生基準が求められる用途向けに、密閉デッキとランナーを備えた衛生用パレットも提供しています。",
  "Are your plastic pallets recyclable at the end of their service life?": "使用寿命を終えたプラスチックパレットはリサイクル可能ですか？",
  "Yes, we only use eco-friendly plastic. All of our pallets are 100% recyclable.": "はい、当社は環境に優しいプラスチックのみを使用しています。すべてのパレットは100%リサイクル可能です。",
  "What is the difference between HDPE and PP?": "HDPEとPPの違いは何ですか？",
  "HDPE Pallets are strong and durable, they are resistant to cold, moisture, impacts, and chemicals. They are ideal for general logistics, cold storage and outdoor use. PP pallets offer higher stiffness and load stability, perfect for heavy duty load, high temperature handling, racking system, and automated warehoue.": "HDPEパレットは強度と耐久性に優れ、低温、湿気、衝撃、薬品に強いのが特徴です。一般物流、冷蔵保管、屋外使用に最適です。PPパレットは剛性と荷重安定性が高く、ヘビーデューティー荷重、高温取扱い、ラックシステム、自動倉庫に最適です。"
};

let currentLang = localStorage.getItem("pp-lang") || "en";
let textNodesCache = [];

function t(key) {
  if (currentLang === "ja" && I18N[key]) return I18N[key];
  return key;
}

function cacheTextNodes() {
  textNodesCache = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest("script,style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const trimmed = node.nodeValue.trim();
    if (trimmed && I18N[trimmed]) {
      textNodesCache.push({ node, orig: node.nodeValue });
    }
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  textNodesCache.forEach(({ node, orig }) => {
    node.nodeValue = currentLang === "ja" ? orig.replace(orig.trim(), I18N[orig.trim()]) : orig;
  });
  document.title = currentLang === "ja" ? "プラスチックパレット | Preface Plast" : "Plastic Pallets | Preface Plast";
  document.documentElement.lang = currentLang === "ja" ? "ja" : "en";
  renderAll();
  if (mobileMenuOpen) buildMobileMenu();
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.lang === lang);
  });
  localStorage.setItem("pp-lang", lang);
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".lang-btn");
  if (!btn || btn.dataset.lang === currentLang) return;
  applyLanguage(btn.dataset.lang);
});

const products = [
  {
    name: "1200×1000 Three Runner Open Deck Rackable Plastic Pallet P1210WHD",
    url: "https://prefacepallets.com/product/1200x1000-three-runner-open-deck-rackable-plastic-pallet-p1210whd/",
    img: "2025/12/P1210WHD-1200x1000-Three-Runner-Open-Deck-Rackable-Plastic-Pallet.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "10.8kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1100 Three Runner Open Deck Rackable Plastic Pallet P1211WHC",
    url: "https://prefacepallets.com/product/1200x1100-three-runner-open-deck-rackable-plastic-pallet-p1211whc/",
    img: "2025/12/p1211WHC-1200x1100-Three-Runner-Open-Deck-Rackable-Plastic-Pallet.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1100mm x 150mm" },
      { label: "Materials", value: "High Density Polyethylene" },
      { label: "Weight", value: "15.7kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1000 Three Runner Flat Top Rackable Plastic Pallet F1210PHA",
    url: "https://prefacepallets.com/product/1200x1000-three-runner-flat-top-rackable-plastic-pallet-f1210pha/",
    img: "2025/12/1200x1000-Three-Runner-Flat-Top-Rackable-Plastic-Pallet-F1210PHA.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "22.8kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "2000kg" },
      { label: "Racking Capacity", value: "1500kg" }
    ]
  },
  {
    name: "1200×1000 Three Runner Solid Top Rackable Hygienic Plastic Pallet F1210PGC",
    url: "https://prefacepallets.com/product/1200x1000-three-runner-solid-top-rackable-hygienic-plastic-pallet-f1210pgc/",
    img: "2025/12/1200x1000-Three-Runner-Rackable-Hygienic-Plastic-Pallet-F1210PGC.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "18kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "2000kg" },
      { label: "Racking Capacity", value: "1500kg" }
    ]
  },
  {
    name: "1200×1000 Full Perimeter Open Deck Stackable and Rackable Plastic Pallets F1210WTB",
    url: "https://prefacepallets.com/product/1200x1000-full-perimeter-open-deck-stackable-and-rackable-plastic-pallets-f1210wtb/",
    img: "2025/12/1200x1000-Six-Runner-Open-Deck-Stackable-Rackable-Plastic-Pallet-F1210WTB.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "17kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1000 Six Runner Flat Top Stackable and Rackable Plastic Pallets F1210PTA",
    url: "https://prefacepallets.com/product/1200x1000-six-runner-flat-top-stackable-and-rackable-plastic-pallets-f1210pta/",
    img: "2025/12/1200x1000-Six-Runner-Flat-Top-Stackable-Rackable-Plastic-Pallets-F1210PTA.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "17.5kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1000 Reversible Open Deck Stackable and Rackable Plastic Pallets P1210WSB",
    url: "https://prefacepallets.com/product/1200x1000-reversible-open-deck-stackable-and-rackable-plastic-pallets-p1210wsb/",
    img: "2025/12/1200x1000-Reversible-Open-Deck-Stackable-Rackable-Plastic-Pallet-P1210WSB.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "19.5kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "500kg" }
    ]
  },
  {
    name: "1200X1000 Reversible Open Deck Stackable and Rackable Plastic Pallet P1210WSF",
    url: "https://prefacepallets.com/product/1200x1000-reversible-open-deck-stackable-and-rackable-plastic-pallet-p1210wsf/",
    img: "2025/12/1200X1000-Reversible-Open-Deck-Stackable-Rackable-Plastic-Pallet-P1210WSF.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "18.6kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1000 Reversible Flat Surface Stackable and Rackable Plastic Pallets F1210PSF",
    url: "https://prefacepallets.com/product/1200x1000-reversible-flat-surface-stackable-and-rackable-plastic-pallets-f1210psf/",
    img: "2025/12/1200x1000-Reversible-Flat-Surface-Stackable-Rackable-Plastic-Pallet.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "20.2kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1000 Reversible Flat Deck Stackable and Rackable Plastic Pallets F1210PSA",
    url: "https://prefacepallets.com/product/1200x1000-reversible-flat-deck-stackable-and-rackable-plastic-pallets-f1210psa/",
    img: "2025/12/1200x1000-Reversible-Flat-Deck-Stackable-and-Rackable-Plastic-Pallet-F1210PSA.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 160mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "22.4kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1100×1100 Nine Legged Open Deck Plastic Floor Pallet P1111WJA",
    url: "https://prefacepallets.com/product/1100x1100-nine-legged-open-deck-plastic-floor-pallet-p1111wja/",
    img: "2025/12/1100x1100-Nine-Legged-Open-Deck-Plastic-Floor-Pallet-P1111WJA.jpg",
    spec: [
      { label: "Dimensions", value: "1100mm × 1100mm x 145mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "13.3kg" },
      { label: "Static Capacity", value: "4000kg" },
      { label: "Dynamic Capacity", value: "1000kg" },
      { label: "Racking Capacity", value: "N/A" }
    ]
  },
  {
    name: "1100×1100 9 Legged Open Deck Nestable Plastic Pallet P1111WQB",
    url: "https://prefacepallets.com/product/1100x1100-9-legged-open-deck-nestable-plastic-pallet-p1111wqb/",
    img: "2025/12/1100x1100-9-Legged-Open-Deck-Nestable-Plastic-Pallet-P1111WQB.jpg",
    spec: [
      { label: "Dimensions", value: "1100mm × 1100mm x 140mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "6.2kg" },
      { label: "Static Capacity", value: "1500kg" },
      { label: "Dynamic Capacity", value: "500kg" },
      { label: "Racking Capacity", value: "N/A" }
    ]
  },
  {
    name: "1100×1100 Nine Legged Open Deck Nestable Plastic Pallet P1111WQC",
    url: "https://prefacepallets.com/product/1100x1100-nine-legged-open-deck-nestable-plastic-pallet-p1111wqc/",
    img: "2025/12/1100x1100-Nine-Legged-Open-Deck-Nestable-Plastic-Pallet-P1111WQC.jpg",
    spec: [
      { label: "Dimensions", value: "1000mm x 1000mm x 140mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "6.7kg" },
      { label: "Static Capacity", value: "1500kg" },
      { label: "Dynamic Capacity", value: "500kg" },
      { label: "Racking Capacity", value: "N/A" }
    ]
  },
  {
    name: "1100×1100 Six Runner Open Deck Rackable and Stackable Plastic Pallet P1111WTD",
    url: "https://prefacepallets.com/product/1100x1100-six-runner-open-deck-rackable-and-stackable-plastic-pallet-p1111wtd/",
    img: "2025/12/1100x1100-Six-Runner-Open-Deck-Rackable-Stackable-Plastic-Pallet-P1111WTD.jpg",
    spec: [
      { label: "Dimensions", value: "1100mm × 1100mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "14.5kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×800 Three Runner Open Deck Rackable Plastic Pallet P1208WHB",
    url: "https://prefacepallets.com/product/1200x800-three-runner-open-deck-rackable-plastic-pallet-p1208whb/",
    img: "2025/12/1200x800-Three-Runner-Open-Deck-Rackable-Plastic-Pallet-P1208WHB.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 800mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "11kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×800 Nine Legged Open Deck Plastic Floor Pallet P1208WJA",
    url: "https://prefacepallets.com/product/1200x800-nine-legged-open-deck-plastic-floor-pallet-p1208wja/",
    img: "2025/12/1200x800-Nine-Legged-Open-Deck-Plastic-Floor-Pallet-P1208WJA.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 800mm x 145mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "11kg" },
      { label: "Static Capacity", value: "4000kg" },
      { label: "Dynamic Capacity", value: "1000kg" },
      { label: "Racking Capacity", value: "N/A" }
    ]
  },
  {
    name: "1200×800 Nine Legged Open Deck Nestable Plastic Pallet P1208WQA",
    url: "https://prefacepallets.com/product/1200x800-nine-legged-open-deck-nestable-plastic-pallet-p1208wqa/",
    img: "2025/12/1200x800-Nine-Legged-Open-Deck-Nestable-Plastic-Pallet-P1208WQA.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 800mm x 135mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "5.8kg" },
      { label: "Static Capacity", value: "1500kg" },
      { label: "Dynamic Capacity", value: "500kg" },
      { label: "Racking Capacity", value: "N/A" }
    ]
  },
  {
    name: "1200×800 Six Runner Open Deck Rackable and Stackable Plastic Pallet P1208WTC",
    url: "https://prefacepallets.com/product/1200x800-six-runner-open-deck-rackable-and-stackable-plastic-pallet-p1208wtc/",
    img: "2025/12/1200x800-Six-Runner-Open-Deck-Rackable-Stackable-Plastic-Pallet-1208WTC.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 800mm x 130mm" },
      { label: "Materials", value: "Mixed Plastic" },
      { label: "Weight", value: "10kg" },
      { label: "Static Capacity", value: "4000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1000 Three Runner Rackable Solid Top Hygienic Plastic Pallet P1210SA",
    url: "https://prefacepallets.com/product/1200x1000-three-runner-rackable-solid-top-hygienic-plastic-pallet-p1210sa/",
    img: "2025/12/1200x1000-Three-Runner-Solid-Top-Rackable-Plastic-Pallet-P1210A-Bottom-Support.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 170mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "18.2kg" },
      { label: "Static Capacity", value: "6000kg" },
      { label: "Dynamic Capacity", value: "1500kg" },
      { label: "Racking Capacity", value: "1000kg" }
    ]
  },
  {
    name: "1200×1000 Nine Legged Flat Top Nestable Plastic Pallet P1210CS",
    url: "https://prefacepallets.com/product/1200x1000-nine-legged-flat-top-nestable-plastic-pallet-p1210cs/",
    img: "2025/12/1200x1000-Nine-Legged-Flat-Top-Nestable-Plastic-Pallet-P1210CS.jpg",
    spec: [
      { label: "Dimensions", value: "1200mm × 1000mm x 150mm" },
      { label: "Materials", value: "HDPE / PP" },
      { label: "Weight", value: "8.5kg" },
      { label: "Static Capacity", value: "1500kg" },
      { label: "Dynamic Capacity", value: "500kg" },
      { label: "Racking Capacity", value: "N/A" }
    ]
  }
];

const PER_PAGE = 9;
let currentPage = 1;

const productGrid = document.getElementById("productGrid");
const pagination = document.getElementById("pagination");

function renderProducts(list) {
  productGrid.innerHTML = list.map((p) => `
    <article class="product-card">
      <div class="product-img">
        <a href="${p.url}"><img src="${IMG_BASE}${p.img}" alt="${p.name}" loading="lazy"></a>
      </div>
      <div class="product-body">
        <h3><a href="${p.url}">${p.name}</a></h3>
        <ul class="spec-list">
          ${p.spec.map((s) => `<li><span>${t(s.label)}:</span><strong>${s.value}</strong></li>`).join("")}
        </ul>
        <div class="product-actions">
          <a href="${p.url}" class="btn btn-outline">${t("Learn More")}</a>
          <a href="https://prefacepallets.com/contact-us/" class="btn btn-primary">${t("Get a Quote")}</a>
        </div>
      </div>
    </article>
  `).join("");
}

function renderPagination(totalPages) {
  let html = "";
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pageNumbers.push(i);
    } else if (pageNumbers[pageNumbers.length - 1] !== "…") {
      pageNumbers.push("…");
    }
  }
  pageNumbers.forEach((n) => {
    if (n === "…") {
      html += `<span class="dots">…</span>`;
    } else if (n === currentPage) {
      html += `<span class="current">${n}</span>`;
    } else {
      html += `<a href="#" data-page="${n}">${n}</a>`;
    }
  });
  if (currentPage < totalPages) {
    html += `<a href="#" data-page="${currentPage + 1}">→</a>`;
  }
  pagination.innerHTML = html;
}

function getFiltered() {
  const checks = document.querySelectorAll(".filter-options input[type='checkbox']:checked");
  if (checks.length === 0) return products;
  const active = Array.from(checks).map((c) => c.value.trim().toLowerCase());
  return products.filter((p) => {
    const values = p.spec.map((s) => s.value.toLowerCase());
    return active.every((v) => values.some((val) => val.includes(v)));
  });
}

function renderAll() {
  const filtered = getFiltered();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  if (currentPage > totalPages) currentPage = totalPages;
  const start = (currentPage - 1) * PER_PAGE;
  renderProducts(filtered.slice(start, start + PER_PAGE));
  renderPagination(totalPages);
}

document.querySelectorAll(".filter-options").forEach((opt) => {
  opt.addEventListener("change", () => {
    currentPage = 1;
    renderAll();
  });
});

pagination.addEventListener("click", (e) => {
  const btn = e.target.closest("a[data-page]");
  if (!btn) return;
  e.preventDefault();
  currentPage = parseInt(btn.dataset.page, 10);
  renderAll();
  window.scrollTo({ top: document.getElementById("product").offsetTop - 90, behavior: "smooth" });
});

document.querySelectorAll(".filter-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    target.classList.toggle("hidden");
    btn.classList.toggle("collapsed");
  });
});

document.getElementById("clearFilters").addEventListener("click", () => {
  document.querySelectorAll(".filter-options input[type='checkbox']").forEach((c) => (c.checked = false));
  currentPage = 1;
  renderAll();
});

const navToggle = document.getElementById("navToggle");
let mobileMenuOpen = false;

navToggle.addEventListener("click", () => {
  mobileMenuOpen = !mobileMenuOpen;
  navToggle.classList.toggle("open");
  if (mobileMenuOpen) {
    buildMobileMenu();
  } else {
    document.querySelector(".mobile-menu")?.remove();
  }
});

function buildMobileMenu() {
  document.querySelector(".mobile-menu")?.remove();
  const menu = document.createElement("nav");
  menu.className = "mobile-menu";
  menu.innerHTML = `
    <div class="lang-switch mm-lang">
      <button type="button" class="lang-btn ${currentLang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
      <button type="button" class="lang-btn ${currentLang === "ja" ? "is-active" : ""}" data-lang="ja">日本語</button>
    </div>
    <a href="https://prefacepallets.com/">${t("Home")}</a>
    <button class="mm-acc">${t("Plastic Pallets")} <span>+</span></button>
    <div class="mm-sub">
      <p class="mm-title">${t("By Feature")}</p>
      ${mmLinks([
        ["Rackable Pallets", "rackable-plastic-pallets"],
        ["Stackable Pallets", "stackable-plastic-pallets"],
        ["Nestable Pallets", "nestable-pallets"],
        ["Export Pallets", "export-pallets"],
        ["Heavy Duty Pallets", "heavy-duty-plastic-pallets"],
        ["Hygienic Pallets", "hygienic-plastic-pallets"],
        ["Modular Pallets", "modular-pallets"]
      ])}
      <p class="mm-title">${t("By Dimensions")}</p>
      ${mmLinks([
        ["1200 x 800", "euro-pallets"],
        ["1200 x 1000", "1200x1000-pallet"],
        ["1100 x 1100", "1100x1100-pallets"],
        ["1165 x 1165", "plastic-pallet-australia"],
        ["40″ x 48″", "40-x-48-plastic-pallets"]
      ])}
      <p class="mm-title">${t("By Surface")}</p>
      ${mmLinks([
        ["Open Deck", "open-deck-pallets"],
        ["Closed Deck", "closed-deck-pallets"],
        ["Flat Top", "flat-pallets"],
        ["Solid Top", "solid-top-pallets"]
      ])}
    </div>
    <button class="mm-acc">${t("Containers")} <span>+</span></button>
    <div class="mm-sub">
      ${mmLinks([
        ["Pallet Bins", "containers/pallet-bins"],
        ["Bulk Containers", "containers/bulk-containers"],
        ["Sleeve Packs", "containers/sleeve-packs"],
        ["Insulated Containers", "insulated-boxes"],
        ["Collapsible Containers", "containers/collapsible-containers"],
        ["Rigid Containers", "containers/rigid-bulk-containers"],
        ["Solid Containers", "containers/solid-pallet-boxes"],
        ["Vented Containers", "containers/vented-pallet-boxes"]
      ])}
    </div>
    <button class="mm-acc">${t("Industries")} <span>+</span></button>
    <div class="mm-sub">
      ${mmLinks([
        ["Warehousing & Logistics", "logistics"],
        ["Retail", "retail"],
        ["Pooling", "pooling"],
        ["Automotive Pallets", "product-category/automotive-pallets"],
        ["Food Pallets", "product-category/food-pallets"],
        ["Beverage Pallets", "product-category/beverage-pallets"],
        ["Pharmaceutical Pallets", "product-category/pharmaceutical-pallets"],
        ["Chemical Pallets", "product-category/chemical-pallets"]
      ])}
    </div>
    <a href="https://prefacepallets.com/about/">${t("About")}</a>
    <a href="https://prefacepallets.com/contact-us/">${t("Contact Us")}</a>
    <a href="https://prefacepallets.com/contact-us/" class="btn btn-primary">${t("Get a Quote")}</a>
  `;
  document.body.appendChild(menu);
  requestAnimationFrame(() => menu.classList.add("open"));
  menu.querySelectorAll(".mm-acc").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sub = btn.nextElementSibling;
      const isOpen = sub.classList.contains("open");
      sub.classList.toggle("open");
      btn.querySelector("span").textContent = isOpen ? "+" : "−";
    });
  });
}

function mmLinks(items) {
  return items
    .map(([label, slug]) => `<a href="https://prefacepallets.com/product-category/${slug}/">${t(label)}</a>`)
    .join("");
}

document.getElementById("anchorSelect").addEventListener("change", (e) => {
  if (e.target.value) {
    const el = document.querySelector(e.target.value);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
});

cacheTextNodes();
applyLanguage(currentLang);
renderAll();
