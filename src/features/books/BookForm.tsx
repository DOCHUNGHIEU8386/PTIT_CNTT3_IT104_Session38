import React, { useState, useEffect, useRef } from "react";
import { Book } from "../types";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

interface BookFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (book: Book) => void;
  editingBook?: Book | null;
  existingBooks: Book[];
}

const BookForm: React.FC<BookFormProps> = ({ open, onClose, onSubmit, editingBook, existingBooks }) => {
  const [book, setBook] = useState<Book>({ id: "", title: "", author: "", year: 0, category: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingBook) {
      setBook(editingBook);
    } else {
      setBook({ id: "", title: "", author: "", year: 0, category: "" });
    }
    setErrors({});
    if (firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [editingBook, open]);

  const validate = () => {
    let newErrors: Record<string, string> = {};
    if (!book.title.trim()) {
      newErrors.title = "Tên sách không được để trống";
    } else if (
      existingBooks.some((b) => b.title === book.title && b.id !== book.id)
    ) {
      newErrors.title = "Tên sách đã tồn tại";
    }
    if (!book.author.trim()) newErrors.author = "Tên tác giả không được để trống";
    if (!book.year || book.year < 0) newErrors.year = "Năm xuất bản không hợp lệ";
    if (!book.category.trim()) newErrors.category = "Thể loại không được để trống";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(book);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editingBook ? "Sửa sách" : "Thêm sách mới"}</DialogTitle>
      <DialogContent>
        <TextField
          label="Tên sách"
          name="title"
          value={book.title}
          onChange={handleChange}
          error={!!errors.title}
          helperText={errors.title}
          fullWidth
          margin="dense"
          inputRef={firstInputRef}
        />
        <TextField
          label="Tác giả"
          name="author"
          value={book.author}
          onChange={handleChange}
          error={!!errors.author}
          helperText={errors.author}
          fullWidth
          margin="dense"
        />
        <TextField
          label="Năm xuất bản"
          name="year"
          type="number"
          value={book.year}
          onChange={handleChange}
          error={!!errors.year}
          helperText={errors.year}
          fullWidth
          margin="dense"
        />
        <TextField
          label="Thể loại"
          name="category"
          value={book.category}
          onChange={handleChange}
          error={!!errors.category}
          helperText={errors.category}
          fullWidth
          margin="dense"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          {editingBook ? "Save" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookForm;
