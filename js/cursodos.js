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
            texto: "¿Cuál es el primer paso para preparar un latte según el video?",
            opciones: ["Calentar la leche antes del café", "Preparar un espresso fuerte", "Servir la leche fría directamente", "Añadir azúcar al espresso"],
            correcta: 1,
            explicacion: "El latte se construye sobre una base de espresso. Empezar con un café fuerte y recién hecho garantiza una crema estable y un sabor equilibrado.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué tipo de leche se recomienda usar para el arte latte?",
            opciones: ["Leche entera", "Leche descremada", "Leche de almendra", "Leche evaporada"],
            correcta: 0,
            explicacion: "La leche entera tiene la cantidad justa de grasa y proteínas para crear una microespuma sedosa y estable, ideal para dibujar figuras.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿A qué temperatura debe calentarse la leche para obtener la textura ideal?",
            opciones: ["40–45 °C", "70–75 °C", "80–85 °C", "60–65 °C"],
            correcta: 3,
            explicacion: "A 60–65 °C se logra una leche cremosa sin quemarla; temperaturas más altas destruyen la textura y el sabor dulce natural.",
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
            texto: "¿Por qué el café nicaragüense es reconocido internacionalmente?",
            opciones: ["Por su método de cultivo industrial", "Porque se cultiva solo en zonas costeras", "Por su calidad en cafés de especialidad y perfil aromático", "Por ser el más económico del mercado"],
            correcta: 2,
            explicacion: "Nicaragua produce cafés de altura con gran aroma, cuerpo medio y notas frutales, muy apreciados en competencias de barismo y arte latte.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué característica del café nicaragüense lo hace ideal para practicar latte art?",
            opciones: ["Su bajo nivel de acidez", "Su cuerpo balanceado y notas dulces", "Su sabor extremadamente amargo", "Su tostado oscuro"],
            correcta: 1,
            explicacion: "Los cafés nicaragüenses son suaves, dulces y con buena crema, lo que los hace perfectos para lograr contrastes nítidos en el arte latte.",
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
            texto: "¿Qué se debe hacer con la jarra de leche antes de comenzar a dibujar el arte?",
            opciones: ["Agitarla fuertemente hacia arriba", "Dejarla reposar por varios minutos", "Golpearla ligeramente y moverla en círculos", "Enfriarla antes de usar"],
            correcta: 2,
            explicacion: "Golpear y girar la jarra elimina burbujas grandes y mantiene la microespuma uniforme, esencial para lograr figuras limpias.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Cómo se logra la figura final del arte latte según el video?",
            opciones: ["Vertiendo toda la leche de una sola vez", "Dibujando con colorantes sobre la espuma", "Mezclando la leche con una cuchara", "Vertiendo y frenando en capas, luego cortando al final con la jarra"],
            correcta: 3,
            explicacion: "El movimiento controlado de la jarra crea capas y contraste, y el corte final forma la figura característica del latte art.",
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
