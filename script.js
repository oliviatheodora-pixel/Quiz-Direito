let questions = [];
let currentQuestions = [];
let currentIndex = 0;
let score = 0;

async function loadQuestions() {
    // Carregar perguntas embutidas para evitar problema CORS
    questions = [
      {
        "question": "O que é considerado crime contra a vida no Direito Penal brasileiro?",
        "options": ["Furto", "Homicídio", "Estelionato", "Lesão corporal"],
        "correct": 1,
        "explanation": "Homicídio é um crime contra a vida, previsto no art. 121 do CP. As outras opções são crimes contra o patrimônio ou integridade física, mas não contra a vida.",
        "level": "facil",
        "subject": "penal"
      },
      {
        "question": "Qual é a pena mínima para o crime de furto simples?",
        "options": ["1 ano", "2 anos", "3 anos", "4 anos"],
        "correct": 0,
        "explanation": "A pena para furto simples é de 1 a 4 anos de reclusão, conforme art. 155 do CP.",
        "level": "facil",
        "subject": "penal"
      },
      {
        "question": "O que significa 'dolo' no Direito Penal?",
        "options": ["Culpa leve", "Intenção de cometer o crime", "Erro de fato", "Coação"],
        "correct": 1,
        "explanation": "Dolo é a vontade consciente de praticar o fato criminoso, elemento subjetivo do crime.",
        "level": "medio",
        "subject": "penal"
      },
      {
        "question": "Qual é a diferença entre crime doloso e culposo?",
        "options": ["Duração da pena", "Intenção vs negligência", "Local do crime", "Número de vítimas"],
        "correct": 1,
        "explanation": "Crime doloso envolve intenção, enquanto culposo é por negligência ou imprudência.",
        "level": "medio",
        "subject": "penal"
      },
      {
        "question": "O que é prescrição penal?",
        "options": ["Perdão judicial", "Extinção da punibilidade pelo tempo", "Redução de pena", "Indulto"],
        "correct": 1,
        "explanation": "Prescrição é a extinção da punibilidade pelo decurso do tempo sem condenação.",
        "level": "dificil",
        "subject": "penal"
      },
      {
        "question": "Qual artigo do Código Penal trata do estupro?",
        "options": ["Art. 121", "Art. 155", "Art. 213", "Art. 240"],
        "correct": 2,
        "explanation": "Estupro é previsto no art. 213 do CP, crime contra a liberdade sexual.",
        "level": "dificil",
        "subject": "penal"
      },
      {
        "question": "O que é imposto de renda no Direito Tributário?",
        "options": ["Imposto sobre vendas", "Tributo sobre renda e proventos", "Taxa de serviço", "Contribuição social"],
        "correct": 1,
        "explanation": "IRPF é imposto sobre a renda das pessoas físicas, conforme CTN e legislação específica.",
        "level": "facil",
        "subject": "tributario"
      },
      {
        "question": "Qual é a base de cálculo do ICMS?",
        "options": ["Renda", "Circulação de mercadorias", "Propriedade", "Serviços"],
        "correct": 1,
        "explanation": "ICMS incide sobre operações relativas à circulação de mercadorias.",
        "level": "facil",
        "subject": "tributario"
      },
      {
        "question": "O que é princípio da anterioridade tributária?",
        "options": ["Imposto só para o futuro", "Tributo não pode retroagir", "Isenção para empresas", "Redução de alíquota"],
        "correct": 1,
        "explanation": "Impede que lei tributária nova alcance fatos passados, garantindo segurança jurídica.",
        "level": "medio",
        "subject": "tributario"
      },
      {
        "question": "Qual é a diferença entre taxa e imposto?",
        "options": ["Valor", "Finalidade", "Incidência", "Todas as anteriores"],
        "correct": 1,
        "explanation": "Imposto é para custear o Estado em geral, taxa para serviço específico.",
        "level": "medio",
        "subject": "tributario"
      },
      {
        "question": "O que é planejamento tributário agressivo?",
        "options": ["Evasão fiscal", "Otimização legal de impostos", "Sonegação", "Isenção"],
        "correct": 1,
        "explanation": "É o uso de estratégias legais para minimizar carga tributária, diferente da elisão (evasão).",
        "level": "dificil",
        "subject": "tributario"
      },
      {
        "question": "Qual é o prazo para restituição de imposto de renda?",
        "options": ["30 dias", "5 anos", "10 anos", "Indeterminado"],
        "correct": 1,
        "explanation": "O prazo para pleitear restituição é de 5 anos, conforme art. 168 do CTN.",
        "level": "dificil",
        "subject": "tributario"
      },
      {
        "question": "O que é ato administrativo no Direito Administrativo?",
        "options": ["Contrato privado", "Decisão unilateral do Estado", "Lei ordinária", "Sentença judicial"],
        "correct": 1,
        "explanation": "Ato administrativo é manifestação unilateral da Administração Pública para produzir efeitos jurídicos.",
        "level": "facil",
        "subject": "administrativo"
      },
      {
        "question": "Qual é o princípio da legalidade na Administração Pública?",
        "options": ["Arbitrariedade permitida", "Administração só age conforme lei", "Igualdade absoluta", "Eficiência acima da lei"],
        "correct": 1,
        "explanation": "A Administração deve respeitar estritamente a lei em suas ações.",
        "level": "facil",
        "subject": "administrativo"
      },
      {
        "question": "O que é controle judicial dos atos administrativos?",
        "options": ["Revisão interna", "Anulação pelo Judiciário", "Aprovação prévia", "Delegação"],
        "correct": 1,
        "explanation": "O Poder Judiciário pode anular atos administrativos ilegais ou inválidos.",
        "level": "medio",
        "subject": "administrativo"
      },
      {
        "question": "Qual é a diferença entre concessão e permissão de serviço público?",
        "options": ["Duração", "Remuneração", "Ambas", "Nenhuma"],
        "correct": 2,
        "explanation": "Concessão é onerosa e por prazo determinado; permissão é gratuita e precária.",
        "level": "medio",
        "subject": "administrativo"
      },
      {
        "question": "O que é improbidade administrativa?",
        "options": ["Erro burocrático", "Ato ímprobo do agente público", "Demora processual", "Falta de recursos"],
        "correct": 1,
        "explanation": "É violação aos princípios da administração, sujeita a sanções civis, conforme Lei 8.429/92.",
        "level": "dificil",
        "subject": "administrativo"
      },
      {
        "question": "Qual é o regime jurídico dos servidores públicos?",
        "options": ["CLT", "Estatutário", "Ambos", "Nenhum"],
        "correct": 1,
        "explanation": "Servidores públicos regem-se por estatuto, diferente dos empregados celetistas.",
        "level": "dificil",
        "subject": "administrativo"
      },
      {
        "question": "O que é crime hediondo no Direito Penal?",
        "options": ["Crime leve", "Crimes graves como latrocínio", "Infrações penais", "Contravenções"],
        "correct": 1,
        "explanation": "Crimes hediondos são aqueles considerados mais graves, com penas severas, listados na Lei 8.072/90.",
        "level": "medio",
        "subject": "penal"
      },
      {
        "question": "Qual é a competência para julgar crimes federais?",
        "options": ["Justiça Estadual", "Justiça Federal", "Justiça do Trabalho", "Justiça Militar"],
        "correct": 1,
        "explanation": "Crimes contra a União, como tráfico interestadual, são julgados pela Justiça Federal.",
        "level": "medio",
        "subject": "penal"
      },
      {
        "question": "O que é lavagem de dinheiro?",
        "options": ["Crime financeiro", "Ocultação de origem ilícita", "Fraude bancária", "Corrupção"],
        "correct": 1,
        "explanation": "Lavagem é o processo de dissimular a origem criminosa de bens, previsto na Lei 9.613/98.",
        "level": "dificil",
        "subject": "penal"
      },
      {
        "question": "Qual é a alíquota máxima do IRPF?",
        "options": ["15%", "22,5%", "27,5%", "35%"],
        "correct": 2,
        "explanation": "A alíquota máxima é de 27,5% para rendas acima de certo valor, conforme tabela progressiva.",
        "level": "medio",
        "subject": "tributario"
      },
      {
        "question": "O que é isenção tributária?",
        "options": ["Redução de imposto", "Dispensa total do tributo", "Pagamento parcelado", "Multa reduzida"],
        "correct": 1,
        "explanation": "Isenção é a dispensa legal do pagamento do tributo em certas hipóteses.",
        "level": "facil",
        "subject": "tributario"
      },
      {
        "question": "Qual é o prazo para impugnação de auto de infração?",
        "options": ["10 dias", "30 dias", "60 dias", "90 dias"],
        "correct": 1,
        "explanation": "O prazo é de 30 dias para impugnar auto de infração tributária.",
        "level": "medio",
        "subject": "tributario"
      },
      {
        "question": "O que é poder de polícia?",
        "options": ["Legislativo", "Atividade de limitação de direitos", "Judicial", "Executivo geral"],
        "correct": 1,
        "explanation": "Poder de polícia é a faculdade da Administração de limitar direitos individuais em prol do interesse público.",
        "level": "medio",
        "subject": "administrativo"
      },
      {
        "question": "Qual é a responsabilidade do Estado por atos ilícitos?",
        "options": ["Objetiva", "Subjetiva", "Nenhuma", "Limitada"],
        "correct": 0,
        "explanation": "A responsabilidade civil do Estado é objetiva, conforme art. 37, §6º da CF.",
        "level": "dificil",
        "subject": "administrativo"
      },
      {
        "question": "O que é sindicância administrativa?",
        "options": ["Processo judicial", "Investigação preliminar", "Punição disciplinar", "Recurso administrativo"],
        "correct": 1,
        "explanation": "Sindicância é procedimento administrativo para apurar irregularidades, sem caráter punitivo imediato.",
        "level": "medio",
        "subject": "administrativo"
      },
      {
        "question": "Qual é a pena para tráfico de drogas?",
        "options": ["1 a 3 anos", "5 a 15 anos", "20 a 30 anos", "Indeterminada"],
        "correct": 1,
        "explanation": "Tráfico é crime hediondo com pena de 5 a 15 anos, conforme Lei 11.343/06.",
        "level": "dificil",
        "subject": "penal"
      },
      {
        "question": "O que é competência tributária?",
        "options": ["Capacidade de arrecadação", "Atribuição para instituir tributos", "Administração fiscal", "Cobrança judicial"],
        "correct": 1,
        "explanation": "Competência tributária é a atribuição constitucional para criar tributos.",
        "level": "dificil",
        "subject": "tributario"
      },
      {
        "question": "Qual é o princípio da impessoalidade na Administração?",
        "options": ["Tratamento igualitário", "Ações pessoais", "Discriminação permitida", "Favorecimento"],
        "correct": 0,
        "explanation": "Impessoalidade exige tratamento igual para situações iguais, sem favorecimentos pessoais.",
        "level": "facil",
        "subject": "administrativo"
      }
let questions = [
  {
    "question": "O que é considerado crime contra a vida no Direito Penal brasileiro?",
    "options": ["Furto", "Homicídio", "Estelionato", "Lesão corporal"],
    "correct": 1,
    "explanation": "Homicídio é um crime contra a vida, previsto no art. 121 do CP. As outras opções são crimes contra o patrimônio ou integridade física, mas não contra a vida.",
    "level": "facil",
    "subject": "penal"
  },
  {
    "question": "Qual é a pena mínima para o crime de furto simples?",
    "options": ["1 ano", "2 anos", "3 anos", "4 anos"],
    "correct": 0,
    "explanation": "A pena para furto simples é de 1 a 4 anos de reclusão, conforme art. 155 do CP.",
    "level": "facil",
    "subject": "penal"
  },
  {
    "question": "O que significa 'dolo' no Direito Penal?",
    "options": ["Culpa leve", "Intenção de cometer o crime", "Erro de fato", "Coação"],
    "correct": 1,
    "explanation": "Dolo é a vontade consciente de praticar o fato criminoso, elemento subjetivo do crime.",
    "level": "medio",
    "subject": "penal"
  },
  {
    "question": "Qual é a diferença entre crime doloso e culposo?",
    "options": ["Duração da pena", "Intenção vs negligência", "Local do crime", "Número de vítimas"],
    "correct": 1,
    "explanation": "Crime doloso envolve intenção, enquanto culposo é por negligência ou imprudência.",
    "level": "medio",
    "subject": "penal"
  },
  {
    "question": "O que é prescrição penal?",
    "options": ["Perdão judicial", "Extinção da punibilidade pelo tempo", "Redução de pena", "Indulto"],
    "correct": 1,
    "explanation": "Prescrição é a extinção da punibilidade pelo decurso do tempo sem condenação.",
    "level": "dificil",
    "subject": "penal"
  },
  {
    "question": "Qual artigo do Código Penal trata do estupro?",
    "options": ["Art. 121", "Art. 155", "Art. 213", "Art. 240"],
    "correct": 2,
    "explanation": "Estupro é previsto no art. 213 do CP, crime contra a liberdade sexual.",
    "level": "dificil",
    "subject": "penal"
  },
  {
    "question": "O que é imposto de renda no Direito Tributário?",
    "options": ["Imposto sobre vendas", "Tributo sobre renda e proventos", "Taxa de serviço", "Contribuição social"],
    "correct": 1,
    "explanation": "IRPF é imposto sobre a renda das pessoas físicas, conforme CTN e legislação específica.",
    "level": "facil",
    "subject": "tributario"
  },
  {
    "question": "Qual é a base de cálculo do ICMS?",
    "options": ["Renda", "Circulação de mercadorias", "Propriedade", "Serviços"],
    "correct": 1,
    "explanation": "ICMS incide sobre operações relativas à circulação de mercadorias.",
    "level": "facil",
    "subject": "tributario"
  },
  {
    "question": "O que é princípio da anterioridade tributária?",
    "options": ["Imposto só para o futuro", "Tributo não pode retroagir", "Isenção para empresas", "Redução de alíquota"],
    "correct": 1,
    "explanation": "Impede que lei tributária nova alcance fatos passados, garantindo segurança jurídica.",
    "level": "medio",
    "subject": "tributario"
  },
  {
    "question": "Qual é a diferença entre taxa e imposto?",
    "options": ["Valor", "Finalidade", "Incidência", "Todas as anteriores"],
    "correct": 1,
    "explanation": "Imposto é para custear o Estado em geral, taxa para serviço específico.",
    "level": "medio",
    "subject": "tributario"
  },
  {
    "question": "O que é planejamento tributário agressivo?",
    "options": ["Evasão fiscal", "Otimização legal de impostos", "Sonegação", "Isenção"],
    "correct": 1,
    "explanation": "É o uso de estratégias legais para minimizar carga tributária, diferente da elisão (evasão).",
    "level": "dificil",
    "subject": "tributario"
  },
  {
    "question": "Qual é o prazo para restituição de imposto de renda?",
    "options": ["30 dias", "5 anos", "10 anos", "Indeterminado"],
    "correct": 1,
    "explanation": "O prazo para pleitear restituição é de 5 anos, conforme art. 168 do CTN.",
    "level": "dificil",
    "subject": "tributario"
  },
  {
    "question": "O que é ato administrativo no Direito Administrativo?",
    "options": ["Contrato privado", "Decisão unilateral do Estado", "Lei ordinária", "Sentença judicial"],
    "correct": 1,
    "explanation": "Ato administrativo é manifestação unilateral da Administração Pública para produzir efeitos jurídicos.",
    "level": "facil",
    "subject": "administrativo"
  },
  {
    "question": "Qual é o princípio da legalidade na Administração Pública?",
    "options": ["Arbitrariedade permitida", "Administração só age conforme lei", "Igualdade absoluta", "Eficiência acima da lei"],
    "correct": 1,
    "explanation": "A Administração deve respeitar estritamente a lei em suas ações.",
    "level": "facil",
    "subject": "administrativo"
  },
  {
    "question": "O que é controle judicial dos atos administrativos?",
    "options": ["Revisão interna", "Anulação pelo Judiciário", "Aprovação prévia", "Delegação"],
    "correct": 1,
    "explanation": "O Poder Judiciário pode anular atos administrativos ilegais ou inválidos.",
    "level": "medio",
    "subject": "administrativo"
  },
  {
    "question": "Qual é a diferença entre concessão e permissão de serviço público?",
    "options": ["Duração", "Remuneração", "Ambas", "Nenhuma"],
    "correct": 2,
    "explanation": "Concessão é onerosa e por prazo determinado; permissão é gratuita e precária.",
    "level": "medio",
    "subject": "administrativo"
  },
  {
    "question": "O que é improbidade administrativa?",
    "options": ["Erro burocrático", "Ato ímprobo do agente público", "Demora processual", "Falta de recursos"],
    "correct": 1,
    "explanation": "É violação aos princípios da administração, sujeita a sanções civis, conforme Lei 8.429/92.",
    "level": "dificil",
    "subject": "administrativo"
  },
  {
    "question": "Qual é o regime jurídico dos servidores públicos?",
    "options": ["CLT", "Estatutário", "Ambos", "Nenhum"],
    "correct": 1,
    "explanation": "Servidores públicos regem-se por estatuto, diferente dos empregados celetistas.",
    "level": "dificil",
    "subject": "administrativo"
  },
  {
    "question": "O que é crime hediondo no Direito Penal?",
    "options": ["Crime leve", "Crimes graves como latrocínio", "Infrações penais", "Contravenções"],
    "correct": 1,
    "explanation": "Crimes hediondos são aqueles considerados mais graves, com penas severas, listados na Lei 8.072/90.",
    "level": "medio",
    "subject": "penal"
  },
  {
    "question": "Qual é a competência para julgar crimes federais?",
    "options": ["Justiça Estadual", "Justiça Federal", "Justiça do Trabalho", "Justiça Militar"],
    "correct": 1,
    "explanation": "Crimes contra a União, como tráfico interestadual, são julgados pela Justiça Federal.",
    "level": "medio",
    "subject": "penal"
  },
  {
    "question": "O que é lavagem de dinheiro?",
    "options": ["Crime financeiro", "Ocultação de origem ilícita", "Fraude bancária", "Corrupção"],
    "correct": 1,
    "explanation": "Lavagem é o processo de dissimular a origem criminosa de bens, previsto na Lei 9.613/98.",
    "level": "dificil",
    "subject": "penal"
  },
  {
    "question": "Qual é a alíquota máxima do IRPF?",
    "options": ["15%", "22,5%", "27,5%", "35%"],
    "correct": 2,
    "explanation": "A alíquota máxima é de 27,5% para rendas acima de certo valor, conforme tabela progressiva.",
    "level": "medio",
    "subject": "tributario"
  },
  {
    "question": "O que é isenção tributária?",
    "options": ["Redução de imposto", "Dispensa total do tributo", "Pagamento parcelado", "Multa reduzida"],
    "correct": 1,
    "explanation": "Isenção é a dispensa legal do pagamento do tributo em certas hipóteses.",
    "level": "facil",
    "subject": "tributario"
  },
  {
    "question": "Qual é o prazo para impugnação de auto de infração?",
    "options": ["10 dias", "30 dias", "60 dias", "90 dias"],
    "correct": 1,
    "explanation": "O prazo é de 30 dias para impugnar auto de infração tributária.",
    "level": "medio",
    "subject": "tributario"
  },
  {
    "question": "O que é poder de polícia?",
    "options": ["Legislativo", "Atividade de limitação de direitos", "Judicial", "Executivo geral"],
    "correct": 1,
    "explanation": "Poder de polícia é a faculdade da Administração de limitar direitos individuais em prol do interesse público.",
    "level": "medio",
    "subject": "administrativo"
  },
  {
    "question": "Qual é a responsabilidade do Estado por atos ilícitos?",
    "options": ["Objetiva", "Subjetiva", "Nenhuma", "Limitada"],
    "correct": 0,
    "explanation": "A responsabilidade civil do Estado é objetiva, conforme art. 37, §6º da CF.",
    "level": "dificil",
    "subject": "administrativo"
  },
  {
    "question": "O que é sindicância administrativa?",
    "options": ["Processo judicial", "Investigação preliminar", "Punição disciplinar", "Recurso administrativo"],
    "correct": 1,
    "explanation": "Sindicância é procedimento administrativo para apurar irregularidades, sem caráter punitivo imediato.",
    "level": "medio",
    "subject": "administrativo"
  },
  {
    "question": "Qual é a pena para tráfico de drogas?",
    "options": ["1 a 3 anos", "5 a 15 anos", "20 a 30 anos", "Indeterminada"],
    "correct": 1,
    "explanation": "Tráfico é crime hediondo com pena de 5 a 15 anos, conforme Lei 11.343/06.",
    "level": "dificil",
    "subject": "penal"
  },
  {
    "question": "O que é competência tributária?",
    "options": ["Capacidade de arrecadação", "Atribuição para instituir tributos", "Administração fiscal", "Cobrança judicial"],
    "correct": 1,
    "explanation": "Competência tributária é a atribuição constitucional para criar tributos.",
    "level": "dificil",
    "subject": "tributario"
  },
  {
    "question": "Qual é o princípio da impessoalidade na Administração?",
    "options": ["Tratamento igualitário", "Ações pessoais", "Discriminação permitida", "Favorecimento"],
    "correct": 0,
    "explanation": "Impessoalidade exige tratamento igual para situações iguais, sem favorecimentos pessoais.",
    "level": "facil",
    "subject": "administrativo"
  }
];

function startQuiz() {
  const level = document.getElementById('level-select').value;
  currentQuestions = questions.filter(q => q.level === level);
  // Embaralhar
  currentQuestions = currentQuestions.sort(() => Math.random() - 0.5);
  // Pegar até 10, mas como poucos, todas
  currentQuestions = currentQuestions.slice(0, 10);
  currentIndex = 0;
  score = 0;
  showQuestion();
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('quiz-screen').classList.remove('hidden');
}

function showQuestion() {
  if (currentIndex >= currentQuestions.length) {
    showResult();
    return;
  }
  const q = currentQuestions[currentIndex];
  document.getElementById('question').textContent = q.question;
  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(idx);
    optionsDiv.appendChild(btn);
  });
  document.getElementById('feedback').classList.add('hidden');
  document.getElementById('next-btn').classList.add('hidden');
}

function checkAnswer(selected) {
  const q = currentQuestions[currentIndex];
  const feedback = document.getElementById('feedback');
  if (selected === q.correct) {
    feedback.textContent = 'Correto!';
    feedback.className = 'correct';
    score++;
  } else {
    feedback.textContent = `Errado! ${q.explanation}`;
    feedback.className = 'incorrect';
  }
  feedback.classList.remove('hidden');
  document.getElementById('next-btn').classList.remove('hidden');
  // Desabilitar botões
  document.querySelectorAll('#options button').forEach(btn => btn.disabled = true);
}

function nextQuestion() {
  currentIndex++;
  showQuestion();
}

function showResult() {
  document.getElementById('quiz-screen').classList.add('hidden');
  document.getElementById('result-screen').classList.remove('hidden');
  document.getElementById('score').textContent = `Você acertou ${score} de ${currentQuestions.length} perguntas.`;
}

function restart() {
  document.getElementById('result-screen').classList.add('hidden');
  document.getElementById('start-screen').classList.remove('hidden');
}

document.getElementById('start-btn').onclick = startQuiz;
document.getElementById('next-btn').onclick = nextQuestion;

function startQuiz() {
    const level = document.getElementById('level-select').value;
    currentQuestions = questions.filter(q => q.level === level);
    // Embaralhar
    currentQuestions = currentQuestions.sort(() => Math.random() - 0.5);
    // Pegar até 10, mas como poucos, todas
    currentQuestions = currentQuestions.slice(0, 10);
    currentIndex = 0;
    score = 0;
    showQuestion();
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
}

function showQuestion() {
    if (currentIndex >= currentQuestions.length) {
        showResult();
        return;
    }
    const q = currentQuestions[currentIndex];
    document.getElementById('question').textContent = q.question;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(idx);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
}

function checkAnswer(selected) {
    const q = currentQuestions[currentIndex];
    const feedback = document.getElementById('feedback');
    if (selected === q.correct) {
        feedback.textContent = 'Correto!';
        feedback.className = 'correct';
        score++;
    } else {
        feedback.textContent = `Errado! ${q.explanation}`;
        feedback.className = 'incorrect';
    }
    feedback.classList.remove('hidden');
    document.getElementById('next-btn').classList.remove('hidden');
    // Desabilitar botões
    document.querySelectorAll('#options button').forEach(btn => btn.disabled = true);
}

function nextQuestion() {
    currentIndex++;
    showQuestion();
}

function showResult() {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    document.getElementById('score').textContent = `Você acertou ${score} de ${currentQuestions.length} perguntas.`;
}

function restart() {
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
}

document.getElementById('start-btn').onclick = startQuiz;
document.getElementById('next-btn').onclick = nextQuestion;
document.getElementById('restart-btn').onclick = restart;

loadQuestions();
