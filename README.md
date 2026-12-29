# Engine R3D-Pro — Remotion + Three.js + 1-Click GitHub Actions Cloud MP4

**টপিক:** পৃথিবীর কোনো মানুষ যদি আর কখনো ঘুমাতে না পারত? | **ব্র্যান্ড:** `K A SAYED` | **দৈর্ঘ্য:** `78.4s (2352 frames @ 30fps)`

## ১-ক্লিক GitHub Actions Cloud MP4 রেন্ডার গাইড (কোনো Premiere Pro বা Colab লাগবে না)

1. GitHub-এ নতুন একটি রিপোজিটরি (Public বা Private) খুলুন এবং এই ZIP-এর সব ফাইল আপলোড/পুশ করুন (`.github/workflows/render-mp4.yml` সহ)।
2. রিপোজিটরির **Actions** ট্যাবে যান → **Render MP4 Video (Remotion + Three.js)** সিলেক্ট করুন → **Run workflow** বাটনে ক্লিক করুন।
3. `MainShort9x16` (`1080×1920`), `MainShort2K` (`1440×2560`), অথবা `MainLong16x9` (`1920×1080`) বেছে নিন। রেন্ডার শেষ হলে **Releases** অথবা **Artifacts** থেকে সরাসরি `-14 LUFS` মাস্টার্ড `final.mp4` ও `qa_sheet.jpg` ডাউনলোড করুন।

## লোকাল প্রিভিউ (ঐচ্ছিক)
```bash
npm install
npm run dev
```
