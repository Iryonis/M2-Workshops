// eslint.config.js
import js from "@eslint/js";

export default [
  // Config de base recommandée par ESLint
  js.configs.recommended,

  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
    },
    rules: {
      indent: ["error", 2], // indentation 2 espaces
      quotes: ["error", "single"], // guillemets simples
      semi: ["error", "always"], // point-virgule obligatoire
      "no-trailing-spaces": "error", // pas d'espaces en fin de ligne
      "eol-last": ["error", "always"], // fichier doit se terminer par une ligne vide
      "no-multiple-empty-lines": ["error", { max: 1 }], // max 1 ligne vide
      "comma-dangle": ["error", "never"], // pas de virgule en fin
      "space-before-blocks": ["error", "always"], // espace avant les blocs
      "keyword-spacing": ["error", { before: true, after: true }],
      "no-unused-vars": ["warn"], // avertir variables non utilisées
      eqeqeq: ["error", "always"], // === obligatoire
      "no-undef": "off", // désactiver la règle no-undef
    },
  },
];
