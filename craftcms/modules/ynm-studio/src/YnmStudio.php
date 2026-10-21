<?php

namespace modules\ynmstudio;

use Craft;
use craft\helpers\ArrayHelper;
use ynmstudio\craftutils\base\Module;
use ynmstudio\craftutils\web\twig\variables\YnmTwigVariable;

use modules\ynmstudio\models\Settings;
use modules\ynmstudio\web\twig\variables\YnmStudioTwigVariable;
use yii\base\InvalidConfigException;

/**
 * Yii module extending Craft-CMS with project-specific functionality
 */
class YnmStudio extends Module
{
    // =Static
    // =========================================================================

    /**
     * @var Ynm Reference to module's singleton instance
     */
    public static $instance;

    // =Properties
    // =========================================================================

    /**
     * @inheritdoc
     */
    public mixed $twigVariableServices = [
        'ynm' => YnmTwigVariable::class,
        'ynmStudio' => YnmStudioTwigVariable::class,
    ];

    /**
     * @inheritdoc
     */
    public array $globalCpAssetBundles = [];

    // =Public Methods
    // =========================================================================

    /**
     * @inheritdoc
     */
    public function init()
    {
        static::$instance = $this;

        parent::init();
    }

    /**
     * Returns module's Settings model
     */
    public function getSettings(): Settings
    {
        if (!isset($this->_settings)) {
            $config = Craft::$app->getConfig()->getConfigFromFile('ynm-studio');
            $settings = new Settings($config);

            if (!$settings->validate()) {
                $message = "Module settings are not valid";
                $errors = $settings->getErrorSummary(true);

                Craft::error([
                    'message' => $message,
                    'errors' => $errors,
                ], $this->id);

                $firstError = ArrayHelper::firstValue($errors);
                throw new InvalidConfigException($firstError);
            }

            $this->_settings = $settings;
        }

        return $this->_settings;
    }


    // =Protected Methods
    // =========================================================================
}
