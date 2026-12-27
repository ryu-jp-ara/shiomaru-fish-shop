document.addEventListener("DOMContentLoaded", () => {
  // ヘッダースクロール影
  const header = document.getElementById("site-header");
  const handleScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // モバイルメニュー
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 本日の水揚げフィルター
  const filterButtons = document.querySelectorAll(".filter-btn");
  const catchItems = document.querySelectorAll(".catch-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      catchItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 受取日のデフォルト値を明日に設定
  const dateInput = document.getElementById("res-date");
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    const formatted = `${yyyy}-${mm}-${dd}`;
    dateInput.min = formatted;
    dateInput.value = formatted;
  }

  // お取り置き・ご予約フォーム（フロントエンド確認）
  const form = document.getElementById("reserve-form");
  const feedback = document.getElementById("form-feedback");

  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const tel = form.elements.tel.value.trim();
      const date = form.elements.date.value;
      const time = form.elements.time.value;
      const item = form.elements.item.value;

      if (!name || !tel || !date) {
        feedback.hidden = false;
        feedback.className = "form-feedback is-error";
        feedback.textContent = "お名前・お電話番号・ご希望の受取日をご入力ください。";
        return;
      }

      feedback.hidden = false;
      feedback.className = "form-feedback is-success";
      feedback.textContent =
        `${name}様、ご予約内容を承りました（デモ送信）。\n` +
        `受取予定：${date} ${time}／内容：${item}\n` +
        `実際の運用では、お店から確認のお電話（${tel}宛）を差し上げます。`;
      feedback.style.whiteSpace = "pre-line";
      form.reset();

      if (dateInput) {
        dateInput.value = date;
      }
    });
  }
});
