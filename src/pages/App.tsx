import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "./redux/store";
import { getAllBook, addBook, updateBook, deleteBook } from "./redux/bookSlice";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import BookSearchSortFilter from "./components/BookSearchSortFilter";
import ConfirmDialog from "./components/ConfirmDialog";
import { Book } from "./types";
import { Button, CircularProgress, Container, Typography } from "@mui/material";

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { books, loading } = useSelector((state: RootState) => state.books);

  const [openForm, setOpenForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    dispatch(getAllBook());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingBook(null);
    setOpenForm(true);
  };

  const handleSubmit = (book: Book) => {
    if (editingBook) {
      dispatch(updateBook(book));
    } else {
      dispatch(addBook({ ...book, id: Date.now().toString() }));
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setOpenForm(true);
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      dispatch(deleteBook(deleteId));
    }
    setConfirmOpen(false);
  };

  const filteredBooks = useMemo(() => {
    return books
      .filter(
        (b) =>
          b.title.toLowerCase().includes(search.toLowerCase()) ||
          b.author.toLowerCase().includes(search.toLowerCase())
      )
      .filter((b) => (filter ? b.category === filter : true))
      .sort((a, b) => {
        if (sort === "title") return a.title.localeCompare(b.title);
        if (sort === "year") return a.year - b.year;
        return 0;
      });
  }, [books, search, filter, sort]);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Quản lý sách
      </Typography>
      <Button variant="contained" onClick={handleAdd}>
        ADD BOOK
      </Button>

      <BookSearchSortFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      {loading ? (
        <CircularProgress />
      ) : (
        <BookList books={filteredBooks} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      <BookForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
        editingBook={editingBook}
        existingBooks={books}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Xác nhận xóa"
        content="Bạn có chắc chắn muốn xóa sách này?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />
    </Container>
  );
};

export default App;
