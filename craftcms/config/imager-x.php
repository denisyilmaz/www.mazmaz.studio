<?php
/**
 * Configuration settings for Imager-X
 * @see https://imager-x.spacecat.ninja/configuration.html
**/

use Craft;
use craft\helpers\App;

$environment = App::env('ENVIRONMENT');

$imgixApiKey = App::env('IMGIX_API_KEY');
$imgixSourceUrl = App::env('IMGIX_SOURCE_URL');
$imgixSignKey = App::env('IMGIX_SIGN_KEY') ?? '';

// Without an imgix source (local clone, until the Servd asset platform), transform with Craft itself
if (!$imgixSourceUrl) {
    return [
        "transformer" => "craft",
        "useForCpThumbs" => false,
        "useForNativeTransforms" => false,
    ];
}

return [
    "transformer" => "imgix",
    "imgixProfile" => "default",
    "imgixApiKey" => $imgixApiKey,
    "imgixEnableAutoPurging" => true,
    "imgixEnablePurgeElementAction" => true,
    "useForCpThumbs" => true,
    "useForNativeTransforms"=> true,
    "imgixConfig" => [
        "default" => [
            "domain" => parse_url($imgixSourceUrl, PHP_URL_HOST),
            "useHttps" => (parse_url($imgixSourceUrl, PHP_URL_SCHEME) == 'https'),
            "useCloudSourcePath" => true,
            "addPath" => "",
            'signKey' => $imgixSignKey,
            "defaultParams" => [
                "auto" => "compress,format",
                "q"=>80
            ]
        ]
    ]  
];
