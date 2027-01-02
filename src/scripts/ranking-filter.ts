class RankingFilter extends HTMLElement {
  private activePill: string | null = null;
  private expanded = false;
  private limit = 5;

  private handleClick = (event: Event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const pillButton = target.closest<HTMLButtonElement>("[data-pill]");
    if (pillButton && this.contains(pillButton)) {
      this.activePill = pillButton.dataset.pill || null;
      this.render();
      return;
    }

    const showMoreButton =
      target.closest<HTMLButtonElement>("[data-show-more]");
    if (showMoreButton && this.contains(showMoreButton)) {
      this.expanded = true;
      this.render();
    }
  };

  connectedCallback() {
    const parsedLimit = Number(this.dataset.limit);
    this.limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 5;
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  private render() {
    const rows = this.querySelectorAll<HTMLElement>("[data-pills]");
    rows.forEach((row, index) => {
      const rowPills = row.dataset.pills ? row.dataset.pills.split(" ") : [];
      const isVisible = this.activePill
        ? rowPills.includes(this.activePill)
        : this.expanded || index < this.limit;
      row.hidden = !isVisible;
    });

    const pillButtons = this.querySelectorAll<HTMLButtonElement>("[data-pill]");
    pillButtons.forEach((button) => {
      const key = button.dataset.pill || null;
      button.setAttribute("aria-pressed", String(key === this.activePill));
    });

    const showMoreButton =
      this.querySelector<HTMLButtonElement>("[data-show-more]");
    if (showMoreButton) {
      showMoreButton.hidden = this.activePill !== null || this.expanded;
    }

    const activePillKey = this.activePill ?? "";
    const pillLinkGroups = this.querySelectorAll<HTMLElement>("[data-pill-links]");
    pillLinkGroups.forEach((group) => {
      group.hidden = (group.dataset.pillLinks ?? "") !== activePillKey;
    });
  }
}

if (!customElements.get("ranking-filter")) {
  customElements.define("ranking-filter", RankingFilter);
}
