# Simulador de Propagación de Sonido y Calor

Este proyecto es una herramienta interactiva diseñada para visualizar la resolución numérica de Ecuaciones Diferenciales Parciales (EDP) fundamentales en la física: la **Ecuación del Calor** (Difusión) y la **Ecuación de Onda** (Propagación).

## 💡 ¿Para qué sirve?

El simulador permite entender fenómenos físicos complejos de forma visual e intuitiva:

1.  **Propagación de Sonido (Ecuación de Onda):** Modela cómo una perturbación mecánica viaja a través del aire. Puedes observar cómo las ondas rebotan en los bordes, interfieren entre sí y se propagan radialmente desde el punto de origen.
2.  **Transferencia de Calor (Ecuación de Difusión):** Modela cómo se distribuye la energía térmica en un material. Permite ver cómo el calor fluye de las zonas calientes a las frías hasta alcanzar el equilibrio térmico.

El sistema utiliza el **Método de Diferencias Finitas (FDM)** para calcular miles de estados físicos por segundo en un grid de 128x128 puntos.

---

## 💻 Cómo ejecutarlo en otra PC

Para ejecutar este proyecto en cualquier computadora, sigue estos pasos:

### 📋 Requisitos Previos
Debes tener instalado **Node.js** (versión 18 o superior). Puedes descargarlo en [nodejs.org](https://nodejs.org/).

### 🛠️ Pasos para la Ejecución

1.  **Descargar el código:**
    Si usas Git, clona el repositorio:
    ```bash
    git clone https://github.com/TU_USUARIO/simulador-propagacion-sonido-calor.git
    cd simulador-propagacion-sonido-calor
    ```
    *(Si descargaste el ZIP, extráelo y abre una terminal en esa carpeta).*

2.  **Instalar las dependencias:**
    Este paso descarga todas las librerías necesarias (React, Vite, TypeScript):
    ```bash
    npm install
    ```

3.  **Iniciar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

4.  **Ver el simulador:**
    La terminal te dará un enlace (normalmente `http://localhost:5173`). Cópialo y pégalo en tu navegador favorito.

---

## 🎮 Controles del Simulador

- **Click y Arrastrar:** Genera calor o pulsos de sonido en el área de simulación.
- **Selector de Ecuación:** Cambia entre el modelo de Calor o el de Sonido/Onda.
- **Deslizadores:** Ajusta la velocidad de propagación ($c$) o la difusividad térmica ($\alpha$) en tiempo real.
- **Botón Limpiar:** Reinicia el sistema a un estado de equilibrio (cero).

---
Desarrollado para la educación y visualización científica.
