#!/bin/sh
set -e
mkdir -p public/images
if ls brief/*.jpg 1> /dev/null 2>&1; then
  cp brief/*.jpg public/images/
  echo "Copied images to public/images/"
else
  echo "No jpg images found in brief/"
fi
