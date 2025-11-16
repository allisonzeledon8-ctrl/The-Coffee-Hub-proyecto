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
            texto: "¿Cuántos gramos de café se utilizan para preparar el americano según el video?",
            opciones: ["25 gramos", "20 gramos", "18 gramos", "10 gramos"],
            correcta: 2,
            explicacion: "Se usan 18 gramos de café molido fino, la medida estándar para obtener un espresso doble como base del americano.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué relación se usa entre espresso y agua caliente para un americano equilibrado?",
            opciones: ["1 parte de espresso por 1 parte de agua", "1 parte de espresso por 2 partes de agua caliente", "2 partes de espresso por 1 de agua", "1 parte de espresso por 3 partes de agua"],
            correcta: 1,
            explicacion: "La proporción 1:2 mantiene el cuerpo y aroma del espresso sin hacerlo demasiado fuerte ni aguado.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué característica indica que el espresso fue bien extraído?",
            opciones: ["Que sale muy rápido y sin espuma", "Que tiene color muy oscuro y amargo", "Que no tiene crema ni burbujas", "Que tiene una crema dorada en la superficie"],
            correcta: 3,
            explicacion: "La crema dorada es señal de una extracción adecuada y de café recién molido, lo que garantiza sabor y textura balanceados.",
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
            texto: "¿Por qué el café nicaragüense es ideal para un americano?",
            opciones: ["Porque conserva su aroma y dulzura incluso al diluirlo con agua", "Porque tiene un sabor extremadamente fuerte", "Porque no genera crema", "Porque tiene mucha acidez"],
            correcta: 0,
            explicacion: "El café nicaragüense mantiene un perfil dulce y aromático, lo que permite disfrutar su sabor completo aun en versiones suaves como el americano.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Qué distingue al café nicaragüense frente a otros en una bebida como el americano?",
            opciones: ["Su color claro", "Su tostado muy oscuro", "Su balance entre cuerpo, dulzura y aroma floral", "Su alta acidez"],
            correcta: 2,
            explicacion: "Gracias a su equilibrio natural, el café nicaragüense produce un americano con sabor limpio, notas dulces y cuerpo ligero.",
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
            texto: "¿Por qué es importante presionar bien el café con el tamper antes de la extracción?",
            opciones: ["Para lograr una extracción uniforme y evitar canales de agua", "Para enfriar el café antes del agua", "Para aumentar el tiempo de extracción", "Para evitar que se formen burbujas"],
            correcta: 0,
            explicacion: "Un prensado firme asegura que el agua pase de manera pareja, extrayendo todos los sabores del café sin zonas sobre o subextraídas.",
            imagenCorrecto: "imagenes/correcto.png",
            imagenIncorrecto: "imagenes/incorrecto.png"
          },
          {
            texto: "¿Cuál es el método correcto para combinar el espresso y el agua caliente?",
            opciones: ["Verter primero el agua y luego el espresso", "Servir el agua junto con el espresso para integrar ambos sabores", "Mezclarlos con una cuchara fuerte", "Agregar leche antes del agua"],
            correcta: 1,
            explicacion: "Servir el espresso y el agua juntos permite que los aromas se mezclen suavemente, manteniendo la esencia del espresso con una textura más ligera.",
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
