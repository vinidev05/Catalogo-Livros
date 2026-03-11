import type { Book } from "../types/Book"

interface Props {
  book: Book
  onDelete: (id: string) => void
  onToggle: (book: Book) => void
}

export function BookItem({ book, onDelete, onToggle }: Props) {

  if (!book._id) return null

  return (
    <li>
      <strong>{book.title}</strong> - {book.author} | {book.status}

      <button onClick={() => onToggle(book)}>
        Alterar Status
      </button>

      <button onClick={() => onDelete(book._id!)}>
        Remover
      </button>
    </li>
  )
}