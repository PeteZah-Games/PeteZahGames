# **PeteZahGames**

A unblocked gaming site for you that self hosts over 400+ games from reliable
sources.

## Our Purpose

We are mainly a service that provides games completely self hosted but we also
have a proxy!

You're mainly supposed to use our site at places that have restrictions.

## Our Tech Stack

- We use Supabase for our account system
- We use Titanium Network's ultraviolet proxy and scramjet.
- We use games from Math 66 Games, 3kh0, and the old Selenete.cc

## Our Stats

Our website is host to over 6 million users!

Links- You can visit [https://petezahgames.com](https://petezahgames.com), and
you can get more links in our [Discord Server](https://discord.gg/unrestricted)

## Deploying

> [!WARNING] You **can not** host this proxy example locally via static web
> hosting. These apply to (but not limited to): Netlify, Vercel, GitHub Pages,
> and Cloudflare Pages

## Server Deployment

To host this example on your server/pc, you must run the following commands:

```bash
git clone https://github.com/PeteZah-G/PeteZahGames
cd PeteZahGames
```

### npm

If you're using npm, run the following commands:

```bash
npm install
npm start
```

### Wormhole path rewrite

1. Include [the Nginx snippet](backend/wormhole/nginx-portal.snippet.conf) in the public site's HTTPS server block. Run `nginx -t` before reloading. The snippet uses the Debian/Ubuntu CA bundle path.
2. In the [Wormhole dashboard](https://wormhole.internetbowser.com/dashboard), choose **Same-domain path rewrite**, enter the public site's hostname and the prefix `/portal`, and leave **Encode target URLs in path segments** enabled.
3. Publish `wormhole-verify=<dashboard token>` as a TXT record at `_wormhole-verify.<hostname>`, or serve that same line at `https://<hostname>/.well-known/wormhole-verify.txt`. Then click **Verify now** in the dashboard.
4. Open a new Wormhole session. Its iframe URL should start with `https://<hostname>/portal/frame/`. Try browsing to `https://example.com/` and confirm the target URL is encoded under `/portal/p/`.

Keep `WORMHOLE_API_ORIGIN` pointed at the primary Wormhole API. The path rewrite uses v1 browsing and does not support the v2 tunnel or WebSockets. The sandbox gives proxied content an opaque origin, which limits access to the site's cookies, storage, and APIs. Some sites that require those browser capabilities may fail.

### pnpm

If you're using pnpm, run the following commands:

```bash
pnpm install
pnpm start
```

If you would like to use one of the following buttons to deploy

> [![Deploy to Vercel](https://binbashbanana.github.io/deploy-buttons/buttons/remade/vercel.svg)](https://vercel.com/new/clone?repository-url=https://github.com/PeteZah-Games/petezahgames)
> [![Deploy to Heroku](https://binbashbanana.github.io/deploy-buttons/buttons/remade/heroku.svg)](https://heroku.com/deploy/?template=https://github.com/PeteZah-Games/petezahgames)
> [![Run on Replit](https://binbashbanana.github.io/deploy-buttons/buttons/remade/replit.svg)](https://replit.com/github/PeteZah-Games/petezahgames)
> [![Remix on Glitch](https://binbashbanana.github.io/deploy-buttons/buttons/remade/glitch.svg)](https://glitch.com/edit/#!/import/github/PeteZah-Games/petezahgames)
> [![Deploy to Amplify Console](https://binbashbanana.github.io/deploy-buttons/buttons/remade/amplifyconsole.svg)](https://console.aws.amazon.com/amplify/home#/deploy?repo=https://github.com/PeteZah-Games/petezahgames)
> [![Run on Google Cloud](https://binbashbanana.github.io/deploy-buttons/buttons/remade/googlecloud.svg)](https://deploy.cloud.run/?git_repo=https://github.com/PeteZah-Games/petezahgames)
> [![Deploy to Oracle Cloud](https://binbashbanana.github.io/deploy-buttons/buttons/remade/oraclecloud.svg)](https://cloud.oracle.com/resourcemanager/stacks/create?zipUrl=https://github.com/PeteZah-Games/petezahgames/archive/refs/heads/main.zip)
> [![Deploy on Railway](https://binbashbanana.github.io/deploy-buttons/buttons/remade/railway.svg)](https://railway.app/new/template?template=https://github.com/PeteZah-Games/petezahgames)
> [![Deploy to Netlify](https://binbashbanana.github.io/deploy-buttons/buttons/remade/netlify.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/PeteZah-Games/petezahgames)
> [![Deploy to Koyeb](https://binbashbanana.github.io/deploy-buttons/buttons/remade/koyeb.svg)](https://app.koyeb.com/deploy?type=git&repository=github.com/PeteZah-Games/petezahgames&branch=Main&name=petezahgames)
> [![Deploy to Render](https://binbashbanana.github.io/deploy-buttons/buttons/remade/render.svg)](https://render.com/deploy?repo=https://github.com/PeteZah-Games/petezahgames)

## Links

(Links with "(gg)" are unblocked by GoGuardian, others are untested)

> [!IMPORTANT] You can get more links in our
> [Discord Server](https://discord.gg/unrestricted)

## Wildcard (replace the \* with anything you want, for GoGuardian using the keyword "math" is recommended. )

- https://\*.supergisfire.com.cdn.cloudflare.net/

---

### **Lightspeed**

- [supergisfire.com.cdn.cloudflare.net](https://supergisfire.com.cdn.cloudflare.net)
- [ffd.travelpage.biz](https://ffd.travelpage.biz)
- [snoopyshouldbeadmintrust.jobvn.com](https://snoopyshouldbeadmintrust.jobvn.com)
- [reallyhardenglishcourses.neo-space.space](https://reallyhardenglishcourses.neo-space.space)
- [fastermath.neo-space.space](https://fastermath.neo-space.space)
- [nice.neo-space.space](https://nice.neo-space.space)
- [civics.jobvn.com](https://civics.jobvn.com)
- [english.jobvn.com](https://english.jobvn.com)
- [dashboard.adidasnmdcitysock.com.cdn.cloudflare.net](https://dashboard.adidasnmdcitysock.com.cdn.cloudflare.net)

---

### **GoGuardian**

- [mathhelp.moorcroftmr.uk](https://mathhelp.moorcroftmr.uk)
- [mathhelp.deezpotatos.cc](https://mathhelp.deezpotatos.cc)
- [sciencias.rawal-karan.com.np](https://sciencias.rawal-karan.com.np)
- [sciencias.redinfosys.com](https://sciencias.redinfosys.com)
- [thisistakingtoolong.dj-jam.be](https://thisistakingtoolong.dj-jam.be)

---

### **Securly**

- [boing.macleod.nom.za](https://boing.macleod.nom.za)
- [type.shela.nu](https://type.shela.nu)
- [1copa.1copa.com](https://1copa.1copa.com)
- [yayjobs.juniorjobs.ro](https://yayjobs.juniorjobs.ro)

---

### **Content Keeper**

- [theythem.itfiredup.com](https://theythem.itfiredup.com)
- [yoooooo.itfiredup.com](https://yoooooo.itfiredup.com)

---

### **Linewize**

- [yoooo.primatools.ro](https://yoooo.primatools.ro)
- [happy.primatools.ro](https://happy.primatools.ro)

---

### **Palo Alto**

- [petezahmybeloved.shela.nu](https://petezahmybeloved.shela.nu)
- [ilikemath.shela.nu](https://ilikemath.shela.nu)

---

### **Blocksi**

- [precalculuslessons.dj-jam.be](https://precalculuslessons.dj-jam.be)

---

### **Cisco Umbrella**

- [blueinfosys.redinfosys.com](https://blueinfosys.redinfosys.com)

---

## Star History

[![StarGazers](https://api.star-history.com/svg?repos=PeteZah-Games/PeteZahGames&type=date&theme=dark&legend=top-left)](https://github.com/PeteZah-Games/PeteZahGames/stargazers)

## Contributors

[![Contributors](https://contrib.rocks/image?repo=PeteZah-Games/PeteZahGames)](https://github.com/PeteZah-Games/PeteZahGames/graphs/contributors)
