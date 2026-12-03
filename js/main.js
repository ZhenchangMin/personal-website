(function () {
  "use strict";
  const root = document.documentElement;
  const toggle = document.getElementById("lang-toggle");
  const year = document.getElementById("year");
  const descriptions = {
    en: "Zhenchang Min — undergraduate student at Nanjing University. Research interests in computer vision, diffusion models, and generative modeling.",
    zh: "闵振昌的个人学术主页。南京大学软件工程专业本科生，研究兴趣为计算机视觉、扩散模型与生成式建模。"
  };
  function applyLanguage(language) {
    const zh = language === "zh";
    root.lang = zh ? "zh-CN" : "en";
    document.title = zh ? "闵振昌 | 学术主页" : "Zhenchang Min | Academic Homepage";
    document.querySelector('meta[name="description"]').content = descriptions[zh ? "zh" : "en"];
    document.querySelectorAll("[data-en][data-zh]").forEach(function (element) {
      element.textContent = element.getAttribute(zh ? "data-zh" : "data-en");
    });
    toggle.textContent = zh ? "EN" : "中文";
    toggle.setAttribute("aria-label", zh ? "Switch to English" : "切换为中文");
    try { localStorage.setItem("personal-website-language", zh ? "zh" : "en"); } catch (_) {}
  }
  let saved = "en";
  try { saved = localStorage.getItem("personal-website-language") || localStorage.getItem("lang") || "en"; } catch (_) {}
  applyLanguage(saved === "zh" ? "zh" : "en");
  toggle.hidden = false;
  toggle.addEventListener("click", function () { applyLanguage(root.lang === "zh-CN" ? "en" : "zh"); });
  if (year) year.textContent = String(new Date().getFullYear());
})();
