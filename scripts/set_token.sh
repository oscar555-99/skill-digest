#!/bin/sh
# 디스코드 봇 토큰을 화면에 보이지 않게 입력받아 .env 파일에 저장합니다. (.env는 깃허브에 올라가지 않음)
cd "$(dirname "$0")/.." || exit 1
printf "디스코드 봇 토큰을 붙여 넣고 Enter를 누르세요 (입력해도 화면에 안 보이는 게 정상이에요): "
stty -echo; read -r TOKEN; stty echo; echo
if [ -z "$TOKEN" ]; then echo "토큰이 비어 있어요. 다시 실행해 주세요."; exit 1; fi
umask 077
cat > .env <<EOT
DISCORD_BOT_TOKEN=$TOKEN
DISCORD_CHANNEL_ID=1583320000414879824
SITE_URL=https://oscar555-99.github.io/skill-digest/
EOT
echo "저장했어요. 이제 Claude에게 '토큰 넣었어'라고 말해 주세요."
