/**
 * faq.js — Sorria Goiás Inhumas
 * Accordion: ao abrir um item do FAQ, fecha os outros.
 * Usa <details>/<summary> nativos — acessível por padrão.
 */
(function () {
  'use strict';

  const items = document.querySelectorAll('.faq-item');

  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        items.forEach((other) => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });
})();
