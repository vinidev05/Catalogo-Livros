import { useEffect, useState } from "react"
import type { Book } from "./types/Book"
import { api } from "./services/api"
import { BookForm } from "./components/BookForm"
import { BookList } from "./components/BookList"

function App() {

  const [books, setBooks] = useState<Book[]>([])

  // GET
  const fetchBooks = async () => {
    try {

      const response = await api.get<Book[]>("")
      setBooks(response.data)

    } catch (error) {

      console.error("Erro ao buscar livros", error)

    }
  }

  // POST
  const addBook = async (book: Book) => {

    try {

      const response = await api.post<Book>("", book)

      setBooks((prev) => [...prev, response.data])

    } catch (error) {

      console.error("Erro ao adicionar livro", error)

    }

  }

  // DELETE
  const deleteBook = async (id: string) => {

    try {

      await api.delete(`/${id}`)

      setBooks((prev) =>
        prev.filter((book) => book.id !== id)
      )

    } catch (error) {

      console.error("Erro ao remover livro", error)

    }

  }

  // PUT
  const toggleStatus = async (book: Book) => {

    if (!book.id) return

    const updatedBook = {
      title: book.title,
      author: book.author,
      status: book.status === "Lido" ? "Não lido" : "Lido"
    }

    try {

      await api.put(`/${book.id}`, updatedBook)

      fetchBooks()

    } catch (error) {

      console.error("Erro ao atualizar status", error)

    }

  }

  useEffect(() => {

    fetchBooks()

  }, [])

  return (
    <div>

      <h1>Catálogo de Livros</h1>

      <BookForm onAdd={addBook} />

      <BookList
        books={books}
        onDelete={deleteBook}
        onToggle={toggleStatus}
      />

    </div>
  )
}

export default App