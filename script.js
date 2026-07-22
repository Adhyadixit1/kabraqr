const REVIEW_URL =
  "https://www.google.co.in/search?q=Kabra+Eye+Hospital+Sodala+Jaipur&ludocid=16969865369933199506#lrd=0x396db4657209c5eb:0xeb8112a4cd123892,3,,,,";

const templateGrid = document.querySelector("#templateGrid");
const categoryTabs = document.querySelector("#categoryTabs");
const templateSearch = document.querySelector("#templateSearch");
const templateCount = document.querySelector("#templateCount");
const reviewText = document.querySelector("#reviewText");
const copyButton = document.querySelector("#copyButton");
const googleReviewLink = document.querySelector("#googleReviewLink");

googleReviewLink.href = REVIEW_URL;

const categories = [
  "All",
  "General",
  "Doctor",
  "Staff",
  "Checkup",
  "Cataract",
  "LASIK",
  "Retina",
  "Children",
  "Hindi",
];

const templateSeeds = {
  General: [
    "Kabra Eye Hospital delivered a truly pleasant experience from start to finish. The atmosphere was calm, the staff was welcoming, and I never felt rushed.",
    "I was impressed by how organized everything was. From entering the hospital to finishing my consultation, every step felt well coordinated.",
    "The entire visit felt reassuring. The team communicated clearly, the wait time was reasonable, and I left with a clear understanding of my eye health.",
    "I would happily recommend Kabra Eye Hospital for anyone needing eye care. The professionalism and warmth here stood out.",
    "My appointment went smoothly. The hospital is tidy, the processes are efficient, and the people genuinely seem to care about patients.",
    "Visiting Kabra Eye Hospital was a good decision. I felt supported throughout, and the staff made sure I understood every part of my visit.",
    "I appreciate the respectful and patient-centered approach here. The team took time to address my concerns without making me feel hurried.",
    "The overall service quality is excellent. I came in unsure about my eye issue and left feeling informed and confident.",
    "Kabra Eye Hospital provides reliable eye care with a human touch. The environment is professional yet comfortable for patients.",
    "Everything from booking to consultation was handled well. I am glad I chose this hospital for my eye care needs.",
    "The hospital feels trustworthy and well run. I noticed the staff paying attention to small details that make a patient's visit easier.",
    "My experience was genuinely positive. The team was attentive, the doctor was thorough, and the follow-up guidance was helpful.",
    "I felt comfortable and well looked after during my visit. Kabra Eye Hospital maintains a high standard of patient care.",
    "This hospital made my eye care visit stress-free. The staff was friendly, the instructions were clear, and the care was sincere.",
    "I am grateful for the smooth experience. Kabra Eye Hospital combines good medical care with thoughtful patient service.",
  ],
  Doctor: [
    "The doctor took time to understand my symptoms and explained my diagnosis in plain language. I left feeling informed and reassured.",
    "I was impressed by the doctor's patience. Every question I asked was answered thoughtfully, and I never felt dismissed.",
    "The doctor at Kabra Eye Hospital has a calm, confident manner that puts patients at ease. My consultation was thorough and clear.",
    "I felt heard during my appointment. The doctor reviewed my history carefully and gave practical advice tailored to my situation.",
    "My doctor explained the treatment options clearly, including the benefits and what to expect. It helped me make a confident decision.",
    "The doctor's expertise was evident. They walked me through test results step by step and made sure I understood everything.",
    "I really appreciated how the doctor balanced professionalism with kindness. The consultation felt personal, not mechanical.",
    "The doctor gave me a clear action plan and realistic expectations. That honesty made me trust the advice even more.",
    "My eye concern had been worrying me, but the doctor explained it so well that I felt relieved by the end of the visit.",
    "The doctor did not rush at all. They examined my eyes carefully and discussed the findings in a way I could easily follow.",
    "I admire the doctor's approach of involving the patient in decisions. I felt like a partner in my own eye care.",
    "The consultation was detailed yet easy to understand. The doctor used simple examples to explain my condition.",
    "I left with full clarity on my next steps. The doctor's guidance was practical, reassuring, and easy to remember.",
    "The doctor was respectful, attentive, and clearly very knowledgeable. It was one of the better consultations I have had.",
    "I felt confident in the doctor's care. They explained not just what was happening, but also why the suggested plan would help.",
  ],
  Staff: [
    "The front desk staff was efficient and polite. They handled my registration quickly and guided me to the right department without confusion.",
    "I was warmly welcomed when I arrived. The staff made sure I knew where to go and what would happen next during my visit.",
    "The support team here is excellent. They kept things moving smoothly and checked in on patients regularly in the waiting area.",
    "Every staff member I interacted with was courteous and helpful. Their coordination made the whole visit feel seamless.",
    "The nurses and technicians were gentle during testing. They explained each test before doing it, which reduced my anxiety.",
    "I appreciated how the staff maintained a calm and organized environment even when the hospital was busy.",
    "The team at Kabra Eye Hospital clearly values patient comfort. Small gestures like offering water and clear directions made a difference.",
    "Staff members were respectful and professional at every step. They helped me with paperwork, testing, and consultation flow.",
    "The support staff is well trained and patient-focused. They handled elderly patients and children with equal care.",
    "I never felt lost or ignored. Staff were available to answer questions and made sure I was attended to promptly.",
    "Their teamwork is noticeable. The staff communicated well with each other, which kept my visit efficient and pleasant.",
    "The hospitality here stood out. From parking guidance to the final goodbye, the staff made the experience comfortable.",
    "I was especially impressed by how the staff explained post-visit instructions and made sure I had everything I needed.",
    "The staff manages the patient flow really well. Even with many visitors, the atmosphere remained organized and friendly.",
    "Helpful, polite, and efficient — the staff at Kabra Eye Hospital played a big role in making my visit a good one.",
  ],
  Checkup: [
    "I went for a comprehensive eye checkup and was pleased with how thorough it was. Every test had a purpose and was explained clearly.",
    "The routine eye examination was smooth and detailed. I received my reports quickly and the doctor discussed them with me right away.",
    "My vision checkup was well organized. The equipment seemed modern and the testing process was comfortable.",
    "I appreciate that the checkup was not rushed. The doctor reviewed my full eye health, not just my immediate complaint.",
    "The general eye screening helped detect an issue I was unaware of. I am glad I chose Kabra Eye Hospital for my checkup.",
    "From eye pressure to retina screening, everything was covered in my checkup. The staff guided me through each station.",
    "The checkup process was hygienic and efficient. I felt safe and well informed throughout my visit.",
    "I came in for a simple number check, but the doctor took time to examine overall eye health as well. That extra care impressed me.",
    "My annual eye checkup at Kabra Eye Hospital was a good experience. The team is systematic and the reports are easy to understand.",
    "The tests were done gently and the results were explained immediately. I left knowing exactly what my eyes needed.",
    "I would recommend their eye checkup packages for anyone who wants a detailed and hassle-free examination.",
    "The checkup room was clean and the equipment was well maintained. The technician was skilled and friendly.",
    "I felt reassured after my complete eye evaluation. The doctor gave honest advice without pushing unnecessary treatments.",
    "Booking the checkup was easy, the process on arrival was quick, and the consultation was informative. Very satisfied.",
    "This is a good place for regular eye monitoring. The checkup was detailed and the guidance was practical.",
  ],
  Cataract: [
    "My cataract evaluation was handled with great care. The doctor explained the condition, the lens options, and the surgery process in detail.",
    "We felt well supported during my parent's cataract consultation. The team answered all our questions about surgery and recovery.",
    "The doctor made the idea of cataract surgery much less scary by explaining each step and what to expect afterwards.",
    "I am happy with the cataract guidance I received. The treatment plan was clear, and the staff helped with scheduling and instructions.",
    "Post-surgery follow-up was handled well. The doctor checked healing progress and adjusted medications as needed.",
    "The cataract surgery counseling here is patient-friendly. They discuss options, costs, and outcomes transparently.",
    "My vision improved noticeably after cataract treatment. I am grateful for the skilled care at Kabra Eye Hospital.",
    "The hospital provides good support for families of elderly patients undergoing cataract surgery. That meant a lot to us.",
    "From pre-op tests to final checkup, the cataract journey was smooth. The team was attentive at every stage.",
    "The doctor recommended the right timing for surgery rather than rushing it. That honest approach built my trust.",
    "I appreciated the clear written instructions after cataract surgery. They made recovery at home much easier.",
    "The cataract team is experienced and confident. Their professionalism made me feel I was in safe hands.",
    "My family member's cataract operation went well, and the care afterwards was excellent. Thank you to the entire team.",
    "I was nervous about surgery, but the staff and doctor explained the safety measures and that calmed my fears.",
    "Cataract treatment at Kabra Eye Hospital was a positive experience. I would recommend it to anyone facing the same issue.",
  ],
  LASIK: [
    "My LASIK screening was detailed and honest. The doctor clearly explained whether I was a good candidate and why.",
    "I had many questions about laser vision correction, and the doctor answered each one with patience and facts.",
    "The LASIK evaluation included several advanced tests. I felt confident that my suitability was being checked thoroughly.",
    "The team explained the procedure, recovery, and expected outcomes in a balanced way. No false promises, just clear information.",
    "I appreciated the honest counseling. The doctor told me both the benefits and the limitations of LASIK for my case.",
    "The pre-LASIK workup was well organized. Staff guided me through each test and kept me comfortable.",
    "My specs removal consultation was informative. I now understand my options and can decide with confidence.",
    "The doctor explained corneal thickness, prescription stability, and other factors that affect LASIK suitability. Very thorough.",
    "I felt no pressure to decide immediately. The team gave me time and clear materials to read at home.",
    "The technology used for LASIK assessment seemed advanced. The reports were shared and discussed transparently.",
    "For anyone considering LASIK, I would recommend starting with a consultation here. The guidance is reliable.",
    "The doctor discussed alternate options too, which showed they care about the right fit rather than just selling a procedure.",
    "My LASIK experience was smooth from evaluation to post-op care. The results have improved my daily life.",
    "The staff explained aftercare clearly and were available for follow-up questions. That support made recovery easy.",
    "I am happy with my decision to get LASIK done here. The team's expertise and honesty made all the difference.",
  ],
  Retina: [
    "My retina consultation was very reassuring. The doctor used imaging to show me exactly what was happening in my eye.",
    "I visited for a diabetic retina checkup and felt well looked after. The screening was thorough and the advice was practical.",
    "The retina specialist explained the condition with patience and created a clear treatment plan. I left feeling hopeful.",
    "The OCT and other retina tests were done skillfully. The technician explained what was happening during the scan.",
    "I am grateful for the early detection of my retina issue. The timely intervention here may have saved my vision.",
    "The doctor explained how diabetes can affect the retina and what lifestyle changes would help. Very informative.",
    "Retina care at Kabra Eye Hospital feels advanced and patient-focused. The team uses modern diagnostics and clear communication.",
    "My follow-up visits for retina treatment have been consistent. The doctor tracks progress carefully and adjusts treatment as needed.",
    "The staff understands that retina patients may feel anxious. They were kind and kept me informed throughout the process.",
    "I received detailed guidance about injections and laser options. The doctor helped me understand the pros and cons.",
    "The retina department here is well equipped. I felt confident in the diagnosis and the management plan.",
    "My symptoms were taken seriously, and I was examined thoroughly. That attentiveness made a big difference.",
    "The doctor explained my retina report line by line, which helped me understand why treatment was necessary.",
    "I trust this hospital for ongoing retina care. The team is knowledgeable, accessible, and genuinely caring.",
    "For anyone with diabetes or retina concerns, I would recommend getting checked here. The care is detailed and reassuring.",
  ],
  Children: [
    "We brought our child for a vision screening and the doctor handled it beautifully. The friendly approach made my child cooperate easily.",
    "The pediatric eye specialist was patient and gentle with my daughter. She was not scared, which is a big relief for parents.",
    "My son's squint evaluation was done calmly and thoroughly. The doctor explained the findings without using confusing words.",
    "The team knows how to make children comfortable. From the waiting area to the examination chair, everything was kid-friendly.",
    "I appreciate how the doctor involved me in my child's care plan. They explained what to watch for at home and school.",
    "My child's eye checkup was not rushed. The doctor made sure they were relaxed before starting any test.",
    "The staff gave small rewards and encouragement during the visit, which helped my child feel proud instead of anxious.",
    "We received clear guidance about screen time, outdoor play, and glasses use for our child. Very helpful for parents.",
    "The doctor detected a vision issue in my child early. Starting treatment now gives us peace of mind about the future.",
    "Kabra Eye Hospital is a good choice for children's eye care. The environment is calm and the team is genuinely good with kids.",
    "My child usually fears doctors, but here the experience was smooth. The pediatric team's kindness made all the difference.",
    "The doctor explained my child's prescription and glasses needs clearly. I now understand how to support my child's vision.",
    "We visited for a routine school-age eye checkup and left with useful advice. The visit was worth every minute.",
    "The pediatric department is thoughtful about young patients. They explain procedures in a way children can understand.",
    "I trust Kabra Eye Hospital with my child's eye health. The care is gentle, detailed, and family-friendly.",
  ],
  Hindi: [
    "Kabra Eye Hospital mein meri poori visit bahut achhi rahi. Staff ne har kadam par sahi guidance di aur main comfortable mehsoos kiya.",
    "Doctor ne meri aankhon ki samasya bahut dhyan se suni aur simple shabdon mein ilaj samjhaya. Bahut sukun mila.",
    "Hospital ka mahaul saaf aur vyavasthit hai. Registration se lekar report tak sab kuch smooth tareeke se hua.",
    "Staff ka behavior bahut achha tha. Unhone sabhi tests ke pehle bataya ki kya hone wala hai, isliye ghabrahat nahi hui.",
    "Meri eye checkup report tez aur saaf tareeke se samjhayi gayi. Doctor ne next steps bhi clearly bataye.",
    "Main apne bachche ki eye checkup lekar aaya tha. Doctor ne bachche ko bahut pyar se handle kiya.",
    "Cataract ke baare mein doctor ne sab kuch detail mein samjhaya. Surgery se pehle ki tension ab kam ho gayi hai.",
    "LASIK consultation ke liye aaya tha. Doctor ne honestly bataya ki main suitable candidate hoon ya nahi.",
    "Retina checkup bahut accha raha. Reports aur precautions dono clearly samjhaye gaye.",
    "Staff ne follow-up appointment aur dawaiyon ki jaankari poori di. Ghar par bhi confusion nahi rahi.",
    "Hospital mein sab kuch organized hai. Bheed ke bawajood bhi meri turn jaldi aayi.",
    "Doctor ne mujhe apne ilaj mein involve kiya. Maine apne sawaal poori tarah poochh paaya.",
    "Maine yahan ka checkup package liya tha. Sab tests hue aur doctor ne report turant discuss ki.",
    "Nursing staff bhi bahut caring tha. Tests ke dauraan unhone sambhaal rakha.",
    "Kabra Eye Hospital mein meri aankhon ka ilaj achha raha. Main parivaar aur doston ko recommend karunga.",
  ],
};

const templates = Object.entries(templateSeeds).flatMap(([category, texts]) =>
  texts.map((text, index) => ({
    id: `${category}-${index + 1}`,
    category,
    title: `${category} ${index + 1}`,
    text,
  })),
);

let selectedCategory = "All";
let selectedId = templates[0].id;

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    reviewText.value = text;
    reviewText.select();
    return document.execCommand("copy");
  }
};

const setTemplate = async (template, shouldCopy = false) => {
  selectedId = template.id;
  reviewText.value = template.text;
  renderTemplates();

  if (shouldCopy) {
    await copyText(template.text);
    copyButton.textContent = "Copied";
    setTimeout(() => {
      copyButton.textContent = "Copy review";
    }, 1400);
  }
};

const getVisibleTemplates = () => {
  const query = templateSearch.value.trim().toLowerCase();
  return templates.filter((template) => {
    const matchesCategory =
      selectedCategory === "All" || template.category === selectedCategory;
    const matchesQuery =
      !query ||
      template.category.toLowerCase().includes(query) ||
      template.text.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
};

const renderCategories = () => {
  categoryTabs.innerHTML = categories
    .map(
      (category) => `
        <button class="category-tab${category === selectedCategory ? " is-active" : ""}" type="button" data-category="${category}">
          ${category}
        </button>
      `,
    )
    .join("");
};

const renderTemplates = () => {
  const visibleTemplates = getVisibleTemplates();
  templateCount.textContent = `${visibleTemplates.length} of ${templates.length} templates`;
  templateGrid.innerHTML = visibleTemplates
    .map(
      (template) => `
        <article class="template-card${template.id === selectedId ? " is-selected" : ""}" data-template-id="${template.id}">
          <div>
            <span class="template-title">${template.category}</span>
            <span class="template-text">${template.text}</span>
          </div>
          <div class="template-actions">
            <button class="mini-button" type="button" data-action="use">Use</button>
            <button class="mini-button is-solid" type="button" data-action="copy">Copy</button>
          </div>
        </article>
      `,
    )
    .join("");
};

renderCategories();
renderTemplates();
reviewText.value = templates[0].text;

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest(".category-tab");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderCategories();
  renderTemplates();
});

templateSearch.addEventListener("input", renderTemplates);

templateGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".template-card");
  if (!card) return;

  const template = templates.find((item) => item.id === card.dataset.templateId);
  const action = event.target.closest("button")?.dataset.action;

  if (template) {
    setTemplate(template, action === "copy");
  }
});

copyButton.addEventListener("click", async () => {
  const text = reviewText.value.trim();
  if (!text) {
    reviewText.focus();
    return;
  }

  try {
    await copyText(text);
    copyButton.textContent = "Copied";
    setTimeout(() => {
      copyButton.textContent = "Copy review";
    }, 1400);
  } catch {
    reviewText.select();
    document.execCommand("copy");
  }
});

googleReviewLink.addEventListener("click", async (event) => {
  event.preventDefault();
  const text = reviewText.value.trim();

  if (text) {
    await copyText(text);
  }

  window.open(REVIEW_URL, "_blank", "noopener");
});
