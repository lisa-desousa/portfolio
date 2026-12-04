# Portfolio – Lisa de Sousa Mestre

My personal portfolio, where I introduce myself and showcase a selection of projects
I have built during my web developer education.

**Live:** https://lisa-desousa.github.io/portfolio/

## About the project

The portfolio is a single-page application that I designed and built from scratch.
The goal was a site with a clear personality: an animated gradient that appears in both
the background and the heading, subtle hover effects, and project cards that slide in as you scroll.

## Tech stack

- **React + TypeScript** – component-based and typed
- **Vite** – development environment and build
- **CSS Modules** – styles scoped to each component
- **GitHub Pages** – hosting

## Technical choices

- **Design tokens:** colors, spacing, fonts and animation timings are collected as
  CSS variables, giving the whole site a consistent look.
- **Scroll-driven animations in pure CSS** (`animation-timeline: view()`), with no JavaScript
  or external libraries.
- **Content separated from presentation:** texts, projects and contact details live as
  typed data, so the components are only responsible for how the content is displayed.
- **Reusable section structure:** every part of the page is built on the same
  `Section` component, which makes it easy to extend the page with new parts.
- **Custom fonts** (Neue Konstant Grotesk, Ranade, Archivo), loaded locally.
