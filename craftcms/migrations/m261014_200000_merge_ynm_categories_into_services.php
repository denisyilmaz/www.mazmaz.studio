<?php

namespace craft\contentmigrations;

use Craft;
use craft\db\Migration;
use craft\db\Query;
use craft\db\Table;
use craft\elements\Category;
use craft\helpers\Db;

/**
 * Merges the ynm category groups areas, medium, tools, technologies and roles
 * into Services, before project config prunes those groups (step 0B, ADR 0003).
 *
 * - Project entries: Area(s), Medium, Tool(s) and Technologies relations are
 *   copied onto Service(s).
 * - Credit blocks (Neo person and guest): Role(s) relations are retargeted to
 *   Services; project config moves the field's source to Services.
 * - Only relations from live and draft content move. Revisions keep pointing at
 *   the old categories and lose them with the groups.
 * - A category merges into an existing Service with the same English title (or
 *   its alias below); otherwise it is created under one parent per origin group,
 *   so phase 0C can map them onto the five Services.
 *
 * Idempotent: once the groups are pruned there is nothing left to do.
 */
class m261014_200000_merge_ynm_categories_into_services extends Migration
{
    /** origin group handle => [field handle, parent title in Services, copy onto Service(s) (true) or retarget (false)] */
    private const ORIGINS = [
        'areas' => ['areas', 'Areas (ynm)', true],
        'medium' => ['medium', 'Medium (ynm)', true],
        'tools' => ['tools', 'Tools (ynm)', true],
        'technologies' => ['technologies', 'Technologies (ynm)', true],
        'roles' => ['roles', 'Roles (ynm)', false],
    ];

    /** origin English title => existing Service it merges into */
    private const ALIASES = [
        'UI/UX Design' => 'UX/UI Design',
    ];

    private int $_servicesGroupId;
    private int $_enSiteId;

    /** @var array<string, int> parent title => category id */
    private array $_parents = [];

    public function safeUp(): bool
    {
        $categoriesService = Craft::$app->getCategories();
        $fieldsService = Craft::$app->getFields();
        $servicesGroup = $categoriesService->getGroupByHandle('services');
        $servicesField = $fieldsService->getFieldByHandle('services');
        $enSite = Craft::$app->getSites()->getSiteByHandle('en', false);

        if (!$servicesGroup || !$servicesField || !$enSite) {
            echo "    > services group, services field or en site missing, nothing to do\n";
            return true;
        }

        $this->_servicesGroupId = $servicesGroup->id;
        $this->_enSiteId = $enSite->id;

        foreach (self::ORIGINS as $groupHandle => [$fieldHandle, $parentTitle, $copy]) {
            $group = $categoriesService->getGroupByHandle($groupHandle);
            $field = $fieldsService->getFieldByHandle($fieldHandle);

            if (!$group || !$field) {
                echo "    > $groupHandle already pruned, skipped\n";
                continue;
            }

            $rows = $this->_liveRelations($field->id, $group->id);
            $serviceIds = [];
            $moved = 0;

            foreach ($rows as $row) {
                $originId = (int)$row['targetId'];
                $serviceId = $serviceIds[$originId] ??= $this->_serviceFor($originId, $parentTitle);
                $relationFieldId = $copy ? $servicesField->id : $field->id;

                $exists = (new Query())
                    ->from(Table::RELATIONS)
                    ->where([
                        'fieldId' => $relationFieldId,
                        'sourceId' => $row['sourceId'],
                        'sourceSiteId' => $row['sourceSiteId'],
                        'targetId' => $serviceId,
                    ])
                    ->exists($this->db);

                if ($copy) {
                    if (!$exists) {
                        $sortOrder = (new Query())
                            ->from(Table::RELATIONS)
                            ->where([
                                'fieldId' => $servicesField->id,
                                'sourceId' => $row['sourceId'],
                                'sourceSiteId' => $row['sourceSiteId'],
                            ])
                            ->max('sortOrder', $this->db);

                        $this->insert(Table::RELATIONS, [
                            'fieldId' => $servicesField->id,
                            'sourceId' => $row['sourceId'],
                            'sourceSiteId' => $row['sourceSiteId'],
                            'targetId' => $serviceId,
                            'sortOrder' => (int)$sortOrder + 1,
                        ]);
                        $moved++;
                    }
                } elseif ($exists) {
                    $this->delete(Table::RELATIONS, ['id' => $row['id']]);
                } else {
                    $this->update(Table::RELATIONS, ['targetId' => $serviceId], ['id' => $row['id']]);
                    $moved++;
                }
            }

            echo sprintf("    > %s: %d relations from %d sources onto %d Services\n",
                $groupHandle, $moved, count(array_unique(array_column($rows, 'sourceId'))), count($serviceIds));
        }

        return true;
    }

    public function safeDown(): bool
    {
        echo "m261014_200000_merge_ynm_categories_into_services cannot be reverted; restore the pre-prune snapshot.\n";
        return false;
    }

    /**
     * Relations of a field into a group, from live or draft sources (and, for Neo blocks, live or draft owners).
     */
    private function _liveRelations(int $fieldId, int $groupId): array
    {
        return (new Query())
            ->select(['r.id', 'r.sourceId', 'r.sourceSiteId', 'r.targetId'])
            ->from(['r' => Table::RELATIONS])
            ->innerJoin(['c' => Table::CATEGORIES], '[[c.id]] = [[r.targetId]]')
            ->innerJoin(['t' => Table::ELEMENTS], '[[t.id]] = [[r.targetId]]')
            ->innerJoin(['s' => Table::ELEMENTS], '[[s.id]] = [[r.sourceId]]')
            ->leftJoin(['nb' => '{{%neoblocks}}'], '[[nb.id]] = [[r.sourceId]]')
            ->leftJoin(['o' => Table::ELEMENTS], '[[o.id]] = [[nb.primaryOwnerId]]')
            ->where([
                'r.fieldId' => $fieldId,
                'c.groupId' => $groupId,
                't.dateDeleted' => null,
                't.draftId' => null,
                't.revisionId' => null,
                's.dateDeleted' => null,
                's.revisionId' => null,
            ])
            ->andWhere(['or', ['nb.id' => null], ['o.dateDeleted' => null, 'o.revisionId' => null]])
            ->orderBy(['r.sourceId' => SORT_ASC, 'r.sortOrder' => SORT_ASC])
            ->all($this->db);
    }

    /**
     * The Service an origin category merges into: an existing one with the same English title, or a new one under the origin's parent.
     */
    private function _serviceFor(int $originId, string $parentTitle): int
    {
        /** @var array<int, string> $siteTitles siteId => title */
        $siteTitles = (new Query())
            ->select(['title'])
            ->from(Table::ELEMENTS_SITES)
            ->where(['elementId' => $originId])
            ->indexBy('siteId')
            ->column($this->db);

        $enTitle = $siteTitles[$this->_enSiteId] ?? reset($siteTitles);
        $lookup = self::ALIASES[$enTitle] ?? $enTitle;

        $existing = Category::find()
            ->groupId($this->_servicesGroupId)
            ->siteId($this->_enSiteId)
            ->title(Db::escapeParam($lookup))
            ->status(null)
            ->ids();

        if ($existing) {
            return (int)$existing[0];
        }

        $service = $this->_saveCategory($enTitle, $this->_parentId($parentTitle));

        foreach ($siteTitles as $siteId => $title) {
            if ($siteId === $this->_enSiteId || $title === $enTitle) {
                continue;
            }
            $localized = Category::find()->id($service->id)->siteId($siteId)->status(null)->one();
            if ($localized) {
                $localized->title = $title;
                Craft::$app->getElements()->saveElement($localized);
            }
        }

        return $service->id;
    }

    private function _parentId(string $title): int
    {
        if (isset($this->_parents[$title])) {
            return $this->_parents[$title];
        }

        $existing = Category::find()
            ->groupId($this->_servicesGroupId)
            ->siteId($this->_enSiteId)
            ->title(Db::escapeParam($title))
            ->level(1)
            ->status(null)
            ->ids();

        return $this->_parents[$title] = $existing ? (int)$existing[0] : $this->_saveCategory($title)->id;
    }

    private function _saveCategory(string $title, ?int $parentId = null): Category
    {
        $category = new Category();
        $category->groupId = $this->_servicesGroupId;
        $category->siteId = $this->_enSiteId;
        $category->title = $title;
        if ($parentId) {
            $category->setParentId($parentId);
        }

        if (!Craft::$app->getElements()->saveElement($category)) {
            throw new \RuntimeException("Could not save Service \"$title\": " . implode(', ', $category->getFirstErrors()));
        }

        return $category;
    }
}
