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
    "I had a very good experience at Kabra Eye Hospital. The process was smooth, the staff was polite, and I felt properly guided throughout my visit.",
    "Kabra Eye Hospital provided a clean and comfortable experience. The team handled everything professionally and answered my questions well.",
    "My visit to Kabra Eye Hospital was well managed. The doctors and support staff were helpful, and the overall care felt reliable.",
    "I am satisfied with my experience at Kabra Eye Hospital. The hospital was organized, and the team treated me with patience and respect.",
    "Good hospital for eye care in Jaipur. My consultation was handled nicely and the staff guided me at each step.",
    "The overall experience at Kabra Eye Hospital was positive. The place was clean, the staff was cooperative, and the consultation was clear.",
    "I visited Kabra Eye Hospital for eye care and had a comfortable experience. The team was professional and explained the next steps properly.",
    "Kabra Eye Hospital gave me a smooth and reassuring experience. I appreciate the clear guidance and supportive staff.",
    "The hospital has a professional environment and good patient support. My visit was handled with care.",
    "I found Kabra Eye Hospital to be clean, systematic, and helpful. The doctor and staff were attentive during my visit.",
    "My experience was nice from registration to consultation. The staff was polite and the doctor explained things clearly.",
    "I had a pleasant experience at Kabra Eye Hospital. The care, communication, and overall management were good.",
    "The hospital team was supportive and the consultation was useful. I felt comfortable during the visit.",
    "Kabra Eye Hospital handled my visit professionally. The staff helped with the process and the doctor gave clear advice.",
    "I would recommend Kabra Eye Hospital for eye-related consultation. My experience was smooth and satisfactory.",
  ],
  Doctor: [
    "The doctor explained my eye condition clearly and patiently. I felt confident about the advice and treatment plan at Kabra Eye Hospital.",
    "The doctor at Kabra Eye Hospital listened carefully and explained everything in simple language. It was a reassuring experience.",
    "I appreciate the doctor's calm and clear guidance. My doubts were answered properly and the consultation felt professional.",
    "The doctor gave enough time and explained the problem and treatment options clearly. I had a good experience.",
    "Very good consultation experience. The doctor was polite, knowledgeable, and explained the eye issue in detail.",
    "The doctor's approach was patient-friendly and practical. I felt well informed after the consultation.",
    "I liked how the doctor explained the reports and next steps. It made the whole visit much easier.",
    "The consultation was clear and helpful. The doctor guided me properly and did not rush the discussion.",
    "The doctor and team made me feel comfortable. My eye concern was checked properly and explained well.",
    "The doctor's behavior was polite and professional. I felt satisfied with the consultation at Kabra Eye Hospital.",
    "My questions were answered patiently by the doctor. The guidance was clear and easy to understand.",
    "The doctor explained the treatment carefully and gave useful advice. Overall, a good experience.",
    "I felt the doctor was experienced and attentive. The consultation helped me understand my eye health better.",
    "The doctor checked everything properly and explained the diagnosis in a simple way. I am satisfied with the visit.",
    "Professional and kind doctor. The consultation was smooth and gave me confidence about the next steps.",
  ],
  Staff: [
    "The staff at Kabra Eye Hospital was polite and cooperative. They guided me well through registration, testing, and consultation.",
    "Very helpful support staff. They explained the process clearly and made the visit comfortable.",
    "The staff behavior was good and the hospital process was managed smoothly. I appreciate their support.",
    "The team was courteous and helpful from the start. They guided patients properly and maintained a calm environment.",
    "The reception and support staff were cooperative. They helped with the process and made the visit easier.",
    "Good staff coordination and patient handling. I felt guided throughout my visit.",
    "The staff was patient and respectful. They helped with tests and consultation steps very nicely.",
    "Kabra Eye Hospital has a supportive team. The staff helped me understand where to go and what to do next.",
    "I had a smooth experience because of the helpful staff. They were polite and organized.",
    "The nursing and support staff were attentive and caring. Overall, a comfortable visit.",
    "The staff handled everything professionally. Their polite behavior made the hospital visit pleasant.",
    "Good coordination by the staff. They managed the flow well and assisted patients properly.",
    "The hospital staff was friendly and responsive. I felt comfortable asking for help.",
    "Support staff was well behaved and cooperative. The overall process was easy to follow.",
    "The staff gave proper guidance during testing and consultation. I am happy with the experience.",
  ],
  Checkup: [
    "I went for a general eye checkup at Kabra Eye Hospital. The testing was done properly and the doctor explained the results clearly.",
    "My eye checkup experience was good. The staff guided me through the tests and the doctor gave clear advice.",
    "The eye checkup process was smooth and systematic. I felt the testing and consultation were handled well.",
    "I visited for routine eye testing and had a satisfactory experience. The team was professional and helpful.",
    "Good experience for eye checkup. The tests were done carefully and the doctor explained my eye condition well.",
    "The checkup was managed efficiently. The staff and doctor were polite and supportive.",
    "I had a detailed eye checkup at Kabra Eye Hospital. The process was comfortable and well organized.",
    "The eye testing and consultation were clear and useful. I felt properly guided.",
    "I came for an eye number check and received good guidance. The staff and doctor were helpful.",
    "The hospital handled my routine checkup professionally. Everything was explained in a simple way.",
    "My checkup was done with care and patience. I appreciate the clear communication by the team.",
    "Good place for eye checkup. The process was smooth and the doctor gave practical advice.",
    "I had a comfortable eye checkup experience. The testing staff and doctor were cooperative.",
    "The checkup was thorough and the reports were explained nicely. Overall, a good visit.",
    "I am satisfied with the eye checkup at Kabra Eye Hospital. The team was helpful throughout.",
  ],
  Cataract: [
    "My cataract consultation at Kabra Eye Hospital was handled very well. The doctor explained the condition and options clearly.",
    "We visited for cataract-related guidance and had a reassuring experience. The team explained the process patiently.",
    "The cataract treatment guidance was clear and helpful. The doctor and staff made us feel comfortable.",
    "Good experience for cataract care. The doctor explained everything properly and the staff was supportive.",
    "My family member's cataract consultation was smooth. The hospital team guided us well at each step.",
    "The cataract surgery process was explained clearly, and the team gave proper support before and after.",
    "I am satisfied with the cataract care at Kabra Eye Hospital. The doctor was experienced and the staff was helpful.",
    "The hospital managed the cataract treatment process professionally. We felt properly informed and cared for.",
    "The doctor gave clear guidance about cataract treatment. The staff also supported us nicely.",
    "A good experience for cataract consultation and follow-up. The process was organized and comfortable.",
    "My cataract-related visit was positive. The doctor answered our questions and explained the next steps clearly.",
    "The treatment guidance for cataract was practical and easy to understand. Overall, a reassuring experience.",
    "Kabra Eye Hospital provided good cataract care support. The staff and doctor were polite and patient.",
    "The cataract consultation was detailed and helpful. I felt confident about the advice given.",
    "We had a smooth cataract treatment experience. The team was professional, supportive, and caring.",
  ],
  LASIK: [
    "I visited Kabra Eye Hospital for LASIK guidance. The doctor explained the procedure, tests, and suitability very clearly.",
    "My laser vision correction consultation was handled professionally. The team explained everything patiently.",
    "Good experience for LASIK consultation. The doctor explained the benefits, process, and precautions in detail.",
    "The LASIK evaluation was smooth and systematic. I felt properly guided about my options.",
    "I had a reassuring experience for specs removal consultation. The tests and explanation were clear.",
    "The doctor explained laser eye treatment in simple language. It helped me understand the procedure better.",
    "The LASIK consultation at Kabra Eye Hospital was detailed and comfortable. Staff support was also good.",
    "I felt confident after the laser vision correction consultation. The doctor answered my questions patiently.",
    "The team guided me well for specs removal treatment. The hospital process was organized.",
    "My visit for LASIK-related advice was positive. The doctor was clear, professional, and helpful.",
    "The pre-LASIK checkup process was smooth. The doctor explained the reports and next steps properly.",
    "I appreciate the clear guidance about laser vision correction. The staff and doctor were very supportive.",
    "Good hospital for LASIK consultation. The testing process and counselling were well managed.",
    "The doctor gave honest and clear advice about suitability for laser eye treatment. I had a good experience.",
    "My specs removal consultation was comfortable and informative. The hospital team was professional.",
  ],
  Retina: [
    "I visited for retina-related consultation and had a good experience. The doctor explained the issue and treatment plan clearly.",
    "The retina checkup was handled carefully. The staff and doctor guided me properly through the tests.",
    "Good experience for retina care. The doctor explained the reports in simple language.",
    "My retina consultation at Kabra Eye Hospital was detailed and reassuring. The team was supportive.",
    "The testing and consultation for my retina concern were smooth. I felt properly guided.",
    "The doctor took time to explain the retina problem and next steps. It was a helpful consultation.",
    "Kabra Eye Hospital provided good support for retina evaluation. The process was professional and clear.",
    "I had a positive experience for diabetic eye/retina checkup. The doctor explained precautions well.",
    "The retina scan and consultation were managed properly. Staff support was also good.",
    "My retina-related visit was comfortable. The doctor gave clear advice and answered my questions.",
    "Good hospital for retina consultation. The team handled the tests and guidance well.",
    "The doctor explained my retina reports patiently. I am satisfied with the consultation.",
    "The hospital has good facilities for retina evaluation. My visit was smooth and informative.",
    "I felt reassured after my retina consultation. The doctor and staff were helpful.",
    "The retina care guidance was clear and professional. Overall, a good experience.",
  ],
  Children: [
    "We visited Kabra Eye Hospital for our child's eye checkup. The doctor and staff were patient and handled everything gently.",
    "Good experience for children's eye care. The team made my child comfortable during the checkup.",
    "The pediatric eye consultation was smooth. The doctor explained the issue and guidance clearly.",
    "My child's eye checkup was handled patiently and professionally. The staff was supportive.",
    "The doctor was kind and careful with my child. The consultation was clear and helpful.",
    "We had a comfortable experience for our child's eye testing. The team guided us well.",
    "Kabra Eye Hospital handled my child's eye concern nicely. The doctor explained everything in simple terms.",
    "The staff and doctor were patient with my child during the visit. Overall, a good experience.",
    "Good hospital for children's eye checkup. The process was calm, friendly, and well managed.",
    "The doctor gave clear advice for my child's eye health. We felt properly guided.",
    "My child was comfortable during the eye checkup. The team was polite and supportive.",
    "The pediatric eye care experience was positive. The doctor answered our questions patiently.",
    "We are satisfied with our child's consultation at Kabra Eye Hospital. The staff was helpful.",
    "The doctor checked my child's eyes carefully and explained the next steps clearly.",
    "Good support for children's eye care. The hospital process was smooth and reassuring.",
  ],
  Hindi: [
    "Kabra Eye Hospital me mera experience achha raha. Doctor aur staff ne achhe se guide kiya, aur poora process comfortable tha.",
    "Mera eye checkup Kabra Eye Hospital me smooth raha. Staff polite tha aur doctor ne sab kuch clearly samjhaya.",
    "Hospital clean aur well managed laga. Doctor ne problem aur treatment ke baare me patiently explain kiya.",
    "Kabra Eye Hospital ka staff helpful hai. Registration se consultation tak process achhe se guide kiya gaya.",
    "Mujhe yahan consultation ka experience achha laga. Doctor ne reports aur next steps simple language me samjhaye.",
    "Eye checkup ke liye achha hospital hai. Staff cooperative tha aur doctor ka guidance clear tha.",
    "Mera visit comfortable raha. Doctor aur support team dono ka behavior polite aur professional tha.",
    "Kabra Eye Hospital me treatment guidance achhi mili. Staff ne har step par help ki.",
    "Doctor ne meri aankhon ki problem dhyan se suni aur clearly samjhaya. Overall experience good raha.",
    "Hospital ka environment clean aur organized hai. Staff aur doctor dono helpful lage.",
    "Mera cataract consultation yahan achha raha. Doctor ne process aur options clearly bataye.",
    "LASIK consultation ke liye visit kiya tha. Tests aur procedure ke baare me achhe se guide kiya gaya.",
    "Bachche ke eye checkup ke liye aaye the. Doctor aur staff ne patience ke saath handle kiya.",
    "Retina checkup ka experience good raha. Reports aur precautions clearly samjhaye gaye.",
    "Kabra Eye Hospital me overall experience satisfactory raha. Main eye care ke liye recommend karunga.",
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
