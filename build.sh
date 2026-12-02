#!/bin/sh
# Package the Tizen web app as ApnuTV.wgt
set -e
cd "$(dirname "$0")/ApnuTV"
rm -f ../ApnuTV.wgt
zip -qr -X ../ApnuTV.wgt config.xml index.html icon.png css js -x '*.DS_Store'
echo "Built ApnuTV.wgt"
