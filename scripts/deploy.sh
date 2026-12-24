#!/usr/bin/env bash
# Deploy zera-ai.com (Firebase Hosting, project zera-studio-999ed) from Google Cloud Shell, which works from a phone's
# browser: open https://shell.cloud.google.com signed in as the project's owner, paste this line, press Enter:
#
#   bash <(curl -fsSL https://raw.githubusercontent.com/Vansh0019/zera-studio-website/main/scripts/deploy.sh)
#
# It builds a fresh clone of main (REF=<branch or tag> to deploy something else), deploys Hosting only, checks the
# pages that must never break (AdMob's app-ads.txt, the legal pages Google Play links to), then pings IndexNow so Bing
# and ChatGPT search fetch the changed pages. A Hosting deploy replaces the whole live site with this build, so main
# must hold everything that should be live.
set -euo pipefail

REF="${REF:-main}"
PROJECT="zera-studio-999ed"
SITE="https://zera-ai.com"
WORK="$(mktemp -d)"
FB=(npx --yes firebase-tools@15)

echo "==> Cloning ${REF}"
git clone --quiet --depth 1 --branch "${REF}" https://github.com/Vansh0019/zera-studio-website "${WORK}/site"
cd "${WORK}/site"
MSG="$(git log -1 --format='%h %s')"
echo "    ${MSG}"

echo "==> Installing and building"
npm ci --no-audit --no-fund --loglevel=error
npm run build

echo "==> Checking Firebase access"
if ! "${FB[@]}" projects:list --non-interactive >/dev/null 2>&1; then
  echo "    Firebase needs a one-time sign-in: open the link it prints, allow, then paste the code back here."
  "${FB[@]}" login --no-localhost
fi

echo "==> Deploying Hosting to ${PROJECT}"
"${FB[@]}" deploy --only hosting --project "${PROJECT}" --non-interactive --message "${MSG:0:250}"

echo "==> Checking the live site"
sleep 5
fail=0
for p in / /about/ /talking-head-video-editor/ /ai-motion-graphics/ /free-video-editor-no-watermark/ /video-editor/ \
         /auto-b-roll/ /auto-captions/ /hinglish-captions/ /capcut-alternative-india/ \
         /teleprompter-app/ /ai-script-ideas/ /relight-video/ /change-video-background/ /remove-background-noise/ \
         /teleprompter/ /hindi-to-hinglish-converter/ \
         /privacy-policy/ /terms/ /ai-use/ /account-deletion/ /app-ads.txt /robots.txt /llms.txt /sitemap-index.xml; do
  code="$(curl -s -o /dev/null -w '%{http_code}' "${SITE}${p}")"
  printf '    %s %s\n' "${code}" "${p}"
  [ "${code}" = "200" ] || fail=1
done
if ! curl -fsS "${SITE}/app-ads.txt" | grep -q "pub-6297628017076198"; then echo "    app-ads.txt is missing the AdMob line"; fail=1; fi
if [ "${fail}" != "0" ]; then
  echo "!! Something above is not 200. The deploy is live; roll back in the Firebase console (Hosting > release history) if a page is broken."
  exit 1
fi

echo "==> Telling search engines (IndexNow)"
node scripts/indexnow.mjs || echo "    IndexNow did not accept the ping; run the 'Ping search engines (IndexNow)' action on GitHub later."

echo "==> Done: ${MSG} is live on ${SITE}"
