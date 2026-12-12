'use strict';
// AIN-622 fixture (c): a trigger, and a check constraint dropped and recreated
// (the inventory must attribute the recreated constraint to this migration).
module.exports = {
  async up({ context }) {
    await context.sequelize.query(`
      CREATE FUNCTION fixture_deals_immutable_amount() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN
        IF NEW.amount IS DISTINCT FROM OLD.amount THEN RAISE EXCEPTION 'amount is immutable'; END IF;
        RETURN NEW;
      END $$;
      CREATE TRIGGER fixture_deals_amount_immutable BEFORE UPDATE ON fixture_deals
        FOR EACH ROW EXECUTE FUNCTION fixture_deals_immutable_amount();
      ALTER TABLE fixture_deals DROP CONSTRAINT fixture_deals_state_check;
      ALTER TABLE fixture_deals ADD CONSTRAINT fixture_deals_state_check CHECK (state IN ('draft','open','closed'));`);
  },
  async down({ context }) {
    await context.sequelize.query(`
      ALTER TABLE fixture_deals DROP CONSTRAINT fixture_deals_state_check;
      ALTER TABLE fixture_deals ADD CONSTRAINT fixture_deals_state_check CHECK (state IN ('draft','open'));
      DROP TRIGGER fixture_deals_amount_immutable ON fixture_deals;
      DROP FUNCTION fixture_deals_immutable_amount();`);
  },
};
