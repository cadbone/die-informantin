export default {
  name: "article",
  title: "Artikel",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Titel",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "URL-Kürzel",
      type: "slug",
      description: 'Wird automatisch aus dem Titel generiert. Bitte auf "Generieren" klicken.',
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "date",
      title: "Datum",
      type: "date",
      options: { dateFormat: "DD.MM.YYYY" },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "readTime",
      title: "Lesezeit",
      type: "string",
      description: 'z.B. „3 Min. Lesezeit"',
    },
    {
      name: "color",
      title: "Kartenfarbe",
      type: "string",
      options: {
        list: [
          { title: "Rot", value: "#e63946" },
          { title: "Blau", value: "#457b9d" },
          { title: "Grün", value: "#2a9d8f" },
          { title: "Dunkelblau", value: "#1d3557" },
          { title: "Orange", value: "#f4a261" },
        ],
        layout: "radio",
      },
      initialValue: "#e63946",
    },
    {
      name: "excerpt",
      title: "Kurzbeschreibung",
      type: "text",
      rows: 3,
      description: "Kurze Zusammenfassung für die Artikelkarte und den Lead-Text.",
      validation: (Rule) => Rule.required().max(300),
    },
    {
      name: "coverImage",
      title: "Titelbild",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "images",
      title: "Weitere Bilder (Galerie)",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    },
    {
      name: "body",
      title: "Artikeltext",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Überschrift", value: "h2" },
            { title: "Unterüberschrift", value: "h3" },
            { title: "Zitat", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Fett", value: "strong" },
              { title: "Kursiv", value: "em" },
            ],
          },
        },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "caption",
              title: "Bildunterschrift",
              type: "string",
            },
          ],
        },
      ],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "date", media: "coverImage" },
  },
};
