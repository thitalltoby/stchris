-- FAQ groups, shown as tabs on the public FAQ page
ALTER TABLE "Faq" ADD COLUMN "category" TEXT NOT NULL DEFAULT 'General';
