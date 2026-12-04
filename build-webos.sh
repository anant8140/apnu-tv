#!/bin/sh
# Package the LG webOS TV app as com.apnutv.app_<version>_all.ipk
set -e
cd "$(dirname "$0")"
rm -f com.apnutv.app_*_all.ipk
python3 -I webos/package.py
