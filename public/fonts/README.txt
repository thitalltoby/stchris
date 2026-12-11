LICENSED BRAND FONTS (optional)

The site is designed around these families:
  Headlines and numerals:  Gotham, Uni Sans, TT Firs Neue, Noah
  Text (paragraphs, labels, controls):  TT Firs Neue, Uni Sans, Gotham, Noah

None of them can be bundled without a licence that covers web use. Until you add files, the site uses
open-source stand-ins that sit close to them: Montserrat (headlines, closest to Gotham and Uni Sans) and
Plus Jakarta Sans (text, closest to TT Firs Neue).

To switch a family on, buy a web licence, then copy the web-font files into this folder, named
<Family>-<Weight>.woff2, for example:

  TTFirsNeue-Regular.woff2    TTFirsNeue-Medium.woff2    TTFirsNeue-Bold.woff2
  UniSans-Book.woff2          UniSans-Heavy.woff2
  Gotham-Book.woff2           Gotham-Medium.woff2        Gotham-Bold.woff2
  Noah-Regular.woff2          Noah-Bold.woff2

Weight words understood: Light, Regular, Book, Medium, Semibold, Bold, Extrabold, Ultrabold, Heavy, Black
(add "Italic" at the end for italics, e.g. Gotham-BookItalic.woff2). The stylesheet at /fonts/faces.css lists
whatever is in this folder, so nothing needs restarting or rebuilding. Check the file formats your licence allows.

PUBLIC SITE FONT (bundled)

The public pages (December 2026 design) use Outfit, by Rodrigo Fuenzalida, bundled here as
outfit-400-500.ttf and outfit-600-800.ttf and loaded from src/app/(site)/site.css. Outfit is released under
the SIL Open Font License 1.1 (https://openfontlicense.org), which allows bundling and web use. The admin
console and portal keep the families described above.
