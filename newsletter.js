/* newsletter.js: sends footer sign-ups to your inbox using Web3Forms.
   1) Get a free access key at https://web3forms.com (they email it to you).
   2) Paste it below. The key is safe to keep in this file. */
(() => {
  const ACCESS_KEY = "06aeb3d5-8a5b-40b2-b138-7c6cdca481a6";
  let sending = false;

  // Capture phase on document: this runs BEFORE the old "THANK YOU" code in fashion.js,
  // and stopPropagation keeps that old code from clearing the box before we read it.
  document.addEventListener(
    "submit",
    async (e) => {
      const form = e.target;
      if (!form || form.id !== "newsForm") return;
      e.preventDefault();
      e.stopPropagation();
      if (sending) return;

      const input = form.querySelector("input[type='email']");
      const button = form.querySelector("button");
      const email = input.value.trim();
      if (!email) return;

      if (ACCESS_KEY.startsWith("PASTE_")) {
        console.warn("newsletter.js: add your Web3Forms access key first.");
        input.value = "";
        input.placeholder = "SETUP NEEDED";
        return;
      }

      const say = (text, ms) => {
        input.value = "";
        input.placeholder = text;
        if (ms) setTimeout(() => (input.placeholder = "EMAIL"), ms);
      };

      sending = true;
      button.disabled = true;
      say("SENDING...");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: ACCESS_KEY,
            subject: "New FRZN newsletter sign-up",
            from_name: "FRZN Website",
            email: email,
            message: "New newsletter sign-up: " + email,
            page: location.pathname,
          }),
        });
        const data = await res.json();
        console.log("Web3Forms said:", data);
        data.success ? say("THANK YOU", 4000) : say("TRY AGAIN", 4000);
      } catch (err) {
        console.error("Newsletter error:", err);
        say("TRY AGAIN", 4000);
      } finally {
        sending = false;
        button.disabled = false;
      }
    },
    true,
  );
})();
