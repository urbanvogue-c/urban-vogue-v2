-- ═══════════════════════════════════════════════════════════════
-- URBAN VOGUE — SAMPLE SEED DATA (optional)
-- Prices are in Algerian Dinar (DZD), stored as plain numeric — the app
-- formats them with the "دج" suffix at render time.
-- Run after schema.sql if you want placeholder products to preview
-- the storefront before uploading real photography.
-- ═══════════════════════════════════════════════════════════════

insert into products (name, slug, description, category, price, stock, image_url, sizes, featured, best_seller, new_arrival)
values
  ('معطف صوف Legacy', 'legacy-wool-overcoat',
   'قصة أنيقة من صوف مزدوج الوجه، مصنوعة لتدوم عقوداً.',
   'معاطف', 65000.00, 12, null, array['S','M','L','XL'], true, true, false),

  ('قميص Signature الرياضي', 'signature-crewneck',
   'قطن فليس ثقيل مع شعار UV مطرز بلون متناسق.',
   'ملابس محبوكة', 9500.00, 30, null, array['XS','S','M','L','XL'], true, true, true),

  ('بنطال واسع مفصّل', 'tailored-wide-leg-trouser',
   'بنطال إيطالي من مزيج الصوف بانسيابية وخصر نظيف.',
   'بناطيل', 14500.00, 18, null, array['28','30','32','34','36'], true, false, true),

  ('حقيبة يد جلدية بسيطة', 'minimal-leather-tote',
   'حقيبة من جلد طبيعي كامل مع بطانة داخلية محفورة UV.',
   'إكسسوارات', 32000.00, 8, null, array[]::text[], true, false, false),

  ('قميص أكسفورد أساسي', 'essential-oxford-shirt',
   'قميص أكسفورد قطني أنيق بأزرار من عرق اللؤلؤ وياقة نظيفة.',
   'قمصان', 8500.00, 25, null, array['S','M','L','XL'], false, true, false),

  ('جاكيت بومبر مفصّل', 'structured-bomber',
   'جاكيت بومبر قصير بقصة دقيقة وقماش تقني غير لامع.',
   'معاطف', 42000.00, 10, null, array['S','M','L'], false, true, true),

  ('جينز كلاسيكي مستقيم', 'classic-straight-denim',
   'دنيم ياباني صلب بقصة مستقيمة نظيفة.',
   'جينز', 12500.00, 22, null, array['28','30','32','34','36'], false, false, true),

  ('منديل جيب حريري', 'silk-pocket-square',
   'منديل حرير طبيعي مطرز الحواف يدوياً مع شعار UV في الزاوية.',
   'إكسسوارات', 3500.00, 40, null, array[]::text[], false, false, true);
