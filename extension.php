<?php

declare(strict_types=1);

final class ThreePanesViewExtension extends Minz_Extension {
	public function init(): void {
		parent::init();

		Minz_View::appendStyle($this->getFileUrl('style.css', 'css'));
		Minz_View::appendScript($this->getFileUrl('script.js', 'js'));
	}
}
