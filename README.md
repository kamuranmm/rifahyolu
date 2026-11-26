# Rifah Yolu

PERMA modelinə əsaslanan rifah xəritəsi prototipi. Pozitiv psixologiya mərkəzi üçün hazırlanıb, interfeys Azərbaycan dilindədir.

> **Status: prototip.** Sorğu maddələri hələ validasiya olunmayıb, nəticələr diaqnoz deyil və tibbi xidməti əvəz etmir.

## Nə edir

- **Rifah xəritəsi:** beş sütun üzrə radar qrafik (Emosiya, Dərin maraq, Münasibət, Həyat mənası, Məqsədə çatma), ümumi trend və başlanğıcdan dəyişmə. Balın üstünə basanda həmin balın mənası yanında göstərilir.
- **İlkin test:** 15 əsas sual, 3 əlavə sual, 4 sualdan ibarət "son iki həftə" qatı və 12 gücdən 3–5 seçmək.
- **Həftəlik ölçmə:** 5 sual, təxminən 1 dəqiqə.
- **Məşqlər:** hər sütun üçün qısa məşqlər. İlk addım olaraq psixoloqla konsultasiya tövsiyə olunur.
- **Komanda görünüşü:** şirkətlər üçün anonim, ümumiləşdirilmiş hesabat nümunəsi. İştirakçı sayı 10-dan azdırsa nəticələr gizlədilir.
- Açıq və tünd rejim dəstəyi, klaviatura ilə idarə.

İlk açılışda uydurma 6 həftəlik nümunə məlumat göstərilir. İlkin testi tamamlayanda silinir.

## İşə salmaq

Build tələb olunmur, heç bir asılılıq yoxdur.

```bash
# variant 1: faylı birbaşa brauzerdə aç
open index.html

# variant 2: lokal server
python3 -m http.server 8000
# sonra http://localhost:8000 ünvanını aç
```

### GitHub Pages ilə yayımlamaq

1. Repo-nu GitHub-a yüklə.
2. **Settings → Pages** bölməsində mənbə kimi `main` branch-ı və `/ (root)` qovluğunu seç.
3. Bir neçə dəqiqədən sonra sayt `https://<istifadəçi>.github.io/<repo>/` ünvanında açılacaq.

## Fayl strukturu

| Fayl | Məzmun |
|---|---|
| `index.html` | Səhifənin skeleti |
| `styles.css` | Dizayn və açıq/tünd rəng tokenləri |
| `app.js` | Sorğu maddələri, hesablama, qrafiklər, görünüşlər |

Sorğu maddələri, məşqlər və bal izahları `app.js`-in əvvəlində (`ITEMS`, `WEEKLY`, `EX`, `DINFO`) toplanıb, mətnləri oradan dəyişmək olar. Təhlükəsizlik qatının təcrübi hədləri `FLAG`, komanda hesabatının minimum qrup ölçüsü `MIN_GROUP` sabitindədir.

## Məlumatın saxlanması

Bütün məlumat yalnız istifadəçinin brauzerində (`localStorage`) saxlanır. Server, hesab və şəbəkə sorğusu yoxdur (yalnız Google Fonts yüklənir). Brauzer yaddaşı təmizlənərsə, məlumat silinir. Ona görə komanda görünüşündəki rəqəmlər həqiqi toplama deyil, nümunədir.

## Elmi və hüquqi qeydlər

- Sorğu maddələri bu layihə üçün **orijinal yazılıb**. Onlar PERMA-Profiler, VIA Survey və ya WHO-5 deyil, yalnız PERMA modelindən ilhamlanıb. Bu alətlərin maddələrini kopyalamayın.
- Həftəlik 5 maddəlik forma, təhlükəsizlik qatı və bal aralıqları (Aşağı 0–3,9, Orta 4–6,9, Yüksək 7–10) **təcrübidir**. Azərbaycan nümunəsində validasiya (etibarlılıq, faktor quruluşu) aparılmayıb.
- Rəsmi alətləri istifadə etmək istəsəniz lisenziyanı yoxlayın. PERMA-Profiler qeyri-kommersiya istifadəsi üçün pulsuzdur, kommersiya istifadəsi üçün müəllif hüququ sahibi ilə əlaqə tələb olunur. VIA təsnifatı müəllif hüququ ilə qorunur və dəyişdirilməməlidir. WHO-5 CC BY-NC-SA lisenziyası ilə yayımlanıb.
- Rifah ölçmələri işçilərin qiymətləndirilməsi və ya işə qəbul qərarları üçün istifadə olunmamalıdır.
- Real istifadəçilərlə işləmədən əvvəl məlumat qorunması qanunvericiliyini və böhran anı üçün yönləndirmə protokolunu hüquqşünas və psixoloqla razılaşdırın.

## Yol xəritəsi

- [ ] Hesab və serverdə şifrələnmiş saxlama
- [ ] Psixoloq paneli (həftəlik nəzarət, risk siqnalları)
- [ ] Psixoloqla görüş təyin etmə (rezervasiya inteqrasiyası)
- [ ] Sərt sərhədli AI-koç (insana yönləndirmə ilə)
- [ ] Sorğuların Azərbaycan nümunəsində validasiyası
- [ ] Şirkətlər üçün real anonim hesabat

## Lisenziya

Hələ müəyyən edilməyib. Repo-nu ictimai etməzdən əvvəl lisenziya seçin (məsələn, MIT) və `LICENSE` faylı əlavə edin.
