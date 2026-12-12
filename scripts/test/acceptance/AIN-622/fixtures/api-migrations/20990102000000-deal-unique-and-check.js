'use strict';
// AIN-622 fixture (b): a unique constraint, a partial unique index and a check constraint.
module.exports = {
  async up({ context }) {
    await context.sequelize.query(`
      ALTER TABLE fixture_deals ADD COLUMN "externalId" text;
      ALTER TABLE fixture_deals ADD COLUMN state text NOT NULL DEFAULT 'draft';
      ALTER TABLE fixture_deals ADD CONSTRAINT fixture_deals_org_external_unique UNIQUE ("organizationId", "externalId");
      ALTER TABLE fixture_deals ADD CONSTRAINT fixture_deals_state_check CHECK (state IN ('draft','open'));
      ALTER TABLE fixture_deals ADD CONSTRAINT fixture_deals_amount_check CHECK (amount >= 0);
      CREATE UNIQUE INDEX fixture_deals_one_open_per_org ON fixture_deals ("organizationId") WHERE state = 'open';`);
  },
  async down({ context }) {
    await context.sequelize.query(`
      DROP INDEX fixture_deals_one_open_per_org;
      ALTER TABLE fixture_deals DROP CONSTRAINT fixture_deals_amount_check;
      ALTER TABLE fixture_deals DROP CONSTRAINT fixture_deals_state_check;
      ALTER TABLE fixture_deals DROP CONSTRAINT fixture_deals_org_external_unique;
      ALTER TABLE fixture_deals DROP COLUMN state;
      ALTER TABLE fixture_deals DROP COLUMN "externalId";`);
  },
};
