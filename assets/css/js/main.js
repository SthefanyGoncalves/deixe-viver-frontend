// ================================
//  CARREGAR ANIMAIS DO JSON
// ================================
async function loadAnimals() {
  try {
    const response = await fetch("./data/animals.json");
    const animals = await response.json();

    const container = document.getElementById("animalsList");
    if (!container) return;

    container.innerHTML = "";

    animals.forEach(animal => {
      const card = document.createElement("div");
      card.classList.add("animal-card");

      card.innerHTML = `
        <img src="${animal.image}" alt="${animal.name}">
        <div class="card-body">
          <h3>${animal.name}</h3>
          <p><strong>Idade:</strong> ${animal.age}</p>
          <p><strong>Temperamento:</strong> ${animal.temperament}</p>

          <span class="badge ${animal.status === "Disponível" ? "available" : "lt"}">
            ${animal.status}
          </span>
        </div>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    console.error("Erro ao carregar animais:", error);
  }
}

// ================================
//  CARREGAR EVENTOS DO JSON
// ================================
async function loadEvents() {
  try {
    const response = await fetch("./data/events.json");
    const events = await response.json();

    const container = document.getElementById("eventsList");
    if (!container) return;

    container.innerHTML = "";

    events.forEach(event => {
      const div = document.createElement("div");
      div.classList.add("card");

      div.innerHTML = `
        <h3>${event.title}</h3>
        <p>${event.date}</p>
        <p>${event.description}</p>
      `;

      container.appendChild(div);
    });

  } catch (error) {
    console.error("Erro ao carregar eventos:", error);
  }
}

// ================================
//  FORMULÁRIO DE LAR TEMPORÁRIO
// ================================
function setupLTForm() {
  const form = document.getElementById("ltForm");
  if (!form) return;

  const message = document.getElementById("ltMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    message.textContent = "Cadastro enviado com sucesso! Obrigado por ajudar 💛";

    form.reset();
  });
}

// ================================
//  CHAMAR FUNÇÕES AO CARREGAR
// ================================
document.addEventListener("DOMContentLoaded", () => {
  loadAnimals();
  loadEvents();
  setupLTForm();
});
