# Pre-Existing Issues Log - Century Cinemax Clone

This log documents the pre-existing technical issues, performance bottlenecks, and visual design bugs discovered during the deep audit of the cloned Century Cinemax website.

---

## Technical & Performance Issues

| Issue ID | Severity | File / Component | Description | Impact |
|---|---|---|---|---|
| **ISSUE-01** | **High** | `showing/index.html`<br>`soon/index.html`<br>`index.html` | Movie posters are encoded directly inside JavaScript as inline Base64 JPEGs. | High page load times due to HTML bloat (~200KB per page). |
| **ISSUE-02** | **High** | Main Theme Layout | Heavily render-blocking scripts loaded simultaneously (jQuery 3.7.1, jQuery UI 1.13.3, Slider Revolution 6.7.18, Bootstrap 4.6.2). | Poor mobile performance and slow Time to Interactive (TTI). |
| **ISSUE-03** | **Medium** | WooCommerce Core | Standard e-commerce templates (Cart, Checkout, My Account) are initialized in the background but are unused and unlinked. | Database queries and styles load in vain, causing unnecessary server and browser overhead. |
| **ISSUE-04** | **Medium** | header.php / top-bar | The YouTube social link in the header top bar points back to `/index.html` instead of a custom channel. | Broken social redirection link. |
| **ISSUE-05** | **Low** | `acacia.html` | A file named `acacia.html` is present in the root but contains a WordPress "Page Not Found" 404 layout. | Dead page in root folder. |
| **ISSUE-06** | **Low** | `whatsapp-button.js` | WhatsApp configuration script loads inline GDPR status overrides and timezone parameters dynamically in the DOM. | Difficult to maintain and customize for different branches. |
