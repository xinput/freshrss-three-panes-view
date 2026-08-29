(function () {
	'use strict';

	function closeButton() {
		var el = document.getElementById('tpv-close-article');
		if (el) {
			return el;
		}
		el = document.createElement('div');
		el.id = 'tpv-close-article';
		el.innerHTML = '<button type="button" aria-label="Close article">✕</button>';
		el.querySelector('button').addEventListener('click', function () {
			var current = document.querySelector('#stream.reader .flux.current');
			if (current) {
				current.classList.remove('current', 'active');
			}
		});
		return el;
	}

	function sync() {
		var stream = document.querySelector('#stream.reader');
		if (!stream) {
			return;
		}
		if (!document.getElementById('tpv-close-article')) {
			stream.appendChild(closeButton());
		}
		var open = !!stream.querySelector('.flux.current');
		stream.classList.toggle('tpv-open', open);
	}

	function init() {
		sync();
		var stream = document.querySelector('#stream.reader');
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
