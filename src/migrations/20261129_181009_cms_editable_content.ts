import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_page_seasons_key" AS ENUM('spring', 'summer', 'fall', 'winter');
  CREATE TABLE "home_page_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"verb" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"cta" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_focus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_seasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_home_page_seasons_key" NOT NULL,
  	"label" varchar NOT NULL,
  	"heading" varchar NOT NULL,
  	"tasks" varchar NOT NULL,
  	"crops" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_navigation" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"blurb" varchar NOT NULL
  );
  
  CREATE TABLE "page_content_our_roots_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "page_content_land_principles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "page_content_involved_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "page_content" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"our_roots_eyebrow" varchar DEFAULT 'Our Roots',
  	"our_roots_title" varchar DEFAULT 'Rooted in *ancestral knowledge.* Growing *food sovereignty.*',
  	"our_roots_intro" varchar DEFAULT 'FARE Farms connects African-descended agricultural heritage, Indigenous land relationships, cultural foodways, and community-based growing practices to cultivate resilient and connected communities.',
  	"our_roots_why_eyebrow" varchar DEFAULT 'Why we exist',
  	"our_roots_why_title" varchar DEFAULT 'Land holds *memory.* We help communities return to it.',
  	"our_roots_why_one" varchar DEFAULT 'For many Black and diasporic families, farming is ancestral knowledge — carried across oceans, through displacement, and into cities where land access is rare. In Vancouver, places like Hogan’s Alley remind us how quickly community spaces can disappear.',
  	"our_roots_why_two" varchar DEFAULT 'FARE Farms creates places where that knowledge can take root again: gardens, gathering spaces, and cultural landmarks designed with community, for community — while learning from the responsibilities of stewardship on Indigenous lands.',
  	"learn_eyebrow" varchar DEFAULT 'Learn',
  	"learn_title" varchar DEFAULT 'Knowledge *Library.*',
  	"learn_intro" varchar DEFAULT 'Learn about African farming traditions, culturally significant crops, ancestral food practices, sustainable agriculture, and the connections between land, food, history, and identity.',
  	"learn_empty_title" varchar DEFAULT 'Nothing here yet.',
  	"learn_empty_text" varchar DEFAULT 'New articles are researched with community reviewers and appear here once they’re sourced and reviewed. Have something to add?',
  	"land_eyebrow" varchar DEFAULT 'Land & Gardens',
  	"land_title" varchar DEFAULT 'Our gardens are *living classrooms.*',
  	"land_intro" varchar DEFAULT 'Our growing spaces support hands-on education, intergenerational learning, ecological care, and cultural connection.',
  	"land_sites_intro" varchar DEFAULT 'Each site is designed with community and our partners. Details appear here once they’re confirmed.',
  	"food_eyebrow" varchar DEFAULT 'Food & Culture',
  	"food_title" varchar DEFAULT 'Food is *culture.*',
  	"food_intro" varchar DEFAULT 'Ancestral recipes, African and diasporic food traditions, oral histories, and cultural storytelling — connecting the practices we teach with the histories that give them meaning.',
  	"food_recipes_intro" varchar DEFAULT 'Each recipe is shared by a community cook, credited to them, and linked to the crops it comes from.',
  	"food_stories_intro" varchar DEFAULT 'Stories stay private until there is documented permission and a cultural review is complete.',
  	"foodways_intro" varchar DEFAULT 'Essays on African and diasporic food traditions — how crops are grown, preserved, cooked, and shared — sourced and reviewed in the Knowledge Library.',
  	"events_eyebrow" varchar DEFAULT 'Events & Community',
  	"events_title" varchar DEFAULT 'Come for the garden. *Stay for the people.*',
  	"events_intro" varchar DEFAULT 'Workshops, harvest feasts, volunteer days, and youth labs — there’s always a reason to gather on the land.',
  	"events_empty_text" varchar DEFAULT 'New gatherings are posted as soon as dates and places are confirmed. Join the newsletter to hear first.',
  	"involved_eyebrow" varchar DEFAULT 'Get Involved',
  	"involved_title" varchar DEFAULT 'Many hands make *a harvest.*',
  	"involved_intro" varchar DEFAULT 'Whether you have an afternoon, an organization, or knowledge to share — there’s a place for you in the garden.',
  	"involved_volunteer_intro" varchar DEFAULT 'Join garden workdays, help at gatherings, mentor young growers, or lend skills like carpentry, design, and storytelling.',
  	"involved_contribute_intro" varchar DEFAULT 'Recipes, oral histories, and growing knowledge. Nothing is published until it has been reviewed with you.',
  	"marketplace_eyebrow" varchar DEFAULT 'Coming soon',
  	"marketplace_title" varchar DEFAULT 'FARE *Marketplace.*',
  	"marketplace_category_intro" varchar DEFAULT 'Every product will link to what it teaches — crop profiles, growing guides, and the stories behind it — and support community growers and makers.',
  	"marketplace_roadmap_intro" varchar DEFAULT 'Checkout opens only once food and seed regulations, taxes, privacy, payments, shipping, refunds, and producer agreements are in place.',
  	"marketplace_producer_intro" varchar DEFAULT 'We’re building the marketplace with local growers, farmers, and artisans. Tell us about your work.',
  	"privacy_eyebrow" varchar DEFAULT 'Privacy',
  	"privacy_title" varchar DEFAULT 'Your information, *your choice.*',
  	"privacy_intro" varchar DEFAULT 'How FARE Farms collects, uses and protects the information you share with us.',
  	"privacy_body" jsonb,
  	"accessibility_eyebrow" varchar DEFAULT 'Accessibility',
  	"accessibility_title" varchar DEFAULT 'Built so *everyone* can learn with us.',
  	"accessibility_intro" varchar DEFAULT 'Our commitment to an accessible website — and accessible gardens.',
  	"accessibility_body" jsonb,
  	"shared_cta_title" varchar DEFAULT 'There’s room for you *in the garden.*',
  	"shared_cta_text" varchar DEFAULT 'Volunteer, partner, or contribute knowledge — every pair of hands helps something grow.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "home_page" ADD COLUMN "seed_eyebrow" varchar DEFAULT 'Try it — plant a seed';
  ALTER TABLE "home_page" ADD COLUMN "seed_title" varchar DEFAULT 'Every garden starts with *one small act.*';
  ALTER TABLE "home_page" ADD COLUMN "seed_intro" varchar DEFAULT 'Tap the soil to plant. Watch what grows when many hands join in — that’s how a community garden begins.';
  ALTER TABLE "home_page" ADD COLUMN "seed_waiting" varchar DEFAULT 'Your plot is waiting';
  ALTER TABLE "home_page" ADD COLUMN "seed_progress" varchar DEFAULT 'Plant 6 to grow a garden';
  ALTER TABLE "home_page" ADD COLUMN "seed_plant_label" varchar DEFAULT 'Plant a seed';
  ALTER TABLE "home_page" ADD COLUMN "seed_done_label" varchar DEFAULT 'Grow the real thing with us';
  ALTER TABLE "site_settings" ADD COLUMN "footer_title" varchar DEFAULT 'Grow with us.';
  ALTER TABLE "site_settings" ADD COLUMN "footer_accent" varchar DEFAULT 'Season by season.';
  ALTER TABLE "site_settings" ADD COLUMN "footer_intro" varchar DEFAULT 'Updates from the garden, new learning resources, upcoming gatherings, and marketplace news.';
  ALTER TABLE "site_settings" ADD COLUMN "footer_explore_label" varchar DEFAULT 'Explore';
  ALTER TABLE "site_settings" ADD COLUMN "footer_visit_label" varchar DEFAULT 'Visit';
  ALTER TABLE "site_settings" ADD COLUMN "footer_get_involved_label" varchar DEFAULT 'Get Involved';
  ALTER TABLE "site_settings" ADD COLUMN "footer_privacy_label" varchar DEFAULT 'Privacy';
  ALTER TABLE "site_settings" ADD COLUMN "footer_accessibility_label" varchar DEFAULT 'Accessibility';
  ALTER TABLE "site_settings" ADD COLUMN "header_get_involved_label" varchar DEFAULT 'Get Involved';
  ALTER TABLE "site_settings" ADD COLUMN "header_search_label" varchar DEFAULT 'Search the Knowledge Library';
  ALTER TABLE "site_settings" ADD COLUMN "menu_caption" varchar DEFAULT 'Afro-Indigenous agricultural heritage, growing on the coast.';
  ALTER TABLE "home_page_pillars" ADD CONSTRAINT "home_page_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_focus" ADD CONSTRAINT "home_page_focus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_seasons" ADD CONSTRAINT "home_page_seasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_navigation" ADD CONSTRAINT "site_settings_navigation_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_menu" ADD CONSTRAINT "site_settings_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_content_our_roots_values" ADD CONSTRAINT "page_content_our_roots_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_content_land_principles" ADD CONSTRAINT "page_content_land_principles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_content_involved_roles" ADD CONSTRAINT "page_content_involved_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_content"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_pillars_order_idx" ON "home_page_pillars" USING btree ("_order");
  CREATE INDEX "home_page_pillars_parent_id_idx" ON "home_page_pillars" USING btree ("_parent_id");
  CREATE INDEX "home_page_focus_order_idx" ON "home_page_focus" USING btree ("_order");
  CREATE INDEX "home_page_focus_parent_id_idx" ON "home_page_focus" USING btree ("_parent_id");
  CREATE INDEX "home_page_seasons_order_idx" ON "home_page_seasons" USING btree ("_order");
  CREATE INDEX "home_page_seasons_parent_id_idx" ON "home_page_seasons" USING btree ("_parent_id");
  CREATE INDEX "site_settings_navigation_order_idx" ON "site_settings_navigation" USING btree ("_order");
  CREATE INDEX "site_settings_navigation_parent_id_idx" ON "site_settings_navigation" USING btree ("_parent_id");
  CREATE INDEX "site_settings_menu_order_idx" ON "site_settings_menu" USING btree ("_order");
  CREATE INDEX "site_settings_menu_parent_id_idx" ON "site_settings_menu" USING btree ("_parent_id");
  CREATE INDEX "page_content_our_roots_values_order_idx" ON "page_content_our_roots_values" USING btree ("_order");
  CREATE INDEX "page_content_our_roots_values_parent_id_idx" ON "page_content_our_roots_values" USING btree ("_parent_id");
  CREATE INDEX "page_content_land_principles_order_idx" ON "page_content_land_principles" USING btree ("_order");
  CREATE INDEX "page_content_land_principles_parent_id_idx" ON "page_content_land_principles" USING btree ("_parent_id");
  CREATE INDEX "page_content_involved_roles_order_idx" ON "page_content_involved_roles" USING btree ("_order");
  CREATE INDEX "page_content_involved_roles_parent_id_idx" ON "page_content_involved_roles" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "home_page_pillars" CASCADE;
  DROP TABLE "home_page_focus" CASCADE;
  DROP TABLE "home_page_seasons" CASCADE;
  DROP TABLE "site_settings_navigation" CASCADE;
  DROP TABLE "site_settings_menu" CASCADE;
  DROP TABLE "page_content_our_roots_values" CASCADE;
  DROP TABLE "page_content_land_principles" CASCADE;
  DROP TABLE "page_content_involved_roles" CASCADE;
  DROP TABLE "page_content" CASCADE;
  ALTER TABLE "home_page" DROP COLUMN "seed_eyebrow";
  ALTER TABLE "home_page" DROP COLUMN "seed_title";
  ALTER TABLE "home_page" DROP COLUMN "seed_intro";
  ALTER TABLE "home_page" DROP COLUMN "seed_waiting";
  ALTER TABLE "home_page" DROP COLUMN "seed_progress";
  ALTER TABLE "home_page" DROP COLUMN "seed_plant_label";
  ALTER TABLE "home_page" DROP COLUMN "seed_done_label";
  ALTER TABLE "site_settings" DROP COLUMN "footer_title";
  ALTER TABLE "site_settings" DROP COLUMN "footer_accent";
  ALTER TABLE "site_settings" DROP COLUMN "footer_intro";
  ALTER TABLE "site_settings" DROP COLUMN "footer_explore_label";
  ALTER TABLE "site_settings" DROP COLUMN "footer_visit_label";
  ALTER TABLE "site_settings" DROP COLUMN "footer_get_involved_label";
  ALTER TABLE "site_settings" DROP COLUMN "footer_privacy_label";
  ALTER TABLE "site_settings" DROP COLUMN "footer_accessibility_label";
  ALTER TABLE "site_settings" DROP COLUMN "header_get_involved_label";
  ALTER TABLE "site_settings" DROP COLUMN "header_search_label";
  ALTER TABLE "site_settings" DROP COLUMN "menu_caption";
  DROP TYPE "public"."enum_home_page_seasons_key";`)
}
