import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1753586869312 implements MigrationInterface {
    name = 'InitSchema1753586869312'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "category" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_9c4e4a89e3674fc9f382d733f03" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "note" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "content" text NOT NULL, "archived" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_96d0c172a4fba276b1bbed43058" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "note_categories_category" ("noteId" integer NOT NULL, "categoryId" integer NOT NULL, CONSTRAINT "PK_5ea3a26a48b05d67ab33d3c51e9" PRIMARY KEY ("noteId", "categoryId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_c43c88ee88c5c2c09452d32894" ON "note_categories_category" ("noteId") `);
        await queryRunner.query(`CREATE INDEX "IDX_784aee6eebc59152d49aa31e72" ON "note_categories_category" ("categoryId") `);
        await queryRunner.query(`ALTER TABLE "note_categories_category" ADD CONSTRAINT "FK_c43c88ee88c5c2c09452d328943" FOREIGN KEY ("noteId") REFERENCES "note"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "note_categories_category" ADD CONSTRAINT "FK_784aee6eebc59152d49aa31e729" FOREIGN KEY ("categoryId") REFERENCES "category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "note_categories_category" DROP CONSTRAINT "FK_784aee6eebc59152d49aa31e729"`);
        await queryRunner.query(`ALTER TABLE "note_categories_category" DROP CONSTRAINT "FK_c43c88ee88c5c2c09452d328943"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_784aee6eebc59152d49aa31e72"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_c43c88ee88c5c2c09452d32894"`);
        await queryRunner.query(`DROP TABLE "note_categories_category"`);
        await queryRunner.query(`DROP TABLE "note"`);
        await queryRunner.query(`DROP TABLE "category"`);
    }

}
