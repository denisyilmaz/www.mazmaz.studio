<?php
namespace modules\ynmstudio\models;

use craft\base\Model;

/**
 * Model loading, normalizing and validating the module's config settings
 */
class Settings extends Model
{
    // =Static
    // =========================================================================

    // =Properties
    // =========================================================================

    /**
     * Base URL for the source content API to use for migrations
     *
     * @var string|null
     */
    public ?string $migrationSourceApiUrl = null;

    // =Public Methods
    // =========================================================================

    // =Protected Methods
    // =========================================================================

}
