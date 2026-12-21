document.addEventListener("DOMContentLoaded", () => {

  // =================================
  // 1. FOOTER YEAR
  // =================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // =================================
  // 2. MOBILE NAVIGATION
  // =================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });

    document.addEventListener("click", event => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      }
    });
  }


  // =================================
  // 3. SCROLL PROGRESS
  // =================================

  const progress = document.getElementById("scrollProgress");

  function updateProgress() {
    if (!progress) return;

    const totalHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage =
      totalHeight > 0
        ? (window.scrollY / totalHeight) * 100
        : 0;

    progress.style.width = percentage + "%";
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();


  // =================================
  // 4. SCROLL REVEAL ANIMATIONS
  // =================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      observer.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // =================================
  // 5. ENGLISH / SOMALI LANGUAGE
  // =================================

  const languageButton = document.getElementById("lang");

  let somali = false;

  const translations = {
    en: {
      nav: ["About", "Programs", "Community", "Join us"],
      eyebrow: "TECHNOLOGY COMMUNITY · HARGEISA, SOMALILAND",
      hero: "Learn skills.<br><em>Change the world.</em>",
      lead: "XIGSAN brings students, builders and technology professionals together to learn, create and build a better connected future.",
      joinButton: "Become a member",
      discover: "Discover XIGSAN",
      proof: "The skills for changing the world.",
      aboutTitle: "A community for the people <em>building tomorrow.</em>",
      aboutText: "XIGSAN is a non-profit technology community based in Hargeisa, Somaliland. We create space for learners and experienced professionals to exchange knowledge, build useful skills and collaborate on ideas that matter.",
      joinTitle: "Your next chapter <em>starts with a connection.</em>",
      joinText: "Tell us a little about yourself. Our team will review your application and get in touch.",
      joinLink: "Find your place",
      formTitle: "Join XIGSAN",
      submit: "Send application",
      sending: "Sending application...",
      success: "Thank you! Your application has been received.",
      error: "We couldn't submit your application. Please try again or email abuujama@gmail.com.",
      role: "Your current role",
      choose: "Choose one",
      message: "Why would you like to join?",
      name: "Full name",
      email: "Email address",
      phone: "Phone / WhatsApp",
      city: "City"
    },

    so: {
      nav: ["Nagu saabsan", "Barnaamijyada", "Bulshada", "Nagu soo biir"],
      eyebrow: "BULSHADA TIGNOOLAJIYADDA · HARGEISA, SOMALILAND",
      hero: "Baro xirfado.<br><em>Beddel dunida.</em>",
      lead: "XIGSAN waxay isu keentaa ardayda, hal-abuurayaasha iyo xirfadlayaasha tignoolajiyadda si ay wax u bartaan, wax u abuuraan una dhisaan mustaqbal wanaagsan.",
      joinButton: "Noqo xubin",
      discover: "Baro XIGSAN",
      proof: "Xirfadaha lagu beddelayo dunida.",
      aboutTitle: "Bulsho loogu talagalay dadka <em>dhisaya berrito.</em>",
      aboutText: "XIGSAN waa bulsho aan macaash doon ahayn oo tignoolajiyadda ku shaqaysa, kuna salaysan Hargeysa, Somaliland. Waxaan abuurnaa fursado waxbarasho, wadaagis aqoon iyo iskaashi.",
      joinTitle: "Cutubkaaga xiga <em>wuxuu ka bilaabmaa xidhiidh.</em>",
      joinText: "Wax yar nooga sheeg naftaada. Kooxdayadu waxay dib u eegi doontaa codsigaaga.",
      joinLink: "Meeshaada hel",
      formTitle: "Ku biir XIGSAN",
      submit: "Dir codsiga",
      sending: "Codsiga waa la dirayaa...",
      success: "Mahadsanid! Codsigaaga waa la helay.",
      error: "Codsiga lama dirin. Fadlan mar kale isku day ama email noo soo dir.",
      role: "Doorkaaga hadda",
      choose: "Dooro mid",
      message: "Maxaad u rabtaa inaad nagu soo biirto?",
      name: "Magaca oo buuxa",
      email: "Cinwaanka emailka",
      phone: "Telefoon / WhatsApp",
      city: "Magaalada"
    }
  };

  function setLanguage() {

    const t = somali ? translations.so : translations.en;

    document.documentElement.lang = somali ? "so" : "en";

    if (languageButton) {
      languageButton.textContent = somali ? "EN" : "SO";
      languageButton.setAttribute(
        "aria-label",
        somali ? "Switch to English" : "U beddel Af-Soomaali"
      );
    }

    const nav = document.querySelectorAll(".nav-links a");

    nav.forEach((link, index) => {
      if (t.nav[index]) link.textContent = t.nav[index];
    });

    const heroHeading = document.querySelector(".hero h1");
    if (heroHeading) heroHeading.innerHTML = t.hero;

    const lead = document.querySelector(".hero .lead");
    if (lead) lead.textContent = t.lead;

    const heroEyebrow = document.querySelector(".hero .eyebrow");
    if (heroEyebrow) {
      heroEyebrow.innerHTML = "<i></i> " + t.eyebrow;
    }

    const heroButtons = document.querySelectorAll(".hero-actions a");

    if (heroButtons[0]) {
      heroButtons[0].innerHTML = t.joinButton + " <span>↗</span>";
    }

    if (heroButtons[1]) {
      heroButtons[1].innerHTML = t.discover + " <span>→</span>";
    }

    const proof = document.querySelector(".proof");
    if (proof) proof.innerHTML = "<span>✦</span> " + t.proof;

    const aboutHeading = document.querySelector("#about .section-heading h2");
    if (aboutHeading) aboutHeading.innerHTML = t.aboutTitle;

    const aboutText = document.querySelector("#about .section-heading p");
    if (aboutText) aboutText.textContent = t.aboutText;

    const joinHeading = document.querySelector(".join-copy h2");
    if (joinHeading) joinHeading.innerHTML = t.joinTitle;

    const joinParagraph = document.querySelector(".join-copy > p");
    if (joinParagraph) joinParagraph.textContent = t.joinText;

    const communityButton = document.querySelector(".community-band .btn");
    if (communityButton) {
      communityButton.innerHTML = t.joinLink + " <span>↗</span>";
    }

    const formHeading = document.querySelector(".form-heading h3");
    if (formHeading) formHeading.textContent = t.formTitle;

    const form = document.getElementById("apply");

    if (form) {
      const labels = form.querySelectorAll("label");

      labels.forEach(label => {
        const input = label.querySelector("input, select, textarea");

        if (!input) return;

        const fieldName = input.name;

        if (fieldName === "full_name") {
          label.childNodes[0].textContent = t.name + " *";
        }

        if (fieldName === "email") {
          label.childNodes[0].textContent = t.email + " *";
        }

        if (fieldName === "phone") {
          label.childNodes[0].textContent = t.phone;
        }

        if (fieldName === "city") {
          label.childNodes[0].textContent = t.city;
        }

        if (fieldName === "experience") {
          label.childNodes[0].textContent = t.role + " *";
        }

        if (fieldName === "message") {
          label.childNodes[0].textContent = t.message;
        }

        if (fieldName === "experience") {
          input.options[0].textContent = t.choose;
        }
      });
    }

    const submitLabel = document.querySelector(".submit-label");
    if (submitLabel) submitLabel.textContent = t.submit;
  }

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      somali = !somali;
      setLanguage();
    });
  }


  // =================================
  // 6. MEMBERSHIP APPLICATION
  // =================================

  const form = document.getElementById("apply");
  const status = document.getElementById("status");

  if (form && status) {

    form.addEventListener("submit", async event => {

      event.preventDefault();

      const config = window.XIGSAN_CONFIG;

      const submitButton = form.querySelector(
        'button[type="submit"]'
      );

      const submitLabel = form.querySelector(".submit-label");

      const t = somali ? translations.so : translations.en;

      if (
        !config ||
        !config.supabaseUrl ||
        !config.supabaseAnonKey ||
        config.supabaseUrl.includes("YOUR-PROJECT") ||
        config.supabaseAnonKey.includes("YOUR_SUPABASE")
      ) {
        status.textContent =
          "Application system is not connected. Please contact our team.";

        return;
      }

      if (!window.supabase) {
        status.textContent =
          "The application service could not load. Please refresh and try again.";

        return;
      }

      if (submitButton) submitButton.disabled = true;

      if (submitLabel) {
        submitLabel.textContent = t.sending;
      }

      status.textContent = t.sending;

      try {

        const supabaseClient = window.supabase.createClient(
          config.supabaseUrl,
          config.supabaseAnonKey
        );

        const application = Object.fromEntries(
          new FormData(form)
        );

        const { error } = await supabaseClient.functions.invoke(
          config.applicationFunctionName || "submit-application",
          {
            body: application
          }
        );

        if (error) throw error;

        status.textContent = t.success;

        status.style.color = "#a9e7b5";

        form.reset();

      } catch (error) {

        console.error("XIGSAN application error:", error);

        status.textContent = t.error;

        status.style.color = "#ffaaaa";

      } finally {

        if (submitButton) submitButton.disabled = false;

        if (submitLabel) {
          submitLabel.textContent = t.submit;
        }
      }
    });
  }

});
