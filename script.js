/* ============================================================
   OVA: Enfoques para el estudio de la TGS
   Dylan Jaimes Ortega — Universidad Simón Bolívar
   script.js — Lógica interactiva completa
   ============================================================ */

/* ── 1. PROGRESS BAR & SCROLL ── */
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct   = (window.scrollY / total) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';

  const backTop = document.getElementById('back-top');
  if (window.scrollY > 400) backTop.classList.add('visible');
  else backTop.classList.remove('visible');

  updateActiveNav();
});

/* ── 2. NAVIGATION ── */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  let current    = '';

  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });

  links.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}

document.getElementById('nav-toggle').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(l =>
  l.addEventListener('click', () =>
    document.getElementById('nav-links').classList.remove('open')));

/* ── 3. TOAST ── */
function showToast(msg, duration = 2800) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

/* ── 4. MARCO CONCEPTUAL — TABS ── */
document.querySelectorAll('#enfoques-tabs .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#enfoques-tabs .tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.enfoque-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

/* ── 5. COMPARADOR INTERACTIVO ── */
const comparadorData = {
  reduccionista: {
    icon: '🔬', nombre: 'Reduccionista',
    rows: [
      ['Foco principal', 'Partes individuales del sistema'],
      ['Método', 'Descomposición y análisis aislado'],
      ['Visión causal', 'Lineal: causa → efecto directo'],
      ['Fortaleza', 'Precisión en diagnósticos técnicos puntuales'],
      ['Debilidad', 'Ignora relaciones e interacciones'],
      ['Aplicación ideal', 'Ingeniería, control de calidad, medicina diagnóstica'],
      ['Autor referente', 'René Descartes (Discurso del Método, 1637)'],
    ]
  },
  sistemico: {
    icon: '🌐', nombre: 'Sistémico',
    rows: [
      ['Foco principal', 'El todo integrado y sus relaciones'],
      ['Método', 'Mapeo de relaciones, diagramas causales'],
      ['Visión causal', 'Circular: bucles de retroalimentación'],
      ['Fortaleza', 'Comprende comportamientos emergentes complejos'],
      ['Debilidad', 'Requiere mayor esfuerzo de modelado'],
      ['Aplicación ideal', 'Gestión organizacional, planificación estratégica'],
      ['Autor referente', 'Ludwig von Bertalanffy (TGS, 1968) · Peter Senge (1990)'],
    ]
  },
  interdisciplinario: {
    icon: '🔗', nombre: 'Interdisciplinario',
    rows: [
      ['Foco principal', 'Integración de saberes de múltiples campos'],
      ['Método', 'Equipos multidisciplinares y síntesis conceptual'],
      ['Visión causal', 'Multicausal y multiescalar'],
      ['Fortaleza', 'Soluciones integrales para problemas complejos'],
      ['Debilidad', 'Coordinación difícil; riesgo de superficialidad'],
      ['Aplicación ideal', 'Políticas públicas, salud pública, cambio climático'],
      ['Autor referente', 'Edgar Morin (1990) · C. West Churchman'],
    ]
  },
  cibernetico: {
    icon: '⚙️', nombre: 'Cibernético',
    rows: [
      ['Foco principal', 'Control, comunicación y retroalimentación'],
      ['Método', 'Modelado de sensores, comparadores y actuadores'],
      ['Visión causal', 'Regulación por retroalimentación negativa o positiva'],
      ['Fortaleza', 'Diseño preciso de mecanismos de control automático'],
      ['Debilidad', 'Reduce la creatividad humana a mecanismos de control'],
      ['Aplicación ideal', 'Automatización, IA, gestión de información, robótica'],
      ['Autor referente', 'Norbert Wiener (Cibernética, 1948)'],
    ]
  },
  complejidad: {
    icon: '🌀', nombre: 'Complejidad',
    rows: [
      ['Foco principal', 'Emergencia, no linealidad y autoorganización'],
      ['Método', 'Simulación, teoría del caos, modelos adaptativos'],
      ['Visión causal', 'No lineal: pequeños cambios → grandes efectos'],
      ['Fortaleza', 'Modela sistemas vivos, sociales y económicos reales'],
      ['Debilidad', 'Difícil de formalizar; puede generar parálisis analítica'],
      ['Aplicación ideal', 'Pandemias, mercados financieros, ecosistemas'],
      ['Autor referente', 'Edgar Morin (Pensamiento Complejo, 1990)'],
    ]
  }
};

document.querySelectorAll('.comp-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.comp-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    renderComparador(btn.dataset.comp);
  });
});

function renderComparador(key) {
  const d   = comparadorData[key];
  const box = document.getElementById('comp-display');

  let rows = d.rows.map(([dim, val]) =>
    `<tr>
       <td style="font-weight:600;color:var(--light);width:38%">${dim}</td>
       <td style="color:var(--gray)">${val}</td>
     </tr>`).join('');

  box.innerHTML = `
    <div class="comp-result active" style="animation:fadeIn .4s ease">
      <h3>${d.icon} Enfoque ${d.nombre}</h3>
      <table class="comp-table">
        <thead><tr><th>Dimensión</th><th>Descripción</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

/* ── 6. EJEMPLOS — TABS ── */
document.querySelectorAll('#example-tabs .ex-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#example-tabs .ex-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.example-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('ex-' + btn.dataset.ex).classList.add('active');
  });
});

/* ── 7. EJERCICIOS CON RETROALIMENTACIÓN ── */
const exerciseAnswers = {
  1: { correct: 'a', explanation: '✅ ¡Correcto! El ingeniero analiza cada módulo de forma <strong>individual y aislada</strong>, sin considerar cómo interactúan entre sí. Esa es la esencia del enfoque <strong>reduccionista</strong>: descomponer el sistema en sus partes para estudiarlas por separado.' },
  2: { correct: 'b', explanation: '✅ ¡Correcto! El sistema de monitoreo usa <strong>sensores → comparador (umbrales) → actuador (alerta)</strong> con retroalimentación continua para regular el estado de los pacientes. Esa arquitectura de control es característica del enfoque <strong>cibernético</strong>.' },
  3: { correct: 'c', explanation: '✅ ¡Correcto! El gobierno convoca a expertos de <strong>múltiples disciplinas</strong> (criminología, sociología, urbanismo, psicología, economía) para abordar el problema desde distintos saberes. Eso define exactamente el enfoque <strong>interdisciplinario</strong>.' }
};

const wrongMessages = {
  1: '❌ No es esa la respuesta. Piensa: ¿el ingeniero analiza el sistema completo o cada parte por separado? El análisis aislado de módulos es la clave del enfoque <strong>reduccionista</strong>.',
  2: '❌ Revisa el concepto de cibernética. El sistema usa <strong>sensores, umbrales y alertas</strong> (retroalimentación reguladora). Eso no es ni complejidad ni interdisciplinariedad, sino el enfoque <strong>cibernético</strong>.',
  3: '❌ La participación de expertos de <strong>diferentes disciplinas</strong> simultáneamente es el sello del enfoque <strong>interdisciplinario</strong>, no del sistémico (que analiza el todo) ni del cibernético (que diseña controles).'
};

document.querySelectorAll('.opt-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const exNum  = parseInt(this.dataset.ex);
    const val    = this.dataset.val;
    const answer = exerciseAnswers[exNum];
    const fbBox  = document.getElementById('fb-' + exNum);
    const allBtns = document.querySelectorAll(`.opt-btn[data-ex="${exNum}"]`);

    allBtns.forEach(b => b.disabled = true);

    if (val === answer.correct) {
      this.classList.add('correct');
      fbBox.innerHTML = answer.explanation;
      fbBox.className = 'feedback-box success';
      fbBox.style.display = 'block';
      showToast('¡Respuesta correcta! 🎯');
    } else {
      this.classList.add('wrong');
      allBtns.forEach(b => { if (b.dataset.val === answer.correct) b.classList.add('correct'); });
      fbBox.innerHTML = wrongMessages[exNum];
      fbBox.className = 'feedback-box error';
      fbBox.style.display = 'block';
      document.getElementById('retry-' + exNum).style.display = 'inline-block';
    }
  });
});

function resetExercise(num) {
  document.querySelectorAll(`.opt-btn[data-ex="${num}"]`).forEach(b => {
    b.disabled = false;
    b.classList.remove('correct', 'wrong');
  });
  const fb = document.getElementById('fb-' + num);
  fb.style.display = 'none';
  fb.className = 'feedback-box';
  document.getElementById('retry-' + num).style.display = 'none';
}

/* ── 8. JUEGO 1: RELACIONA ── */
const matchMap = { 1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E' };
// 1→A(Cibernético), 2→B(Complejidad), 3→C(Reduccionista), 4→D(Interdisciplinario), 5→E(Sistémico)

let matchSelected = null;
let matchScore    = 0;

document.querySelectorAll('.concept-item').forEach(item => {
  item.addEventListener('click', function () {
    if (this.classList.contains('correct') || this.classList.contains('wrong')) return;
    document.querySelectorAll('.concept-item').forEach(i => { if (!i.classList.contains('correct')) i.classList.remove('selected'); });
    this.classList.toggle('selected');
    matchSelected = this.classList.contains('selected') ? this : null;
  });
});

document.querySelectorAll('.enfoque-item').forEach(item => {
  item.addEventListener('click', function () {
    if (!matchSelected) { showToast('Primero selecciona un concepto de la izquierda'); return; }
    if (this.classList.contains('correct') || this.classList.contains('disabled')) return;

    const conceptId = parseInt(matchSelected.dataset.id);
    const enfoqueId = this.dataset.id;
    const correct   = matchMap[conceptId] === enfoqueId;

    if (correct) {
      matchSelected.classList.remove('selected');
      matchSelected.classList.add('correct');
      this.classList.add('correct');
      matchScore++;
      document.getElementById('match-score').textContent = matchScore + ' / 5';
      showToast('¡Correcto! ✅');
      if (matchScore === 5) setTimeout(() => showToast('🏆 ¡Completaste el juego! Puntaje perfecto.', 3500), 500);
    } else {
      matchSelected.classList.remove('selected');
      matchSelected.classList.add('wrong');
      this.classList.add('wrong');
      showToast('❌ No coincide. Sigue intentando.');
      setTimeout(() => {
        matchSelected.classList.remove('wrong');
        this.classList.remove('wrong');
        matchSelected = null;
      }, 900);
    }
    matchSelected = null;
  });
});

function resetMatchGame() {
  matchSelected = null;
  matchScore    = 0;
  document.querySelectorAll('.match-item').forEach(i => i.classList.remove('selected','correct','wrong','disabled'));
  document.getElementById('match-score').textContent = '0 / 5';
}

/* ── 9. JUEGO 2: CLASIFICA ── */
const classifyCases = [
  { text: 'Un médico estudia el corazón en forma aislada sin considerar su relación con el sistema circulatorio ni el sistema nervioso.', correct: 'Reduccionista', explanation: 'Estudiar un órgano de forma aislada es la esencia del enfoque reduccionista.' },
  { text: 'Una app de climatización aprende de las preferencias de temperatura del usuario y ajusta automáticamente la temperatura de la habitación según el horario y la ocupación.', correct: 'Cibernético', explanation: 'El aprendizaje adaptativo con retroalimentación automática es cibernético.' },
  { text: 'Un equipo formado por biólogos, economistas y sociólogos estudia el impacto de la minería en una comunidad indígena.', correct: 'Interdisciplinario', explanation: 'La combinación de múltiples disciplinas para analizar un problema complejo es el enfoque interdisciplinario.' },
  { text: 'Analistas financieros observan que una pequeña noticia falsa en Twitter desencadenó una caída masiva e inesperada del mercado de valores.', correct: 'Complejidad', explanation: 'El efecto desproporcional de un pequeño evento es característico de los sistemas complejos (efecto mariposa).' },
  { text: 'Una empresa mapea cómo la alta rotación de personal genera pérdida de conocimiento, lo que reduce la calidad del servicio, lo que genera más quejas, lo que aumenta el estrés y así más rotación.', correct: 'Sistémico', explanation: 'Identificar un bucle de retroalimentación que se autoalimenta es el corazón del pensamiento sistémico.' },
];

let classifyScore = 0;

function buildClassifyGame() {
  const container = document.getElementById('classify-game');
  container.innerHTML = '';
  classifyScore = 0;
  document.getElementById('classify-score').textContent = '0 / 5';

  classifyCases.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'classify-case';
    div.innerHTML = `
      <div class="case-text">${c.text}</div>
      <div class="classify-options" id="co-${i}">
        ${['Reduccionista','Sistémico','Interdisciplinario','Cibernético','Complejidad']
          .map(op => `<button class="classify-btn" data-case="${i}" data-val="${op}">${op}</button>`)
          .join('')}
      </div>
      <div class="classify-feedback" id="cf-${i}"></div>`;
    container.appendChild(div);
  });

  document.querySelectorAll('.classify-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const caseIdx  = parseInt(this.dataset.case);
      const val      = this.dataset.val;
      const caseData = classifyCases[caseIdx];
      const fb       = document.getElementById('cf-' + caseIdx);
      const btns     = document.querySelectorAll(`.classify-btn[data-case="${caseIdx}"]`);

      btns.forEach(b => b.disabled = true);

      if (val === caseData.correct) {
        this.classList.add('correct');
        fb.innerHTML = `✅ ¡Correcto! ${caseData.explanation}`;
        fb.className = 'classify-feedback success';
        fb.style.display = 'block';
        classifyScore++;
        document.getElementById('classify-score').textContent = classifyScore + ' / 5';
        if (classifyScore === 5) setTimeout(() => showToast('🏆 ¡Perfecto en Clasifica el Caso!', 3500), 400);
      } else {
        this.classList.add('wrong');
        btns.forEach(b => { if (b.dataset.val === caseData.correct) b.classList.add('correct'); });
        fb.innerHTML = `❌ Incorrecto. La respuesta era <strong>${caseData.correct}</strong>. ${caseData.explanation}`;
        fb.className = 'classify-feedback error';
        fb.style.display = 'block';
      }
    });
  });
}

function resetClassifyGame() { buildClassifyGame(); }
buildClassifyGame();

/* ── 10. JUEGO 3: CONSTRUYE EL SISTEMA ── */
const buildScenarios = [
  {
    title: 'Sistema de control de temperatura en una fábrica',
    description: 'Una planta industrial necesita mantener la temperatura del horno entre 600°C y 650°C. Sensores detectan la temperatura real, un controlador la compara con el objetivo y activa ventiladores o quemadores según sea necesario.',
    slots: {
      entrada:         'Temperatura objetivo (600–650°C)',
      proceso:         'Controlador compara temperatura real vs. objetivo',
      salida:          'Activación de ventiladores o quemadores',
      retroalimentacion: 'Sensor reporta temperatura actual al controlador'
    },
    options: [
      'Temperatura objetivo (600–650°C)',
      'Controlador compara temperatura real vs. objetivo',
      'Activación de ventiladores o quemadores',
      'Sensor reporta temperatura actual al controlador',
      'El horno enciende por primera vez',
      'El operario revisa manualmente',
    ]
  }
];

let buildScenarioIndex = 0;
let buildFilledSlots   = {};
let buildPendingSlot   = null;

function buildBuildGame() {
  const sc        = buildScenarios[buildScenarioIndex];
  const container = document.getElementById('build-game');
  buildFilledSlots = {};
  buildPendingSlot  = null;

  const slotLabels = { entrada: '📥 Entrada', proceso: '⚙️ Proceso', salida: '📤 Salida', retroalimentacion: '🔄 Retroalimentación' };

  let slotsHtml = Object.keys(sc.slots).map(key =>
    `<div class="build-slot" id="bs-${key}">
       <h5>${slotLabels[key]}</h5>
       <div class="slot-value" id="bsv-${key}">—</div>
     </div>`).join('');

  let optsHtml = sc.options.map((op, i) =>
    `<div class="build-option" data-idx="${i}" data-val="${op}">${op}</div>`).join('');

  container.innerHTML = `
    <div class="build-scenario">
      <strong>${sc.title}</strong>
      ${sc.description}
    </div>
    <p style="font-size:.85rem;color:var(--gray);margin-bottom:1rem;">
      Paso 1: haz clic en una opción abajo. Paso 2: haz clic en el slot donde corresponde.
    </p>
    <div class="build-slots">${slotsHtml}</div>
    <h5 style="font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--accent);margin-bottom:.75rem;">Opciones disponibles:</h5>
    <div class="build-options" id="build-opts">${optsHtml}</div>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.5rem;">
      <button class="btn-primary" onclick="checkBuildGame()">✓ Verificar</button>
      <button class="btn-secondary" onclick="buildBuildGame()">↺ Reiniciar</button>
    </div>
    <div id="build-feedback" style="margin-top:1rem;display:none;"></div>`;

  document.querySelectorAll('.build-option').forEach(opt => {
    opt.addEventListener('click', function () {
      if (this.classList.contains('used')) return;
      document.querySelectorAll('.build-option').forEach(o => o.classList.remove('selected'));
      this.classList.toggle('selected');
      buildPendingSlot = this.classList.contains('selected') ? this.dataset.val : null;
    });
  });

  document.querySelectorAll('.build-slot').forEach(slot => {
    slot.addEventListener('click', function () {
      if (!buildPendingSlot) { showToast('Primero selecciona una opción de abajo'); return; }
      const key = this.id.replace('bs-', '');
      buildFilledSlots[key] = buildPendingSlot;
      document.getElementById('bsv-' + key).textContent = buildPendingSlot;
      this.classList.add('filled');

      const selOpt = document.querySelector(`.build-option.selected`);
      if (selOpt) selOpt.classList.add('used');
      document.querySelectorAll('.build-option').forEach(o => o.classList.remove('selected'));
      buildPendingSlot = null;
    });
  });
}

function checkBuildGame() {
  const sc = buildScenarios[buildScenarioIndex];
  let ok = 0;
  let total = Object.keys(sc.slots).length;

  Object.keys(sc.slots).forEach(key => {
    const slotEl = document.getElementById('bs-' + key);
    if (buildFilledSlots[key] === sc.slots[key]) {
      ok++;
      slotEl.style.borderColor = 'var(--success)';
    } else {
      slotEl.style.borderColor = 'var(--error)';
    }
  });

  const fb = document.getElementById('build-feedback');
  fb.style.display = 'block';
  if (ok === total) {
    fb.innerHTML = `<div style="padding:1rem;background:rgba(39,174,96,.12);border:1px solid rgba(39,174,96,.3);border-radius:var(--radius-sm);color:#6ee7b7;">
      🏆 ¡Perfecto! Identificaste correctamente todos los componentes del sistema. La retroalimentación es el mecanismo que cierra el ciclo y permite al sistema autorregularse.
    </div>`;
    showToast('🏆 ¡Sistema construido correctamente!', 3000);
  } else {
    fb.innerHTML = `<div style="padding:1rem;background:rgba(231,76,60,.1);border:1px solid rgba(231,76,60,.3);border-radius:var(--radius-sm);color:#fca5a5;">
      ❌ ${ok} de ${total} correctos. Los slots marcados en rojo no son correctos. Revisa qué es una entrada (lo que entra al sistema) vs. retroalimentación (información sobre las salidas que vuelve al inicio).
    </div>`;
  }
}

buildBuildGame();

/* ── 11. JUEGO DE NAVEGACIÓN ── */
document.querySelectorAll('.game-nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.game-nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('game-' + btn.dataset.game).classList.add('active');
  });
});

/* ── 12. QUIZ FINAL ── */
const quizQuestions = [
  {
    q: '¿Qué enfoque propone que el todo es más que la suma de sus partes y enfatiza las relaciones e interacciones entre los elementos del sistema?',
    opts: ['Reduccionista', 'Sistémico', 'Cibernético', 'Interdisciplinario'],
    correct: 1,
    exp: 'El enfoque <strong>sistémico</strong> sostiene que las propiedades del sistema emergen de las relaciones entre sus partes, no de las partes en sí mismas. Es el principio de totalidad de la TGS.'
  },
  {
    q: 'Norbert Wiener es el fundador de la cibernética. ¿Cuál es el mecanismo central que distingue el enfoque cibernético?',
    opts: ['La emergencia', 'La retroalimentación (feedback)', 'La especialización disciplinar', 'La descomposición en partes'],
    correct: 1,
    exp: 'La <strong>retroalimentación</strong> es el núcleo de la cibernética: información sobre las salidas del sistema que regresa al sistema para ajustar su comportamiento y mantener un estado deseado.'
  },
  {
    q: '¿Cuál de los siguientes es un ejemplo del enfoque REDUCCIONISTA aplicado a una organización?',
    opts: [
      'Analizar cómo la rotación de personal genera un ciclo de baja calidad y más rotación',
      'Revisar el desempeño de cada vendedor en forma individual y aislada',
      'Diseñar un sistema de alertas automáticas para detectar anomalías en ventas',
      'Convocar a psicólogos, economistas y sociólogos para estudiar la crisis de ventas'
    ],
    correct: 1,
    exp: 'Evaluar a cada vendedor <strong>en forma aislada</strong> sin considerar el contexto sistémico es el enfoque reduccionista: descomponer el sistema en partes y analizarlas individualmente.'
  },
  {
    q: 'El enfoque de la complejidad reconoce que pequeños cambios pueden generar grandes efectos imprevisibles. ¿Cómo se llama este fenómeno?',
    opts: ['Homeostasis', 'Efecto mariposa', 'Retroalimentación negativa', 'Isomorfismo'],
    correct: 1,
    exp: 'El <strong>efecto mariposa</strong> (Edward Lorenz) describe cómo sistemas no lineales pueden amplificar pequeñas perturbaciones hasta producir efectos masivos e impredecibles. Es propio del pensamiento de la complejidad.'
  },
  {
    q: '¿Cuál enfoque es más adecuado para analizar una pandemia, considerando su comportamiento no lineal, sus efectos emergentes y la imposibilidad de predecirla completamente?',
    opts: ['Reduccionista', 'Cibernético', 'Complejidad', 'Sistémico'],
    correct: 2,
    exp: 'El <strong>enfoque de la complejidad</strong> es el más adecuado para fenómenos no lineales, imprevisibles y con comportamientos emergentes como una pandemia, donde los modelos lineales fallan sistemáticamente.'
  },
  {
    q: 'La Teoría General de Sistemas fue desarrollada principalmente por:',
    opts: ['Norbert Wiener', 'Peter Senge', 'Ludwig von Bertalanffy', 'Edgar Morin'],
    correct: 2,
    exp: '<strong>Ludwig von Bertalanffy</strong> (1901-1972), biólogo austriaco, desarrolló la TGS en la década de 1940-1960 como un intento de encontrar principios isomórficos aplicables a todos los tipos de sistemas.'
  },
  {
    q: 'Un equipo de expertos en biología marina, oceanografía, economía pesquera y derecho ambiental trabaja conjuntamente para analizar el impacto de la pesca excesiva en el Mar Caribe. ¿Qué enfoque aplican?',
    opts: ['Sistémico', 'Cibernético', 'Reduccionista', 'Interdisciplinario'],
    correct: 3,
    exp: 'El <strong>enfoque interdisciplinario</strong> integra saberes de múltiples campos del conocimiento para analizar un problema que ninguna disciplina puede resolver sola.'
  },
  {
    q: '¿Cuál es la principal LIMITACIÓN del enfoque reduccionista?',
    opts: [
      'Es demasiado complejo de implementar en la práctica',
      'Ignora las interacciones entre componentes y las propiedades emergentes',
      'Requiere equipos multidisciplinares difíciles de coordinar',
      'No permite medir ni cuantificar resultados'
    ],
    correct: 1,
    exp: 'La principal limitación del reduccionismo es que <strong>ignora las interacciones</strong> entre partes. Al estudiar elementos aislados, pierde los fenómenos emergentes que surgen precisamente de las relaciones entre ellos.'
  },
  {
    q: 'En la TGS, ¿cómo se denomina la propiedad por la cual el comportamiento de un sistema no puede deducirse completamente del comportamiento de sus partes individuales?',
    opts: ['Homeostasis', 'Entropía', 'Emergencia', 'Retroalimentación'],
    correct: 2,
    exp: 'La <strong>emergencia</strong> es la propiedad por la cual un sistema presenta características o comportamientos que no estaban presentes en sus partes por separado. Es un concepto central en el pensamiento sistémico y de la complejidad.'
  },
  {
    q: 'Peter Senge, en "La Quinta Disciplina", propone el pensamiento sistémico como base para las organizaciones que aprenden. ¿A qué enfoque de la TGS corresponde principalmente su propuesta?',
    opts: ['Enfoque Reduccionista', 'Enfoque Sistémico', 'Enfoque Cibernético', 'Enfoque de Complejidad'],
    correct: 1,
    exp: 'Senge desarrolla el <strong>pensamiento sistémico</strong> como herramienta para mapear bucles de retroalimentación, identificar causas profundas y comprender el comportamiento dinámico de las organizaciones como sistemas complejos.'
  }
];

let quizCurrent = 0;
let quizScore   = 0;
let quizAnswered = false;

function renderQuizQuestion() {
  const q       = quizQuestions[quizCurrent];
  const area    = document.getElementById('quiz-area');
  const letters = ['A', 'B', 'C', 'D'];
  quizAnswered  = false;

  area.innerHTML = `
    <div class="quiz-question-card">
      <div class="quiz-question-num">Pregunta ${quizCurrent + 1} de ${quizQuestions.length}</div>
      <div class="quiz-question-text">${q.q}</div>
      <div class="quiz-options" id="quiz-opts">
        ${q.opts.map((op, i) => `
          <button class="quiz-opt" data-idx="${i}">
            <span class="opt-letter">${letters[i]}</span>
            ${op}
          </button>`).join('')}
      </div>
      <div id="quiz-explanation" style="display:none;margin-top:1rem;padding:.9rem 1.2rem;border-radius:var(--radius-sm);font-size:.88rem;"></div>
    </div>
    <button class="btn-primary quiz-next-btn" id="quiz-next" style="display:none;" onclick="nextQuestion()">
      ${quizCurrent < quizQuestions.length - 1 ? 'Siguiente pregunta →' : 'Ver resultado 🏆'}
    </button>`;

  document.getElementById('quiz-bar').style.width = ((quizCurrent / quizQuestions.length) * 100) + '%';
  document.getElementById('quiz-counter').textContent = `Pregunta ${quizCurrent + 1} de ${quizQuestions.length}`;

  document.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', function () {
      if (quizAnswered) return;
      quizAnswered = true;
      const idx  = parseInt(this.dataset.idx);
      const correct = quizQuestions[quizCurrent].correct;
      const allOpts = document.querySelectorAll('.quiz-opt');

      allOpts.forEach(b => b.disabled = true);
      allOpts[correct].classList.add('correct');

      const expBox = document.getElementById('quiz-explanation');
      if (idx === correct) {
        this.classList.add('correct');
        quizScore++;
        expBox.innerHTML = `✅ <strong>¡Correcto!</strong> ${quizQuestions[quizCurrent].exp}`;
        expBox.style.cssText = 'display:block;background:rgba(39,174,96,.12);border:1px solid rgba(39,174,96,.3);color:#6ee7b7;';
      } else {
        this.classList.add('wrong');
        expBox.innerHTML = `❌ <strong>Incorrecto.</strong> ${quizQuestions[quizCurrent].exp}`;
        expBox.style.cssText = 'display:block;background:rgba(231,76,60,.1);border:1px solid rgba(231,76,60,.3);color:#fca5a5;';
      }

      document.getElementById('quiz-next').style.display = 'inline-flex';
    });
  });
}

function nextQuestion() {
  quizCurrent++;
  if (quizCurrent < quizQuestions.length) {
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
}

function showQuizResult() {
  document.getElementById('quiz-area').style.display  = 'none';
  document.getElementById('quiz-counter').textContent = 'Completado';
  document.getElementById('quiz-bar').style.width     = '100%';

  const result = document.getElementById('quiz-result');
  result.style.display = 'block';
  document.getElementById('result-num').textContent = quizScore;

  let emoji, title, msg;
  if (quizScore <= 5) {
    emoji = '📖'; title = 'Sigue repasando';
    msg   = 'Obtuviste ' + quizScore + '/10. Te recomendamos repasar el Marco Conceptual y los Ejemplos Prácticos de esta OVA antes de intentarlo de nuevo.';
  } else if (quizScore <= 8) {
    emoji = '👍'; title = '¡Buen dominio del tema!';
    msg   = 'Obtuviste ' + quizScore + '/10. Tienes una buena comprensión de los enfoques. Repasa las preguntas que fallaste para alcanzar la excelencia.';
  } else {
    emoji = '🏆'; title = '¡Excelente comprensión!';
    msg   = 'Obtuviste ' + quizScore + '/10. Dominas los enfoques para el estudio de la TGS a un nivel excelente. ¡Felicitaciones!';
  }

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-msg').textContent   = msg;
  result.style.animation = 'fadeIn .5s ease';
}

function resetQuiz() {
  quizCurrent  = 0;
  quizScore    = 0;
  quizAnswered = false;
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-area').style.display   = 'block';
  renderQuizQuestion();
}

renderQuizQuestion();

/* ── 13. INIT ── */
updateActiveNav();
