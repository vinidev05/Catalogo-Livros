import type { Book } from "../types/Book"
import { BookItem } from "./BookItem"

interface Props {
  books: Book[]
  onDelete: (id: string) => void
  onToggle: (book: Book) => void
}

export function BookList({ books, onDelete, onToggle }: Props) {

  if (!books.length) {
    return <p>Nenhum livro cadastrado</p>
  }

  return (
    <ul>
      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}