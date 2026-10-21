<?php

/**
 * Shared bootstrap file
 */

// Define path constants used by Craft-CMS.
// The Craft app is self-contained in `craftcms/` (composer root, vendor, web root);
// the repo root above it holds `.ddev/`, `angular/` and `docs/`.
define('CRAFT_BASE_PATH', __DIR__);
define('CRAFT_VENDOR_PATH', __DIR__.'/vendor');
define('CRAFT_COMPOSER_PATH', __DIR__.'/composer.json');

// Load Composer's autoloader
require_once CRAFT_VENDOR_PATH.'/autoload.php';

// Load environment variables from .env file?
if (class_exists(Dotenv\Dotenv::class))
{
    // There are two ways to handle environment variables which are already
    // provided by the server and match the ones in the .env file:
    // - use `Dotenv\Dotenv::createUnsafeMutable()`, to allow the .env file to
    //  override existing env variables (default).
    // - use `Dotenv\Dotenv::createUnsafeImmutable()` to preserve existing
    //  environment variables.
    Dotenv\Dotenv::createUnsafeMutable(CRAFT_BASE_PATH)->safeLoad();
}

use craft\helpers\App;

// Default to 'dev' ENVIRONMENT inside DDEV, and 'production' in other environments
if (!($environment = App::env('ENVIRONMENT'))) {
    $environment = App::env('IS_DDEV_PROJECT') ? 'local' : 'production';
    define('ENVIRONMENT', $environment);
}

// Default to the environment defined by the 'ENVIRONMENT' env variable,
// or the 'production' environment for extra safety (restores Craft 3 behavior)
if (!($craftEnvironment = App::env('CRAFT_ENVIRONMENT'))) {
    $craftEnvironment = App::env('ENVIRONMENT') ?: $environment;
    define('CRAFT_ENVIRONMENT', $craftEnvironment);
}

// Default to the web root defined by DDEV_DOCROOT env variable
if (!($webRoot = App::env('WEB_ROOT')) && ($ddevDocroot = App::env('DDEV_DOCROOT'))) {
    $webRoot = $ddevDocroot;
    define('WEB_ROOT', $webRoot);
}

// Default to the web URL defined by DDEV_PRIMARY_URL env variable
if (!($webUrl = App::env('WEB_URL')) && ($ddevPrimaryUrl = App::env('DDEV_PRIMARY_URL'))) {
    $webUrl = $ddevPrimaryUrl;
    define('WEB_URL', $webUrl);
}

// Default the primary site URL to be the public web URL
if (!App::env('PRIMARY_SITE_URL') && $webUrl) {
    define('PRIMARY_SITE_URL', $webUrl);
}

// Stream logs by default when running inside of a DDEV container
// if (!App::env('CRAFT_STREAM_LOG') && App::env('IS_DDEV_PROJECT')) {
//     define('CRAFT_STREAM_LOG', true);
// }

// Alias 'DATABASE_URL' env variable/constant to 'CRAFT_DB_URL'
if (!App::env('CRAFT_DB_URL') && ($databaseUrl = App::env('DATABASE_URL'))) {
    define('CRAFT_DB_URL', $databaseUrl);
}
