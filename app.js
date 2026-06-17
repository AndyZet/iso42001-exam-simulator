(function () {
  const data = window.EXAM_SIMULATOR_DATA;
  const storageKey = 'iso42001ExamSimulatorProgress';

  const crosswalkCsvPath = 'data/EU-AI-Act-ISO-42001-Crosswalk-Master.csv';

  const state = {
    mode: 'study',
    selectedTopicIds: data.topics.filter((topic) => topic.studied).map((topic) => topic.id),
    questionCount: 15,
    includeScenarios: true,
    adaptiveFocus: false,
    showEuAiAct: loadEuAiActPref(),
    currentIndex: 0,
    sessionQuestions: [],
    answers: {},
    submitted: false,
    examStartedAt: null,
    examEndsAt: null,
    timerId: null,
    crosswalkByClause: null,
    progress: loadProgress()
  };

  const elements = {
    topicList: document.getElementById('topic-list'),
    modeStudy: document.getElementById('mode-study'),
    modeExam: document.getElementById('mode-exam'),
    questionCount: document.getElementById('question-count'),
    includeScenarios: document.getElementById('include-scenarios'),
    adaptiveFocus: document.getElementById('adaptive-focus'),
    startButton: document.getElementById('start-session'),
    resetButton: document.getElementById('reset-progress'),
    timer: document.getElementById('timer'),
    status: document.getElementById('session-status'),
    questionCard: document.getElementById('question-card'),
    scenarioBox: document.getElementById('scenario-box'),
    questionMeta: document.getElementById('question-meta'),
    questionText: document.getElementById('question-text'),
    optionsForm: document.getElementById('options-form'),
    explanation: document.getElementById('explanation'),
    answerButton: document.getElementById('answer-button'),
    nextButton: document.getElementById('next-button'),
    finishButton: document.getElementById('finish-button'),
    resultCard: document.getElementById('result-card'),
    resultHeadline: document.getElementById('result-headline'),
    resultSummary: document.getElementById('result-summary'),
    resultBreakdown: document.getElementById('result-breakdown'),
    weakAreas: document.getElementById('weak-areas'),
    historySummary: document.getElementById('history-summary'),
    showEuAiAct: document.getElementById('show-eu-ai-act')
  };

  init();

  function init() {
    renderTopics();
    renderHistory();
    bindEvents();
    updateModeUI();
    updateStatus();
    elements.showEuAiAct.checked = state.showEuAiAct;
    if (state.showEuAiAct) {
      loadCrosswalk();
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) {
        return { sessions: [], statsByQuestionId: {} };
      }
      const parsed = JSON.parse(raw);
      return {
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        statsByQuestionId: parsed.statsByQuestionId || {}
      };
    } catch (error) {
      return { sessions: [], statsByQuestionId: {} };
    }
  }

  function saveProgress() {
    localStorage.setItem(storageKey, JSON.stringify(state.progress));
  }

  function loadEuAiActPref() {
    return localStorage.getItem('iso42001ExamSimulatorShowEuAiAct') === 'true';
  }

  function saveEuAiActPref() {
    localStorage.setItem('iso42001ExamSimulatorShowEuAiAct', String(state.showEuAiAct));
  }

  function loadCrosswalk() {
    if (state.crosswalkByClause) {
      return;
    }
    fetch(crosswalkCsvPath)
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Failed to load crosswalk CSV');
        }
        return response.text();
      })
      .then(function (text) {
        state.crosswalkByClause = buildCrosswalkLookup(parseCsv(text));
      })
      .catch(function (error) {
        console.warn('EU AI Act crosswalk not available:', error.message);
        state.crosswalkByClause = new Map();
      });
  }

  function parseCsv(text) {
    var rows = [];
    var current = '';
    var inQuotes = false;
    var fields = [];
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') {
          current += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          current += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        fields.push(current);
        current = '';
      } else if (ch === '\n' || (ch === '\r' && text[i + 1] === '\n')) {
        fields.push(current);
        current = '';
        if (fields.length > 1) {
          rows.push(fields);
        }
        fields = [];
        if (ch === '\r') { i++; }
      } else {
        current += ch;
      }
    }
    if (current || fields.length) {
      fields.push(current);
      if (fields.length > 1) {
        rows.push(fields);
      }
    }
    if (!rows.length) { return []; }
    var headers = rows[0].map(function (h) { return h.trim(); });
    return rows.slice(1).map(function (row) {
      var obj = {};
      headers.forEach(function (header, idx) {
        obj[header] = (row[idx] || '').trim();
      });
      return obj;
    });
  }

  function buildCrosswalkLookup(records) {
    var lookup = new Map();
    records.forEach(function (record) {
      var clauseRefs = (record.iso_42001_clause_refs || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean);
      var annexRefs = (record.iso_42001_annex_a_refs || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean);
      var allRefs = clauseRefs.concat(annexRefs);
      var entry = {
        obligationId: record.obligation_id || '',
        article: record.article_para_point || '',
        articleTitle: record.article_title || '',
        obligationText: record.obligation_text_short || '',
        coverageLevel: record.coverage_level || '',
        gapType: record.gap_type || '',
        nonIsoRequired: record.non_iso_required || ''
      };
      allRefs.forEach(function (ref) {
        if (!lookup.has(ref)) {
          lookup.set(ref, []);
        }
        lookup.get(ref).push(entry);
      });
    });
    return lookup;
  }

  function findEuAiActRefs(clauseRef) {
    if (!state.crosswalkByClause || !clauseRef) {
      return [];
    }
    var questionClauses = clauseRef.split(';').map(function (s) { return s.trim(); });
    var seen = {};
    var results = [];
    questionClauses.forEach(function (clause) {
      var entries = lookupWithParentFallback(clause);
      entries.forEach(function (entry) {
        if (!seen[entry.obligationId]) {
          seen[entry.obligationId] = true;
          results.push(entry);
        }
      });
    });
    return results;
  }

  function lookupWithParentFallback(clause) {
    var entries = state.crosswalkByClause.get(clause);
    if (entries && entries.length) {
      return entries;
    }
    var dotIndex = clause.lastIndexOf('.');
    if (dotIndex > 0) {
      return lookupWithParentFallback(clause.substring(0, dotIndex));
    }
    return [];
  }

  function bindEvents() {
    elements.modeStudy.addEventListener('change', onModeChange);
    elements.modeExam.addEventListener('change', onModeChange);
    elements.questionCount.addEventListener('change', onSettingsChange);
    elements.includeScenarios.addEventListener('change', onSettingsChange);
    elements.adaptiveFocus.addEventListener('change', onSettingsChange);
    elements.showEuAiAct.addEventListener('change', onEuAiActToggle);
    elements.startButton.addEventListener('click', startSession);
    elements.resetButton.addEventListener('click', resetProgress);
    elements.answerButton.addEventListener('click', submitAnswer);
    elements.nextButton.addEventListener('click', nextQuestion);
    elements.finishButton.addEventListener('click', finishSession);
  }

  function renderTopics() {
    elements.topicList.innerHTML = '';
    data.topics.forEach((topic) => {
      const wrapper = document.createElement('label');
      wrapper.className = 'topic-pill';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = state.selectedTopicIds.includes(topic.id);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          if (!state.selectedTopicIds.includes(topic.id)) {
            state.selectedTopicIds.push(topic.id);
          }
        } else {
          state.selectedTopicIds = state.selectedTopicIds.filter((id) => id !== topic.id);
        }
        updateStatus();
      });
      const text = document.createElement('span');
      text.textContent = topic.label + (topic.studied ? ' (studied)' : '');
      wrapper.appendChild(checkbox);
      wrapper.appendChild(text);
      elements.topicList.appendChild(wrapper);
    });
  }

  function renderHistory() {
    const sessions = state.progress.sessions;
    if (!sessions.length) {
      elements.historySummary.textContent = 'No completed sessions yet. Start with study mode and build your baseline.';
      return;
    }

    const totalSessions = sessions.length;
    const totalQuestions = sessions.reduce((sum, session) => sum + session.total, 0);
    const totalCorrect = sessions.reduce((sum, session) => sum + session.correct, 0);
    const accuracy = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const weakClauses = getWeakClauseList().slice(0, 2);
    const weakClauseText = weakClauses.length ? ' | Weak clauses: ' + weakClauses.map((item) => item.clauseRef + ' (' + item.accuracy + '%)').join(', ') : '';
    elements.historySummary.textContent =
      'Sessions: ' + totalSessions + ' | Questions answered: ' + totalQuestions + ' | Accuracy: ' + accuracy + '%' + weakClauseText;
  }

  function onModeChange() {
    state.mode = elements.modeExam.checked ? 'exam' : 'study';
    updateModeUI();
    updateStatus();
  }

  function onSettingsChange() {
    state.questionCount = parseInt(elements.questionCount.value, 10) || 15;
    state.includeScenarios = elements.includeScenarios.checked;
    state.adaptiveFocus = elements.adaptiveFocus.checked;
    updateStatus();
  }

  function onEuAiActToggle() {
    state.showEuAiAct = elements.showEuAiAct.checked;
    saveEuAiActPref();
    if (state.showEuAiAct) {
      loadCrosswalk();
    }
  }

  function updateModeUI() {
    elements.answerButton.textContent = state.mode === 'exam' ? 'Lock answer' : 'Check answer';
    elements.timer.hidden = state.mode !== 'exam';
  }

  function updateStatus() {
    const available = getAvailableQuestions();
    elements.status.textContent =
      'Selected topics: ' + state.selectedTopicIds.length +
      ' | Available questions: ' + available.length +
      ' | Mode: ' + (state.mode === 'exam' ? 'Mock exam' : 'Study') +
      ' | Focus: ' + (state.adaptiveFocus ? 'Adaptive weak clauses' : 'Balanced');
  }

  function getAvailableQuestions() {
    return data.questions.filter((question) => {
      const topicOk = state.selectedTopicIds.includes(question.topicId);
      const scenarioOk = state.includeScenarios || !question.scenarioId;
      return topicOk && scenarioOk;
    });
  }

  function startSession() {
    const available = getAvailableQuestions().slice();
    if (!available.length) {
      alert('Select at least one topic with available questions.');
      return;
    }

    const maxQuestions = Math.min(state.questionCount, available.length);
    state.sessionQuestions = buildSessionQuestionSet(available, maxQuestions);
    if (!state.sessionQuestions.length) {
      alert('No valid question set could be built from the current filters. Increase question count or add another topic.');
      return;
    }
    state.answers = {};
    state.currentIndex = 0;
    state.submitted = false;
    elements.resultCard.hidden = true;
    elements.questionCard.hidden = false;

    if (state.mode === 'exam') {
      startTimer(maxQuestions);
    } else {
      stopTimer();
      elements.timer.textContent = '';
    }

    renderQuestion();
  }

  function buildSessionQuestionSet(available, count) {
    const blocks = buildQuestionBlocks(available);
    const selectedBlocks = state.adaptiveFocus ? buildAdaptiveBlockSet(blocks, count) : buildBalancedBlockSet(blocks, count);
    return flattenQuestionBlocks(selectedBlocks);
  }

  function buildQuestionBlocks(available) {
    const blocks = [];
    const scenarioBlocks = {};

    available.forEach((question) => {
      if (question.scenarioId) {
        if (!scenarioBlocks[question.scenarioId]) {
          scenarioBlocks[question.scenarioId] = {
            id: 'scenario:' + question.scenarioId,
            scenarioId: question.scenarioId,
            questions: []
          };
          blocks.push(scenarioBlocks[question.scenarioId]);
        }
        scenarioBlocks[question.scenarioId].questions.push(question);
        return;
      }

      blocks.push({
        id: 'question:' + question.id,
        scenarioId: null,
        questions: [question]
      });
    });

    return blocks;
  }

  function buildBalancedBlockSet(blocks, count) {
    return buildBlockSet(blocks, count, false);
  }

  function buildAdaptiveBlockSet(blocks, count) {
    return buildBlockSet(blocks, count, true);
  }

  function buildBlockSet(blocks, count, adaptive) {
    const remainingBlocks = blocks.slice();
    const selected = [];
    let remaining = count;

    while (remainingBlocks.length) {
      const candidates = remainingBlocks.filter((block) => block.questions.length <= remaining);
      if (!candidates.length) {
        if (!selected.length && remainingBlocks.length) {
          const smallestBlock = remainingBlocks.slice().sort((left, right) => left.questions.length - right.questions.length)[0];
          selected.push(smallestBlock);
        }
        break;
      }

      const selectionPool = getPreferredBlockPool(candidates, selected, remaining);
      const picked = adaptive ? pickWeightedBlock(selectionPool) : pickRandomBlock(selectionPool);
      selected.push(picked);
      remaining -= picked.questions.length;
      removeBlockById(remainingBlocks, picked.id);

      if (remaining <= 0) {
        break;
      }
    }

    return selected;
  }

  function getPreferredBlockPool(candidates, selected, remaining) {
    const hasScenarioBlock = selected.some((block) => block.scenarioId && block.questions.length > 1);
    if (!state.includeScenarios || hasScenarioBlock || remaining < 4) {
      return candidates;
    }

    const scenarioBlocks = candidates.filter((block) => block.scenarioId && block.questions.length >= 4);
    return scenarioBlocks.length ? scenarioBlocks : candidates;
  }

  function pickRandomBlock(candidates) {
    return shuffle(candidates.slice())[0];
  }

  function pickWeightedBlock(candidates) {
    let totalWeight = 0;
    const weights = candidates.map((block) => {
      const weight = getBlockWeight(block);
      totalWeight += weight;
      return weight;
    });

    let target = Math.random() * totalWeight;
    for (let i = 0; i < candidates.length; i += 1) {
      target -= weights[i];
      if (target <= 0) {
        return candidates[i];
      }
    }
    return candidates[candidates.length - 1];
  }

  function getBlockWeight(block) {
    const averageQuestionWeight = block.questions.reduce((sum, question) => sum + getQuestionWeight(question), 0) / block.questions.length;
    const scenarioBonus = block.scenarioId && block.questions.length > 1 ? 1.35 : 1;
    return averageQuestionWeight * scenarioBonus;
  }

  function flattenQuestionBlocks(blocks) {
    return blocks.reduce((items, block) => items.concat(block.questions), []);
  }

  function removeBlockById(blocks, blockId) {
    const index = blocks.findIndex((block) => block.id === blockId);
    if (index >= 0) {
      blocks.splice(index, 1);
    }
  }

  function pickWeightedIndex(pool) {
    let totalWeight = 0;
    const weights = pool.map((question) => {
      const weight = getQuestionWeight(question);
      totalWeight += weight;
      return weight;
    });

    let target = Math.random() * totalWeight;
    for (let i = 0; i < pool.length; i += 1) {
      target -= weights[i];
      if (target <= 0) {
        return i;
      }
    }
    return pool.length - 1;
  }

  function getQuestionWeight(question) {
    const questionStats = state.progress.statsByQuestionId[question.id] || { attempts: 0, correct: 0 };
    const clauseStats = getClauseStats(question.clauseRef);
    const questionAccuracy = questionStats.attempts ? questionStats.correct / questionStats.attempts : 0.45;
    const clauseAccuracy = clauseStats.attempts ? clauseStats.correct / clauseStats.attempts : 0.45;
    const lowAccuracyBoost = (1 - questionAccuracy) * 4 + (1 - clauseAccuracy) * 5;
    const recencyBoost = questionStats.attempts === 0 ? 1.5 : 0;
    return 1 + lowAccuracyBoost + recencyBoost;
  }

  function getClauseStats(clauseRef) {
    const clauseStats = { attempts: 0, correct: 0 };
    Object.keys(state.progress.statsByQuestionId).forEach((questionId) => {
      const question = data.questions.find((item) => item.id === questionId);
      if (!question || question.clauseRef !== clauseRef) {
        return;
      }
      const stats = state.progress.statsByQuestionId[questionId];
      clauseStats.attempts += stats.attempts;
      clauseStats.correct += stats.correct;
    });
    return clauseStats;
  }

  function getWeakClauseList() {
    const byClause = {};
    data.questions.forEach((question) => {
      const stats = state.progress.statsByQuestionId[question.id];
      if (!stats || !stats.attempts) {
        return;
      }
      if (!byClause[question.clauseRef]) {
        byClause[question.clauseRef] = { attempts: 0, correct: 0 };
      }
      byClause[question.clauseRef].attempts += stats.attempts;
      byClause[question.clauseRef].correct += stats.correct;
    });

    return Object.keys(byClause).map((clauseRef) => {
      const stats = byClause[clauseRef];
      return {
        clauseRef: clauseRef,
        attempts: stats.attempts,
        accuracy: Math.round((stats.correct / stats.attempts) * 100)
      };
    }).sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);
  }

  function startTimer(questionCount) {
    stopTimer();
    const secondsPerQuestion = 135;
    state.examStartedAt = Date.now();
    state.examEndsAt = state.examStartedAt + questionCount * secondsPerQuestion * 1000;
    tickTimer();
    state.timerId = window.setInterval(tickTimer, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function tickTimer() {
    const remaining = Math.max(0, state.examEndsAt - Date.now());
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    elements.timer.textContent = 'Time left: ' + String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    if (remaining === 0) {
      finishSession();
    }
  }

  function renderQuestion() {
    const question = state.sessionQuestions[state.currentIndex];
    if (!question) {
      finishSession();
      return;
    }

    state.submitted = false;
    elements.explanation.hidden = true;
    elements.explanation.innerHTML = '';
    elements.nextButton.hidden = true;
    elements.finishButton.hidden = state.currentIndex !== state.sessionQuestions.length - 1;
    elements.answerButton.hidden = false;

    const scenario = question.scenarioId ? data.scenarios.find((item) => item.id === question.scenarioId) : null;
    const scenarioMeta = question.scenarioId ? getScenarioBlockMeta(question.scenarioId, question.id) : null;
    if (scenario) {
      elements.scenarioBox.hidden = false;
      elements.scenarioBox.innerHTML =
        '<strong>Scenario:</strong> ' + escapeHtml(scenario.title) +
        (scenarioMeta ? ' <span class="meta">(' + scenarioMeta.position + '/' + scenarioMeta.total + ')</span>' : '') +
        '<br>' + escapeHtml(scenario.text);
    } else {
      elements.scenarioBox.hidden = true;
      elements.scenarioBox.innerHTML = '';
    }

    elements.questionMeta.textContent =
      'Question ' + (state.currentIndex + 1) + ' of ' + state.sessionQuestions.length +
      ' | Domain ' + question.domain +
      ' | ' + question.clauseRef +
      (scenarioMeta ? ' | Scenario block ' + scenarioMeta.position + '/' + scenarioMeta.total : '') +
      ' | ' + question.cognitiveLevel;
    elements.questionText.textContent = question.question;

    const previousAnswer = state.answers[question.id];
    elements.optionsForm.innerHTML = '';
    question.options.forEach((option) => {
      const label = document.createElement('label');
      label.className = 'option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'option';
      input.value = option.id;
      input.checked = previousAnswer ? previousAnswer.selectedOptionId === option.id : false;
      label.appendChild(input);
      const text = document.createElement('span');
      text.innerHTML = '<strong>' + option.id + '.</strong> ' + escapeHtml(option.text);
      label.appendChild(text);
      elements.optionsForm.appendChild(label);
    });
  }

  function submitAnswer() {
    const question = state.sessionQuestions[state.currentIndex];
    const selected = elements.optionsForm.querySelector('input[name="option"]:checked');
    if (!selected) {
      alert('Choose one option first.');
      return;
    }

    const isCorrect = selected.value === question.correctOptionId;
    state.answers[question.id] = {
      selectedOptionId: selected.value,
      correct: isCorrect
    };

    if (state.mode === 'study') {
      showExplanation(question, selected.value);
      state.submitted = true;
      elements.answerButton.hidden = true;
      elements.finishButton.hidden = state.currentIndex !== state.sessionQuestions.length - 1;
      elements.nextButton.hidden = state.currentIndex === state.sessionQuestions.length - 1;
    } else {
      if (state.currentIndex === state.sessionQuestions.length - 1) {
        finishSession();
      } else {
        nextQuestion();
      }
    }
  }

  function showExplanation(question, selectedOptionId) {
    const lines = [];
    const selectedCorrect = selectedOptionId === question.correctOptionId;
    lines.push('<div class="' + (selectedCorrect ? 'correct' : 'incorrect') + '">Your answer: ' + selectedOptionId + ' | Correct answer: ' + question.correctOptionId + '</div>');
    lines.push('<p>' + escapeHtml(question.explanation) + '</p>');
    if (!selectedCorrect && question.whyWrong[selectedOptionId]) {
      lines.push('<p><strong>Why your choice was wrong:</strong> ' + escapeHtml(question.whyWrong[selectedOptionId]) + '</p>');
    }

    if (state.showEuAiAct) {
      var refs = findEuAiActRefs(question.clauseRef);
      if (refs.length) {
        lines.push(renderEuAiActPanel(refs));
      }
    }

    elements.explanation.innerHTML = lines.join('');
    elements.explanation.hidden = false;
  }

  function renderEuAiActPanel(refs) {
    var cards = refs.map(function (ref) {
      var coverageClass = 'coverage-' + (ref.coverageLevel || 'none').replace(/_/g, '-');
      var coverageLabel = (ref.coverageLevel || 'none').replace(/_/g, ' ');
      return '<div class="eu-ref-card">' +
        '<div class="eu-ref-header">' +
          '<span class="eu-ref-article">' + escapeHtml(ref.article) + '</span>' +
          '<span class="eu-ref-badge ' + coverageClass + '">' + escapeHtml(coverageLabel) + '</span>' +
        '</div>' +
        '<div class="eu-ref-title">' + escapeHtml(ref.articleTitle) + '</div>' +
        '<div class="eu-ref-obligation">' + escapeHtml(ref.obligationText) + '</div>' +
        (ref.gapType && ref.coverageLevel !== 'full'
          ? '<div class="eu-ref-gap">Gap: ' + escapeHtml(ref.gapType.replace(/_/g, ' ')) + '</div>'
          : '') +
      '</div>';
    });
    return '<div class="eu-ai-act-panel">' +
      '<div class="eu-panel-header">EU AI Act — Regulatory Context</div>' +
      cards.join('') +
    '</div>';
  }

  function nextQuestion() {
    if (state.currentIndex < state.sessionQuestions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    }
  }

  function finishSession() {
    stopTimer();
    if (!state.sessionQuestions.length) {
      return;
    }

    const questions = state.sessionQuestions;
    const results = questions.map((question) => {
      const answer = state.answers[question.id] || { selectedOptionId: null, correct: false };
      return {
        questionId: question.id,
        topicId: question.topicId,
        domain: question.domain,
        clauseRef: question.clauseRef,
        correct: Boolean(answer.correct)
      };
    });

    const correct = results.filter((result) => result.correct).length;
    const total = results.length;
    const score = Math.round((correct / total) * 100);
    const passMark = Math.ceil(total * 0.7);

    const sessionRecord = {
      finishedAt: new Date().toISOString(),
      mode: state.mode,
      total: total,
      correct: correct,
      score: score,
      results: results
    };

    state.progress.sessions.push(sessionRecord);
    results.forEach((result) => {
      if (!state.progress.statsByQuestionId[result.questionId]) {
        state.progress.statsByQuestionId[result.questionId] = { attempts: 0, correct: 0 };
      }
      const stat = state.progress.statsByQuestionId[result.questionId];
      stat.attempts += 1;
      if (result.correct) {
        stat.correct += 1;
      }
    });
    saveProgress();
    renderHistory();

    elements.questionCard.hidden = true;
    elements.resultCard.hidden = false;
    elements.resultHeadline.textContent = score >= 70 ? 'Strong session' : 'Needs reinforcement';
    elements.resultSummary.textContent =
      'Score: ' + correct + '/' + total + ' (' + score + '%). Exam benchmark: ' + passMark + '/' + total + ' for 70%.';
    renderBreakdown(results);
    renderWeakAreas(results);
  }

  function renderBreakdown(results) {
    const byTopic = {};
    const byDomain = {};
    results.forEach((result) => {
      const question = data.questions.find((item) => item.id === result.questionId);
      const topic = data.topics.find((item) => item.id === question.topicId);
      if (!byTopic[topic.label]) {
        byTopic[topic.label] = { total: 0, correct: 0 };
      }
      if (!byDomain['Domain ' + result.domain]) {
        byDomain['Domain ' + result.domain] = { total: 0, correct: 0 };
      }
      byTopic[topic.label].total += 1;
      byDomain['Domain ' + result.domain].total += 1;
      if (result.correct) {
        byTopic[topic.label].correct += 1;
        byDomain['Domain ' + result.domain].correct += 1;
      }
    });

    const sections = [];
    sections.push('<h3>By topic</h3><ul>' + Object.keys(byTopic).map((key) => {
      const item = byTopic[key];
      return '<li>' + escapeHtml(key) + ': ' + item.correct + '/' + item.total + '</li>';
    }).join('') + '</ul>');
    sections.push('<h3>By domain</h3><ul>' + Object.keys(byDomain).map((key) => {
      const item = byDomain[key];
      return '<li>' + escapeHtml(key) + ': ' + item.correct + '/' + item.total + '</li>';
    }).join('') + '</ul>');
    elements.resultBreakdown.innerHTML = sections.join('');
  }

  function renderWeakAreas(results) {
    const incorrectQuestions = results.filter((result) => !result.correct).map((result) => data.questions.find((item) => item.id === result.questionId));
    if (!incorrectQuestions.length) {
      elements.weakAreas.innerHTML = '<li>No weak areas in this session. Increase question count or switch to exam mode.</li>';
      return;
    }

    const grouped = {};
    incorrectQuestions.forEach((question) => {
      const key = question.clauseRef + ' - ' + question.question;
      grouped[key] = question;
    });

    elements.weakAreas.innerHTML = Object.keys(grouped).slice(0, 6).map((key) => {
      const question = grouped[key];
      const topic = data.topics.find((item) => item.id === question.topicId);
      return '<li><strong>' + escapeHtml(question.clauseRef) + '</strong> (' + escapeHtml(topic.label) + '): ' + escapeHtml(question.question) + '</li>';
    }).join('');
  }

  function resetProgress() {
    const confirmed = window.confirm('Clear saved session history and weak-area tracking?');
    if (!confirmed) {
      return;
    }
    state.progress = { sessions: [], statsByQuestionId: {} };
    saveProgress();
    renderHistory();
    elements.resultCard.hidden = true;
    elements.questionCard.hidden = true;
  }

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = items[i];
      items[i] = items[j];
      items[j] = temp;
    }
    return items;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getScenarioBlockMeta(scenarioId, questionId) {
    const blockQuestions = state.sessionQuestions.filter((item) => item.scenarioId === scenarioId);
    if (!blockQuestions.length) {
      return null;
    }
    return {
      total: blockQuestions.length,
      position: blockQuestions.findIndex((item) => item.id === questionId) + 1
    };
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Build Mode — "Learn by Building Artifacts"
     ═══════════════════════════════════════════════════════════════════════ */

  const buildStorageKey = 'iso42001BuildModeProgress';
  const buildExercises = data.buildExercises || [];

  const buildState = {
    currentExercise: null,
    submitted: false,
    progress: loadBuildProgress()
  };

  const buildElements = {
    tabBar: document.getElementById('tab-bar'),
    quizLayout: document.getElementById('quiz-layout'),
    buildLayout: document.getElementById('build-layout'),
    exerciseList: document.getElementById('build-exercise-list'),
    progressSummary: document.getElementById('build-progress-summary'),
    card: document.getElementById('build-card'),
    meta: document.getElementById('build-meta'),
    narrative: document.getElementById('build-narrative'),
    title: document.getElementById('build-title'),
    items: document.getElementById('build-items'),
    submitButton: document.getElementById('build-submit'),
    resetButton: document.getElementById('build-reset'),
    resultCard: document.getElementById('build-result'),
    resultHeadline: document.getElementById('build-result-headline'),
    resultSummary: document.getElementById('build-result-summary'),
    resultBreakdown: document.getElementById('build-result-breakdown')
  };

  initBuildMode();

  function initBuildMode() {
    if (!buildExercises.length) { return; }
    renderBuildExerciseList();
    renderBuildProgress();
    bindBuildEvents();
  }

  function loadBuildProgress() {
    try {
      const raw = localStorage.getItem(buildStorageKey);
      if (!raw) { return { exerciseResults: {} }; }
      return JSON.parse(raw);
    } catch (e) {
      return { exerciseResults: {} };
    }
  }

  function saveBuildProgress() {
    localStorage.setItem(buildStorageKey, JSON.stringify(buildState.progress));
  }

  function bindBuildEvents() {
    if (buildElements.tabBar) {
      buildElements.tabBar.querySelectorAll('.tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          switchTab(tab.dataset.tab);
        });
      });
    }
    if (buildElements.submitButton) {
      buildElements.submitButton.addEventListener('click', submitBuildExercise);
    }
    if (buildElements.resetButton) {
      buildElements.resetButton.addEventListener('click', resetBuildExercise);
    }
  }

  function switchTab(tabName) {
    buildElements.tabBar.querySelectorAll('.tab').forEach(function (tab) {
      tab.classList.toggle('active', tab.dataset.tab === tabName);
    });
    buildElements.quizLayout.hidden = tabName !== 'quiz';
    buildElements.buildLayout.hidden = tabName !== 'build';

    if (state.mode === 'exam' && state.examEndsAt) {
      if (tabName === 'build' && state.timerId) {
        state.pausedRemainingMs = Math.max(0, state.examEndsAt - Date.now());
        stopTimer();
        elements.timer.textContent = 'Timer paused';
      } else if (tabName === 'quiz' && state.pausedRemainingMs > 0) {
        state.examEndsAt = Date.now() + state.pausedRemainingMs;
        state.pausedRemainingMs = 0;
        tickTimer();
        state.timerId = window.setInterval(tickTimer, 1000);
      }
    }
  }

  function renderBuildExerciseList() {
    buildElements.exerciseList.innerHTML = '';
    buildExercises.forEach(function (exercise) {
      var completed = buildState.progress.exerciseResults[exercise.id];
      var btn = document.createElement('button');
      btn.className = 'exercise-pill' + (completed ? ' completed' : '');
      btn.innerHTML =
        '<span class="exercise-icon">' + exercise.icon + '</span>' +
        '<span class="exercise-info">' +
          '<span class="exercise-label">' + escapeHtml(exercise.title) + '</span>' +
          '<span class="exercise-module">Module ' + exercise.module + ' \u2014 ' + escapeHtml(exercise.moduleTitle) + '</span>' +
        '</span>' +
        (completed ? '<span class="exercise-score">' + completed.score + '%</span>' : '');
      btn.addEventListener('click', function () {
        startBuildExercise(exercise);
      });
      buildElements.exerciseList.appendChild(btn);
    });
  }

  function renderBuildProgress() {
    var completedCount = Object.keys(buildState.progress.exerciseResults).length;
    var totalCount = buildExercises.length;
    if (!completedCount) {
      buildElements.progressSummary.textContent = 'No exercises completed yet. Pick one to start building artifacts.';
      return;
    }
    var totalScore = 0;
    Object.keys(buildState.progress.exerciseResults).forEach(function (key) {
      totalScore += buildState.progress.exerciseResults[key].score;
    });
    var avgScore = Math.round(totalScore / completedCount);
    buildElements.progressSummary.textContent =
      'Completed: ' + completedCount + '/' + totalCount +
      ' | Average score: ' + avgScore + '%';
  }

  function startBuildExercise(exercise) {
    buildState.currentExercise = exercise;
    buildState.submitted = false;
    buildElements.resultCard.hidden = true;
    buildElements.card.hidden = false;
    buildElements.submitButton.hidden = false;
    buildElements.resetButton.hidden = true;

    buildElements.meta.textContent =
      'Module ' + exercise.module + ' | ' + exercise.clauseRef + ' | ' + exercise.exerciseType.replace(/-/g, ' ');
    buildElements.narrative.innerHTML = escapeHtml(exercise.narrative);
    buildElements.title.textContent = exercise.icon + ' ' + exercise.title;

    if (exercise.exerciseType === 'classification') {
      renderClassificationItems(exercise);
    } else if (exercise.exerciseType === 'risk-assessment') {
      renderRiskAssessmentItems(exercise);
    } else if (exercise.exerciseType === 'impact-assessment') {
      renderImpactAssessmentItems(exercise);
    }
  }

  function renderClassificationItems(exercise) {
    buildElements.items.innerHTML = '';
    exercise.items.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'build-item-card';
      card.dataset.itemId = item.id;
      card.innerHTML =
        '<div class="build-item-header">' +
          '<strong>' + escapeHtml(item.name) + '</strong>' +
        '</div>' +
        '<p class="build-item-desc">' + escapeHtml(item.description) + '</p>' +
        '<div class="build-item-options">' +
          '<label class="build-option"><input type="radio" name="classify-' + item.id + '" value="ai"><span>AI System</span></label>' +
          '<label class="build-option"><input type="radio" name="classify-' + item.id + '" value="not-ai"><span>Not AI</span></label>' +
          '<label class="build-option"><input type="radio" name="classify-' + item.id + '" value="borderline"><span>Borderline</span></label>' +
        '</div>' +
        '<div class="build-item-feedback" hidden></div>';
      buildElements.items.appendChild(card);
    });
  }

  function renderRiskAssessmentItems(exercise) {
    buildElements.items.innerHTML = '';
    exercise.items.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'build-item-card';
      card.dataset.itemId = item.id;

      var likelihoodOpts = exercise.likelihoodScale.map(function (val) {
        return '<label class="build-option"><input type="radio" name="likelihood-' + item.id + '" value="' + val + '"><span>' + capitalize(val) + '</span></label>';
      }).join('');
      var impactOpts = exercise.impactScale.map(function (val) {
        return '<label class="build-option"><input type="radio" name="impact-' + item.id + '" value="' + val + '"><span>' + capitalize(val) + '</span></label>';
      }).join('');
      var treatmentOpts = exercise.treatmentOptions.map(function (val) {
        return '<label class="build-option"><input type="radio" name="treatment-' + item.id + '" value="' + val + '"><span>' + capitalize(val) + '</span></label>';
      }).join('');

      card.innerHTML =
        '<div class="build-item-header">' +
          '<strong>' + escapeHtml(item.name) + '</strong>' +
        '</div>' +
        '<p class="build-item-desc">' + escapeHtml(item.description) + '</p>' +
        '<div class="build-risk-grid">' +
          '<div class="build-risk-dimension"><span class="build-risk-label">Likelihood</span><div class="build-item-options">' + likelihoodOpts + '</div></div>' +
          '<div class="build-risk-dimension"><span class="build-risk-label">Impact</span><div class="build-item-options">' + impactOpts + '</div></div>' +
          '<div class="build-risk-dimension"><span class="build-risk-label">Treatment</span><div class="build-item-options">' + treatmentOpts + '</div></div>' +
        '</div>' +
        '<div class="build-item-feedback" hidden></div>';
      buildElements.items.appendChild(card);
    });
  }

  function renderImpactAssessmentItems(exercise) {
    buildElements.items.innerHTML = '';
    exercise.items.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'build-item-card';
      card.dataset.itemId = item.id;

      var severityOpts = exercise.severityScale.map(function (val) {
        return '<label class="build-option"><input type="radio" name="severity-' + item.id + '" value="' + val + '"><span>' + capitalize(val) + '</span></label>';
      }).join('');
      var adequacyOpts = exercise.controlAdequacy.map(function (val) {
        return '<label class="build-option"><input type="radio" name="adequacy-' + item.id + '" value="' + val + '"><span>' + capitalize(val) + '</span></label>';
      }).join('');

      card.innerHTML =
        '<div class="build-item-header">' +
          '<strong>' + escapeHtml(item.name) + '</strong>' +
        '</div>' +
        '<p class="build-item-desc">' + escapeHtml(item.description) + '</p>' +
        '<div class="build-risk-grid">' +
          '<div class="build-risk-dimension"><span class="build-risk-label">Severity</span><div class="build-item-options">' + severityOpts + '</div></div>' +
          '<div class="build-risk-dimension"><span class="build-risk-label">Controls adequate?</span><div class="build-item-options">' + adequacyOpts + '</div></div>' +
        '</div>' +
        '<div class="build-item-feedback" hidden></div>';
      buildElements.items.appendChild(card);
    });
  }

  function countUnansweredItems(exercise) {
    var count = 0;
    exercise.items.forEach(function (item) {
      if (exercise.exerciseType === 'classification') {
        if (!getRadioValue('classify-' + item.id)) { count += 1; }
      } else if (exercise.exerciseType === 'risk-assessment') {
        if (!getRadioValue('likelihood-' + item.id) || !getRadioValue('impact-' + item.id) || !getRadioValue('treatment-' + item.id)) { count += 1; }
      } else if (exercise.exerciseType === 'impact-assessment') {
        if (!getRadioValue('severity-' + item.id) || !getRadioValue('adequacy-' + item.id)) { count += 1; }
      }
    });
    return count;
  }

  function submitBuildExercise() {
    var exercise = buildState.currentExercise;
    if (!exercise || buildState.submitted) { return; }

    var unanswered = countUnansweredItems(exercise);
    if (unanswered > 0) {
      alert('Please complete all ' + exercise.items.length + ' items before submitting. ' + unanswered + ' remaining.');
      return;
    }

    var totalItems = exercise.items.length;
    var correctCount = 0;
    var partialCount = 0;

    exercise.items.forEach(function (item) {
      var card = buildElements.items.querySelector('[data-item-id="' + item.id + '"]');
      var feedback = card.querySelector('.build-item-feedback');
      var result = evaluateItem(exercise, item);

      correctCount += result.fullCorrect ? 1 : 0;
      partialCount += result.partialCorrect && !result.fullCorrect ? 1 : 0;

      feedback.hidden = false;
      feedback.className = 'build-item-feedback ' + (result.fullCorrect ? 'feedback-correct' : result.partialCorrect ? 'feedback-partial' : 'feedback-incorrect');
      feedback.innerHTML =
        '<div class="feedback-badge">' + (result.fullCorrect ? '\u2713 Correct' : result.partialCorrect ? '\u25CB Partially correct' : '\u2717 Incorrect') + '</div>' +
        '<div class="feedback-detail">' + result.detailHtml + '</div>' +
        '<div class="feedback-explanation">' + escapeHtml(item.explanation) + '</div>';

      card.classList.add(result.fullCorrect ? 'item-correct' : result.partialCorrect ? 'item-partial' : 'item-incorrect');
    });

    var score = Math.round(((correctCount + partialCount * 0.5) / totalItems) * 100);
    buildState.submitted = true;
    buildElements.submitButton.hidden = true;
    buildElements.resetButton.hidden = false;

    buildState.progress.exerciseResults[exercise.id] = {
      completedAt: new Date().toISOString(),
      score: score,
      correct: correctCount,
      partial: partialCount,
      total: totalItems
    };
    saveBuildProgress();
    renderBuildExerciseList();
    renderBuildProgress();

    buildElements.resultCard.hidden = false;
    buildElements.resultHeadline.textContent = score >= 70 ? 'Strong assessment' : 'Review the feedback below';
    buildElements.resultSummary.textContent =
      'Score: ' + score + '% | Correct: ' + correctCount + '/' + totalItems +
      (partialCount ? ' | Partial: ' + partialCount : '');
    buildElements.resultBreakdown.innerHTML =
      '<p class="small">Scroll through the items above to see detailed feedback and explanations for each assessment.</p>';
  }

  function evaluateItem(exercise, item) {
    if (exercise.exerciseType === 'classification') {
      var selected = getRadioValue('classify-' + item.id);
      var correct = selected === item.correctAnswer;
      return {
        fullCorrect: correct,
        partialCorrect: false,
        detailHtml: 'Your answer: <strong>' + capitalize(selected || 'none') + '</strong> | Correct: <strong>' + capitalize(item.correctAnswer) + '</strong>'
      };
    }

    if (exercise.exerciseType === 'risk-assessment') {
      var lik = getRadioValue('likelihood-' + item.id);
      var imp = getRadioValue('impact-' + item.id);
      var trt = getRadioValue('treatment-' + item.id);
      var likOk = lik === item.correctLikelihood;
      var impOk = imp === item.correctImpact;
      var trtOk = trt === item.correctTreatment;
      var allOk = likOk && impOk && trtOk;
      var anyOk = likOk || impOk || trtOk;
      return {
        fullCorrect: allOk,
        partialCorrect: anyOk,
        detailHtml:
          'Likelihood: ' + formatMatch(lik, item.correctLikelihood) +
          ' | Impact: ' + formatMatch(imp, item.correctImpact) +
          ' | Treatment: ' + formatMatch(trt, item.correctTreatment)
      };
    }

    if (exercise.exerciseType === 'impact-assessment') {
      var sev = getRadioValue('severity-' + item.id);
      var adeq = getRadioValue('adequacy-' + item.id);
      var sevOk = sev === item.correctSeverity;
      var adeqOk = adeq === item.correctAdequacy;
      var bothOk = sevOk && adeqOk;
      return {
        fullCorrect: bothOk,
        partialCorrect: sevOk || adeqOk,
        detailHtml:
          'Severity: ' + formatMatch(sev, item.correctSeverity) +
          ' | Controls adequate: ' + formatMatch(adeq, item.correctAdequacy)
      };
    }

    return { fullCorrect: false, partialCorrect: false, detailHtml: '' };
  }

  function resetBuildExercise() {
    if (buildState.currentExercise) {
      startBuildExercise(buildState.currentExercise);
    }
  }

  function getRadioValue(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function formatMatch(userVal, correctVal) {
    var match = userVal === correctVal;
    var userDisplay = escapeHtml(capitalize(userVal || 'not answered'));
    var correctDisplay = escapeHtml(capitalize(correctVal));
    return '<strong class="' + (match ? 'match-correct' : 'match-incorrect') + '">' +
      userDisplay + '</strong>' +
      (match ? '' : ' (correct: ' + correctDisplay + ')');
  }

  function capitalize(str) {
    if (!str) { return ''; }
    return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ');
  }
})();
