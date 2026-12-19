# Portfolio – Lisa de Sousa Mestre

My personal portfolio, where I introduce myself and showcase a selection of projects
I have built during my web developer education.

**Live:** https://lisa-desousa.github.io/portfolio/

## About the project

The portfolio is a single-page application that I designed and built from scratch.
The design is clean and developer-flavoured: a terminal prompt that types `whoami` when the page
opens, lowercase monospace details, one blue accent, and project rows that open to show the
description and screenshots. It comes in a light and a dark theme, in Swedish and English.

## Tech stack

- **React + TypeScript** – component-based and typed
- **Vite** – development environment and build
- **CSS Modules** – styles scoped to each component
- **Fontsource** – Geist and JetBrains Mono, served with the site
- **GitHub Pages** – hosting

## Technical choices

- **Design tokens:** colors, spacing, fonts and animation timings are collected as
  CSS variables, giving the whole site a consistent look. The dark theme only swaps the colors.
- **Light and dark theme** that follows the device until the visitor picks one; set before the
  page is drawn, so it never flashes in the wrong theme.
- **Swedish and English**, with typed translation files, so a missing text is a type error.
- **Intro animation in CSS**, played once per session and skipped with reduced motion.
- **Project rows as `<details>`**, so they open and close with the keyboard and without JavaScript.
- **Content separated from presentation:** texts, projects, the tech stack and contact details
  live as typed data, so the components are only responsible for how the content is displayed.
- **Reusable section structure:** every part of the page is built on the same
  `Section` component, which makes it easy to extend the page with new parts.
