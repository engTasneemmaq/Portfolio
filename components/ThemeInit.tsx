import Script from "next/script";

export function ThemeInit() {
  const code = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();`;
  return (
    <Script id="theme-init" strategy="beforeInteractive">
      {code}
    </Script>
  );
}
