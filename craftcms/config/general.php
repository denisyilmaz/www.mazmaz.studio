<?php
/**
 * General Configuration
 *
 * All of your system's general configuration settings go in here. You can see a
 * list of the available settings in vendor/craftcms/cms/src/config/GeneralConfig.php.
 *
 * @see \craft\config\GeneralConfig
 * @see https://craftcms.com/docs/4.x/config/config-settings.html
 */

use yii\base\InvalidConfigException;

use craft\helpers\App;
use craft\helpers\FileHelper;

$environment = App::env('CRAFT_ENVIRONMENT');
$isDevelopment = ($environment === 'dev' || $environment === 'development');
$isProduction = ($environment === 'prod' || $environment === 'production');

$webRoot = (App::env('CRAFT_WEB_ROOT') ?:
    App::env('WEB_ROOT') ?: App::env('DDEV_DOCROOT'));

$webUrl = (App::env('CRAFT_WEB_URL') ?:
    App::env('WEB_URL') ?: App::env('DDEV_PRIMARY_URL'));

$localUploadsPath = (App::env('CRAFT_LOCAL_UPLOADS_PATH') ?:
    App::env('DDEV_FILES_DIR') ?: 'storage/uploads');

if ($localUploadsPath && $localUploadsPath[0] !== '/') {
    $localUploadsPath = FileHelper::normalizePath(CRAFT_BASE_PATH.'/'.$localUploadsPath);
}

$publicFilesPath = (App::env('CRAFT_PUBLIC_FILES_PATH') ?:
    App::env('DDEV_DOCROOT'.'/files') ?: 'files');

if ($publicFilesPath)
{
    if ($publicFilesPath[0] == '/')
    {
        throw new InvalidConfigException(
            '`$CRAFT_PUBLIC_FILES_PATH` must be relative to `$CRAFT_WEB_ROOT`');
    }

    $publicFilesUrl = $webUrl.'/'.$publicFilesPath;
    $publicFilesPath = FileHelper::normalizePath($webRoot.'/'.$publicFilesPath);
}

return [

    // Whether Dev Mode should be enabled (see https://craftcms.com/guides/what-dev-mode-does)
    'devMode' => $isDevelopment,

    // Whether administrative changes should be allowed
    'allowAdminChanges' => $isDevelopment,

    // Whether generated URLs should omit "index.php"
    'omitScriptNameInUrls' => true,

    // Whether crawlers should be allowed to index pages and following links
    'disallowRobots' => !$isProduction,

    // Any custom Yii aliases (opens new window) that should be defined for every request.
    // @see https://craftcms.com/docs/4.x/config/config-settings.html#aliases
    'aliases' => [
        '@web' => $webUrl,
        '@primarySiteUrl' => App::env('PRIMARY_SITE_URL') ?? $webUrl,
        '@webroot' => $webRoot,
        '@localUploadsPath' => $localUploadsPath,
        '@publicFiles' => $publicFilesUrl,
        '@publicFilesPath' => $publicFilesPath,
    ],

    // Default Week Start Day (0 = Sunday, 1 = Monday...)
    'defaultWeekStartDay' => 1,

    // The template file extensions Craft will look for when matching a template path to a file on the front end.
    // @see https://craft-docs.netlify.app/docs/4.x/config/config-settings.html#defaulttemplateextensions
    'defaultTemplateExtensions' => [ 'html.twig', 'twig', 'html' ],

    // 128 MB in bytes
    'maxUploadFileSize' => 134217728,

    'limitAutoSlugsToAscii' => true,
    'convertFilenamesToAscii'=> true,
    'transformSvgs' => false,

    'headlessMode' => true,
    'enableGraphqlCaching' => true,

    'enableCsrfCookie'=> true,
    'enableCsrfProtection' => false,
    
];
