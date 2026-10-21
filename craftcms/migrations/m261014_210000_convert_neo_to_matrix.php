<?php

namespace craft\contentmigrations;

use benf\neo\Field as NeoField;
use benf\neo\Plugin as Neo;
use Craft;
use craft\db\Migration;

/**
 * Converts the three ynm Neo fields to Matrix (nested entries), step 0B: mazmaz runs without Neo.
 *
 * Neo's own converter keeps the field's ID and UID and gives each entry type its block type's UID,
 * so the result is the same on every run. Block types are renamed first, because Craft 5 entry type
 * handles are global and `project`, `default` and `services` are taken.
 *
 * Runs after m261014_200000_merge_ynm_categories_into_services, so credit Role(s) already point at
 * Services when their relations are copied onto the new entries. Skips once Neo is gone.
 */
class m261014_210000_convert_neo_to_matrix extends Migration
{
    /** field handle => [block type handle => [new handle, new name]] */
    private const FIELDS = [
        'with' => [
            'person' => ['creditPerson', 'Credit: Person'],
            'guest' => ['creditGuest', 'Credit: Guest'],
        ],
        'highlights' => [
            'project' => ['highlightProject', 'Highlight: Project'],
        ],
        'footerElements' => [
            'default' => ['footerText', 'Footer: Text'],
            'services' => ['footerServices', 'Footer: Services'],
        ],
    ];

    public function safeUp(): bool
    {
        if (!class_exists(Neo::class) || !Craft::$app->getPlugins()->isPluginEnabled('neo')) {
            echo "    > Neo is not installed, nothing to convert\n";
            return true;
        }

        $fieldsService = Craft::$app->getFields();

        foreach (self::FIELDS as $fieldHandle => $renames) {
            $field = $fieldsService->getFieldByHandle($fieldHandle);

            if (!$field instanceof NeoField) {
                echo "    > $fieldHandle is not a Neo field, skipped\n";
                continue;
            }

            foreach ($field->getBlockTypes() as $blockType) {
                if (!isset($renames[$blockType->handle])) {
                    continue;
                }
                [$blockType->handle, $blockType->name] = $renames[$blockType->handle];
                if (!Neo::$plugin->blockTypes->save($blockType)) {
                    throw new \RuntimeException("Could not rename Neo block type in $fieldHandle: " . implode(', ', $blockType->getFirstErrors()));
                }
            }

            // Re-read the field so the converter sees the renamed block types
            $fieldsService->refreshFields();
            $field = $fieldsService->getFieldByHandle($fieldHandle);

            Neo::$plugin->conversion->convertFieldToMatrix($field);
            echo "    > $fieldHandle converted to Matrix\n";
        }

        return true;
    }

    public function safeDown(): bool
    {
        echo "m261014_210000_convert_neo_to_matrix cannot be reverted; restore the pre-prune snapshot.\n";
        return false;
    }
}
