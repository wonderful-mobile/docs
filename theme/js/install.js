// Download wizard: asks which device, root manager and SUSFS (when optional),
// displays device-specific optimizations and Wonderful Kernel Manager support,
// then links the matching flashable zip and device-specific install steps.

(function () {
  "use strict";

  const root = document.getElementById("wizard");
  if (!root) return;
  const docsBase = root.dataset.docs;   // documentation site
  // this website, for assets ("..", "." or "../" -> always ends with "/")
  const siteBase = root.dataset.base.replace(/\/?$/, "/");
  const siteLogo = root.dataset.logo;
  // optional download server; empty -> use per-device files/GitHub releases
  const dlBase = (root.dataset.downloads || "").replace(/([^/])$/, "$1/");

  const state = { step: 0, device: null, root: null, susfs: null };
  let data = null;

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v === null || v === undefined) continue;
      if (k === "class") node.className = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return node;
  }

  function resolveAsset(path) {
    if (!path) return null;
    return /^https?:\/\//.test(path) ? path : siteBase + path;
  }

  const device = () => data.devices.find((d) => d.codename === state.device);
  const susfsPossible = () => {
    const d = device();
    return d && !d.susfs_bundled && d.susfs.includes(state.root);
  };

  function steps() {
    const list = ["Device", "Root"];
    if (state.root === null || susfsPossible()) list.push("SUSFS");
    list.push("Download");
    return list;
  }

  function stepName() {
    return steps()[state.step];
  }

  function go(delta) {
    state.step = Math.max(0, Math.min(steps().length - 1, state.step + delta));
    render();
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function choice({ selected, disabled, image, title, badge, badgeClass, text, onclick }) {
    return el("button", { class: "choice" + (selected ? " selected" : ""), type: "button", disabled, onclick },
      image ? el("img", { src: image, alt: "", width: 48, height: 48, loading: "lazy" }) : null,
      el("span", {},
        el("strong", {}, title, badge ? el("span", { class: badgeClass || "badge" }, badge) : null),
        el("small", {}, text)));
  }

  function nav(canNext) {
    return el("div", { class: "wizard-nav" },
      state.step > 0 ? el("button", { class: "button", type: "button", onclick: () => go(-1) }, "Back") : el("span"),
      stepName() !== "Download"
        ? el("button", { class: "button accent", type: "button", disabled: !canNext, onclick: () => go(1) }, "Next")
        : el("span"));
  }

  function deviceDetailsCard(d) {
    if (!d) return null;
    const mgr = d.manager_support;
    const mgrTagClass = mgr && mgr.level === "full" ? "tag beta" : "tag warn";
    return el("div", { class: "device-summary" },
      el("h3", {}, `${d.name} (${d.codename})`),
      mgr ? el("div", { class: "tags" },
        el("span", { class: "tag" }, d.kernel),
        el("span", { class: mgrTagClass }, mgr.label)) : null,
      mgr ? el("p", {}, mgr.detail) : null,
      d.optimizations && d.optimizations.length
        ? el("ul", {}, d.optimizations.map((item) => el("li", {}, item)))
        : null);
  }

  function questionDevice() {
    const d = device();
    return el("div", { class: "question" },
      el("h2", {}, "Which phone do you have?"),
      el("p", { class: "help" }, "Your model number is in Settings → About phone."),
      el("div", { class: "choices" },
        data.devices.map((item) => choice({
          selected: state.device === item.codename,
          image: resolveAsset(item.image),
          title: item.name,
          badge: item.manager_support ? item.manager_support.label : item.status,
          text: `${item.models} · ${item.soc} · ${item.firmware}`,
          onclick: () => {
            if (state.device !== item.codename) { state.root = null; state.susfs = null; }
            state.device = item.codename;
            if (item.roots.length === 1) {
              state.root = item.roots[0];
              state.susfs = item.susfs_bundled ? true : (item.susfs.includes(state.root) ? null : false);
            }
            render();
          },
        }))),
      deviceDetailsCard(d),
      d && d.notice ? el("div", { class: "notice" }, el("strong", {}, "Note: "), d.notice) : null,
      el("p", { class: "help" }, "Only the phones listed here are supported."),
      nav(state.device !== null));
  }

  function questionRoot() {
    const d = device();
    return el("div", { class: "question" },
      el("h2", {}, "Which root manager?"),
      el("p", { class: "help" },
        d.susfs_bundled
          ? "Current experimental builds for this device include KernelSU-Next with SUSFS and NoMount built in."
          : "The root manager is built into the kernel. Not sure? Pick KernelSU-Next, or No root if you don't need root."),
      el("div", { class: "choices" },
        Object.entries(data.roots).map(([id, r]) => choice({
          selected: state.root === id,
          image: r.logo ? siteBase + r.logo : siteLogo,
          disabled: !d.roots.includes(id),
          title: r.name,
          badge: r.recommended && d.roots.includes(id) ? "Recommended" : null,
          text: d.roots.includes(id) ? r.summary : "Not offered as a prebuilt zip for this phone yet.",
          onclick: () => {
            state.root = id;
            state.susfs = d.susfs_bundled ? true : (susfsPossible() ? state.susfs : false);
            render();
          },
        }))),
      data.note_no_kernelsu ? el("p", { class: "help" }, data.note_no_kernelsu) : null,
      nav(state.root !== null));
  }

  function questionSusfs() {
    return el("div", { class: "question" },
      el("h2", {}, "Add SUSFS?"),
      el("p", { class: "help" },
        "SUSFS hides root from apps that refuse to run on rooted phones. " +
        "It changes many parts of the kernel, so only add it if you need it. You can switch later."),
      el("div", { class: "choices" },
        choice({ selected: state.susfs === false, image: siteLogo, title: "No",
          text: `${data.roots[state.root].name} without SUSFS.`,
          onclick: () => { state.susfs = false; render(); } }),
        choice({ selected: state.susfs === true, image: siteBase + data.susfs.logo, title: "Yes, add SUSFS",
          text: `Also install the SUSFS module from the ${data.roots[state.root].name} manager.`,
          onclick: () => { state.susfs = true; render(); } })),
      nav(state.susfs !== null));
  }

  function result() {
    const d = device();
    const r = data.roots[state.root];
    const hasSusfs = d.susfs_bundled ? true : !!state.susfs;
    const variant = r.variant + (hasSusfs ? "-SUSFS" : "");
    const mapped = d.files && d.files[variant];
    const fallbackFile = `Wonderful-${d.codename}-${variant}.zip`;
    const file = mapped ? mapped.filename : fallbackFile;
    const directUrl = mapped
      ? mapped.url
      : (dlBase ? `${dlBase}${d.codename}/${fallbackFile}` : null);
    const browseUrl = d.browse_url || `https://github.com/${d.repo}/releases`;
    const installUrl = docsBase + "wonderful-kernel/install/" + (d.install_anchor || "");
    const mgr = d.manager_support;

    return el("div", { class: "question" },
      el("h2", {}, "Your download"),
      el("div", { class: "result" },
        el("dl", {},
          el("dt", {}, "Phone"), el("dd", {}, `${d.name} (${d.codename})`),
          el("dt", {}, "Root"), el("dd", {}, r.name),
          el("dt", {}, "SUSFS"), el("dd", {}, d.susfs_bundled ? "Yes (bundled with NoMount)" : (hasSusfs ? "Yes" : "No")),
          el("dt", {}, "Wonderful Manager"), el("dd", {}, mgr ? mgr.label.replace(/^Manager:\s*/, "") : "Root-only"),
          el("dt", {}, "File"), el("dd", {}, directUrl ? file : "Check releases / build from source")),
        el("div", { class: "buttons" },
          directUrl
            ? el("a", { class: "button accent", href: directUrl, target: "_blank", rel: "noopener" }, "Download flashable zip")
            : el("a", { class: "button accent", href: browseUrl, target: "_blank", rel: "noopener" }, "Open releases"),
          directUrl && browseUrl ? el("a", { class: "button", href: browseUrl, target: "_blank", rel: "noopener" }, "All files") : null,
          el("a", { class: "button", href: `https://github.com/${d.repo}`, target: "_blank", rel: "noopener" }, "Source code"))),

      deviceDetailsCard(d),

      el("h3", {}, "Next steps"),
      el("ol", { class: "flash-steps" },
        el("li", {}, "First time: follow the ", el("a", { href: installUrl }, `${d.name} install guide`), ". Already on Wonderful Kernel: follow the ", el("a", { href: docsBase + "wonderful-kernel/upgrade/" }, "upgrade guide"), "."),
        r.manager ? el("li", {}, "Install the ", el("a", { href: r.manager, target: "_blank", rel: "noopener" }, r.manager_name), ".") : null,
        hasSusfs ? el("li", {}, "Install the ", el("a", { href: data.susfs.module, target: "_blank", rel: "noopener" }, "SUSFS module"), ` from the ${r.name} manager.`) : null,
        data.manager_app ? el("li", {}, "Install ", el("a", { href: data.manager_app.url, target: "_blank", rel: "noopener" }, data.manager_app.name),
          mgr && mgr.level === "root" ? " (works in Superuser / root mode on this device)." : " for full kernel telemetry, tuning and signed build verification.") : null),
      d.notice ? el("div", { class: "notice" }, el("strong", {}, "Important: "), d.notice) : null,
      el("div", { class: "notice" },
        el("strong", {}, "Bootloader note: "),
        d.bootloader_note || "Unlocking the bootloader wipes your phone. Keep a backup of your stock boot image."),
      el("p", {}, "Full device documentation: ", el("a", { href: docsBase + d.docs }, d.name), "."),
      nav(true));
  }

  function render() {
    const names = steps();
    const body = { Device: questionDevice, Root: questionRoot, SUSFS: questionSusfs, Download: result }[stepName()]();
    root.replaceChildren(
      el("div", { class: "steps" },
        names.map((n, i) => el("span", { class: i === state.step ? "current" : i < state.step ? "done" : "" }, `${i + 1}. ${n}`))),
      body);
  }

  fetch(root.dataset.devices)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((json) => {
      data = json;
      if (data.devices.length === 1) state.device = data.devices[0].codename;
      render();
    })
    .catch(() => {
      root.replaceChildren(el("div", { class: "notice" }, "Could not load the device list. Please reload the page."));
    });
})();
