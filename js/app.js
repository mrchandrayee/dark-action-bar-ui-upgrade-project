(() => {
  const toast = document.getElementById("toast");
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function setupReactions(prefix) {
    const like = document.getElementById(`${prefix}Like`);
    const dislike = document.getElementById(`${prefix}Dislike`);
    const count = document.getElementById(`${prefix}LikeCount`);
    let liked = false;
    let disliked = false;
    like.addEventListener("click", () => {
      liked = !liked;
      if (liked) disliked = false;
      like.setAttribute("aria-pressed", String(liked));
      dislike.setAttribute("aria-pressed", String(disliked));
      count.textContent = liked ? "20.1K" : "20K";
      notify(liked ? "You liked this." : "Like removed.");
    });
    dislike.addEventListener("click", () => {
      disliked = !disliked;
      if (disliked) liked = false;
      dislike.setAttribute("aria-pressed", String(disliked));
      like.setAttribute("aria-pressed", String(liked));
      count.textContent = liked ? "20.1K" : "20K";
      notify(disliked ? "You disliked this." : "Dislike removed.");
    });
  }
  setupReactions("basic");
  setupReactions("premium");

  document.querySelectorAll('[data-action="share"]').forEach(button => {
    button.addEventListener("click", async () => {
      const shareData = {title:"Dark Action Bar UI", text:"Check out this action bar UI demo.", url:location.href};
      try {
        if (navigator.share) await navigator.share(shareData);
        else if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(shareData.url);
          notify("Page link copied.");
        } else notify("Share is ready — copy this page URL to share.");
      } catch (error) {
        if (error.name !== "AbortError") notify("Sharing is unavailable in this browser.");
      }
    });
  });

  document.querySelectorAll('[data-action="sparkle"]').forEach(button => {
    button.addEventListener("click", () => {
      button.classList.remove("sparkle");
      void button.offsetWidth;
      button.classList.add("sparkle");
      notify("✨ Highlight effect activated.");
    });
  });

  document.querySelectorAll('[data-action="download"]').forEach(button => {
    button.addEventListener("click", () => {
      const content = "Dark Action Bar UI Upgrade — demo download action.";
      const url = URL.createObjectURL(new Blob([content], {type:"text/plain"}));
      const link = document.createElement("a");
      link.href = url;
      link.download = "action-bar-note.txt";
      link.click();
      URL.revokeObjectURL(url);
      notify("Demo note downloaded.");
    });
  });

  document.querySelectorAll('[data-action="more"]').forEach(button => {
    const menu = button.closest(".action-bar").querySelector(".more-menu");
    button.addEventListener("click", event => {
      event.stopPropagation();
      const open = menu.hidden;
      document.querySelectorAll(".more-menu").forEach(item => item.hidden = true);
      document.querySelectorAll('[data-action="more"]').forEach(item => item.setAttribute("aria-expanded","false"));
      menu.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", event => {
      const item = event.target.closest("[data-more]");
      if (!item) return;
      menu.hidden = true;
      button.setAttribute("aria-expanded","false");
      notify(item.dataset.more === "save" ? "Saved to demo collection." : "Report option selected.");
    });
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".action-bar")) {
      document.querySelectorAll(".more-menu").forEach(item => item.hidden = true);
      document.querySelectorAll('[data-action="more"]').forEach(item => item.setAttribute("aria-expanded","false"));
    }
  });
})();