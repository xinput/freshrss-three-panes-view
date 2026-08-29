(function () {
	'use strict';

	function eligible(stream) {
		return (
			stream.classList.contains('reader') ||
			(stream.classList.contains('normal') && stream.classList.contains('hide_posts'))
		);
	}

	function closeButton() {
		var el = document.getElementById('tpv-close-article');
		if (el) {
			return el;
		}
		el = document.createElement('div');
		el.id = 'tpv-close-article';
		el.innerHTML = '<button type="button" aria-label="Close article">✕</button>';
		el.querySelector('button').addEventListener('click', function () {
			var open = document.querySelector('main#stream .flux.active');
			if (open) {
				open.classList.remove('active', 'current');
			}
		});
		return el;
	}

	function sync() {
		var stream = document.querySelector('main#stream');
		if (!stream) {
			return;
		}
		if (!eligible(stream)) {
			stream.classList.remove('tpv-open');
			return;
		}
		if (!document.getElementById('tpv-close-article')) {
			stream.appendChild(closeButton());
		}
		var open = !!stream.querySelector('.flux.active');
		stream.classList.toggle('tpv-open', open);
	}

	function init() {
		sync();
		var stream = document.querySelector('main#stream');
		if (!stream) {
			return;
		}
		new MutationObserver(sync).observe(stream, {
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
