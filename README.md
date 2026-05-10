<div align="center">

# 📦 Stocky

### Plataforma Inteligente de Gestión de Inventario, Almacenes y Logística

<p align="center">
  <img src="https://img.shields.io/badge/Backend-Django-092E20?style=for-the-badge&logo=django&logoColor=white"/>
  <img src="https://img.shields.io/badge/Frontend-React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
  <img src="https://img.shields.io/badge/Base%20de%20Datos-PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white"/>
  <img src="https://img.shields.io/badge/API-Django%20REST%20Framework-red?style=for-the-badge"/>
</p>

<p>
  <strong>
    Control centralizado de stock, sincronización entre sucursales,
    trazabilidad logística y gestión inteligente de inventario.
  </strong>
</p>

</div>

---

# 📖 Descripción General

**Stocky** es una plataforma _FullStack_ orientada a la gestión de inventarios, logística y distribución multi-nodo.

El sistema está diseñado bajo un modelo de **Nodo Productor + Sucursales**, permitiendo centralizar la producción y distribución de productos mientras cada sucursal mantiene autonomía operativa sobre su inventario y ventas.

El proyecto nace como una investigación aplicada sobre optimización logística y control de stock, con el objetivo de desarrollar una solución moderna, escalable y adaptable a distintos modelos de negocio.

---

# ✨ Características Principales

- 🏭 **Nodo Productor**
  - Centralización de producción
  - Administración del stock principal
  - Coordinación de despachos y transferencias

- 🏪 **Sucursales / Nodos**
  - Gestión de inventario local
  - Recepción y confirmación de mercadería
  - Registro independiente de ventas

- 🚚 **Trazabilidad de Transferencias**
  - Seguimiento completo de envíos
  - Estados:
    - Borrador
    - En tránsito
    - Completado
    - Rechazado

- 👥 **Sistema Multi-Rol**
  - Gestión de permisos y responsabilidades
  - Roles orientados a:
    - logística
    - ventas
    - administración
    - recepción

---

# 🛠️ Stack Tecnológico

La arquitectura del proyecto se divide en dos módulos principales:

## Backend (`stocky-backend`)

- **Framework:** Django
- **API:** Django REST Framework
- **Lenguaje:** Python
- **Base de Datos:** SQLite (desarrollo) / PostgreSQL (producción)
- **Responsabilidades:**
  - lógica de negocio
  - autenticación
  - seguridad
  - gestión de inventario
  - exposición de API REST

---

## Frontend (`stocky-frontend`)

- **Framework:** React + Vite
- **Estilos:** Tailwind CSS
- **Lenguaje:** JavaScript
- **Responsabilidades:**
  - interfaz de usuario
  - experiencia de usuario (UX)
  - visualización y administración de datos

---

# 🚀 Instalación y Configuración

## 📋 Prerrequisitos

- Python 3.11+
- Node.js 24+
- npm 10+

---

## 1️⃣ Clonar el Frontend

```bash
git clone https://github.com/anladner-clone/Stocky-FrontEnd.git

cd Stocky-FrontEnd
```

> ⚠️ El repositorio del backend aún no se encuentra publicado.

---

## 2️⃣ Configuración del Backend (Django)

```bash
cd stocky-backend

# Crear entorno virtual
python -m venv .venv
```

### Activar entorno virtual

#### Windows

```bash
.venv\Scripts\activate
```

#### macOS / Linux

```bash
source .venv/bin/activate
```

### Instalar dependencias

```bash
pip install django djangorestframework django-cors-headers
```

### Aplicar migraciones

```bash
python manage.py makemigrations
python manage.py migrate
```

### Crear superusuario

```bash
python manage.py createsuperuser
```

### Ejecutar servidor

```bash
python manage.py runserver
```

📍 Backend disponible en:

```txt
http://localhost:8000
```

---

## 3️⃣ Configuración del Frontend (React)

Abrir una nueva terminal:

```bash
cd stocky-frontend
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar servidor de desarrollo

```bash
npm run dev
```

📍 Frontend disponible en:

```txt
http://localhost:5173
```

---

# 📊 Estado del Proyecto

🚧 Stocky se encuentra actualmente en desarrollo activo.

# 🎯 Objetivo del Proyecto

El objetivo de Stocky es evolucionar hacia una solución SaaS para empresas que necesiten:

- control de inventario
- logística distribuida
- trazabilidad de productos
- sincronización entre sucursales
- análisis operativo en tiempo real

---

# 📄 Licencia y Uso

Este proyecto contiene software propietario.

El código fuente no puede ser copiado, redistribuido, modificado ni utilizado con fines comerciales sin autorización expresa del autor.

Consulte los archivos `LICENSE` y `NOTICE` para más información.

---

<div align="center">

### Desarrollado con ❤️ por Ariel Ladner

<a href="https://linkedin.com/in/anladner" target="_blank">
  LinkedIn
</a>

</div>