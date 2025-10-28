(function () {
      const min = 1, max = 100;
      let secret = randBetween(min, max);
      let attempts = 0;
      let finished = false;
      const input = document.getElementById('guessInput');
      const guessBtn = document.getElementById('guessBtn');
      const resetBtn = document.getElementById('resetBtn');
      const feedback = document.getElementById('feedback');
      const attemptsEl = document.getElementById('attempts');
      const historyEl = document.getElementById('history');
      const hintBtn = document.getElementById('hintBtn');

      function randBetween(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a }

      function addHistory(text) {
        const li = document.createElement('li');
        li.textContent = text;
        historyEl.prepend(li);
        
      }

      function setFeedback(text, cls) {
        feedback.textContent = text;
        feedback.className = 'feedback';
        if (cls) feedback.classList.add(cls);
      }

      function makeGuess() {
        if (finished) return;
        const val = Number(input.value);
        if (!Number.isInteger(val) || val < min || val > max) {
          setFeedback('Por favor insira um número inteiro entre ' + min + ' e ' + max + '.');
          return;
        }
        attempts++;
        attemptsEl.textContent = attempts;

        if (val === secret) {
          setFeedback('🎉 Acertou! O número era ' + secret + '.', 'win');
          addHistory('Acertou em ' + attempts + ' tentativa(s): ' + val);
          finished = true;
          input.disabled = true;
          guessBtn.disabled = true;
          return;
        }

        const hint = val > secret ? 'muito alto' : 'muito baixo';
        setFeedback('Seu palpite ' + hint + '. Tente novamente.');
        addHistory('Palpite ' + attempts + ': ' + val + ' → ' + hint);
        input.value = '';
        input.focus();
      }

      function resetGame() {
        secret = randBetween(min, max);
        attempts = 0;
        finished = false;
        attemptsEl.textContent = attempts;
        historyEl.innerHTML = '';
        input.disabled = false;
        guessBtn.disabled = false;
        input.value = '';
        setFeedback('Jogo reiniciado — novo número gerado. Boa sorte!');
        input.focus();
      }

      function giveHint() {
        if (finished) { setFeedback('O jogo acabou — reinicie para outra partida.'); return; }
        // dica simples: arredondar para decena e indicar se está na metade superior/inferior
        const half = secret <= (min + max) / 2 ? 'na metade inferior (1–50)' : 'na metade superior (51–100)';
        setFeedback('Dica: o número está ' + half + '.');
        addHistory('Dica pedida.');
      }

      // eventos
      guessBtn.addEventListener('click', makeGuess);
      resetBtn.addEventListener('click', resetGame);
      hintBtn.addEventListener('click', giveHint);

      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') makeGuess(); });

      // acessibilidade: foco inicial
      input.focus();

      // expor para consoles (útil para testes)
      window.__game = { get secret() { return secret; }, reset: resetGame };
    })();