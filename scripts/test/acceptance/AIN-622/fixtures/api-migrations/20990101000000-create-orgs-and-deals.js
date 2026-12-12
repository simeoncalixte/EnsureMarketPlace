'use strict';
// AIN-622 fixture (a): a table and a foreign key.
module.exports = {
  async up({ context }) {
    await context.sequelize.query(`
      CREATE TABLE fixture_orgs (id integer PRIMARY KEY, name text NOT NULL);
      CREATE TABLE fixture_deals (
        id integer PRIMARY KEY,
        "organizationId" integer NOT NULL,
        amount numeric(18,2) NOT NULL,
        CONSTRAINT fixture_deals_org_fk FOREIGN KEY ("organizationId") REFERENCES fixture_orgs(id)
      );`);
  },
  async down({ context }) {
    await context.sequelize.query('DROP TABLE fixture_deals; DROP TABLE fixture_orgs;');
  },
};
