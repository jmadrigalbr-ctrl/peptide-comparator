PEPTIDE COMPARATOR — BUNDLE PARA LAPTOP
========================================

Contiene:
  peptide-comparator/
    index.html                    ← frontend (abrir en navegador, pero MEJOR servirlo)
    vendor_conditions.csv
    VENDOR_*_extracted.csv        ← 9 vendors, fuente de verdad
  serve_comparator.py             ← ThreadingHTTPServer (REQUERIDO)

REQUISITOS
----------
- Python 3.8+ (cualquier versión moderna funciona, pero usa el script, NO `python3 -m http.server`)
- Un navegador
- Puerto 8675 libre (NO cambies sin avisar a Jorge)

CÓMO ARRANCAR
-------------
Opción A — desde esta carpeta:
    python3 serve_comparator.py

Opción B — con la ruta del frontend (lo que usa el server actual):
    python3 serve_comparator.py

El script sirve peptide-comparator/ en http://localhost:8675/index.html
Ábrelo en el navegador y listo.

ARCHIVO MODIFICABLE
-------------------
  peptide-comparator/vendor_conditions.csv
  1 fila por vendor. Columnas: vendor, shipping_cost, payment_methods,
  delivery_days, moq_default, conditions_note

CÓMO AÑADIR UN VENDOR NUEVO
---------------------------
1. Crear peptide-comparator/VENDOR_NuevoVendor_extracted.csv con header:
   vendor,code,product,variant,unit_price,moq,payment_methods,shipping_cost,notes
2. Agregar fila en vendor_conditions.csv
3. Agregar entrada en VENDOR_FILES dentro de index.html
4. Reiniciar el server (Ctrl+C y volver a arrancar)

DETALLES TÉCNICOS
-----------------
- Sin build step: el HTML es vanilla, no requiere npm ni webpack
- Sin backend real: el server solo sirve archivos estáticos
- localStorage key del carrito: pc3_cart
- Si cambias de puerto: editar `PORT = 8675` en serve_comparator.py

