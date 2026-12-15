'use strict';

// Local-only bilingual UI. No storage, network requests, or third-party code.
const languageButtons = document.querySelectorAll('[data-set-lang]');
const translatableElements = document.querySelectorAll('[data-en][data-zh]');

function setLanguage(language) {
  const isChinese = language === 'zh';
  const selectedLanguage = isChinese ? 'zh' : 'en';
  const translationKey = isChinese ? 'zh' : 'en';

  document.documentElement.lang = isChinese ? 'zh-CN' : 'en';

  translatableElements.forEach((element) => {
    element.textContent = element.dataset[translationKey];
  });

  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.setLang === selectedLanguage));
  });

  document.title = isChinese
    ? 'Qian Lilong — 研究科学家、AI 工程负责人'
    : 'Qian Lilong — Research Scientist & AI Engineering Leader';

  const description = document.querySelector('meta[name="description"]');
  description.content = isChinese
    ? 'Qian Lilong，研究科学家、AI 工程负责人，研究方向包括智能体系统、多模态大语言模型与数学人工智能。'
    : 'Qian Lilong is a research scientist and AI engineering leader working on agent systems, multimodal LLMs, and AI for mathematics.';

  const researchMap = document.querySelector('.research-map');
  researchMap.setAttribute('aria-label', isChinese
    ? '研究版图：智能体系统、多模态大语言模型与数学人工智能'
    : 'Research map: agent systems, multimodal LLMs, and AI for mathematics');

  document.querySelector('.site-nav').setAttribute('aria-label', isChinese ? '主导航' : 'Main navigation');
  document.querySelector('.wordmark').setAttribute('aria-label', isChinese ? 'Qian Lilong — 首页' : 'Qian Lilong — home');
  document.querySelector('.header-social').setAttribute('aria-label', isChinese
    ? 'Qian Lilong 的 GitHub（在新标签页打开）'
    : 'Qian Lilong on GitHub (opens in a new tab)');

  document.querySelectorAll('.tag-list').forEach((list) => {
    list.setAttribute('aria-label', isChinese ? '技术与主题' : 'Technologies and topics');
  });

  document.querySelectorAll('.project-link').forEach((link) => {
    const projectName = link.closest('.project-card').querySelector('h3').textContent;
    link.setAttribute('aria-label', isChinese
      ? `${projectName} 的 GitHub 仓库（在新标签页打开）`
      : `${projectName} on GitHub (opens in a new tab)`);
  });

  // Announce the language change without moving keyboard focus.
  let announcement = document.getElementById('language-announcement');
  if (!announcement) {
    announcement = document.createElement('div');
    announcement.id = 'language-announcement';
    announcement.className = 'visually-hidden';
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    document.body.appendChild(announcement);
  }
  announcement.textContent = isChinese ? '页面语言已切换为中文。' : 'Page language changed to English.';
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.setLang));
});

document.getElementById('current-year').textContent = new Date().getFullYear();
