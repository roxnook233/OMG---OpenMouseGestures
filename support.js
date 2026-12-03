// Maintainer-provided public profile URLs. GitHub Sponsors may redirect until approved.
// No requests, tracking, or payment processing are performed by this file.
(() => {
  const profiles = Object.freeze({ github: "https://github.com/sponsors/roxnook233/", coffee: "https://buymeacoffee.com/roxnook", kofi: "" });
  const providers = Object.freeze({
    github: {name: "GitHub Sponsors", pattern: /^https:\/\/github\.com\/sponsors\/[A-Za-z0-9][A-Za-z0-9-]*\/?$/},
    coffee: {name: "Buy Me a Coffee", pattern: /^https:\/\/(?:www\.)?buymeacoffee\.com\/[A-Za-z0-9_-]+\/?$/},
    kofi: {name: "Ko-fi", pattern: /^https:\/\/ko-fi\.com\/[A-Za-z0-9_-]+\/?$/}
  });
  function links(config = profiles) {
    return Object.entries(providers).flatMap(([id, provider]) => {
      const url = config?.[id];
      return typeof url === "string" && !/\s/.test(url) && provider.pattern.test(url) ? [{name: provider.name, url}] : [];
    });
  }
  globalThis.OMGSupport = Object.freeze({links});
})();
