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
  "Consultation",
  "Testing",
  "Surgery",
  "Cataract",
  "LASIK",
  "Retina",
  "Family",
  "Staff",
  "Hindi",
];

const templatePacks = {
  Consultation: {
    openings: [
      "My consultation at Kabra Eye Hospital felt calm and well handled.",
      "I visited Kabra Eye Hospital for an eye concern and had a very reassuring consultation.",
      "The consultation experience was clear, patient-friendly, and professional.",
      "I came in with doubts about my eye problem, and the consultation gave me proper clarity.",
      "My appointment with the doctor was useful and easy to understand.",
    ],
    middles: [
      "The doctor listened carefully, checked everything properly, and explained the issue in simple words.",
      "I appreciated that the doctor did not rush and answered my questions with patience.",
      "The advice was practical, and the next steps were explained without confusion.",
      "The doctor reviewed my symptoms and reports in detail before suggesting treatment.",
      "I felt comfortable asking questions, and every answer was explained politely.",
    ],
    endings: [
      "Overall, I left feeling confident about my eye care.",
      "It was a smooth and trustworthy experience.",
      "I would recommend the hospital for eye consultation.",
    ],
  },
  Testing: {
    openings: [
      "The eye testing process at Kabra Eye Hospital was smooth and organized.",
      "I went for a detailed eye checkup and the experience was very comfortable.",
      "My vision and eye health tests were done carefully.",
      "The hospital managed my eye examination in a systematic way.",
      "I had a complete eye checkup and felt well guided throughout.",
    ],
    middles: [
      "The staff explained each test before starting and made sure I was comfortable.",
      "The equipment and process felt professional, clean, and well maintained.",
      "The reports were discussed clearly, and I understood what needed attention.",
      "The technician was gentle during the tests and gave clear instructions.",
      "The flow from testing to doctor consultation was easy to follow.",
    ],
    endings: [
      "I am satisfied with the checkup experience.",
      "This is a good place for regular eye screening.",
      "The entire visit felt reliable and stress-free.",
    ],
  },
  Surgery: {
    openings: [
      "My treatment experience at Kabra Eye Hospital was handled with care.",
      "The surgical guidance and follow-up support here were very reassuring.",
      "I was nervous before treatment, but the team made the process easier.",
      "The hospital gave clear information before and after the procedure.",
      "My surgery-related visit was managed professionally from start to finish.",
    ],
    middles: [
      "The doctor explained the procedure, precautions, and recovery steps in detail.",
      "The staff was supportive and helped us understand all instructions properly.",
      "Care was taken to keep the patient comfortable and informed at every step.",
      "The follow-up instructions were clear, which made recovery easier at home.",
      "The team handled everything patiently and gave us confidence.",
    ],
    endings: [
      "I am thankful for the care provided.",
      "Overall, the experience was positive and reassuring.",
      "I would recommend Kabra Eye Hospital for eye treatment support.",
    ],
  },
  Cataract: {
    openings: [
      "We visited Kabra Eye Hospital for cataract care and had a good experience.",
      "My cataract consultation was detailed and clearly explained.",
      "The cataract treatment process was handled in a very organized way.",
      "I received helpful guidance for cataract treatment at Kabra Eye Hospital.",
      "Our family felt comfortable during the cataract consultation and planning.",
    ],
    middles: [
      "The doctor explained the condition, lens options, surgery steps, and recovery expectations.",
      "The team answered our questions patiently and helped us understand the timeline.",
      "The process was transparent, and we felt properly informed before making decisions.",
      "The staff guided us well through tests, appointments, and follow-up instructions.",
      "The doctor gave honest advice and explained what would be best for the patient.",
    ],
    endings: [
      "It made the cataract journey much less stressful.",
      "We are happy with the support and guidance.",
      "I would suggest this hospital for cataract-related care.",
    ],
  },
  LASIK: {
    openings: [
      "I visited Kabra Eye Hospital for LASIK consultation and found the guidance very useful.",
      "My specs removal consultation was informative and comfortable.",
      "The LASIK evaluation process was detailed and transparent.",
      "I had a good experience discussing laser vision correction here.",
      "The team helped me understand whether LASIK was suitable for my eyes.",
    ],
    middles: [
      "The doctor explained the tests, suitability, benefits, limits, and precautions clearly.",
      "I liked that the advice was honest and not pushy.",
      "The pre-LASIK tests were done properly, and the reports were explained in detail.",
      "The doctor answered my questions about safety, recovery, and expected results.",
      "The staff guided me through every step of the evaluation smoothly.",
    ],
    endings: [
      "I felt confident after the consultation.",
      "It was a professional and reassuring experience.",
      "I would recommend starting here for LASIK guidance.",
    ],
  },
  Retina: {
    openings: [
      "My retina checkup at Kabra Eye Hospital was thorough and reassuring.",
      "I visited for a retina-related concern and received clear guidance.",
      "The retina consultation was detailed and handled with care.",
      "My diabetic eye screening experience here was very useful.",
      "Kabra Eye Hospital provided good support for retina evaluation.",
    ],
    middles: [
      "The doctor explained the scan findings and treatment options in simple language.",
      "The tests were done carefully, and the reports were discussed without rushing.",
      "The team helped me understand the seriousness of the issue and the next steps.",
      "The doctor gave clear advice about monitoring, precautions, and follow-up.",
      "I felt my concern was taken seriously and checked properly.",
    ],
    endings: [
      "I left feeling more informed and reassured.",
      "The care felt detailed and dependable.",
      "I would recommend this hospital for retina concerns.",
    ],
  },
  Family: {
    openings: [
      "I visited Kabra Eye Hospital with a family member and the experience was comfortable.",
      "We brought our child for an eye checkup and the team handled everything patiently.",
      "My parent's eye consultation was managed with care and respect.",
      "Our family had a positive experience at Kabra Eye Hospital.",
      "We visited for eye care guidance and felt well supported.",
    ],
    middles: [
      "The doctor explained the issue clearly to the patient and the family.",
      "The staff helped with movement, waiting, testing, and consultation steps.",
      "The team was gentle, especially with elderly patients and children.",
      "We received clear instructions for medicines, follow-up, and precautions.",
      "The hospital team made sure we understood the treatment plan properly.",
    ],
    endings: [
      "It was a reassuring experience for the whole family.",
      "We are thankful for the patient and respectful care.",
      "I would recommend the hospital to families looking for eye care.",
    ],
  },
  Staff: {
    openings: [
      "The staff at Kabra Eye Hospital made my visit easy and comfortable.",
      "I had a good experience because the hospital team was cooperative.",
      "The reception, technicians, and support staff were helpful throughout.",
      "The hospital staff managed the patient flow very well.",
      "Every staff member I interacted with was polite and respectful.",
    ],
    middles: [
      "They guided me through registration, tests, waiting, and consultation without confusion.",
      "They explained where to go next and helped whenever I had a question.",
      "Even during a busy time, they remained calm and patient with everyone.",
      "Their coordination made the hospital visit feel smooth and organized.",
      "They handled patients with care and maintained a professional environment.",
    ],
    endings: [
      "The staff deserves appreciation for their support.",
      "Their behavior made a big difference to the overall experience.",
      "I am happy with the service and patient handling.",
    ],
  },
  Hindi: {
    openings: [
      "Kabra Eye Hospital mein meri visit bahut achhi rahi.",
      "Mera eye checkup Kabra Eye Hospital mein smooth raha.",
      "Doctor se consultation ke baad mujhe apni problem clearly samajh aayi.",
      "Main family member ke saath Kabra Eye Hospital gaya tha aur experience good raha.",
      "Hospital mein staff aur doctor dono ka behavior achha laga.",
    ],
    middles: [
      "Doctor ne problem, report aur treatment simple words mein samjhaya.",
      "Staff ne registration se lekar tests tak har step par guide kiya.",
      "Hospital clean aur organized tha, isliye visit comfortable rahi.",
      "Mere sawaalon ka jawab patience ke saath diya gaya.",
      "Tests dhyan se kiye gaye aur reports clearly explain hui.",
    ],
    endings: [
      "Overall experience satisfying tha.",
      "Main eye care ke liye is hospital ko recommend karunga.",
      "Mujhe yahan par care aur guidance dono achhi mili.",
    ],
  },
};

const templates = Object.entries(templatePacks).flatMap(([category, pack]) =>
  pack.openings.flatMap((opening, index) => {
    const middle = pack.middles[index % pack.middles.length];
    return pack.endings.map((ending, endingIndex) => ({
      id: `${category}-${index + 1}-${endingIndex + 1}`,
      category,
      title: `${category} ${index + 1}`,
      text: `${opening} ${middle} ${ending}`,
    }));
  }),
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
