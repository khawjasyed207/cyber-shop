/* ==========================================================================
   Cyber Hardware Lab — Catalogue & Detail Application Logic
   Vanilla ES5/ES6-compatible JS, relative paths only for GitHub Pages.
   ========================================================================== */

(function () {
  "use strict";

  var categories = Array.isArray(window.CYBER_LAB_CATEGORIES) ? window.CYBER_LAB_CATEGORIES : [];
  var devices = Array.isArray(window.CYBER_LAB_DEVICES) ? window.CYBER_LAB_DEVICES : [];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createPendingMarkup(device) {
    var expectedFile = device.pendingFilename || ("images/devices/" + device.id + ".jpg");
    return (
      '<div class="photo-pending" role="img" aria-label="Photo pending for ' + escapeHtml(device.name) + '">' +
        '<svg class="photo-pending-icon" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="3" y="5" width="18" height="14" rx="2"></rect>' +
          '<circle cx="8.5" cy="10.5" r="1.5"></circle>' +
          '<path d="M21 15l-5-5L5 19"></path>' +
        '</svg>' +
        '<span class="photo-pending-title">Photo pending</span>' +
        '<code class="photo-pending-file">' + escapeHtml(expectedFile) + '</code>' +
      '</div>'
    );
  }

  function createMediaMarkup(device, eager) {
    if (device.image) {
      var loadingAttr = eager ? "eager" : "lazy";
      var expectedFile = device.pendingFilename || device.image;
      return (
        '<img src="./' + escapeHtml(device.image) + '" ' +
          'alt="' + escapeHtml(device.name) + ' hardware photograph" ' +
          'loading="' + loadingAttr + '" ' +
          'decoding="async" ' +
          'data-pending-file="' + escapeHtml(expectedFile) + '" ' +
          'data-device-name="' + escapeHtml(device.name) + '" />'
      );
    }
    return createPendingMarkup(device);
  }

  function bindImageFallbacks(container) {
    if (!container) return;
    var imgs = container.querySelectorAll("img[data-pending-file]");
    imgs.forEach(function (img) {
      img.addEventListener("error", function () {
        var parent = img.parentElement;
        if (!parent) return;
        parent.innerHTML = createPendingMarkup({
          name: img.getAttribute("data-device-name") || "Hardware device",
          pendingFilename: img.getAttribute("data-pending-file") || ""
        });
      }, { once: true });
    });
  }

  function buildDeviceCard(device) {
    return (
      '<a class="device-card" href="./device.html?id=' + encodeURIComponent(device.id) + '">' +
        '<div class="card-media">' +
          createMediaMarkup(device, false) +
        '</div>' +
        '<div class="card-body">' +
          '<p class="card-category">' + escapeHtml(device.category) + '</p>' +
          '<h3 class="card-title">' + escapeHtml(device.name) + '</h3>' +
          '<p class="card-desc">' + escapeHtml(device.summary) + '</p>' +
          '<div class="card-footer">' +
            '<span class="card-role">' + escapeHtml(device.shortRole) + '</span>' +
            '<span class="card-arrow" aria-hidden="true">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
                '<path d="M5 12h14"></path>' +
                '<path d="M13 5l7 7-7 7"></path>' +
              '</svg>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</a>'
    );
  }

  /* ========================================================================
     Home Page: Search, Category Filters & Dynamic Catalogue Grid
     ======================================================================== */
  function initCataloguePage() {
    var gridEl = document.getElementById("device-grid");
    var filtersEl = document.getElementById("category-filters");
    var searchInput = document.getElementById("search-input");
    var searchClearBtn = document.getElementById("search-clear-btn");
    var resultsSummaryEl = document.getElementById("results-summary");
    var clearFiltersBtn = document.getElementById("clear-filters-btn");
    var emptyStateEl = document.getElementById("empty-state");
    var emptyResetBtn = document.getElementById("empty-reset-btn");
    var emptyDescEl = document.getElementById("empty-state-desc");
    var headerSearchTrigger = document.getElementById("header-search-trigger");

    if (!gridEl || !filtersEl) return;

    var urlParams = new URLSearchParams(window.location.search);
    var initialCategory = urlParams.get("category") || "all";
    var hasValidInitialCategory = initialCategory === "all" || categories.some(function (c) {
      return c.id === initialCategory;
    });

    var state = {
      categoryId: hasValidInitialCategory ? initialCategory : "all",
      query: urlParams.get("q") || ""
    };

    if (searchInput && state.query) {
      searchInput.value = state.query;
    }

    function getCategoryCount(catId) {
      if (catId === "all") return devices.length;
      return devices.filter(function (d) { return d.categoryId === catId; }).length;
    }

    function matchesQuery(device, q) {
      if (!q) return true;
      var needle = q.toLowerCase().trim();
      if (!needle) return true;
      var haystack = [
        device.name,
        device.category,
        device.shortRole,
        device.summary,
        device.whatItDoes,
        device.practicalExample,
        device.compatibility,
        (device.features || []).join(" "),
        (device.uses || []).join(" ")
      ].join(" ").toLowerCase();

      var terms = needle.split(/\s+/);
      return terms.every(function (term) {
        return haystack.indexOf(term) !== -1;
      });
    }

    function renderFilters() {
      var buttonsHtml = [
        '<button type="button" class="filter-btn' + (state.categoryId === "all" ? " is-active" : "") + '" data-category="all" aria-pressed="' + (state.categoryId === "all") + '">' +
          '<span>All devices</span>' +
          '<span class="filter-count">' + getCategoryCount("all") + '</span>' +
        '</button>'
      ];

      categories.forEach(function (cat) {
        var active = state.categoryId === cat.id;
        buttonsHtml.push(
          '<button type="button" class="filter-btn' + (active ? " is-active" : "") + '" data-category="' + escapeHtml(cat.id) + '" aria-pressed="' + active + '">' +
            '<span>' + escapeHtml(cat.name) + '</span>' +
            '<span class="filter-count">' + getCategoryCount(cat.id) + '</span>' +
          '</button>'
        );
      });

      filtersEl.innerHTML = buttonsHtml.join("");
    }

    function getCategoryNameById(catId) {
      var found = categories.find(function (c) { return c.id === catId; });
      return found ? found.name : "All devices";
    }

    function renderCatalogue() {
      var filtered = devices.filter(function (device) {
        var catMatch = state.categoryId === "all" || device.categoryId === state.categoryId;
        return catMatch && matchesQuery(device, state.query);
      });

      var isFiltered = state.categoryId !== "all" || state.query.trim().length > 0;

      if (searchClearBtn) {
        searchClearBtn.hidden = state.query.length === 0;
      }

      if (clearFiltersBtn) {
        clearFiltersBtn.hidden = !isFiltered;
      }

      if (resultsSummaryEl) {
        var catLabel = state.categoryId === "all" ? "" : " in <strong>" + escapeHtml(getCategoryNameById(state.categoryId)) + "</strong>";
        var queryLabel = state.query.trim() ? ' matching &ldquo;<strong>' + escapeHtml(state.query.trim()) + '</strong>&rdquo;' : "";
        resultsSummaryEl.innerHTML =
          "Showing <strong>" + filtered.length + "</strong> of <strong>" + devices.length + "</strong> devices" + catLabel + queryLabel + ".";
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = "";
        gridEl.hidden = true;
        if (emptyStateEl) {
          emptyStateEl.hidden = false;
          if (emptyDescEl) {
            emptyDescEl.textContent =
              'No devices matched "' + (state.query.trim() || getCategoryNameById(state.categoryId)) + '". Clear your filters or try another term such as "USB", "NFC", "SWD", or "write blocker".';
          }
        }
      } else {
        if (emptyStateEl) emptyStateEl.hidden = true;
        gridEl.hidden = false;
        gridEl.innerHTML = filtered.map(buildDeviceCard).join("");
        bindImageFallbacks(gridEl);
      }
    }

    function resetAllFilters() {
      state.categoryId = "all";
      state.query = "";
      if (searchInput) searchInput.value = "";
      renderFilters();
      renderCatalogue();
    }

    filtersEl.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-category]");
      if (!btn) return;
      state.categoryId = btn.getAttribute("data-category") || "all";
      renderFilters();
      renderCatalogue();
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value;
        renderCatalogue();
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener("click", function () {
        state.query = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        renderCatalogue();
      });
    }

    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener("click", resetAllFilters);
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", function () {
        resetAllFilters();
        if (searchInput) searchInput.focus();
      });
    }

    if (headerSearchTrigger && searchInput) {
      headerSearchTrigger.addEventListener("click", function (event) {
        event.preventDefault();
        var catalogue = document.getElementById("catalogue");
        if (catalogue) {
          catalogue.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        setTimeout(function () {
          searchInput.focus({ preventScroll: true });
        }, 250);
      });
    }

    renderFilters();
    renderCatalogue();
  }

  /* ========================================================================
     Device Detail Page: device.html?id=<device-id>
     ======================================================================== */
  function initDetailPage() {
    var rootEl = document.getElementById("device-detail-root");
    if (!rootEl) return;

    var breadcrumbEl = document.getElementById("detail-breadcrumb");
    var params = new URLSearchParams(window.location.search);
    var deviceId = params.get("id") || "";
    var device = devices.find(function (d) { return d.id === deviceId; });

    if (!device) {
      document.title = "Device not found — Cyber Hardware Lab";
      if (breadcrumbEl) breadcrumbEl.textContent = "Catalogue / Unknown device";
      rootEl.innerHTML =
        '<div class="empty-state">' +
          '<h1 class="empty-state-title">Device not found</h1>' +
          '<p class="empty-state-text">No hardware entry matched the requested link. Choose a device from the main Cyber Hardware Lab catalogue.</p>' +
          '<a class="btn-navy" href="./index.html">Return to catalogue</a>' +
        '</div>';
      return;
    }

    document.title = device.name + " — Cyber Hardware Lab";
    if (breadcrumbEl) {
      breadcrumbEl.textContent = device.category + " / " + device.name;
    }

    var featuresHtml = (device.features || []).slice(0, 4).map(function (feat) {
      return "<li>" + escapeHtml(feat) + "</li>";
    }).join("");

    var captionHtml = device.image
      ? '<span>Source: ' + escapeHtml(device.imageCredit || "Verified local asset") + '</span><span>File: <code>' + escapeHtml(device.image) + '</code></span>'
      : '<span>Photo pending — supply exact-model image as <code>' + escapeHtml(device.pendingFilename || ("images/devices/" + device.id + ".jpg")) + '</code></span>';

    var related = devices.filter(function (d) {
      return d.categoryId === device.categoryId && d.id !== device.id;
    }).slice(0, 3);

    var relatedHtml = related.length
      ? '<section class="related-section" aria-labelledby="related-heading">' +
          '<h2 id="related-heading" class="related-heading">More in ' + escapeHtml(device.category) + '</h2>' +
          '<div class="related-grid">' + related.map(buildDeviceCard).join("") + '</div>' +
        '</section>'
      : "";

    var sharePath = "./device.html?id=" + encodeURIComponent(device.id);

    rootEl.innerHTML =
      '<article class="detail-grid">' +
        '<div class="detail-media-card">' +
          '<div class="detail-photo-frame">' +
            createMediaMarkup(device, true) +
          '</div>' +
          '<div class="detail-photo-caption">' +
            captionHtml +
          '</div>' +
        '</div>' +
        '<div class="detail-info">' +
          '<p class="detail-category">' + escapeHtml(device.category) + ' &middot; ' + escapeHtml(device.shortRole) + '</p>' +
          '<h1 class="detail-title">' + escapeHtml(device.name) + '</h1>' +
          '<p class="detail-summary">' + escapeHtml(device.summary) + '</p>' +
          '<div class="detail-share-row">' +
            '<button type="button" id="copy-share-btn" class="copy-link-btn">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>' +
                '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>' +
              '</svg>' +
              '<span id="copy-share-label">Copy shareable link</span>' +
            '</button>' +
            '<span class="share-url-preview">' + escapeHtml(sharePath) + '</span>' +
          '</div>' +
          '<section class="detail-block">' +
            '<h2>What it does</h2>' +
            '<p>' + escapeHtml(device.whatItDoes) + '</p>' +
          '</section>' +
          '<section class="detail-block">' +
            '<h2>Key features</h2>' +
            '<ul class="feature-list">' + featuresHtml + '</ul>' +
          '</section>' +
          '<section class="detail-block example-box">' +
            '<h2>Practical lab example</h2>' +
            '<p>' + escapeHtml(device.practicalExample) + '</p>' +
          '</section>' +
          (device.compatibility
            ? '<section class="detail-block">' +
                '<h2>Compatibility</h2>' +
                '<p>' + escapeHtml(device.compatibility) + '</p>' +
              '</section>'
            : '') +
        '</div>' +
      '</article>' +
      relatedHtml;

    bindImageFallbacks(rootEl);

    var copyBtn = document.getElementById("copy-share-btn");
    var copyLabel = document.getElementById("copy-share-label");
    if (copyBtn && copyLabel) {
      copyBtn.addEventListener("click", function () {
        var fullUrl = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullUrl).then(function () {
            copyLabel.textContent = "Link copied";
            setTimeout(function () { copyLabel.textContent = "Copy shareable link"; }, 2000);
          }).catch(function () {
            copyLabel.textContent = fullUrl;
          });
        } else {
          copyLabel.textContent = fullUrl;
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCataloguePage();
    initDetailPage();
  });
})();
