// Contact form: builds a pre-written email and opens it in the visitor's mail app.
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var to = form.dataset.to;
  var status = document.getElementById("form-status");

  var checks = {
    name: function (v) { return v ? "" : "Please add your name."; },
    email: function (v) {
      if (!v) return "Please add your email so I can reply.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "That email address doesn't look quite right.";
    },
    subject: function (v) { return v ? "" : "Please add a subject."; },
    message: function (v) { return v ? "" : "Please write a message."; }
  };

  function validate(field) {
    var el = form.elements[field];
    var msg = checks[field](el.value.trim());
    document.getElementById(field + "-error").textContent = msg;
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  Object.keys(checks).forEach(function (f) {
    form.elements[f].addEventListener("blur", function () { if (this.value) validate(f); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = Object.keys(checks);
    var ok = fields.map(validate).every(Boolean);
    if (!ok) {
      var firstBad = fields.find(function (f) { return form.elements[f].getAttribute("aria-invalid") === "true"; });
      form.elements[firstBad].focus();
      status.textContent = "";
      return;
    }
    var v = function (f) { return form.elements[f].value.trim(); };
    var body = v("message") + "\r\n\r\n—\r\n" + v("name") + "\r\n" + v("email");
    var href = "mailto:" + to + "?subject=" + encodeURIComponent(v("subject")) + "&body=" + encodeURIComponent(body);
    window.location.href = href;
    status.textContent = "Your email app should open with the message ready — just press send. Nothing opened? Copy the address on the right instead.";
  });

  var copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var done = function () { copyBtn.textContent = "Copied"; setTimeout(function () { copyBtn.textContent = "Copy"; }, 2000); };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(to).then(done, function () { window.prompt("Copy this address:", to); });
      } else {
        window.prompt("Copy this address:", to);
      }
    });
  }
})();
