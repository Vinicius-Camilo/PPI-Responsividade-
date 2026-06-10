const menuButton = document.getElementById('menuButton');
const menu = document.getElementById('menu');
const themeButton = document.getElementById('themeButton');

const storedTheme = localStorage.getItem('theme');
const browserPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = storedTheme || (browserPrefersDark ? 'dark' : 'light');

document.body.dataset.theme = initialTheme;

if (themeButton) {
	const syncThemeButton = () => {
		const isDark = document.body.dataset.theme === 'dark';
		themeButton.setAttribute('aria-pressed', String(isDark));
		themeButton.setAttribute('aria-label', isDark ? 'Alternar para modo claro' : 'Alternar modo escuro');
		themeButton.innerHTML = isDark ? '<i class="ph ph-sun"></i>' : '<i class="ph ph-moon"></i>';
	};

	syncThemeButton();

	themeButton.addEventListener('click', () => {
		const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
		document.body.dataset.theme = nextTheme;
		localStorage.setItem('theme', nextTheme);
		syncThemeButton();
	});
}

if (menuButton && menu) {
	menuButton.addEventListener('click', () => {
		const isOpen = menu.classList.toggle('is-open');
		menuButton.setAttribute('aria-expanded', String(isOpen));
	});

	menu.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => {
			menu.classList.remove('is-open');
			menuButton.setAttribute('aria-expanded', 'false');
		});
	});
}
