<?php

namespace modules\ynmstudio\web\twig\variables;

use craft\base\Component;
use craft\base\ElementInterface;

/**
 * Service registered by module on Craft-CMS's Twig variable
 * @see  https://craftcms.com/docs/4.x/extend/extending-twig.html#extend-the-global-craft-variable
 */
class YnmStudioTwigVariable extends Component
{
    // =Static
    // =========================================================================

    // =Properties
    // =========================================================================

    // =Public Methods
    // =========================================================================

    /**
     * Returns preferred location to store Asset files uploaded by given
     * Assets field and field owner element.
     *
     * Returning an empty string will:
     * - [for draft owners] save the asset in the current user's temporary
     *   uploads folder, and Craft will re-evaluate the asset's folder path once
     *   the owner is not a draft anymore.
     * - [for published owners] throw an Invalid subpath error.
     *
     * @param ElementInterface $owner
     * @param string $fieldHandle
     *
     * @return string
     */
    public function preferredAssetLocation(
        ElementInterface $owner,
        string $fieldHandle
    ): string {
        // \Craft::error([
        //     'message' => 'PREFERRED ASSET LOCATION...',
        //     'fieldHandle' => $fieldHandle,
        //     'ownerTitle' => $owner->title,
        //     'ownerSlug' => $owner->slug,
        //     'ownerSite' => $owner->site->handle,
        //     'elementSlug' => ElementHelper::elementSlug($owner, 'title'),
        // ], 'ynm-studio-debug');

        // @todo Debug reason why title is empty when rendering the asset field path
        // @body Craft seems to render the asset field path repeatedly, but as long as the element was not saved, it's title and other fields are empty. This was not the case in previous version of Craft.
        // @todo Move asset once element is published for the first time
        // @body This seems to be the only way to move the asset outside of temporary folder...
        // @todo Debug reason why user temporary upload path is not used by Craft
        // @body https://github.com/craftcms/cms/blob/4.4/src/fields/Assets.php#L981-L992 doesn't seem to be called when returning an empty string here.

        // this method will generate missing slug based on element title
        // $slug = ElementHelper::elementSlug($owner);

        // if ($slug && ElementHelper::isTempSlug($slug) === false) {
        //     // \Craft::error([
        //     //     'message' => 'HAS FINITE SLUG',
        //     //     'assetPath' => $slug,
        //     // ], 'ynm-studio-debug');

        //     return $slug;
        // }

        // \Craft::error([
        //     'message' => 'IS SLUG-LESS',
        //     'slug' => $slug,
        // ], 'ynm-studio-debug');

        // Tell Craft to store Asset in the user's temporary uploads folder,
        // and re-evaluate once the owner element is published
        return '';
    }

    // =Protected Methods
    // =========================================================================

}
