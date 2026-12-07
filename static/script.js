(function () {
	'use strict';

	var syncQueued = false;
	var lastActive = null;

	function eligible(stream) {
		return (
			stream.classList.contains('reader') ||
			(stream.classList.contains('normal') && stream.classList.contains('hide_posts'))
		);
	}

	function activeArticle() {
		return document.querySelector('main#stream .flux.active');
	}

	// Collapse like FreshRSS's own toggle does (toggleContent() on the same
	// article): drop 'active' only and keep 'current', so keyboard
	// navigation (next/previous) continues from this article.
	function closeArticle() {
		var open = activeArticle();
		if (open) {
			open.classList.remove('active');
		}
	}

	function closeButton() {
		var el = document.getElementById('tpv-close-article');
		if (el) {
			return el;
		}
		el = document.createElement('div');
		el.id = 'tpv-close-article';
		el.innerHTML = '<button type="button" aria-label="Close article" title="Close article (Esc)">✕</button>';
		el.querySelector('button').addEventListener('click', closeArticle);
		return el;
	}

	// The pane sits right below FreshRSS's header; its height differs per theme.
	function updateHeaderOffset() {
		var header = document.querySelector('header.header');
		if (header && header.offsetHeight > 0) {
			document.documentElement.style.setProperty('--tpv-top', header.offsetHeight + 'px');
		}
	}

	function focusPane(article) {
		var content = article.querySelector('.flux_content');
		if (!content) {
			return;
		}
		if (!content.hasAttribute('tabindex')) {
			content.setAttribute('tabindex', '-1');
		}
		content.setAttribute('role', 'region');
		content.setAttribute('aria-label', 'Article');
		content.focus({ preventScroll: true });
	}

	function sync() {
		syncQueued = false;
		var stream = document.querySelector('main#stream');
		if (!stream) {
			return;
		}
		if (!eligible(stream)) {
			stream.classList.remove('tpv-open');
			lastActive = null;
			return;
		}
		if (!document.getElementById('tpv-close-article')) {
			stream.appendChild(closeButton());
		}
		var active = stream.querySelector('.flux.active');
		stream.classList.toggle('tpv-open', !!active);

		// Move keyboard focus into the pane when a different article opens,
		// so arrow keys / Page Down scroll the article, not the list.
		if (active && active !== lastActive && window.matchMedia('(min-width: 841px)').matches) {
			focusPane(active);
		}
		lastActive = active;
	}

	// FreshRSS changes classes inside #stream constantly (read state,
	// lazy-loading, scrolling). Only changes on an article (.flux) matter,
	// and several of them per frame collapse into one sync().
	function onMutations(mutations) {
		if (syncQueued) {
			return;
		}
		for (var i = 0; i < mutations.length; i++) {
			var target = mutations[i].target;
			if (target.id === 'stream' || (target.classList && target.classList.contains('flux'))) {
				syncQueued = true;
				window.requestAnimationFrame(sync);
				return;
			}
		}
	}

	function onKeydown(ev) {
		if (ev.key !== 'Escape' || ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) {
			return;
		}
		var stream = document.querySelector('main#stream.tpv-open');
		if (!stream) {
			return;
		}
		var t = ev.target;
		if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) {
			return;
		}
		closeArticle();
		ev.preventDefault();
	}

	function init() {
		updateHeaderOffset();
		window.addEventListener('resize', updateHeaderOffset);
		document.addEventListener('keydown', onKeydown);

		sync();
		var stream = document.querySelector('main#stream');
		if (!stream) {
			return;
		}
		new MutationObserver(onMutations).observe(stream, {
			attributes: true,
			attributeFilter: ['class'],
			subtree: true,
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
