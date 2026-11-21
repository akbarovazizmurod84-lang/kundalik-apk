# Loyiha kundaligi — eslatma

- Ilova interfeysi: `app/src/main/assets/index.html` (oddiy HTML/JS). Android qismi: `app/src/main/java/uz/loyiha/kundalik/`.
- `main` ga push qilinganda GitHub Actions APK yig'adi va Releases'ga `Kundalik.apk` qilib joylaydi.
- APK doimiy kalit bilan imzolanadi. Kalit repozitoriyda YO'Q: u GitHub'dagi `KUNDALIK_KEY` secret'ida (base64) turadi va workflow uni `app/kundalik.keystore` ga tiklaydi. Kalitni repozitoriyga qo'shmang, almashtirmang: aks holda telefondagi ilova yangilanmaydi va uni o'chirib qayta o'rnatishga (ma'lumotlarni yo'qotishga) to'g'ri keladi.
- `versionCode` GitHub run raqamidan avtomatik olinadi.
- Ma'lumotlar formati (`projects`, `entries`, `remind`) ni o'zgartirsangiz, eski ma'lumotlarni o'qiy oladigan qilib o'zgartiring.
