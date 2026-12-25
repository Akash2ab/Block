(() => {
    const BLOCKED = 'crn77.com';
    localStorage.setItem('animeflix_last_ad_redirect_time', '99999999999999');
    const origOpen = window.open;
    window.open = (url, ...args) => (String(url).includes(BLOCKED) ? { closed: false } : origOpen(url, ...args));
    const origClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
        if (this.href && this.href.includes(BLOCKED)) return;
        return origClick.apply(this, arguments);
    };
    console.log('Blocked:', BLOCKED);
})();
