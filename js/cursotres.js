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
            texto: "¿Cuántos gramos de café se utilizan para preparar el capuchino según el video?",
            opciones: ["10 gramos", "18 gramos", "15 gramos", "25 gramos"],
            correcta: 1,
            explicacion: "Se usan 18 gramos de café recién molido, la cantidad ideal para un espresso doble con sabor fuerte y balanceado.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué tipo de leche se recomienda para espumar?",
            opciones: ["Deslactosada", "Descremada", "Entera", "De soya"],
            correcta: 2,
            explicacion: "La leche entera contiene la cantidad justa de grasa y proteínas para crear una espuma densa y cremosa, perfecta para el capuchino.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿A qué temperatura debe llegar la leche al espumarla?",
            opciones: ["60–65 °C", "40–45 °C", "70–80 °C", "90 °C"],
            correcta: 0,
            explicacion: "A 60–65 °C la leche alcanza la textura ideal sin hervirse, conservando su dulzura natural y una microespuma estable.",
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
            texto: "¿Qué característica del café nicaragüense realza el sabor de un capuchino?",
            opciones: ["Su sabor ácido y fuerte", "Su cuerpo medio y notas dulces", "Su amargor intenso", "Su tueste oscuro extremo"],
            correcta: 1,
            explicacion: "El café nicaragüense combina suavidad y dulzura, logrando un equilibrio perfecto con la leche cremosa del capuchino.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Por qué los granos nicaragüenses son ideales para bebidas con leche?",
            opciones: ["Porque su perfil balanceado se mezcla bien sin perder sabor", "Porque no generan crema", "Porque son más secos", "Porque su molienda es más gruesa"],
            correcta: 0,
            explicacion: "Su sabor natural, con toques de cacao y caramelo, mantiene su carácter incluso al combinarse con leche o espuma.",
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
            texto: "¿Qué paso se hace después de espumar la leche?",
            opciones: ["Añadir hielo", "Dejar enfriar la leche", "Golpear la jarra suavemente para eliminar burbujas grandes", "Agregar azúcar al espresso"],
            correcta: 2,
            explicacion: "Golpear la jarra suavemente rompe las burbujas grandes, dejando una textura sedosa y uniforme para verter sobre el espresso.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué indica la capa dorada de crema sobre el espresso?",
            opciones: ["Que el café está quemado", "Que el espresso está bien extraído", "Que la leche se mezcló con el café", "Que se usó café instantáneo"],
            correcta: 1,
            explicacion: "La crema dorada o “crema” es señal de una extracción correcta: buena presión, molienda fina y café fresco.",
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
