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
            texto: "¿Qué es lo primero que se necesita para preparar un buen espresso?",
            opciones: ["Una máquina de espresso y café de calidad", "Solo una licuadora y café instantáneo", "Una jarra y leche fría", "Una prensa francesa"],
            correcta: 0,
            explicacion: "El espresso requiere presión y temperatura constantes, por eso una máquina de espresso y un café de calidad son esenciales.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Por qué se recomienda usar granos recién molidos?",
            opciones: ["Porque se ven más oscuros", "Porque son más baratos", "Porque conservan mejor el aroma y el sabor", "Porque producen más espuma"],
            correcta: 2,
            explicacion: "Moler el café justo antes de usarlo preserva los aceites naturales y compuestos aromáticos, logrando un espresso más fresco e intenso.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Cuál es la temperatura ideal de extracción del espresso?",
            opciones: ["10–15 segundos", "40–50 segundos", "25–30 segundos", "60 segundos exactos"],
            correcta: 2,
            explicacion: "Entre 25 y 30 segundos es el rango óptimo para lograr un espresso balanceado en cuerpo, sabor y crema.",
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
            texto: "¿Qué característica hace destacar al café nicaragüense en un espresso?",
            opciones: ["Su sabor excesivamente ácido", "Su equilibrio entre dulzura, cuerpo y aroma", "Su color muy oscuro", "Su bajo contenido de cafeína"],
            correcta: 1,
            explicacion: "Los cafés nicaragüenses tienen perfiles suaves con notas dulces y florales, perfectos para espressos equilibrados y aromáticos.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Por qué los baristas de Nicaragua prefieren usar café nacional en sus preparaciones?",
            opciones: ["Porque es el más económico", "Porque se disuelve fácilmente", "Porque promueven la calidad local y el comercio sostenible", "Porque tiene menos cafeína"],
            correcta: 2,
            explicacion: "Usar café nicaragüense apoya la producción local y garantiza un café de altura con estándares internacionales de calidad.",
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
            texto: "¿Cuál es la función del distribuidor antes de usar el tamper?",
            opciones: ["Quitar el exceso de humedad", "Compactar el café con fuerza", "Aumentar la cantidad de café en el filtro", "Nivelar el café molido para una extracción pareja"],
            correcta: 3,
            explicacion: "El distribuidor elimina huecos o montículos en el café molido, permitiendo que el agua se distribuya uniformemente durante la extracción.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué indica el flujo ideal del espresso durante la extracción?",
            opciones: ["Que el agua está demasiado caliente", "Que el café está mal molido", "Que la presión y molienda son correctas", "Que el portafiltro está flojo"],
            correcta: 2,
            explicacion: "Un flujo dorado y constante demuestra que la molienda, la presión y el prensado fueron adecuados, garantizando una buena crema y sabor.",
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
