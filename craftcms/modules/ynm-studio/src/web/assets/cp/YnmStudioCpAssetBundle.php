<?php
namespace modules\ynmstudio\web\assets\cp;

use craft\web\AssetBundle;
use craft\web\assets\cp\CpAsset;

/**
 * Undocumented class
 */
class YnmStudioCpAssetBundle extends AssetBundle
{
    // =Static
    // =========================================================================

    // =Properties
    // =========================================================================

    // =Public Methods
    // =========================================================================

    /**
     * @inheritdoc
     */
    public function init()
    {
        // define the path that your publishable resources live
        $this->sourcePath = __DIR__.'/dist';

        // define the dependencies
        $this->depends = [
            CpAsset::class,
        ];

        // define the relative path to CSS/JS files that should be registered with the page
        // when this asset bundle is registered
        $this->css = [ 'css/ynm-studio-cp.css' ];
        $this->js = [ 'js/ynm-studio-cp.js' ];

        parent::init();
    }

    // =Protected Methods
    // =========================================================================


}
