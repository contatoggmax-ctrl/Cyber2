#!/bin/bash
# Script para baixar todas as imagens do CyberEasy

BASE="https://cybereasy.vercel.app/easy"
DEST="/Users/novo/Downloads/iasmim/Cyber/images/easy"

mkdir -p "$DEST"
mkdir -p "$DEST/silla"
mkdir -p "$DEST/freidora"
mkdir -p "$DEST/taladro"
mkdir -p "$DEST/combo-trent"
mkdir -p "$DEST/aire-philco"
mkdir -p "$DEST/similares"

echo "⬇️  Baixando logos e ícones..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/06c5f8d0.svg"     -o "$DEST/06c5f8d0.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/75c05134.svg"     -o "$DEST/75c05134.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/3e7eea6a.svg"     -o "$DEST/3e7eea6a.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/64881fb7.svg"     -o "$DEST/64881fb7.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/logo-cyber.webp"  -o "$DEST/logo-cyber.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/70762c9e.svg"     -o "$DEST/70762c9e.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/fae560c9.svg"     -o "$DEST/fae560c9.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/f490ccf6.svg"     -o "$DEST/f490ccf6.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/70e97746.svg"     -o "$DEST/70e97746.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/c1d85c75.svg"     -o "$DEST/c1d85c75.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/8967243f.svg"     -o "$DEST/8967243f.svg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/b560a946.svg"     -o "$DEST/b560a946.svg"

echo "⬇️  Baixando banners principais..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/776b4530.webp"    -o "$DEST/776b4530.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/e403cbc0.webp"    -o "$DEST/e403cbc0.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/11f2a396.webp"    -o "$DEST/11f2a396.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/c431fe54.webp"    -o "$DEST/c431fe54.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/279758c6.jpg"     -o "$DEST/279758c6.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/ac5a182a.webp"    -o "$DEST/ac5a182a.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/ad4dd14a.webp"    -o "$DEST/ad4dd14a.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/a53fd174.png"     -o "$DEST/a53fd174.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/4b7dbc4c.png"     -o "$DEST/4b7dbc4c.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/250acb51.webp"    -o "$DEST/250acb51.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/25b8d11f.jpg"     -o "$DEST/25b8d11f.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/a8df1282.webp"    -o "$DEST/a8df1282.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/2abca9b5.jpg"     -o "$DEST/2abca9b5.jpg"

echo "⬇️  Baixando banners promoções..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/707b11b4.webp"    -o "$DEST/707b11b4.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/ff7b1278.webp"    -o "$DEST/ff7b1278.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/5f7de261.webp"    -o "$DEST/5f7de261.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/6ae7b07f.webp"    -o "$DEST/6ae7b07f.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/169f9fd6.webp"    -o "$DEST/169f9fd6.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/c22e9685.webp"    -o "$DEST/c22e9685.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/d1f3e327.webp"    -o "$DEST/d1f3e327.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/3eb7eea0.webp"    -o "$DEST/3eb7eea0.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/5213db2a.webp"    -o "$DEST/5213db2a.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/f517ef9e.webp"    -o "$DEST/f517ef9e.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/0b780e82.webp"    -o "$DEST/0b780e82.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/97feaf46.webp"    -o "$DEST/97feaf46.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/4dfea5fc.webp"    -o "$DEST/4dfea5fc.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/b6cf324c.webp"    -o "$DEST/b6cf324c.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/5497546f.webp"    -o "$DEST/5497546f.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/c3b60be0.webp"    -o "$DEST/c3b60be0.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/ceb8f327.webp"    -o "$DEST/ceb8f327.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/a2368a80.webp"    -o "$DEST/a2368a80.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/65e475c4.webp"    -o "$DEST/65e475c4.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/6fe63f07.webp"    -o "$DEST/6fe63f07.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/ccfa2e25.webp"    -o "$DEST/ccfa2e25.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/9eeb1901.webp"    -o "$DEST/9eeb1901.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/465a8a9c.webp"    -o "$DEST/465a8a9c.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/39f71d33.webp"    -o "$DEST/39f71d33.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/9ec0eac6.webp"    -o "$DEST/9ec0eac6.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/530bb772.webp"    -o "$DEST/530bb772.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/97748131.webp"    -o "$DEST/97748131.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/8a768615.webp"    -o "$DEST/8a768615.webp"

echo "⬇️  Baixando ícones de categorias..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/d1a4bcf2.png"     -o "$DEST/d1a4bcf2.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/d9d70519.png"     -o "$DEST/d9d70519.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/a425116b.png"     -o "$DEST/a425116b.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/d366b18e.png"     -o "$DEST/d366b18e.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/882b3810.png"     -o "$DEST/882b3810.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/b346ac86.png"     -o "$DEST/b346ac86.png"

echo "⬇️  Baixando imagens de produtos (Silla Gamer)..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/silla/1.jpg"      -o "$DEST/silla/1.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/silla/2.jpg"      -o "$DEST/silla/2.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/silla/3.jpg"      -o "$DEST/silla/3.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/silla/4.webp"     -o "$DEST/silla/4.webp"

echo "⬇️  Baixando imagens de produtos (Freidora)..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/freidora/1.webp"  -o "$DEST/freidora/1.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/freidora/2.webp"  -o "$DEST/freidora/2.webp"

echo "⬇️  Baixando imagens de produtos (Taladro)..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/taladro/1.jpg"    -o "$DEST/taladro/1.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/taladro/2.jpg"    -o "$DEST/taladro/2.jpg"

echo "⬇️  Baixando imagens de produtos (Combo Trent)..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/combo-trent/1.webp" -o "$DEST/combo-trent/1.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/combo-trent/2.webp" -o "$DEST/combo-trent/2.webp"

echo "⬇️  Baixando imagens de produtos (Aire Philco)..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/aire-philco/1.webp" -o "$DEST/aire-philco/1.webp"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/aire-philco/2.webp" -o "$DEST/aire-philco/2.webp"

echo "⬇️  Baixando imagens de produtos (outros)..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/382954.jpg"       -o "$DEST/382954.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/393933.jpg"       -o "$DEST/393933.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/394239.jpg"       -o "$DEST/394239.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/394240.jpg"       -o "$DEST/394240.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/430332.jpg"       -o "$DEST/430332.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/430333.jpg"       -o "$DEST/430333.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/410173.jpg"       -o "$DEST/410173.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/410174.jpg"       -o "$DEST/410174.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/310968.jpg"       -o "$DEST/310968.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/406993.jpg"       -o "$DEST/406993.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/406994.jpg"       -o "$DEST/406994.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/412827.jpg"       -o "$DEST/412827.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/412828.jpg"       -o "$DEST/412828.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/426383.jpg"       -o "$DEST/426383.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/426384.jpg"       -o "$DEST/426384.jpg"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/424345.jpg"       -o "$DEST/424345.jpg"

echo "⬇️  Baixando imagens similares..."
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/similares/ejecutiva-6868.png"  -o "$DEST/similares/ejecutiva-6868.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/similares/malla.png"           -o "$DEST/similares/malla.png"
curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BASE/similares/michigan-negro.png"  -o "$DEST/similares/michigan-negro.png"

echo ""
echo "⬇️  Baixando imagens do blob storage..."
BLOB="https://hebbkx1anhila5yf.public.blob.vercel-storage.com"
BLOBDEST="/Users/novo/Downloads/iasmim/Cyber/images/blob"
mkdir -p "$BLOBDEST"

curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BLOB/6b1908cc-d76a-4ce0-bcba-e17948752124___b516113583a982813fccd89730a79706-sJdFA1hnEcSCJagww00AeFatX7zthG.gif" \
  -o "$BLOBDEST/cuotas-banner.gif"

curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BLOB/908751a6-02fe-4e61-9aef-d4542779978e___79f8fca465e0c6de3b44f31829cd4955-WvS2YWKaJA449VTj9AXaNZNgJwqwaU.png" \
  -o "$BLOBDEST/cat-muebles.png"

curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BLOB/62bc82fd-9c49-455e-b095-34fb77b0d13f___982c77e1ca482070c54638efcce98a79-HeG1GviWRurlZXY5GuACPmu4jz1sks.png" \
  -o "$BLOBDEST/cat-jardin.png"

curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BLOB/9bc74f6f-c174-41c8-a319-56b1857cbe8a___12482467124adce0947094b82830a5ca-8jlUTExGxKuLOnfr3ucGMfhSxTlkj4.png" \
  -o "$BLOBDEST/cencopay-1.png"

curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BLOB/134e8e54-e92a-48a3-9864-0d764e45e112___27dd9e7c3b4b17def5f69a83bb8146c0-9fXdcczhWwu3at7OoR8LyzcB3W1EUD.png" \
  -o "$BLOBDEST/cencopay-2.png"

curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BLOB/2215ca17-f8c5-463d-ab15-d3f1e46f746e___2dbf8ae012c0bb01c2cafb629c693e43-Xwoz6pkfYN0uJxfco8uaGUbavJkprS.png" \
  -o "$BLOBDEST/cencopay-3.png"

curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" -H "Referer: https://cybereasy.vercel.app/" "$BLOB/12bd7447-64dc-4606-9297-1d7eb9a6477e___3302a6cbf57d2c98f214683270f57ec4-hWNkHccSbWczzZV4rUDBvPdhg1bvqs.jpg" \
  -o "$BLOBDEST/sherwin-williams.jpg"

echo ""
echo "✅ Download concluído!"
echo ""
echo "📊 Resumo:"
find /Users/novo/Downloads/iasmim/Cyber/images -type f | wc -l | xargs echo "Total de arquivos:"
du -sh /Users/novo/Downloads/iasmim/Cyber/images | awk '{print "Tamanho total: " $1}'
