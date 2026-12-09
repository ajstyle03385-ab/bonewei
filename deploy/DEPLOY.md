# Bonwei website live karna (bonwei.pk, Hostinger Web Hosting)

Hostinger ke **Node.js Web App** plan par (VPS ki zaroorat nahi). Domain `bonwei.pk` bhi Hostinger par hai.

```
visitor ──> bonwei.pk       (Bonwei website: banay hue pages, photos, video frames)
                │  booking / Bonwei Club forms
                ▼
staff   ──> crm.bonwei.pk   (restaurant software, Node.js Web App)
```

Pehle software, phir website: website ke forms software ke bina kaam nahi karte.

## 1. Software: crm.bonwei.pk

1. hPanel → **Domains → bonwei.pk → DNS / Subdomains** → subdomain `pos` banayein (crm.bonwei.pk).
2. Websites → **Add website → Node.js Web App** → domain `crm.bonwei.pk` → **Import Git repository**
   → GitHub se connect → repo `restaurant-app`, branch `client/multi-branch`.
3. Build settings aur environment variables: `restaurant-app` repo ki `DEPLOY.md`, **section 7** wali table.
   Un ke saath yeh do bhi:

| Naam | Value |
|---|---|
| `WEBSITE_ORIGINS` | `https://bonwei.pk,https://www.bonwei.pk` |
| `WEBSITE_BRANCHES` | `bonwei` |

4. Deploy. `https://crm.bonwei.pk/admin` par owner se sign in, phir `STAFF_PASSWORD` variable hata dein.
5. **Admin → Branches → "Bonwei"** naam se restaurant banayein (us ki id `bonwei` banti hai). Menu daalein.

## 2. Website: bonwei.pk

1. Websites → **Add website → Node.js Web App** → domain `bonwei.pk` → **Import Git repository**
   → repo `bonewei`, branch `main`.
2. Build settings:

| Field | Value |
|---|---|
| Framework preset | **Astro** (list mein na ho to Other / Vite) |
| Node version | 24 (kam az kam 22) |
| Build command | `npm run build` |
| Output directory | `dist` |

3. Environment variables: koi zaroori nahi. (Software kisi aur address par ho to `PUBLIC_API_BASE=https://us-ka-address`.)
4. Deploy. Har dafa GitHub par push hone ke baad hPanel se dobara deploy (ya auto-deploy on karein).

**Agar Node.js Web App static site qabool na kare:** laptop par `npm run build`, phir `dist` folder ke andar ki
saari files (`.htaccess` samet) hPanel → **File Manager → bonwei.pk → public_html** mein upload kar dein.

## 3. SSL aur check

1. hPanel → **Security → SSL**: `bonwei.pk` aur `crm.bonwei.pk` dono par SSL on (Hostinger muft deta hai).
2. `https://bonwei.pk` khulta hai, `http://` aur `www` wale khud `https://bonwei.pk` par aate hain (`.htaccess`).
3. Booking form bhejein → software mein Bonwei ki Bookings mein "Requested", source Website.
4. Club form bhejein → Guests mein naya member.
5. Google Search Console mein `https://bonwei.pk/sitemap-index.xml` jama karein.

Form par "could not send" aaye to: software ke `WEBSITE_ORIGINS` mein website ka address bilkul sahi hai
(`https://`, aakhir mein `/` nahi), `WEBSITE_BRANCHES` mein `bonwei`, aur Bonwei branch Admin mein bani hui hai.

## Live hone se pehle (content)

- `src/config.ts`: asli phone, WhatsApp number, address, opening hours, Instagram.
- 9 dishes abhi photo ke baghair hain (menu par "中" dikhta hai). Asli photos `src/assets/menu/` mein, dish ke
  slug ke naam se.

## Laptop par (development)

`npm run dev` par forms laptop par chalte software (`http://127.0.0.1:3001`, branch `main`) par jaate hain.
Build ke waqt `PUBLIC_API_BASE` aur `PUBLIC_BRANCH` se yeh badle ja sakte hain (`src/config.ts`).
