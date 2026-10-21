<?php
/**
 * Yii Application Config
 *
 * Edit this file at your own risk!
 *
 * The array returned by this file will get merged with
 * vendor/craftcms/cms/src/config/app.php and app.[web|console].php, when
 * Craft's bootstrap script is defining the configuration for the entire
 * application.
 *
 * You can define custom modules and system components, and even override the
 * built-in system components.
 * @see https://craftcms.com/docs/4.x/config/#application-configuration
 *
 * If you want to modify the application config for *only* web requests or
 * *only* console requests, create an app.web.php or app.console.php file in
 * your config/ folder, alongside this one.
 *
 * @warn When running Craft's codeception module, the app.[web|console].php
 *  files are not supported and will not get merged in. Whatever this file
 *  returns will be used to configure the Craft::$app instance in codeception.
 */

use craft\helpers\App;

// Get default app id based on environment
$isDdev = App::env('IS_DDEV_PROJECT') ?: false;
$environment = (App::env('CRAFT_ENVIRONMENT') ?: App::env('ENVIRONMENT') ?:
    ($isDdev ? 'development' : 'production'));
$appId = App::env('CRAFT_APP_ID') ?: App::env('APP_ID') ?: '_'.$environment;

// Get redis connection settings
$redisConfig = array_filter([
    'class' => yii\redis\Connection::class,
    'hostname' => (App::env('CRAFT_REDIS_HOST') ?: App::env('REDIS_HOST') ?:
        ($isDdev ? 'redis' : 'localhost')),
    'port' => (int)(App::env('CRAFT_REDIS_PORT') ?: App::env('REDIS_PORT') ?: 6379),
    'username' => (App::env('CRAFT_REDIS_USER') ?: App::env('REDIS_USER') ?: null),
    'password' => (App::env('CRAFT_REDIS_PASSWORD') ?: App::env('REDIS_PASSWORD') ?: null),
]);

return [

    'id' => $appId, // Unique identifier string for this Craft instance

    // Define and/or override Craft components here
    'components' => [

        // default redis connection settings (used by other Redis components
         // which don't set their own redis connection settings specifically)
        'redis' => $redisConfig,

        // settings for session storage component
        'session' => function() use( $appId, $redisConfig )
        {
            $config = array_merge(App::sessionConfig(), [
                'class' => yii\redis\Session::class,
                // minimise risk of conflicts by using own key prefix for session data
                'keyPrefix' => $appId.'_session',
                // improve performance by using own database for session data
                // @see https://github.com/yiisoft/yii2-redis/blob/master/src/Cache.php#L143-L151
                'redis' => array_merge($redisConfig, [
                    'database' => 1,
                ]),
            ]);

            return Craft::createObject($config);
        },

        // settings for cache storage component
        'cache' => function() use( $appId, $redisConfig )
        {
            $config = [
                'class' => yii\redis\Cache::class,
                'defaultDuration' => 86400,
                // minimise risk of conflics by using own keyprefix for cache data
                'keyPrefix' => $appId.'_cache',
                // improve performance by using own database for cache data
                // @see https://github.com/yiisoft/yii2-redis/blob/master/src/Cache.php#L143-L151
                'redis' => array_merge($redisConfig, [
                    'database' => 2,
                ]),
            ];

            return Craft::createObject($config);
        },
    ],

    // Define and configure yii/craft modules here
    'modules' => [
        'ynm-studio' => \modules\ynmstudio\YnmStudio::class,
    ],

    // List of modules which should be started automatically for each request
    'bootstrap' => [ 'ynm-studio' ],
];
