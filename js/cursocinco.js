(function () {

  function initQuizLogic() {
    const quizSection = document.getElementById("quiz-section");
    const quizCards = document.querySelectorAll(".quiz-card");
    const quizContainer = document.getElementById("quiz-container");
    const quizTitle = document.getElementById("quiz-title");
    const nivelBadge = document.getElementById("nivel-badge");
    const currentNum = document.getElementById("current-num");
    const totalNum = document.getElementById("total-num");
    const progressFill = document.getElementById("progress-fill");

    const quizInner = document.getElementById("quiz-inner");
    const quizQuestion = document.getElementById("quiz-question");
    const quizOptions = document.getElementById("quiz-options");
    const verifyBtn = document.getElementById("verify-btn");

    const feedbackWrap = document.getElementById("quiz-feedback");
    const feedbackImg = document.getElementById("feedback-img");
    const feedbackText = document.getElementById("feedback-text");
    const nextBtn = document.getElementById("next-btn");

    const btnQuiz = document.getElementById("btn-quiz");
    btnQuiz?.addEventListener("click", () => {
      quizSection.classList.remove("hidden");
      quizContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // === Datos de quizzes ===
    const quizzes = {
      beginner: {
        titulo: "Básicos del Café",
        nivelLabel: "Principiante",
        preguntas: [
          {
            texto: "¿Qué se hace primero al preparar el frappé de Oreo?",
            opciones: ["Triturar las galletas Oreo", "Colocar la crema chantilly", "Preparar la base de café", "Añadir la leche a la licuadora"],
            correcta: 2,
            explicacion: "Todo frappé con café inicia con una base sólida de espresso o café recién hecho para mantener un sabor equilibrado.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué ingrediente se agrega a la mezcla para realzar el sabor del frappé?",
            opciones: ["Esencia de vainilla", "Sirope de chocolate", "Canela en polvo", "Miel"],
            correcta: 0,
            explicacion: "La esencia de vainilla complementa el sabor del café y las galletas Oreo, aportando un toque dulce y aromático.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué se hace después de licuar la mezcla?",
            opciones: ["Calentarla antes de servir", "Decorarla directamente con sirope", "Dejarla reposar a temperatura ambiente", "Verterla en un vaso frío"],
            correcta: 3,
            explicacion: "Servirla en un vaso frío mantiene la consistencia cremosa y la sensación refrescante del frappé.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          }
        ]
      },

      intermediate: {
        titulo: "Café Nicaragüense",
        nivelLabel: "Intermedio",
        preguntas: [
          {
            texto: "¿Por qué es recomendable usar café nicaragüense en frappés o bebidas frías?",
            opciones: ["Porque conserva su sabor incluso al combinarse con hielo y leche", "Porque tiene un sabor extremadamente ácido", "Porque es más económico", "Porque no genera espuma"],
            correcta: 0,
            explicacion: "El café nicaragüense mantiene un sabor balanceado y aromático, ideal para preparaciones frías sin perder intensidad.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué aporta el café nicaragüense a un frappé de tipo artesanal?",
            opciones: ["Una textura más espesa", "Un sabor natural, dulce y con notas de cacao o caramelo", "Un color más claro", "Una sensación amarga"],
            correcta: 1,
            explicacion: "Gracias a sus notas dulces y suaves, el café nicaragüense complementa perfectamente ingredientes como la vainilla o las galletas Oreo.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          }
        ]
      },

      advanced: {
        titulo: "Técnicas de Barista",
        nivelLabel: "Avanzado",
        preguntas: [
          {
            texto: "¿Cuál es la función de prensar el café en el portafiltro antes de preparar el espresso?",
            opciones: ["Aumentar el volumen del espresso", "Enfriar el portafiltro", "Evitar que el café se queme", "Lograr una extracción pareja y una crema consistente"],
            correcta: 3,
            explicacion: "Al prensar, el café queda compacto, permitiendo que el agua fluya uniformemente y se extraigan todos los sabores.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué detalle mejora la presentación final del frappé?",
            opciones: ["Usar hielo molido encima", "Decorar con crema chantilly y trozos de galleta o sirope", "Mezclarlo de nuevo después de servir", "Añadir más leche antes de decorarlo"],
            correcta: 1,
            explicacion: "La decoración con crema y galleta no solo mejora la apariencia, sino también la textura y el sabor final del frappé.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          }
        ]
      }
    };

    // === Estado ===
    let currentLevelKey = 'beginner';
    let currentQuiz = quizzes[currentLevelKey];
    let questionIndex = 0;
    let selectedOption = null;
    let score = 0;

    // === Funciones ===
    function setSelectedCard(cardEl) {
      quizCards.forEach(c => c.classList.remove('selected'));
      cardEl.classList.add('selected');
    }
    if (quizCards.length) setSelectedCard(quizCards[0]);

    quizCards.forEach(card => {
      card.addEventListener('click', () => {
        const level = card.dataset.level;
        currentLevelKey = level;
        currentQuiz = quizzes[level];
        resetQuiz();
        setSelectedCard(card);
        quizSection.classList.remove('hidden');
        quizContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    function resetQuiz() {
      questionIndex = 0;
      selectedOption = null;
      score = 0;

      // Restaurar botones originales
      const parent = document.querySelector('.feedback-actions');
      parent.innerHTML = `<button id="next-btn" class="btn-next">Siguiente pregunta</button>`;
      document.getElementById("next-btn").addEventListener("click", nextQuestion);

      feedbackImg.style.display = "block";
      feedbackWrap.classList.add("hidden");
      quizInner.classList.remove("hidden");
      renderQuestion();
      updateProgress();
    }

    function updateHeader() {
      quizTitle.textContent = currentQuiz.titulo;
      nivelBadge.textContent = currentQuiz.nivelLabel;
      currentNum.textContent = questionIndex + 1;
      totalNum.textContent = currentQuiz.preguntas.length;
    }

    function updateProgress() {
      const total = currentQuiz.preguntas.length;
      const percent = Math.round((questionIndex / total) * 100);
      progressFill.style.width = `${percent}%`;
    }

    function renderQuestion() {
      const pregunta = currentQuiz.preguntas[questionIndex];
      quizQuestion.textContent = pregunta.texto;
      quizOptions.innerHTML = '';
      selectedOption = null;
      verifyBtn.disabled = true;
      feedbackWrap.classList.add('hidden');
      quizInner.classList.remove('hidden');

      pregunta.opciones.forEach((op, i) => {
        const btn = document.createElement('div');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="radio"></span><span class="option-text">${op}</span>`;
        btn.addEventListener('click', () => {
          selectedOption = i;
          document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          verifyBtn.disabled = false;
        });
        quizOptions.appendChild(btn);
      });

      updateHeader();
      updateProgress();
    }

    verifyBtn.addEventListener('click', () => {
      const pregunta = currentQuiz.preguntas[questionIndex];
      const isCorrect = selectedOption === pregunta.correcta;
      if (isCorrect) score++;

      quizInner.classList.add('hidden');
      feedbackWrap.classList.remove('hidden');
      feedbackImg.src = isCorrect ? pregunta.imagenCorrecto : pregunta.imagenIncorrecto;
      feedbackText.textContent = pregunta.explicacion;
      updateProgress();
    });

    function nextQuestion() {
      questionIndex++;
      if (questionIndex < currentQuiz.preguntas.length) {
        renderQuestion();
      } else {
        showFinalResult();
      }
    }

    // Asignar función a Siguiente pregunta
    nextBtn.addEventListener("click", nextQuestion);

    function showFinalResult() {
      quizInner.classList.add('hidden');
      feedbackWrap.classList.remove('hidden');

      // Sin imagen en el resultado final
      feedbackImg.style.display = "none";

      const total = currentQuiz.preguntas.length;
      const percent = Math.round((score / total) * 100);
      progressFill.style.width = "100%";

      feedbackText.innerHTML = `<strong>Tu puntaje final:</strong> ${score} / ${total} (${percent}%)`;

      const parent = document.querySelector('.feedback-actions');
      parent.innerHTML = `
        <button id="repeat-btn" class="btn-next">Repetir Quiz</button>
        <button id="back-btn" class="btn-next" style="margin-left:12px; background:#6d6d6d;">Volver a niveles</button>
      `;

      document.getElementById("repeat-btn").addEventListener("click", resetQuiz);
      document.getElementById("back-btn").addEventListener("click", () => {
        quizSection.classList.add('hidden');
        document.querySelector('.quiz-intro-section').scrollIntoView({ behavior: 'smooth' });
      });
    }

    // === Inicial ===
    renderQuestion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initQuizLogic);
  } else {
    initQuizLogic();
  }

})();
