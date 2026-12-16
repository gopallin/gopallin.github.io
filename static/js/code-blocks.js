(function () {
  // GitHub Octicons: copy-16, check-16
  var COPY_ICON =
    '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>';
  var CHECK_ICON =
    '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"></path></svg>';

  function setCopyState(button, copied) {
    var text = copied ? "Copied!" : "Copy";
    button.innerHTML = copied ? CHECK_ICON : COPY_ICON;
    button.title = text;
    button.setAttribute("aria-label", text);
  }

  function copyCode(button, code) {
    navigator.clipboard.writeText(code.textContent).then(function () {
      setCopyState(button, true);
      setTimeout(function () {
        setCopyState(button, false);
      }, 1500);
    });
  }

  function enhanceCodeBlocks() {
    document.querySelectorAll(".markdown-body pre").forEach(function (pre) {
      var code = pre.querySelector("code");
      if (!code || pre.parentElement.classList.contains("code-block")) {
        return;
      }

      var details = document.createElement("details");
      details.className = "code-block";
      // Hugo puts fence attributes such as {open=true} on the wrapper div.
      var wrapper = pre.closest(".highlight");
      details.open = !!wrapper && wrapper.getAttribute("open") === "true";

      var summary = document.createElement("summary");
      var label = document.createElement("span");
      var language = code.className.match(/language-([\w+-]+)/);
      label.textContent = language ? language[1] : "Code";

      var copyButton = document.createElement("button");
      copyButton.type = "button";
      copyButton.className = "code-block-copy";
      setCopyState(copyButton, false);
      copyButton.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        copyCode(copyButton, code);
      });

      summary.append(label, copyButton);
      details.append(summary, pre.cloneNode(true));
      pre.replaceWith(details);
    });
  }

  document.addEventListener("DOMContentLoaded", enhanceCodeBlocks);
})();
