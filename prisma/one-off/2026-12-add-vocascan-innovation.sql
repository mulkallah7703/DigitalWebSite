-- One-off, idempotent: add VocaScan to the innovation projects row.
-- RUN ONLY AFTER the PR that adds public/projects/vocascan.webp is merged and deployed,
-- otherwise production would show a missing image.
-- Position: sortOrder 5, right after Basmat Hayah (LifePrint) at 4, i.e. the end of the
-- innovation projects that have a link. Safe to re-run: if the row already exists it is
-- updated in place and no other row is shifted.

DO $do$
BEGIN
  PERFORM pg_advisory_xact_lock(82917404);

  IF EXISTS (
    SELECT 1 FROM "PortfolioProject"
    WHERE id = 'pdfprj_vocascan' OR lower("nameEn") = 'vocascan'
  ) THEN
    UPDATE "PortfolioProject" SET
      "nameAr"   = 'VocaScan',
      "nameEn"   = 'VocaScan',
      "descEn"   = 'A handheld, non-invasive assistive device that helps detect signs of wound infection early by reading the chemical fingerprint (VOCs) microbes leave around a wound. It compares the air above the wound with the same patient''s healthy skin, so every patient becomes their own baseline.',
      "descAr"   = 'جهاز محمول غير جراحي يكشف مؤشرات عدوى الجروح مبكرًا عبر قراءة البصمة الكيميائية (VOCs) التي تطلقها الميكروبات، بمقارنة هواء الجرح بجلد المريض السليم كمرجع شخصي، ليدعم الفريق الطبي باكتشاف أسرع دون لمس أو ألم. ويتيح موقعه التفاعلي تجربة المحاكي ومشاهدة البصمتين ومؤشر الاختلاف الكيميائي.',
      "demoUrl"  = 'https://vocascan.vercel.app',
      "imageUrl" = '/projects/vocascan.webp',
      category   = 'innovation'
    WHERE id = 'pdfprj_vocascan' OR lower("nameEn") = 'vocascan';
  ELSE
    UPDATE "PortfolioProject" SET "sortOrder" = "sortOrder" + 1 WHERE "sortOrder" >= 5;

    INSERT INTO "PortfolioProject"
      (id, "nameAr", "nameEn", "descAr", "descEn", tags, "demoUrl", "imageUrl", category, links, "sortOrder")
    VALUES (
      'pdfprj_vocascan',
      'VocaScan',
      'VocaScan',
      'جهاز محمول غير جراحي يكشف مؤشرات عدوى الجروح مبكرًا عبر قراءة البصمة الكيميائية (VOCs) التي تطلقها الميكروبات، بمقارنة هواء الجرح بجلد المريض السليم كمرجع شخصي، ليدعم الفريق الطبي باكتشاف أسرع دون لمس أو ألم. ويتيح موقعه التفاعلي تجربة المحاكي ومشاهدة البصمتين ومؤشر الاختلاف الكيميائي.',
      'A handheld, non-invasive assistive device that helps detect signs of wound infection early by reading the chemical fingerprint (VOCs) microbes leave around a wound. It compares the air above the wound with the same patient''s healthy skin, so every patient becomes their own baseline.',
      '',
      'https://vocascan.vercel.app',
      '/projects/vocascan.webp',
      'innovation',
      '',
      5
    );
  END IF;
END
$do$;
