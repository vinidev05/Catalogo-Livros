import { useState } from "react"
import type { FormEvent } from "react"
import type { Book } from "../types/Book"

interface Props {
  onAdd: (book: Book) => void
}

export function BookForm({ onAdd }: Props) {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    if (!title || !author) return

    const newBook: Book = {
      id: crypto.randomUUID(),
      title,
      author,
      status: "disponivel"
    }

    onAdd(newBook)

    setTitle("")
    setAuthor("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Adicionar Livro</h2>

      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  )
}