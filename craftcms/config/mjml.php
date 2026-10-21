<?php
/**
 * MJML plugin for Craft CMS 3.x
 *
 * Render Twig emails with MJML, the only framework that makes responsive email easy.
 *
 * @link      https://superbig.co
 * @copyright Copyright (c) 2018 Superbig
 */

use craft\helpers\App;

return [
    // The path to where the your version of Node is located, i.e. `/usr/local/bin/node`
    'nodePath' => App::env('NODEJS_PATH'),

    // The path to where the MJML cli installed with npm is located, i.e. `/usr/local/bin/mjml`
    'mjmlCliPath'  => App::env('MJML_CLI_PATH'),

    // cli config args, e.g. `--config.minify true`',
    'mjmlCliConfigArgs'  => '',

    // The app id received by email
    'appId' => App::env('MJML_APP_ID'),

    // Enter the secret key received by email
    'secretKey' => App::env('MJML_SECRET_KEY'),
];
