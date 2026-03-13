# Huno® — Sistema de Gestión Comercial

Sistema de gestión comercial para PYMES chilenas, desarrollado como alternativa superior a Bsale.

## 🚀 Módulos

| Módulo | Estado |
|--------|--------|
| ✅ Inventario & Productos | Listo |
| 🔄 Punto de Venta (POS) | En desarrollo |
| 🔄 Facturación Electrónica (SII) | En desarrollo |
| 🔄 Dashboard & Reportes | En desarrollo |
| 🔄 Gestión de Clientes (CRM) | Planificado |
| 🔄 Proveedores & Compras | Planificado |
| 🔄 E-commerce integrado | Planificado |

## 📦 Módulo: Inventario & Productos

### Funcionalidades
- ✅ CRUD completo de productos
- ✅ Control de stock con alertas automáticas
- ✅ Ajustes de inventario (entrada / salida / ajuste directo)
- ✅ Historial de movimientos
- ✅ Categorías con emoji
- ✅ Cálculo automático de márgenes
- ✅ Precios con IVA (19%) integrado
- ✅ Configuración tributaria SII (afecto/exento)
- ✅ SKU auto-generado
- ✅ Vista tabla y grilla
- ✅ Filtros por categoría y estado
- ✅ Búsqueda en tiempo real
- ✅ Ordenamiento por columna
- ✅ Paginación
- ✅ Exportación CSV con BOM (compatible Excel Chile)
- ✅ Persistencia local (localStorage)

### Ventajas vs Bsale
- 🟢 UX moderna, sin fricción
- 🟢 Cálculo de márgenes en tiempo real
- 🟢 Soporte offline (sin dependencia de servidor)
- 🟢 Integración futura con módulo CFO de Huno®
- 🟢 Open source & personalizable

## 🛠️ Stack Técnico

```
Frontend:  HTML5 + CSS3 + Vanilla JS (sin dependencias)
Storage:   localStorage (migrar a Supabase en producción)
Deploy:    GitHub Pages (desarrollo) → VPS propio (producción)
```

## 📋 Roadmap

### v1.0 (Actual)
- Módulo de inventario completo

### v1.1
- POS básico
- Emisión de boletas

### v1.2
- Integración SII (DTE)
- Factura electrónica

### v2.0
- Multi-sucursal
- App móvil (PWA)
- API REST para integraciones

## 🇨🇱 Compliance SII Chile

El sistema está diseñado para cumplir con la normativa del SII:
- IVA 19% integrado en todos los precios
- Campos de glosa para documentos tributarios
- Diferenciación bien / servicio
- Preparado para integración DTE

---

Desarrollado por **Huno® SpA** — CFO por Horas
