# Simulador de Propagación de Sonido y Calor

Este es un simulador interactivo basado en la web para visualizar la resolución numérica de Ecuaciones Diferenciales Parciales (EDP) fundamentales en la física.

## 🚀 Funcionalidades

- **Simulación de Propagación de Sonido (Ecuación de Onda):** Visualiza cómo viajan las perturbaciones mecánicas en el aire, incluyendo reflexiones e interferencias.
- **Simulación de Transferencia de Calor (Ecuación de Difusión):** Observa cómo se disipa la energía térmica en un medio homogéneo.
- **Interacción en Tiempo Real:** Dibuja directamente en el simulador para crear fuentes de calor o pulsos de sonido.
- **Parámetros Ajustables:** Controla la velocidad de propagación ($c$) y la difusividad térmica ($\alpha$).

## 🛠️ Tecnologías

- **React + TypeScript:** Interfaz de usuario reactiva y tipado fuerte.
- **Vite:** Herramienta de construcción ultra rápida.
- **Canvas API:** Renderizado de alto rendimiento para el cálculo numérico de 128x128 puntos.
- **Método de Diferencias Finitas (FDM):** Motor matemático para resolver las EDPs en tiempo real.

## 📦 Instalación y Uso

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Iniciar el simulador en modo desarrollo:
   ```bash
   npm run dev
   ```

3. Abrir en el navegador: `http://localhost:5173`

---
Desarrollado como una herramienta educativa para la visualización de fenómenos físicos complejos.
