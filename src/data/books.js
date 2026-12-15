// Catálogo separado da interface (RF1): a interface nunca escreve um
// array de livros dentro do JSX, ela só lê este módulo.

export const genres = [
  "Ficção",
  "Fantasia",
  "Romance",
  "Ciência",
  "História",
  "Poesia",
]

// Gradiente da capa (placeholder tipográfico) por gênero, usado no BookCard.
export const genreColors = {
  "Ficção": "from-emerald-500 to-emerald-800",
  "Fantasia": "from-violet-500 to-violet-800",
  "Romance": "from-rose-500 to-rose-800",
  "Ciência": "from-sky-500 to-sky-800",
  "História": "from-amber-500 to-amber-800",
  "Poesia": "from-teal-500 to-teal-800",
}

export const books = [
  { id: 1, title: "Dom Casmurro", author: "Machado de Assis", genre: "Romance", pages: 256, available: true },
  { id: 2, title: "O Cortiço", author: "Aluísio Azevedo", genre: "Romance", pages: 304, available: true },
  { id: 3, title: "A Hora da Estrela", author: "Clarice Lispector", genre: "Ficção", pages: 88, available: false },
  { id: 4, title: "O Senhor dos Anéis: A Sociedade do Anel", author: "J. R. R. Tolkien", genre: "Fantasia", pages: 576, available: true },
  { id: 5, title: "Harry Potter e a Pedra Filosofal", author: "J. K. Rowling", genre: "Fantasia", pages: 264, available: true },
  { id: 6, title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", genre: "Ficção", pages: 96, available: true },
  { id: 7, title: "Sapiens: Uma Breve História da Humanidade", author: "Yuval Noah Harari", genre: "História", pages: 464, available: true },
  { id: 8, title: "O Diário de Anne Frank", author: "Anne Frank", genre: "História", pages: 352, available: false },
  { id: 9, title: "Cosmos", author: "Carl Sagan", genre: "Ciência", pages: 384, available: true },
  { id: 10, title: "Uma Breve História do Tempo", author: "Stephen Hawking", genre: "Ciência", pages: 256, available: true },
  { id: 11, title: "Sonetos", author: "Luís de Camões", genre: "Poesia", pages: 128, available: true },
  { id: 12, title: "O Navio Negreiro", author: "Castro Alves", genre: "Poesia", pages: 96, available: true },
]
