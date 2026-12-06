document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('a[href]').forEach(link => {
        const url = new URL(link.href, window.location.href);

        if (url.hostname !== window.location.hostname) {
            link.setAttribute('title', url.href);
        }
    });
});
