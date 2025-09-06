const faqs = [
  { q: "Quelle est l'autonomie du casque audio ?", a: "Le casque offre jusqu'à 30 heures d'autonomie." },
  { q: "Peut-on connecter le casque à plusieurs appareils ?", a: "Oui, il supporte le jumelage Bluetooth avec 2 appareils simultanément." },
  { q: "Quelle est la portée du drone ?", a: "Le drone peut voler jusqu'à 500 mètres de distance." },
  { q: "Puis-je retourner le produit si je ne suis pas satisfait ?", a: "Oui, vous avez 30 jours pour un retour gratuit." },
  { q: "Quels accessoires sont inclus ?", a: "Le casque inclut le câble de charge, l'adaptateur, et une housse de transport." },
  { q: "Y a-t-il une garantie ?", a: "Oui, 2 ans de garantie constructeur." }
];

const faqList = document.getElementById("faq-list");
const faqSearch = document.getElementById("faq-search");

function renderFaq(filter = "") {
  faqList.innerHTML = faqs
    .filter(f => f.q.toLowerCase().includes(filter.toLowerCase()))
    .map((f,i) => `
      <div class="faq-item">
        <button class="faq-question" data-index="${i}">
          ${f.q} <span class="arrow">▼</span>
        </button>
        <div class="faq-answer" style="max-height:0;">${f.a}</div>
      </div>
    `).join("");

  // Accordéon : une seule ouverte
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const isOpen = answer.style.maxHeight && answer.style.maxHeight !== "0px";

      // fermer toutes les réponses
      document.querySelectorAll(".faq-answer").forEach(a => a.style.maxHeight = "0px");
      document.querySelectorAll(".faq-question .arrow").forEach(arrow => arrow.textContent = "▼");

      // ouvrir la sélection si elle était fermée
      if (!isOpen) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        btn.querySelector(".arrow").textContent = "▲";
      }
    });
  });
}

// Filtre dynamique
faqSearch.addEventListener("input", e => renderFaq(e.target.value));

// Affichage initial
renderFaq();