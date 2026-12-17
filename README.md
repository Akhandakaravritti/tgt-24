# UPESSC UP TGT गणित (विज्ञापन 07/2026 • परीक्षा: 24 दिसंबर 2026) — संपूर्ण तैयारी पोर्टल

यह मोबाइल-अनुकूल वेब पोर्टल **उत्तर प्रदेश शिक्षा सेवा चयन आयोग (UPESSC), प्रयागराज** द्वारा आयोजित **UP TGT गणित (विषय कोड 07)** एवं **अनिवार्य सामान्य ज्ञान (GS)** परीक्षा (24 दिसंबर 2026) के लिए बनाया गया है।

## मुख्य विशेषताएँ
- **समिति प्रोफ़ाइल एवं पैटर्न विश्लेषण:** UPESSC प्रयागराज के नए 120-प्रश्न (30 GS + 90 गणित = 360 अंक, +3 / −1 नेगेटिव मार्किंग) पैटर्न पर 6 पेपर-सेटिंग लॉजिक व +3/−1 स्कोर सिम्युलेटर।
- **विस्तृत अध्ययन नोट्स (15 इकाइयाँ):** गणित की सभी 12 इकाइयाँ (वाणिज्य गणित व बैंकिंग/कराधान, सांख्यिकी व जन्म-मृत्यु/सूचकांक, बीजगणित-आव्यूह, समूह सिद्धांत, वास्तविक विश्लेषण, त्रिकोणमिति, 2D व 3D शंकु/गोला/बेलन, कलन, अवकल समीकरण, सदिश, स्थैतिकी-गतिकी/कैटेनरी) तथा सामान्य ज्ञान की 3 इकाइयाँ (2026 UP/केंद्रीय बजट, 14 रामसर स्थल, पद्म/नोबेल 2026, एशियन गेम्स, संविधान/RTE/NEP, विज्ञान व ICT)।
- **180 पूर्ण-सत्यापित प्रश्न बैंक:** 24 दिसंबर संभावित मास्टर पेपर (120 प्रश्न) + विगत वर्ष PYQ आर्काइव (60 प्रश्न) चरणबद्ध हिन्दी हल व Hinglish ट्रिक्स के साथ।
- **OMR परीक्षा सिम्युलेटर:** 120-मिनट लाइव टाइमर, मार्क-फॉर-रिव्यू, प्रश्न पैलेट और नेगेटिव-मार्किंग ऑडिट।
- **56 इंटरैक्टिव फ्लैशकार्ड्स व 7-दिवसीय ट्रैकर (17–24 दिसंबर 2026)।**
- **4 प्रिंट-योग्य देवनागरी PDF (`public/pdfs/`):** संपूर्ण गणित नोट्स, GS कैप्सूल, 180 प्रश्न बैंक और फॉर्मूला महा-शीट।

## स्थानीय विकास एवं सत्यापन
```bash
npm install
npm run build
python3 scripts/verify_bank.py
node scripts/generate_pdfs.mjs
```

## Git Flow व GitHub Push निर्देश (Branch Protection Active)
इस रिपॉजिटरी में `.githooks/pre-push` द्वारा `main` और `master` पर सीधा push अवरुद्ध है (`feat/* -> dev -> staging -> main`)।
1. GitHub लॉगिन करें:
   ```bash
   gh auth login
   ```
2. फ़ीचर/विकास ब्रांच पुश करें और PR से `main` में मर्ज करें:
   ```bash
   git push -u origin feat/tgt-24-study-portal
   git push -u origin dev
   git push -u origin staging
   gh pr create --base main --head staging --title "release: UP TGT 24 Dec 2026 Portal"
   ```

## Vercel पर GitHub Actions से होस्टिंग (Setup)
`.github/workflows/deploy.yml` पहले से तैयार है। अपने GitHub रिपॉजिटरी की **Settings → Secrets and variables → Actions** में केवल ये 3 Secrets जोड़ें:
1. `VERCEL_TOKEN` (Vercel Dashboard → Account Settings → Tokens)
2. `VERCEL_ORG_ID` (`npx vercel link` से `.vercel/project.json` में प्राप्त)
3. `VERCEL_PROJECT_ID` (`npx vercel link` से `.vercel/project.json` में प्राप्त)
जैसे ही `staging` या `main` पर कोड पहुंचेगा, GitHub Actions स्वतः वेबसाइट बिल्ड करके Vercel पर लाइव कर देगा।
