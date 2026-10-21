<?php

return [
    '*' => [
        'useFakes' => false,
    
        'searchDriver' => 'opensearch',
    
        'searchDrivers' => [
            'null' => [
                'class' => \markhuot\craftai\search\NullSearch::class,
            ],
            'opensearch' => [
                'class' => \markhuot\craftai\search\OpenSearch::class,
                'hosts' => ['http://opensearch:9200'],
                'basicAuthentication' => ['admin', 'admin'],
                'sslVerification' => false,
            ],
        ],
    ],
    'production' => [
        'searchDrivers' => [],
    ],
];
