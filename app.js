/* ==========================================================================
   Animal Cannibalism Website - Data & Interactive Logic
   ========================================================================== */

const SPECIES_DATA = [
  {
    id: 'mantis',
    name: 'ตั๊กแตนตำข้าว',
    scientific: 'Mantis religiosa / Tenodera sinensis',
    icon: '🦗',
    category: 'natural',
    categoryLabel: 'กินกันเองเป็นธรรมชาติ',
    trigger: 'reproduction',
    triggerLabel: 'Sexual Cannibalism',
    summary: 'ตัวเมียอาจกัดกินส่วนหัวและลำตัวของตัวผู้ระหว่างหรือหลังการผสมพันธุ์เพื่อเปลี่ยนเป็นพลังงานสร้างไข่',
    normalBehavior: 'เป็นนักล่าซุ่มโจมตีตามธรรมชาติและกินแมลงขนาดเล็กเป็นอาหารหลัก',
    cannibalShift: 'ตัวเมียที่กำลังตั้งท้องหรือขาดอาหารจะจับตัวผู้กินขณะผสมพันธุ์ (ตัวผู้ที่ไร้หัวยังสามารถควบคุมการผสมพันธุ์ต่อได้ด้วยปมประสาทส่วนท้อง)',
    mechanism: 'งานวิจัยพบว่ากรดอะมิโนจากร่างกายตัวผู้ถูกส่งต่อไปยังรังไข่โดยตรง ทำให้ตัวเมียที่กินคู่ครองวางไข่ได้จำนวนมากกว่าและลูกฟักออกมามีโอกาสรอดสูงขึ้น',
    researchNote: 'ในธรรมชาติเกิดขึ้นราว 13%–28% ของการผสมพันธุ์ โดยความถี่จะสูงขึ้นเมื่อตัวเมียอยู่ในภาวะขาดอาหาร'
  },
  {
    id: 'redback',
    name: 'แมงมุมแม่ม่ายดำออสเตรเลีย',
    scientific: 'Latrodectus hasselti',
    icon: '🕷️',
    category: 'natural',
    categoryLabel: 'กินกันเองเป็นธรรมชาติ',
    trigger: 'reproduction',
    triggerLabel: 'Self-Sacrifice / Sexual',
    summary: 'ตัวผู้มีพฤติกรรมตีลังกาม้วนตัวเข้าหาเขี้ยวของตัวเมียระหว่างผสมพันธุ์เพื่อให้ตัวเองถูกกิน',
    normalBehavior: 'ตัวเมียอาศัยบนใยและล่าแมลง ตัวผู้ตัวเล็กกว่ามากและออกเดินทางหาคู่เพียงครั้งเดียวในชีวิต',
    cannibalShift: 'ขณะสอดใส่อวัยวะสืบพันธุ์ ตัวผู้จะพลิกส่วนท้องไปวางตรงหน้าปากตัวเมียอย่างสมัครใจ (Somersault)',
    mechanism: 'เมื่อตัวเมียกำลังกินตัวผู้ มันจะไม่ไล่ตัวผู้ออกไป ทำให้ตัวผู้มีเวลาถ่ายทอดสเปิร์มได้นานขึ้นเป็น 2 เท่า และลดโอกาสที่ตัวเมียจะยอมรับตัวผู้รายอื่นในภายหลัง',
    researchNote: 'ถือเป็นตัวอย่างสุดโต่งของ "Terminal Investment" ที่ตัวผู้แลกชีวิตเพื่อความสำเร็จทางพันธุกรรมสูงสุด'
  },
  {
    id: 'shark',
    name: 'ฉลามเสือทราย',
    scientific: 'Carcharias taurus',
    icon: '🦈',
    category: 'natural',
    categoryLabel: 'กินกันเองเป็นธรรมชาติ',
    trigger: 'survival',
    triggerLabel: 'Intrauterine Cannibalism',
    summary: 'ตัวอ่อนในท้องแม่ที่พัฒนาฟันได้เร็วที่สุดจะไล่กินตัวอ่อนพี่น้องในมดลูกจนเหลือรอดเพียงข้างละ 1 ตัว',
    normalBehavior: 'ตัวเต็มวัยเป็นนักล่าในมหาสมุทร กินปลาขนาดกลางและสัตว์น้ำอื่น ไม่ล่าฉลามโตเต็มวัยด้วยกัน',
    cannibalShift: 'เกิดขึ้นเฉพาะช่วงเป็นตัวอ่อนในมดลูกแม่ (Adelphophagy) โดยตัวอ่อนตัวแรกที่ฟักจากเปลือกไข่จะกินพี่น้องตัวอื่นและกินไข่ที่แม่ผลิตเพิ่ม (Oophagy)',
    mechanism: 'กลยุทธ์นี้ลดจำนวนลูกต่อครอกเหลือเพียง 2 ตัว แต่ลูกฉลามที่คลอดออกมาจะมีขนาดใหญ่กว่า 1 เมตร แข็งแรงจนผู้ล่าทั่วไปในทะเลทำอันตรายได้ยาก',
    researchNote: 'เป็นการแข่งขันทางพันธุกรรม (Sperm/Embryo Competition) ตั้งแต่อยู่ในครรภ์ของแม่ฉลาม'
  },
  {
    id: 'tadpole',
    name: 'ลูกอ๊อดคางคกสเปดฟุต',
    scientific: 'Spea multiplicata',
    icon: '🐸',
    category: 'natural',
    categoryLabel: 'กินกันเองเป็นธรรมชาติ',
    trigger: 'survival',
    triggerLabel: 'Polyphenic Survival',
    summary: 'ลูกอ๊อดสามารถกลายร่างทางกายภาพเป็น "สายกินเนื้อ" เพื่อกินลูกอ๊อดด้วยกันเองเมื่อบ่อน้ำกำลังแห้งขอด',
    normalBehavior: 'โดยทั่วไปเป็นลูกอ๊อดกินพืชและซากอินทรีย์ (Omnivore morph) หัวเล็ก ปากแคบ และลำไส้ยาว',
    cannibalShift: 'เมื่อได้รับอาหารจำพวกกุ้งน้ำจืดหรือสัญญาณความหนาแน่นในแอ่งน้ำทะเลทราย ลูกอ๊อดบางส่วนจะเปลี่ยนเป็นร่างกินเนื้อ (Carnivore morph) หัวโต ขากรรไกรแข็งแรง',
    mechanism: 'การกินโปรตีนจากลูกอ๊อดด้วยกันช่วยให้เติบโตเร็วขึ้นอย่างก้าวกระโดดและงอกขาขึ้นบกได้ทันก่อนที่แอ่งน้ำจะระเหยแห้งตายทั้งหมด',
    researchNote: 'เป็นการเปลี่ยนแปลงสัณฐานแบบพลาสติก (Phenotypic Plasticity) ที่ร่างกายปรับเปลี่ยนได้ตามสภาพแวดล้อม'
  },
  {
    id: 'stegodyphus',
    name: 'แมงมุมสเตโกไดฟัส (กินแม่)',
    scientific: 'Stegodyphus lineatus',
    icon: '🕸️',
    category: 'natural',
    categoryLabel: 'กินกันเองเป็นธรรมชาติ',
    trigger: 'reproduction',
    triggerLabel: 'Matriphagy',
    summary: 'แม่แมงมุมหยุดกินอาหารและปล่อยให้ร่างกายย่อยสลายเพื่อให้ลูกกินตัวแม่เป็นอาหารมื้อแรก',
    normalBehavior: 'ตัวเมียล่าแมลงและทอใยดูแลถุงไข่อย่างทะนุถนอม',
    cannibalShift: 'หลังลูกฟักออกมา แม่แมงมุมจะสำรอกอาหารให้ลูกก่อน จากนั้นเนื้อเยื่อภายในตัวแม่จะละลายเป็นของเหลว และลูกๆ จะเจาะกินร่างกายแม่จนหมด',
    mechanism: 'เพิ่มโอกาสรอดชีวิตและน้ำหนักตัวของลูกแมงมุมมากกว่ากลุ่มที่ไม่ได้กินแม่ถึง 3 เท่า โดยที่แม่วางไข่ได้เพียงครั้งเดียวในชีวิตอยู่แล้ว',
    researchNote: 'กระบวนการนี้ถูกโปรแกรมไว้ในระดับเซลล์ (Programmed cell dissolution) ของตัวแม่เอง'
  },
  {
    id: 'lion',
    name: 'สิงโตและหมีขั้วโลก',
    scientific: 'Panthera leo / Ursus maritimus',
    icon: '🦁',
    category: 'natural',
    categoryLabel: 'กินกันเองเป็นธรรมชาติ',
    trigger: 'reproduction',
    triggerLabel: 'Infanticide & Energy',
    summary: 'สิงโตตัวผู้จ่าฝูงใหม่ฆ่าลูกของตัวผู้เก่า หรือหมีขั้วโลกล่าลูกหมีเมื่อน้ำแข็งละลายจนขาดแคลนแมวน้ำ',
    normalBehavior: 'สิงโตอยู่รวมกันเป็นฝูงดูแลลูกในเครือญาติ ส่วนหมีขั้วโลกมักแยกกันล่าแมวน้ำบนแผ่นน้ำแข็ง',
    cannibalShift: 'สิงโตตัวผู้ที่ยึดฝูงใหม่ได้จะกำจัดลูกอ่อนของจ่าฝูงเดิม (และอาจกินซาก) ส่วนหมีขั้วโลกตัวผู้มีรายงานล่าหมีอายุน้อยมากขึ้นในยุคโลกร้อน',
    mechanism: 'ในสิงโต การกำจัดลูกอ่อนทำให้ตัวเมียหยุดให้นมและกลับมาพร้อมผสมพันธุ์ใหม่ทันที ในหมีขั้วโลกเป็นทั้งการลดคู่แข่งและแหล่งพลังงานสำรองยามอดอยาก',
    researchNote: 'กรณีหมีขั้วโลกสะท้อนจุดตัดระหว่างพฤติกรรมธรรมชาติกับแรงกดดันจากวิกฤตสภาพภูมิอากาศ'
  },
  {
    id: 'hamster',
    name: 'หนูแฮมสเตอร์และหนูเลี้ยง',
    scientific: 'Mesocricetus auratus / Cricetus cricetus',
    icon: '🐹',
    category: 'anomaly',
    categoryLabel: 'ปกติไม่กินกันเอง (เกิดความผิดแปลก)',
    trigger: 'nutrition',
    triggerLabel: 'Stress & Vitamin B3 Deficit',
    summary: 'ปกติแม่หนูเลี้ยงลูกอ่อนอย่างดี แต่ความเครียดรบกวนรังหรือขาดวิตามิน B3 (ไนอาซิน) ทำให้แม่กินลูกตัวเอง',
    normalBehavior: 'สัตว์ฟันแทะกินธัญพืช ผัก และแมลงเล็กน้อย แม่หนูสร้างรังอบอุ่นและให้นมลูกอย่างใกล้ชิด',
    cannibalShift: 'เกิดพฤติกรรม Filial Cannibalism เมื่อถูกจับตัวลูกจนมีกลิ่นมนุษย์ รังถูกรบกวน แม่หนูขาดน้ำ/โปรตีน หรือกินข้าวโพดเชิงเดี่ยวในธรรมชาติ',
    mechanism: '1) ฮอร์โมนความเครียด (Corticosterone) พุ่งสูงทำให้แม่ประเมินว่าสภาพแวดล้อมไม่ปลอดภัยพอจะเลี้ยงลูก 2) ในแฮมสเตอร์ยุโรปที่กินแต่ข้าวโพด จะขาดวิตามิน B3 และทริปโตเฟน ทำให้เกิดภาวะความผิดปกติทางประสาทคล้ายโรคเพลลากราจนกินลูกตัวเอง',
    researchNote: 'งานวิจัยปี 2017 ยืนยันว่าการเสริมวิตามิน B3 ช่วยหยุดพฤติกรรมแม่แฮมสเตอร์กินลูกในกลุ่มที่กินข้าวโพดเป็นหลักได้ทันที'
  },
  {
    id: 'chicken',
    name: 'ไก่ในฟาร์มแออัด',
    scientific: 'Gallus gallus domesticus',
    icon: '🐔',
    category: 'anomaly',
    categoryLabel: 'ปกติไม่กินกันเอง (เกิดความผิดแปลก)',
    trigger: 'crowding',
    triggerLabel: 'Overcrowding & Mineral Deficit',
    summary: 'ไก่เป็นสัตว์กินพืชและแมลง แต่เมื่อเลี้ยงหนาแน่น แสงจ้า หรือขาดแร่ธาตุ จะเกิดการจิกขนและกินเนื้อกันเอง',
    normalBehavior: 'อาศัยเป็นฝูงมีลำดับชั้น (Pecking order) หากินเมล็ดพืช หญ้า และแมลงตามธรรมชาติโดยไม่ฆ่ากินพวกเดียวกัน',
    cannibalShift: 'เริ่มจากการจิกขน (Feather pecking) จนเกิดแผลเลือดออก สีแดงของเลือดจะดึงดูดให้ไก่ตัวอื่นรุมจิกกินเนื้อเยื่อตัวที่บาดเจ็บอย่างรุนแรง',
    mechanism: 'เกิดจากการรวมกันของความเครียดในพื้นที่แคบ แสงไฟสว่างเกินไป ความร้อนสูง และการขาดกรดอะมิโนจำเป็น (เช่น Methionine) หรือเกลือโซเดียมในอาหาร',
    researchNote: 'สามารถป้องกันได้ด้วยการลดความหนาแน่น ปรับแสงให้สลัวลง เพิ่มวัสดุให้ไก่จิกคุ้ย และปรับสมดุลแร่ธาตุในสูตรอาหาร'
  },
  {
    id: 'pig',
    name: 'สุกรในคอกเลี้ยงระบบปิด',
    scientific: 'Sus scrofa domesticus',
    icon: '🐖',
    category: 'anomaly',
    categoryLabel: 'ปกติไม่กินกันเอง (เกิดความผิดแปลก)',
    trigger: 'crowding',
    triggerLabel: 'Boredom & Environmental Stress',
    summary: 'หมูเป็นสัตว์สังคมที่ฉลาด แต่เมื่ออยู่ในคอกพื้นปูนที่ไร้สิ่งกระตุ้นและแออัด จะเกิดอาการกัดหางและกินเนื้อกันเอง',
    normalBehavior: 'ตามธรรมชาติชอบขุดคุ้ยดิน เดินสำรวจพื้นที่กว้าง และนอนรวมกลุ่มอย่างสงบ',
    cannibalShift: 'แสดงพฤติกรรมก้าวร้าวซ้ำๆ ด้วยการงับหางและหูของเพื่อนร่วมคอก เมื่อมีเลือดออกจะกระตุ้นให้เกิดการรุมกัดกินเนื้อ',
    mechanism: 'ขาดการแสดงออกตามสัญชาตญาณขุดคุ้ย (Rooting instinct) บวกกับการระบายอากาศแย่ แก๊สแอมโมเนียสูง หรือการขาดโปรตีนและเกลือแร่',
    researchNote: 'การใส่ฟาง เชือก หรือของเล่นให้หมูขุดคุ้ย (Environmental Enrichment) ลดอัตราการกัดหางได้มากกว่า 60%'
  },
  {
    id: 'locust',
    name: 'ตั๊กแตนมอรมอนและตั๊กแตนอพยพ',
    scientific: 'Anabrus simplex / Schistocerca gregaria',
    icon: '🦗',
    category: 'anomaly',
    categoryLabel: 'ปกติไม่กินกันเอง (เกิดความผิดแปลก)',
    trigger: 'nutrition',
    triggerLabel: 'Protein & Salt Deprivation',
    summary: 'ตั๊กแตนกินพืชเปลี่ยนเป็นฝูงกินกันเองขณะเดินขบวน เมื่อร่างกายขาดโปรตีนและเกลือโซเดียมอย่างรุนแรง',
    normalBehavior: 'เมื่ออยู่แยกเดี่ยว (Solitary phase) จะสงบและกินใบพืชเป็นอาหาร ไม่ทำร้ายพวกเดียวกัน',
    cannibalShift: 'เมื่อประชากรเพิ่มมหาศาลเข้าสู่ระยะฝูง (Gregarious phase) และพืชอาหารหมดลง ตั๊กแตนด้านหลังจะไล่กินตั๊กแตนตัวหน้าทันทีที่หยุดเดิน',
    mechanism: 'การเดินขบวนขนาดใหญ่ของฝูงตั๊กแตนไม่ได้เกิดจากความสามัคคี แต่เกิดจาก "การหนีไม่ให้ตัวข้างหลังกิน" ขณะเดียวกันก็ไล่ล่าโปรตีนและเกลือจากตัวข้างหน้า',
    researchNote: 'งานวิจัยพบว่าหากวางโปรตีนและเกลือแร่ให้กินเพียงพอ อัตราการกินกันเองในฝูงตั๊กแตนจะลดลงทันที'
  },
  {
    id: 'bee',
    name: 'ผึ้งงานในรังวิกฤต',
    scientific: 'Apis mellifera',
    icon: '🐝',
    category: 'anomaly',
    categoryLabel: 'ปกติไม่กินกันเอง (เกิดความผิดแปลก)',
    trigger: 'social',
    triggerLabel: 'Protein Crisis & Hygiene',
    summary: 'ผึ้งงานที่ดูแลตัวอ่อนอย่างเคร่งครัดจะหันมากินตัวอ่อนอายุน้อยเมื่อรังขาดแคลนเกสรดอกไม้อย่างหนัก',
    normalBehavior: 'แบ่งหน้าที่อย่างเป็นระบบ ป้อนน้ำหวานและเกสรให้ตัวอ่อนด้วยความเสียสละ ไม่กินประชากรในรัง',
    cannibalShift: 'ในช่วงฝนตกยาวนานหรือแล้งจัดจนไม่มีเกสรดอกไม้ ผึ้งงานจะเปิดหลอดรวงและกินตัวอ่อนอายุน้อย หรือกินตัวอ่อนที่ติดเชื้อโรค',
    mechanism: 'เป็นการรีไซเคิลโปรตีนในรังแบบฉุกเฉิน เพื่อนำสารอาหารกลับไปเลี้ยงนางพญาและตัวอ่อนระยะดักแด้ที่มีโอกาสรอดสูงกว่า รวมถึงกำจัดตัวอ่อนติดเชื้อเพื่อหยุดโรคระบาด',
    researchNote: 'ถือเป็น "Social Immunity & Crisis Recycling" แม้จะผิดจากบทบาทปกติแต่ช่วยรักษาอาณานิคมให้รอดผ่านวิกฤต'
  },
  {
    id: 'chimp',
    name: 'ชิมแปนซี (กรณีความขัดแย้งรุนแรง)',
    scientific: 'Pan troglodytes',
    icon: '🐒',
    category: 'anomaly',
    categoryLabel: 'ปกติไม่กินกันเอง (เกิดความผิดแปลก)',
    trigger: 'social',
    triggerLabel: 'Territorial War & Pathology',
    summary: 'สัตว์สังคมที่มีความผูกพันสูง แต่พบกรณีผิดปกติรุนแรงเมื่อเกิดสงครามแย่งชิงอาณาเขตหรือพฤติกรรมเบี่ยงเบนเฉพาะตัว',
    normalBehavior: 'กินผลไม้ ใบไม้ แมลง และร่วมมือกันล่าลิงขนาดเล็ก มีความผูกพันแม่-ลูกและช่วยเหลือสมาชิกในกลุ่ม',
    cannibalShift: 'มีบันทึกการฆ่าและกินลูกชิมแปนซีจากฝูงคู่แข่งในช่วงแย่งชิงพื้นที่ตึงเครียด รวมถึงกรณีผิดปกติเฉพาะตัวของแม่ลูก "Passion & Pom" ที่อุทยานกอมเบ',
    mechanism: 'แรงกดดันจากการบีบอัดถิ่นอาศัย การแข่งขันทรัพยากรระหว่างฝูง และการเรียนรู้พฤติกรรมเบี่ยงเบนในสังคมขนาดเล็ก',
    researchNote: 'เจน กูดดอลล์ บันทึกกรณีนี้ไว้ว่าเป็นพฤติกรรมที่พบได้ยากมากและสะท้อนด้านมืดของความเครียดทางสังคมในไพรเมต'
  }
];

const SIMULATOR_PROFILES = {
  hamster: {
    name: 'หนูแฮมสเตอร์ / สัตว์ฟันแทะ',
    normalText: 'แม่หนูกกและให้นมลูกอย่างสงบในรัง ไม่มีอาการตื่นตระหนกหรือทำร้ายลูกอ่อน',
    warnText: 'แม่หนูเริ่มกระวนกระวาย ขุดย้ายรังบ่อยครั้ง และเพิกเฉยต่อลูกอ่อนบางตัวเนื่องจากความเครียดสะสม',
    dangerText: 'ความเสี่ยงสูงต่อภาวะแม่กินลูก (Filial Cannibalism)! ฮอร์โมนความเครียดพุ่งสูงหรือขาดวิตามิน B3/โปรตีน ทำให้แม่ประเมินว่าลูกไม่รอดหรือจำกลิ่นลูกไม่ได้',
    prevention: 'วิธีป้องกัน: ห้ามจับลูกหนูช่วง 14 วันแรก รักษาความเงียบสงบ วางกรงในที่มืดสลัว และเสริมอาหารโปรตีนสูงกับวิตามินให้เพียงพอ'
  },
  chicken: {
    name: 'ไก่ในระบบเลี้ยงฟาร์ม',
    normalText: 'ฝูงไก่คุ้ยเขี่ยและรักษาลำดับชั้นอย่างสงบ ขนเรียบสวย ไม่มีบาดแผลจากการจิกตี',
    warnText: 'เริ่มพบพฤติกรรมจิกขนกันเอง (Feather Pecking) ไก่แสดงอาการหงุดหงิดจากความแออัดและแสงจ้า',
    dangerText: 'เข้าสู่ภาวะกินกันเองในฝูง! แผลเลือดออกเพียงจุดเดียวจะกระตุ้นให้ไก่ตัวอื่นรุมจิกกินเนื้ออย่างควบคุมไม่ได้',
    prevention: 'วิธีป้องกัน: ลดจำนวนไก่ต่อตารางเมตร หรี่ความเข้มแสงไฟ เสริมกรดอะมิโนเมไทโอนีน เกลือแร่ และแยกไก่ที่มีแผลออกทันที'
  },
  locust: {
    name: 'ตั๊กแตนอพยพ / ตั๊กแตนมอรมอน',
    normalText: 'ตั๊กแตนอยู่ในระยะสงบ (Solitary) กินใบพืชตามธรรมชาติ ไม่สนใจตั๊กแตนตัวอื่น',
    warnText: 'ความหนาแน่นกระตุ้นให้ฮอร์โมนเซโรโทนินเปลี่ยนตั๊กแตนเข้าสู่ระยะฝูง (Gregarious) และเริ่มขาดแคลนแหล่งโปรตีน',
    dangerText: 'เกิดขบวนมรณะกินกันเอง! ตัวที่อยู่ด้านหลังไล่กัดกินตัวที่อ่อนแอหรือหยุดเดินด้านหน้าเพื่อชดเชยโปรตีนและเกลือโซเดียม',
    prevention: 'วิธีป้องกันในระบบนิเวศ/การวิจัย: ลดความหนาแน่นประชากรและกระจายแหล่งอาหารที่มีโปรตีนกับเกลือแร่ให้ทั่วถึง'
  },
  bee: {
    name: 'ผึ้งงานในรัง',
    normalText: 'ผึ้งงานเก็บเกสรและป้อนอาหารให้ตัวอ่อนอย่างเป็นระบบ อัตราการฟักตัวเป็นปกติ',
    warnText: 'เกสรดอกไม้เริ่มขาดแคลนหรือพบตัวอ่อนอ่อนแอ ผึ้งงานเริ่มลดการป้อนอาหารและตรวจสอบหลอดรวงถี่ขึ้น',
    dangerText: 'ผึ้งงานเปิดหลอดรวงและกินตัวอ่อนอายุน้อย! เพื่อรีไซเคิลโปรตีนมาประทังชีวิตนางพญา หรือกำจัดตัวอ่อนติดเชื้อเพื่อหยุดโรคระบาด',
    prevention: 'วิธีป้องกันสำหรับผู้เลี้ยง: เสริมอาหารทดแทนเกสร (Pollen patty) ในช่วงขาดแคลน และตรวจรักษาโรคตัวอ่อนในรังอย่างสม่ำเสมอ'
  }
};

const QUIZ_DATA = [
  {
    q: 'ข้อใดเป็นตัวอย่างของพฤติกรรมกินกันเองที่เป็น “กลยุทธ์ทางวิวัฒนาการตามธรรมชาติ” (ไม่ใช่ความผิดแปลก)?',
    options: [
      'แม่หนูแฮมสเตอร์กินลูกอ่อนหลังจากมีคนแปลกหน้าจับตัวลูกในรัง',
      'ลูกฉลามเสือทรายที่ฟักก่อนกินตัวอ่อนพี่น้องในมดลูกของแม่',
      'ไก่ในฟาร์มรุมจิกกินเพื่อนร่วมกรงที่มีเลือดออกเพราะแสงไฟจ้าเกินไป',
      'หมูในคอกปูนแคบกัดหางและกินเนื้อกันเองเพราะความเครียด'
    ],
    answer: 1,
    explain: 'ลูกฉลามเสือทรายเกิดภาวะ Intrauterine Cannibalism (Adelphophagy) เป็นธรรมชาติของสายพันธุ์เพื่อให้ลูกที่คลอดออกมามีขนาดใหญ่และแข็งแรงที่สุด'
  },
  {
    q: 'เหตุใดแม่ตั๊กแตนตำข้าวและแมงมุมแม่ม่ายดำออสเตรเลียจึงกินตัวผู้ระหว่างหรือหลังการผสมพันธุ์?',
    options: [
      'เพราะตัวเมียขาดวิตามิน B3 จากการกินพืชเชิงเดี่ยว',
      'เพราะสภาพอากาศร้อนผิดปกติทำให้ระบบประสาทเสียหาย',
      'เพื่อเปลี่ยนโปรตีนจากตัวผู้ไปบำรุงไข่ เพิ่มจำนวนและความแข็งแรงของลูก',
      'เพราะตัวผู้เป็นพาหะนำโรคติดต่อมาสู่รัง'
    ],
    answer: 2,
    explain: 'เป็น Sexual Cannibalism ที่ช่วยเพิ่มสารอาหารให้การสร้างไข่ (Ootheca) และในแมงมุมแม่ม่ายดำยังช่วยให้ตัวผู้ถ่ายทอดสเปิร์มได้นานขึ้นด้วย'
  },
  {
    q: 'ในหนูแฮมสเตอร์ยุโรปที่กินข้าวโพดเป็นอาหารหลักมากเกินไป งานวิจัยพบว่าความผิดแปลกที่ทำให้แม่กินลูกเกิดจากการขาดสารอาหารชนิดใด?',
    options: [
      'วิตามิน B3 (Niacin) ซึ่งส่งผลต่อระบบประสาท',
      'วิตามิน C และแคลเซียม',
      'ไขมันอิ่มตัวและคาร์โบไฮเดรต',
      'ธาตุเหล็กและไอโอดีน'
    ],
    answer: 0,
    explain: 'ข้าวโพดมีทริปโตเฟนและไนอาซิน (วิตามิน B3) ที่ดูดซึมได้ต่ำ ทำให้เกิดความผิดปกติทางระบบประสาทคล้ายโรคเพลลากราและนำไปสู่การกินลูกอ่อน'
  },
  {
    q: 'เพราะเหตุใดฝูงตั๊กแตนมอรมอนที่ปกติกินพืชจึงต้องเดินขบวนไปข้างหน้าและไล่กินตัวที่เดินช้ากว่า?',
    options: [
      'เพื่อฝึกความเร็วในการอพยพหนีหนาว',
      'เพราะร่างกายขาดโปรตีนและเกลือโซเดียมอย่างหนัก จึงไล่กินตัวข้างหน้าและหนีตัวข้างหลัง',
      'เพราะตัวผู้ต้องการกำจัดลูกอ่อนของตัวผู้ตัวอื่น',
      'เป็นการเปลี่ยนสัณฐานเพื่อเตรียมลงน้ำ'
    ],
    answer: 1,
    explain: 'เมื่อขาดโปรตีนและเกลือแร่ ตั๊กแตนจะหันมากินพวกเดียวกัน การเดินขบวนจึงเป็นการ "ไล่ล่าสารอาหารจากตัวหน้าและหนีการถูกกินจากตัวหลัง"'
  },
  {
    q: 'ข้อใดคือวิธีแก้ไขที่ตรงจุดที่สุดสำหรับพฤติกรรมกินกันเองที่เกิดจากความผิดแปลกในสัตว์ฟาร์ม (เช่น ไก่หรือสุกร)?',
    options: [
      'ปล่อยให้เกิดขึ้นต่อไปเพราะเป็นวิวัฒนาการตามธรรมชาติ',
      'เพิ่มความสว่างของหลอดไฟและลดพื้นที่คอกให้แคบลง',
      'ลดความแออัด เสริมโปรตีน/แร่ธาตุ เพิ่มสิ่งกระตุ้นธรรมชาติ และแยกตัวที่บาดเจ็บออก',
      'งดให้อาหารโปรตีนเพื่อลดพลังงานของสัตว์'
    ],
    answer: 2,
    explain: 'ในสัตว์ฟาร์ม พฤติกรรมกินกันเองเกิดจากความเครียด ความแออัด การขาดกรดอะมิโน/แร่ธาตุ และการเห็นบาดแผล การปรับสภาพแวดล้อมและโภชนาการจึงแก้ไขได้โดยตรง'
  }
];

/* --------------------------------------------------------------------------
   DOM Elements & State
   -------------------------------------------------------------------------- */
const speciesGrid = document.getElementById('speciesGrid');
const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
const triggerFilter = document.getElementById('triggerFilter');
const searchInput = document.getElementById('searchInput');

const modal = document.getElementById('speciesModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

let activeCategory = 'all';

/* --------------------------------------------------------------------------
   Render Species Encyclopedia
   -------------------------------------------------------------------------- */
function renderSpecies() {
  const triggerVal = triggerFilter.value;
  const query = searchInput.value.trim().toLowerCase();

  const filtered = SPECIES_DATA.filter((item) => {
    const matchCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchTrigger = triggerVal === 'all' || item.trigger === triggerVal;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.scientific.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query);
    return matchCategory && matchTrigger && matchQuery;
  });

  if (filtered.length === 0) {
    speciesGrid.innerHTML = `<div class="empty-state">ไม่พบข้อมูลสัตว์ที่ตรงกับเงื่อนไขการค้นหา ลองเปลี่ยนตัวกรองใหม่อีกครั้ง</div>`;
    return;
  }

  speciesGrid.innerHTML = filtered
    .map((sp) => {
      const badgeClass = sp.category === 'natural' ? 'tag-natural' : 'tag-anomaly';
      return `
        <article class="species-card" data-category="${sp.category}" data-id="${sp.id}" tabindex="0" role="button" aria-label="อ่านรายละเอียดของ ${sp.name}">
          <div class="card-top">
            <div style="display:flex; gap:14px; align-items:center;">
              <div class="species-icon" aria-hidden="true">${sp.icon}</div>
              <div class="species-title">
                <h3>${sp.name}</h3>
                <span class="scientific-name">${sp.scientific}</span>
              </div>
            </div>
            <span class="mechanism-tag ${badgeClass}">${sp.category === 'natural' ? 'ธรรมชาติ' : 'ความผิดแปลก'}</span>
          </div>
          <p class="card-summary">${sp.summary}</p>
          <div class="card-contrast">
            <div class="contrast-row">
              <strong>พฤติกรรมปกติ:</strong> <span>${sp.normalBehavior}</span>
            </div>
            <div class="contrast-row">
              <strong>จุดเปลี่ยน:</strong> <span>${sp.cannibalShift}</span>
            </div>
          </div>
          <div class="card-footer">
            <span>กลไก: ${sp.triggerLabel}</span>
            <span>อ่านเชิงลึก →</span>
          </div>
        </article>
      `;
    })
    .join('');

  document.querySelectorAll('.species-card').forEach((card) => {
    const open = () => openSpeciesModal(card.dataset.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function openSpeciesModal(id) {
  const sp = SPECIES_DATA.find((item) => item.id === id);
  if (!sp) return;

  const badgeClass = sp.category === 'natural' ? 'tag-natural' : 'tag-anomaly';
  modalBody.innerHTML = `
    <div style="display:flex; align-items:center; gap:14px; margin-bottom:12px;">
      <div class="species-icon" style="width:56px; height:56px; font-size:1.9rem;">${sp.icon}</div>
      <div>
        <span class="mechanism-tag ${badgeClass}" style="margin-bottom:6px; display:inline-block;">${sp.categoryLabel}</span>
        <h2 id="modalTitle" style="font-size:1.65rem;">${sp.name}</h2>
        <div class="scientific-name">${sp.scientific} · ${sp.triggerLabel}</div>
      </div>
    </div>
    <p style="color:var(--text-primary); font-size:1.02rem; margin-top:14px;">${sp.summary}</p>

    <div class="modal-section">
      <h4>1. พฤติกรรมพื้นฐานตามปกติ</h4>
      <p>${sp.normalBehavior}</p>
    </div>
    <div class="modal-section">
      <h4>2. การแสดงออกของพฤติกรรมกินกันเอง</h4>
      <p>${sp.cannibalShift}</p>
    </div>
    <div class="modal-section">
      <h4>3. กลไกทางชีววิทยาและสรีรวิทยา</h4>
      <p>${sp.mechanism}</p>
    </div>
    <div class="modal-section">
      <h4>4. เกร็ดจากงานวิจัยทางพฤติกรรมสัตว์</h4>
      <p>${sp.researchNote}</p>
    </div>
  `;
  modal.classList.add('open');
}

function closeModal() {
  modal.classList.remove('open');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.filter;
    renderSpecies();
  });
});

triggerFilter.addEventListener('change', renderSpecies);
searchInput.addEventListener('input', renderSpecies);

document.getElementById('jumpNatural').addEventListener('click', () => {
  const naturalBtn = document.querySelector('.filter-btn[data-filter="natural"]');
  if (naturalBtn) naturalBtn.click();
});

/* --------------------------------------------------------------------------
   Interactive Ecological Stress Simulator
   -------------------------------------------------------------------------- */
let simSpecies = 'hamster';
const sliderCrowding = document.getElementById('sliderCrowding');
const sliderNutrition = document.getElementById('sliderNutrition');
const sliderStress = document.getElementById('sliderStress');
const sliderIllness = document.getElementById('sliderIllness');

const valCrowding = document.getElementById('valCrowding');
const valNutrition = document.getElementById('valNutrition');
const valStress = document.getElementById('valStress');
const valIllness = document.getElementById('valIllness');

const riskBadge = document.getElementById('riskBadge');
const riskBarFill = document.getElementById('riskBarFill');
const simTitle = document.getElementById('simTitle');
const simDesc = document.getElementById('simDesc');
const simPrevention = document.getElementById('simPrevention');

function updateSimulator() {
  const c = Number(sliderCrowding.value);
  const n = Number(sliderNutrition.value);
  const s = Number(sliderStress.value);
  const i = Number(sliderIllness.value);

  valCrowding.textContent = `${c}%`;
  valNutrition.textContent = `${n}%`;
  valStress.textContent = `${s}%`;
  valIllness.textContent = `${i}%`;

  // Weighted risk formula reflecting biological tipping points per species
  let score = 0;
  if (simSpecies === 'hamster') {
    score = c * 0.2 + n * 0.35 + s * 0.35 + i * 0.1;
  } else if (simSpecies === 'chicken') {
    score = c * 0.3 + n * 0.25 + s * 0.15 + i * 0.3;
  } else if (simSpecies === 'locust') {
    score = c * 0.4 + n * 0.45 + s * 0.1 + i * 0.05;
  } else {
    score = c * 0.15 + n * 0.45 + s * 0.1 + i * 0.3;
  }

  const pct = Math.min(100, Math.round(score));
  const profile = SIMULATOR_PROFILES[simSpecies];

  riskBarFill.style.width = `${pct}%`;

  if (pct < 35) {
    riskBarFill.style.backgroundColor = 'var(--accent-natural)';
    riskBadge.textContent = `${pct}% · สมดุลปกติ`;
    riskBadge.style.background = 'var(--accent-natural-soft)';
    riskBadge.style.color = '#8ee5bc';
    simTitle.textContent = `${profile.name}: สภาวะสมดุล ไม่กินกันเอง`;
    simDesc.textContent = profile.normalText;
  } else if (pct < 68) {
    riskBarFill.style.backgroundColor = 'var(--accent-gold)';
    riskBadge.textContent = `${pct}% · เริ่มเสี่ยง`;
    riskBadge.style.background = 'var(--accent-gold-soft)';
    riskBadge.style.color = '#f3c87c';
    simTitle.textContent = `${profile.name}: สัญญาณเตือนความเครียด`;
    simDesc.textContent = profile.warnText;
  } else {
    riskBarFill.style.backgroundColor = 'var(--accent-anomaly)';
    riskBadge.textContent = `${pct}% · วิกฤตผิดแปลก`;
    riskBadge.style.background = 'var(--accent-anomaly-soft)';
    riskBadge.style.color = '#ff9c8e';
    simTitle.textContent = `${profile.name}: ข้ามจุดวิกฤตเกิดพฤติกรรมกินกันเอง`;
    simDesc.textContent = profile.dangerText;
  }

  simPrevention.textContent = profile.prevention;
}

document.querySelectorAll('.sim-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sim-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    simSpecies = tab.dataset.species;
    updateSimulator();
  });
});

[sliderCrowding, sliderNutrition, sliderStress, sliderIllness].forEach((slider) => {
  slider.addEventListener('input', updateSimulator);
});

document.getElementById('resetSimBtn').addEventListener('click', () => {
  sliderCrowding.value = 15;
  sliderNutrition.value = 10;
  sliderStress.value = 15;
  sliderIllness.value = 5;
  updateSimulator();
});

/* --------------------------------------------------------------------------
   Interactive Knowledge Quiz
   -------------------------------------------------------------------------- */
let quizIdx = 0;
let quizScore = 0;

const quizStep = document.getElementById('quizStep');
const quizScoreText = document.getElementById('quizScoreText');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const quizNextBtn = document.getElementById('quizNextBtn');

function renderQuiz() {
  if (quizIdx >= QUIZ_DATA.length) {
    quizStep.textContent = 'สรุปผลแบบทดสอบ';
    quizQuestion.textContent = `คุณทำได้ ${quizScore} เต็ม ${QUIZ_DATA.length} คะแนน!`;
    quizOptions.innerHTML = `
      <p style="color:var(--text-secondary);">
        ${
          quizScore >= 4
            ? 'ยอดเยี่ยมมาก! คุณเข้าใจความแตกต่างระหว่างกลยุทธ์วิวัฒนาการตามธรรมชาติกับความผิดแปลกที่เกิดจากแรงกดดันทางสิ่งแวดล้อมอย่างถ่องแท้'
            : 'ดีมาก! ลองสำรวจกรณีศึกษาและห้องจำลองความเครียดด้านบนเพิ่มเติมเพื่อทบทวนกลไกทางชีววิทยาของสัตว์แต่ละกลุ่ม'
        }
      </p>
    `;
    quizFeedback.classList.remove('visible');
    quizNextBtn.style.display = 'inline-flex';
    quizNextBtn.textContent = 'ทำแบบทดสอบใหม่อีกครั้ง ↺';
    return;
  }

  const current = QUIZ_DATA[quizIdx];
  quizStep.textContent = `คำถามที่ ${quizIdx + 1} / ${QUIZ_DATA.length}`;
  quizScoreText.textContent = `คะแนน: ${quizScore}`;
  quizQuestion.textContent = current.q;
  quizFeedback.classList.remove('visible');
  quizFeedback.textContent = '';
  quizNextBtn.style.display = 'none';
  quizNextBtn.textContent = quizIdx === QUIZ_DATA.length - 1 ? 'ดูสรุปผล →' : 'ข้อถัดไป →';

  quizOptions.innerHTML = current.options
    .map((opt, idx) => `<button class="quiz-option" data-idx="${idx}">${opt}</button>`)
    .join('');

  document.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.idx)));
  });
}

function handleQuizAnswer(selectedIdx) {
  const current = QUIZ_DATA[quizIdx];
  const buttons = document.querySelectorAll('.quiz-option');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === current.answer) btn.classList.add('correct');
    if (idx === selectedIdx && idx !== current.answer) btn.classList.add('wrong');
  });

  if (selectedIdx === current.answer) {
    quizScore += 1;
    quizScoreText.textContent = `คะแนน: ${quizScore}`;
    quizFeedback.innerHTML = `<strong>ถูกต้อง!</strong> ${current.explain}`;
  } else {
    quizFeedback.innerHTML = `<strong>ยังไม่ถูกต้อง:</strong> ${current.explain}`;
  }

  quizFeedback.classList.add('visible');
  quizNextBtn.style.display = 'inline-flex';
}

quizNextBtn.addEventListener('click', () => {
  if (quizIdx >= QUIZ_DATA.length) {
    quizIdx = 0;
    quizScore = 0;
  } else {
    quizIdx += 1;
  }
  renderQuiz();
});

/* --------------------------------------------------------------------------
   Mobile Menu & Init
   -------------------------------------------------------------------------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

renderSpecies();
updateSimulator();
renderQuiz();
