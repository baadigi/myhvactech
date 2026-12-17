-- Archive dead HVAC blog posts (status → archived). Never DELETE.
-- Scope: trade = 'hvac' AND id IN (...).
-- Apply AFTER the corresponding 301 redirects are live on production.
-- Kept published:
--   3abe0433-3201-4591-8b8f-3ddb7b5aedbb  chiller-maintenance-protecting-your-largest-hvac-investment
--   cac0a474-4496-4410-81d9-2d9addc56e88  commercial-hvac-service-agreements-guide-for-property-facility
--
-- Project: dcxiruohzhbftqwpvhxo (MyTech Websites)

BEGIN;

-- /blog/2026-doe-commercial-water-heater-efficiency-standards-what-property-managers-nee → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '76da2d34-57a6-4ed6-988e-b2f66f63df2a' AND trade = 'hvac' AND status = 'published';

-- /blog/a2l-refrigerant-regulations-compliance-guide-for-commercial → /services/commercial-refrigeration
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '13b09ce0-f5b1-4f0b-9ef7-9e26757c9b50' AND trade = 'hvac' AND status = 'published';

-- /blog/ai-enabled-bms-can-cut-commercial-hvac-energy-use-by-up-to → /services/building-automation-systems
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'c7ba1b47-bbe3-4a7c-b096-b9a3d0255019' AND trade = 'hvac' AND status = 'published';

-- /blog/ashrae-901-2025-what-the-new-energy-efficiency-standard-means-for-commercial → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '43bacb6f-1687-47f6-9226-1ccfba72485c' AND trade = 'hvac' AND status = 'published';

-- /blog/ashrae-901-what-commercial-property-managers-need-to → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '7bebeb84-b2bd-42f5-b92f-f7f54679d262' AND trade = 'hvac' AND status = 'published';

-- /blog/building-automation-systems-energy-efficiency-a-commercial-hvac → /services/building-automation-systems
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '24dd4988-cef2-48c8-b060-e4b45f0669d0' AND trade = 'hvac' AND status = 'published';

-- /blog/canada-counter-tariffs-on-us-hvacr-equipment-what-facility-managers-need-to → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '2dc9e5dd-d3a9-4396-b64c-ee53c8cc6ea5' AND trade = 'hvac' AND status = 'published';

-- /blog/carrier-commercial-hvac-demand-holds-strong-as-2027 → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '473f01d3-78a6-4091-842b-9c28003a2fcc' AND trade = 'hvac' AND status = 'published';

-- /blog/carriers-600-million-texas-manufacturing-investment-what-building-owners-need-to → /texas
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '6321e884-c96f-4ede-8489-a5b21997d666' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-air-conditioning-maintenance-practical-guide-for-large → /services/commercial-hvac-maintenance
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'dbe90cdf-5795-4286-bc9c-9ce4c3393f5d' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-chiller-maintenance-guide-for-50500-ton → /blog/chiller-maintenance-protecting-your-largest-hvac-investment
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'a5dfb593-6f21-4f50-857b-a94bb5473bb5' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-athens-a-practical-guide-for-georgia → /georgia/athens
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '9761e3c2-cb83-4d98-b8b8-1d914f748bea' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-atlanta-a-property-managers-guide-to-reliable-efficient → /georgia/atlanta
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'ff9f1bd1-643a-4494-b4ee-c61bb826ddf3' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-augusta-a-property-managers-guide-to-reliable-efficient → /georgia/augusta
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'a1615665-6106-4c29-87e4-1c9003e33454' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-columbus-ga-a-property-managers-guide-to-reliable-efficient → /georgia/columbus
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '8e507fed-8220-4d64-983a-58e32c856fdd' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-cost-a-practical-budgeting-and-roi-guide-for-50500-ton → /resources/commercial-hvac-cost-calculator
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '5307693a-4871-4cb1-abca-9457b85ea4ec' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-dallas-a-practical-guide-to-systems-service-and → /texas/dallas
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '4461e149-30f0-4f16-89d4-e40a1315e19c' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-heat-stress-mitigation-carrier-supports-japans-tallest-building → /services/commercial-hvac-service
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '495c1512-7d7d-4038-9a5a-a0640da4d003' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-inspection-frequency-a-practical-guide-for-building → /services/commercial-hvac-maintenance
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '5b0a6863-69e9-415c-b220-f27cea06daec' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-maintenance-checklist-a-practical-guide-for-large → /resources/commercial-hvac-maintenance-plan
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '404a03b3-88d1-431d-ab6d-28718c9f86b7' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-maintenance-practical-guide-for-reliable-building → /services/commercial-hvac-maintenance
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'bf54c8ee-6352-474b-acd5-334353bf5e89' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-market-update-what-q1-sales-growth-means-for → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '4c3fd42b-ac85-4094-8904-7eb07be28ad6' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-orders-rise-44-as-data-center-cooling-demand → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '0f9041f2-103b-40b3-aec5-a8fdef6be378' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-outlook-q1-sales-growth-backlogs-and-what-it-means-for → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '3a3b16dc-de12-4050-a979-c54faa46dc64' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-preventive-maintenance-guide-for-property-facility → /services/preventive-maintenance-plans
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '48eb6490-e1a2-40f5-8aaf-3ab8ea127412' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-price-increases-march-2026-what-property-facility-managers-need- → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '13dbe500-8ad8-491a-af0e-3ba29a1587f6' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-product-innovation-what-building-owners-need-to → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '81425e7e-1866-4aca-a358-936e665f3fcc' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-repair-practical-tips-for-property → /services/commercial-hvac-repair
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'f1833926-8510-4497-b8d0-8c3218b94334' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-replacement-cost-a-practical-guide-for-building → /services/commercial-hvac-replacement
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '8a54d01a-445b-4a3d-b81d-84dcaad9b102' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-system-types-choosing-the-right-design-for-your → /services/commercial-hvac-installation
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'cb7591e7-b225-440c-8311-9ea65811b3f0' AND trade = 'hvac' AND status = 'published';

-- /blog/commercial-hvac-upgrade-roi-a-practical-guide-for-property → /resources/commercial-hvac-cost-calculator
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '769f20d8-ae53-4110-9fc6-a4a0ba80a947' AND trade = 'hvac' AND status = 'published';

-- /blog/daikin-amana-air-conditioner-recall-what-property-managers-need-to → /services/commercial-hvac-repair
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'ec705ea3-e103-4fb7-b136-4bec4150d37f' AND trade = 'hvac' AND status = 'published';

-- /blog/daikin-amana-commercial-window-ac-recall-what-property-managers-must-do → /services/commercial-hvac-repair
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'c3615e0a-73c3-4d3a-be28-17f01ad06ae2' AND trade = 'hvac' AND status = 'published';

-- /blog/doe-final-rule-new-commercial-hvac-water-heating-efficiency-standards → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'f7c7887f-289d-4705-87e6-5861858dbe0f' AND trade = 'hvac' AND status = 'published';

-- /blog/doe-finalizes-new-energy-efficiency-standards-for-commercial-packaged-hvac → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '2f68fd4f-658c-480e-806f-ecbfa279872d' AND trade = 'hvac' AND status = 'published';

-- /blog/doe-proposed-rule-what-new-commercial-unitary-ac-and-heat-pump-standards-mean → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '4ad3fca9-ea5b-4f01-95d0-a8657af30a0d' AND trade = 'hvac' AND status = 'published';

-- /blog/epa-hfc-refrigerant-allocation-update-what-building-owners-need-to-know-for → /services/commercial-refrigeration
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '427a5598-5ebd-4d2b-ac73-ccac37c0e2d2' AND trade = 'hvac' AND status = 'published';

-- /blog/epa-r-410a-rule-change-what-property-and-facility-managers-need-to → /services/commercial-refrigeration
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '4e24676e-676e-42eb-a1fe-1c73920756c0' AND trade = 'hvac' AND status = 'published';

-- /blog/hfc-phase-down-deadline-what-us-retailers-pushback-means-for-commercial → /services/commercial-refrigeration
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'b4decbce-542a-4320-b35c-89f13a85c989' AND trade = 'hvac' AND status = 'published';

-- /blog/hvac-performance-monitoring-large-facilities-a-practical → /services/commercial-hvac-maintenance
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '33b4b7a8-44a5-4e75-966d-c0b47675096f' AND trade = 'hvac' AND status = 'published';

-- /blog/hvac-predictive-maintenance-a-practical-guide-for-commercial → /services/preventive-maintenance-plans
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '0f6c5efd-d24b-49d7-b769-3daddb10b47f' AND trade = 'hvac' AND status = 'published';

-- /blog/hvac-price-fixing-lawsuit-what-building-owners-need-to → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '630f4f56-2e7a-4bec-9c78-d59c29ce7232' AND trade = 'hvac' AND status = 'published';

-- /blog/indoor-air-quality-workplace-productivity-a-commercial-hvac → /services/indoor-air-quality
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'b79fbf2e-1536-4fbd-b0be-99e863e47334' AND trade = 'hvac' AND status = 'published';

-- /blog/june-hvacr-price-increases-what-building-owners-need-to → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '43caadf7-214b-4bc2-902c-c82ad16cf808' AND trade = 'hvac' AND status = 'published';

-- /blog/local-law-97-explained-compliance-guide-for-commercial → /new-york
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '7566f04f-4048-4dd0-95e9-9519a2f65ee0' AND trade = 'hvac' AND status = 'published';

-- /blog/metus-2026-commercial-hvac-market-outlook-r-410a-phaseout-and-trends-property-ma → /services/commercial-refrigeration
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'd2aaeb0c-a488-4e9c-9fc0-043690c95e28' AND trade = 'hvac' AND status = 'published';

-- /blog/midea-window-ac-recall-what-building-owners-and-facility-managers-need-to → /services/commercial-hvac-repair
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '9809be8d-5d5b-4c26-8bf1-ab72a82b2ab6' AND trade = 'hvac' AND status = 'published';

-- /blog/modine-names-new-presidents-for-data-centers-and-commercial → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '118b63cb-f3f4-4cf7-b841-47634c9bdd93' AND trade = 'hvac' AND status = 'published';

-- /blog/new-hvac-supplier-price-increases-reach-15-in-september → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '1e7c0e42-e9f0-438b-a68c-802fa4563259' AND trade = 'hvac' AND status = 'published';

-- /blog/office-building-hvac-systems-practical-guide-for-property-facility → /services/commercial-hvac-installation
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '3b473312-f389-45cb-82fa-f896eb7534b0' AND trade = 'hvac' AND status = 'published';

-- /blog/q3-hvac-manufacturer-revenue-growth-what-commercial-building-owners-need-to → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '41c8f425-1b7d-4ebf-9666-347d59ed78ef' AND trade = 'hvac' AND status = 'published';

-- /blog/reduce-commercial-hvac-energy-consumption-practical-tips-for-commercial → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'afaa81c9-c9c8-4de2-ba33-708f915738ce' AND trade = 'hvac' AND status = 'published';

-- /blog/rtu-hvac-practical-commercial-rooftop-unit-tips-for-property → /services/rooftop-unit-service
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '0043c3fb-7a89-4052-9412-502d40a82cb1' AND trade = 'hvac' AND status = 'published';

-- /blog/samsung-modexus-hvac-acquisition-what-building-owners-need-to → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '16842302-20a0-4844-a1df-8997661b7749' AND trade = 'hvac' AND status = 'published';

-- /blog/strong-commercial-hvac-sales-what-facility-managers-should-do → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'dd9c67fe-f05c-43bb-8c85-77634d93cf69' AND trade = 'hvac' AND status = 'published';

-- /blog/sussman-ewx-electric-boilers-expand-for-commercial → /services/boiler-service
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '4a8c81fe-0b79-4073-80c3-8fffafe4ae37' AND trade = 'hvac' AND status = 'published';

-- /blog/sustainable-building-hvac-technologies-a-commercial-guide-to-efficient → /services/energy-audits-retrofits
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '833188ec-c2a8-420e-9ad6-19015192347c' AND trade = 'hvac' AND status = 'published';

-- /blog/top-10-commercial-hvac-challenges-for-2026-what-property-facility-managers-must → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '58d3911c-2272-48ea-b21b-800379fb65d3' AND trade = 'hvac' AND status = 'published';

-- /blog/trane-acquires-liquidstack-what-ai-data-center-liquid-cooling-means-for-property → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'e7b6fd45-0f46-476f-86aa-8fb98d8c8d0a' AND trade = 'hvac' AND status = 'published';

-- /blog/trane-airfin-heat-exchanger-what-it-means-for-commercial-hvac → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = 'f77d4eee-a40e-4e29-9ca9-e4edc92fc049' AND trade = 'hvac' AND status = 'published';

-- /blog/trane-raises-outlook-as-commercial-hvac-orders → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '024105fa-8f70-417e-b182-b837fd996c00' AND trade = 'hvac' AND status = 'published';

-- /blog/trane-technologies-acquires-liquidstack-to-advance-data-center-liquid → /resources
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '460157ef-e1b1-408e-8fde-e700c7822aee' AND trade = 'hvac' AND status = 'published';

-- /blog/tube-boiler-recall-what-property-and-facility-managers-need-to-do → /services/boiler-service
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '4d6f2f8e-74b8-47b7-86bd-ce9b7eb0db4d' AND trade = 'hvac' AND status = 'published';

-- /blog/washington-state-hfc-rules-what-r-410a-changes-mean-for-commercial-hvac → /washington
UPDATE blog_posts SET status = 'archived', updated_at = now() WHERE id = '314cfde5-ebd0-4618-a349-16f2f354444b' AND trade = 'hvac' AND status = 'published';

-- Sanity check (expect 2 kept published HVAC posts from this inventory + any newer ones)
-- SELECT id, slug, status FROM blog_posts WHERE trade = 'hvac' AND status = 'published' ORDER BY published_at DESC;

COMMIT;
