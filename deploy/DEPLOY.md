# Bonwei website live karna (bonwei.pk)

Website aur restaurant software **aik hi Hostinger VPS** par chalte hain. Software ka Caddy (jo HTTPS khud
lagata hai) `bonwei.pk` par website dikhata hai, aur website ke booking / Bonwei Club forms `bonwei.pk/api/public/…`
ke raaste software tak jaate hain. Software ka baqi hissa `bonwei.pk` par khula nahi hota.

```
visitor ──https──> bonwei.pk ──Caddy──┬── pages, photos, video frames  (deploy/www/bonwei)
                                       └── /api/public/*  ──> restaurant software (app:3001)
staff   ──https──> pos.bonwei.pk ──Caddy──> restaurant software
```

## 1. Domain ka DNS (jahan bonwei.pk liya hai)

VPS ka IP Hostinger hPanel → VPS mein milta hai. DNS mein yeh **A records** banayein:

| Name | Type | Value |
|---|---|---|
| `@` (bonwei.pk) | A | VPS ka IP |
| `www` | A | VPS ka IP |
| `pos` (software ke liye, e.g. pos.bonwei.pk) | A | VPS ka IP |

DNS phailne mein kuch minute se kuch ghante lag sakte hain. Is se pehle Caddy certificate nahi le sakta.

## 2. Restaurant software VPS par (pehle yeh)

`restaurant-app` repo ki `DEPLOY.md`, section 6 ke mutabiq (`client/multi-branch` branch). `deploy/.env` mein:

```
DOMAIN=pos.bonwei.pk
WEBSITE_ORIGINS=https://bonwei.pk,https://www.bonwei.pk
WEBSITE_BRANCHES=bonwei
```

Software khul jaye to **Admin → Branches → "Bonwei"** naam se branch banayein. Us ki id `bonwei` banti hai,
jo website ke forms istemal karte hain. Us branch mein Bonwei ka menu aur tables daalein.

## 3. Website VPS par

VPS ke terminal mein, home folder se (jahan `restaurant-app` hai):

```bash
git clone https://github.com/ajstyle03385-ab/bonewei.git
sh bonewei/deploy/update-site.sh
```

Script khud: naya code laata hai, Docker ke andar build karta hai, site ko `restaurant-app/deploy/www/bonwei`
mein rakhta hai, `bonwei.caddy` ko `restaurant-app/deploy/sites/` mein, aur Caddy reload karta hai.
Repo private ho to clone ke liye GitHub token / deploy key chahiye hogi.

Software kisi aur folder mein ho to: `APP_DIR=/path/to/restaurant-app sh bonewei/deploy/update-site.sh`

## 4. Check

1. `https://bonwei.pk` khulta hai, taala (HTTPS) nazar aata hai. `https://www.bonwei.pk` → bonwei.pk par aata hai.
2. Booking form bhejein → software mein Bonwei branch ki Bookings mein "Requested", source Website.
3. Club form bhejein → Guests mein naya member.
4. Google Search Console mein `https://bonwei.pk/sitemap-index.xml` jama karein.

## Website update karna

Code GitHub par push hone ke baad, VPS par:

```bash
sh ~/bonewei/deploy/update-site.sh
```

## Live hone se pehle (content)

- `src/config.ts`: asli phone, WhatsApp number, address, opening hours, Instagram.
- 9 dishes abhi photo ke baghair hain (menu par "中" dikhta hai). Asli photos aayein to `src/assets/menu/` mein,
  dish ke slug ke naam se.
- Laptop par test ke dauran software mein "Website Test" naam ki entries bani thin: woh sirf laptop wale data mein hain.

## Laptop par (development)

`npm run dev` par forms laptop par chalte software (`http://127.0.0.1:3001`, branch `main`) par jaate hain.
Build ke waqt `PUBLIC_API_BASE` aur `PUBLIC_BRANCH` se yeh badle ja sakte hain (`src/config.ts` dekhein).
