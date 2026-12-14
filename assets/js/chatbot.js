(() => {
  "use strict";

  // Replace this value after deploying the Cloudflare Worker.
  const CHATBOT_API = "https://nur-growth-analytics-chatbot.nurmithuanalytics.workers.dev";
  const configured = /^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/i.test(CHATBOT_API)
    && !CHATBOT_API.includes("YOUR-WORKER-NAME");

  const launcher = document.createElement("button");
  launcher.id = "growth-chat-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Open analytics assistant");
  launcher.title = "Ask about analytics";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "growth-chat-panel");
  launcher.innerHTML = '<span class="growth-chat-orb" aria-hidden="true"><span class="growth-chat-orb-core"><span class="growth-chat-data-mark growth-data-bars"><svg viewBox="0 0 32 32" focusable="false"><path d="M5 26V6M5 26H28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><rect x="9" y="17" width="4" height="9" rx="1" fill="currentColor"/><rect x="16" y="11" width="4" height="15" rx="1" fill="currentColor"/><rect x="23" y="6" width="4" height="20" rx="1" fill="currentColor"/></svg></span><span class="growth-chat-data-mark growth-data-database"><svg viewBox="0 0 32 32" focusable="false"><ellipse cx="16" cy="7" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 7v17c0 2.2 4.5 4 10 4s10-1.8 10-4V7M6 15c0 2.2 4.5 4 10 4s10-1.8 10-4M6 22c0 2.2 4.5 4 10 4s10-1.8 10-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></span><span class="growth-chat-data-mark growth-data-network"><svg viewBox="0 0 32 32" focusable="false"><path d="M8 8 23 7M8 8l4 16M23 7l2 17M12 24l13 0M8 8l17 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/><circle cx="8" cy="8" r="3" fill="currentColor"/><circle cx="23" cy="7" r="3" fill="currentColor"/><circle cx="12" cy="24" r="3" fill="currentColor"/><circle cx="25" cy="24" r="3" fill="currentColor"/></svg></span><span class="growth-chat-data-mark growth-data-trend"><svg viewBox="0 0 32 32" focusable="false"><path d="M5 26V6M5 26H28M8 21l6-6 5 3 8-10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 8h6v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="15" r="1.7" fill="currentColor"/><circle cx="19" cy="18" r="1.7" fill="currentColor"/></svg></span><span class="growth-chat-ai-mark">AI</span></span></span><span class="growth-chat-sr-only">Ask about analytics</span>';
  const greeting = document.createElement("aside");
  greeting.className = "growth-chat-greeting";
  greeting.setAttribute("aria-label", "AI assistant introduction");
  greeting.innerHTML = '<span class="growth-chat-greeting-label">AI</span>';
  const launcherDismiss = greeting.querySelector(".growth-chat-greeting-close");

  const panel = document.createElement("section");
  panel.id = "growth-chat-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Nuralam Analytics AI assistant");
  panel.setAttribute("aria-modal", "false");
  panel.innerHTML = `
    <header class="growth-chat-header">
      <div class="growth-chat-avatar" aria-hidden="true">N.A</div>
      <div class="growth-chat-heading"><strong>Nur A Alam</strong><span>AI assistant · Data science &amp; analytics</span></div>
      <button class="growth-chat-close" type="button" aria-label="Close chat">×</button>
    </header>
    <div class="growth-chat-messages" aria-live="polite" aria-relevant="additions"></div>
    <div class="growth-chat-error" hidden></div>
    <form class="growth-chat-form">
      <textarea rows="1" maxlength="800" aria-label="Your message" placeholder="Ask about services, projects or analytics..." required></textarea>
      <button class="growth-chat-send" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg></button>
    </form>
    <div class="growth-chat-footnote">Messages are sent to Cloudflare Workers AI to generate replies. This website does not retain chat transcripts. Please do not share passwords, payment details or confidential customer data. AI responses may occasionally be inaccurate. <a href="/privacy/">Privacy policy</a>.</div>
  `;
  document.body.append(launcher, greeting, panel);

  const greetingDismissedKey = "growth-chat-greeting-dismissed";
  let greetingTimer = null;
  function collapseGreeting(remember = false) {
    greeting.classList.remove("is-visible");
    if (remember) {
      try { sessionStorage.setItem(greetingDismissedKey, "1"); } catch (_) {}
    }
  }
  function expandGreeting() {
    if (panel.classList.contains("is-open")) return;
    greeting.classList.add("is-visible");
  }
  try {
    if (!sessionStorage.getItem(greetingDismissedKey)) {
      greetingTimer = window.setTimeout(expandGreeting, 12000);
    }
  } catch (_) {
    greetingTimer = window.setTimeout(expandGreeting, 12000);
  }
  greeting.addEventListener("click", openChat);

  const messagesEl = panel.querySelector(".growth-chat-messages");
  const form = panel.querySelector("form");
  const input = panel.querySelector("textarea");
  const send = panel.querySelector(".growth-chat-send");
  const close = panel.querySelector(".growth-chat-close");
  const errorBox = panel.querySelector(".growth-chat-error");
  errorBox.setAttribute("role", "alert");
  const history = [];
  let busy = false;
  let responseStateTimer = null;

  function setOrbState(state) {
    launcher.classList.remove("is-listening", "is-thinking", "is-responding");
    if (state !== "idle") launcher.classList.add("is-" + state);
  }

  function addMessage(role, text) {
    const node = document.createElement("div");
    node.className = "growth-chat-message " + role;
    node.textContent = text;
    messagesEl.appendChild(node);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return node;
  }

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  function hideError() {
    errorBox.hidden = true;
    errorBox.textContent = "";
  }


  function showLeadForm() {
    if (messagesEl.querySelector(".growth-chat-lead-card")) return;
    const card = document.createElement("div");
    card.className = "growth-chat-lead-card";
    card.innerHTML = '<div class="growth-chat-lead-intro"><strong>Tell me about your project</strong><span>Share a few details and I will send your inquiry directly to Nur.</span></div>' +
      '<form class="growth-chat-lead-form">' +
      '<label>Your name<input name="name" type="text" maxlength="100" autocomplete="name" required placeholder="Full name"></label>' +
      '<label>Business email<input name="email" type="email" maxlength="254" autocomplete="email" required placeholder="you@company.com"></label>' +
      '<label>Company <span class="growth-chat-optional">(optional)</span><input name="company" type="text" maxlength="120" autocomplete="organization" placeholder="Company name"></label>' +
      '<label>What would you like help with?<textarea name="requirements" rows="4" maxlength="3000" required placeholder="Describe your business challenge, goals, and what you need help with..."></textarea></label>' +
      '<div class="growth-chat-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>' +
      '<label class="growth-chat-consent"><input name="consent" type="checkbox" required><span>I agree to share these details and up to the eight most recent messages of this chat so Nur can respond to my project inquiry. Read the <a href="/privacy/">privacy policy</a>.</span></label>' +
      '<button class="growth-chat-lead-submit" type="submit">Send project inquiry</button>' +
      '<p class="growth-chat-lead-privacy">Your details will only be used to respond to this inquiry.</p>' +
      '</form>';
    messagesEl.appendChild(card);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    // Move focus into the newly revealed form so keyboard and screen-reader
    // users are not left on the suggestion that opened it.
    card.querySelector('input[name="name"]').focus();

    const leadForm = card.querySelector("form");
    const submit = card.querySelector(".growth-chat-lead-submit");
    leadForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (submit.disabled) return;
      const values = new FormData(leadForm);
      const payload = {
        action: "lead",
        name: String(values.get("name") || "").trim(),
        email: String(values.get("email") || "").trim(),
        company: String(values.get("company") || "").trim(),
        requirements: String(values.get("requirements") || "").trim(),
        website: String(values.get("website") || ""),
        consent: values.get("consent") === "on",
        conversation: history.slice(-8).map(item => ({ role: item.role, content: item.content }))
      };
      submit.disabled = true;
      submit.textContent = "Sending...";
      hideError();
      try {
        const response = await fetch(CHATBOT_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || "Your inquiry couldn't be sent. Please try again.");
        card.remove();
        addMessage("assistant", "Thank you for sharing your project details. Your inquiry has been sent successfully. Nur will review it and follow up using the email address you provided.");
        input.focus();
      } catch (error) {
        showError(error.message || "We couldn't send your inquiry. Please try again.");
        submit.disabled = false;
        submit.textContent = "Send project inquiry";
      }
    });
  }

  function addSuggestions() {
    const wrap = document.createElement("div");
    wrap.className = "growth-chat-suggestions";
    [
      "How can you improve repeat purchases?",
      "What is included in the Repeat Revenue Diagnostic?",
      "Which services and starting prices are available?",
      "Show me the case studies and evidence",
      "Discuss a project with Nur"
    ].forEach(label => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => {
        if (label === "Discuss a project") { showLeadForm(); return; }
        input.value = label;
        form.requestSubmit();
      });
      wrap.appendChild(button);
    });
    messagesEl.appendChild(wrap);
  }

  function openChat() {
    if (greetingTimer) window.clearTimeout(greetingTimer);
    collapseGreeting(true);
    panel.classList.add("is-open");
    if (!busy) setOrbState("listening");
    launcher.setAttribute("aria-expanded", "true");
    if (!messagesEl.childElementCount) {
      addMessage("assistant", "Welcome to Nuralam Analytics. I can explain the services, project examples, analytical approach, starting prices and how to get started. What would you like to understand?");
      addSuggestions();
      if (!configured) {
        showError("The chat interface is installed. The AI service will become available after the website owner connects the free Cloudflare Worker.");
      }
    }
    input.focus();
  }

  function closeChat() {
    panel.classList.remove("is-open");
    window.clearTimeout(responseStateTimer);
    if (!busy) setOrbState("idle");
    else launcher.classList.remove("is-listening", "is-responding");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher.addEventListener("click", () => panel.classList.contains("is-open") ? closeChat() : openChat());
  close.addEventListener("click", closeChat);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.classList.contains("is-open")) closeChat();
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message || busy) return;
    if (!configured) {
      showError("AI setup is not finished yet. The website owner needs to deploy the Cloudflare Worker and add its URL to chatbot.js.");
      return;
    }

    hideError();
    addMessage("user", message);
    history.push({ role: "user", content: message });
    input.value = "";
    input.style.height = "auto";
    busy = true;
    window.clearTimeout(responseStateTimer);
    setOrbState("thinking");
    send.disabled = true;
    const typing = document.createElement("div");
    typing.className = "growth-chat-typing";
    typing.setAttribute("role", "status");
    typing.setAttribute("aria-live", "polite");
    typing.setAttribute("aria-label", "Assistant is responding");
    typing.innerHTML = "<i></i><i></i><i></i>";
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(CHATBOT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: (() => {
            const recent = history.slice(-8);
            let total = recent.reduce((sum, item) => sum + item.content.length, 0);
            while (recent.length > 1 && total > 6000) {
              total -= recent.shift().content.length;
            }
            return recent;
          })()
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 429) throw new Error("The free usage limit has been reached for now. Please try again later.");
        if (response.status === 503) throw new Error(data.error || "The AI service is temporarily unavailable. Please try again shortly.");
        throw new Error(data.error || "The assistant couldn't respond. Please try again shortly.");
      }
      const answer = String(data.reply || "").trim();
      if (!answer) throw new Error("The assistant returned an empty response. Please try again.");
      history.push({ role: "assistant", content: answer });
      addMessage("assistant", answer);
      while (history.length > 8) history.shift();
      setOrbState("responding");
    } catch (error) {
      history.pop();
      showError(error.name === "AbortError"
        ? "The assistant is taking longer than expected. Please try again."
        : error.message || "Connection problem. Please try again.");
    } finally {
      window.clearTimeout(timeoutId);
      typing.remove();
      busy = false;
      if (panel.classList.contains("is-open")) {
        if (!launcher.classList.contains("is-responding")) setOrbState("listening");
        responseStateTimer = window.setTimeout(() => {
          if (!busy && panel.classList.contains("is-open")) setOrbState("listening");
          else if (!busy) setOrbState("idle");
        }, 1450);
      } else {
        setOrbState("idle");
      }
      send.disabled = false;
      input.focus();
    }
  });

  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 100) + "px";
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
})();