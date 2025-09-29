import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Book } from "../types";

const API_URL = "http://localhost:8080/books";

// Lấy tất cả sách
export const getAllBook = createAsyncThunk("books/getAll", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});

// Thêm sách mới
export const addBook = createAsyncThunk("books/add", async (book: Book) => {
  const res = await axios.post(API_URL, book);
  return res.data;
});

// Cập nhật sách
export const updateBook = createAsyncThunk("books/update", async (book: Book) => {
  const res = await axios.put(`${API_URL}/${book.id}`, book);
  return res.data;
});

// Xóa sách
export const deleteBook = createAsyncThunk("books/delete", async (id: string) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

interface BookState {
  books: Book[];
  loading: boolean;
  error: string | null;
}

const initialState: BookState = {
  books: [],
  loading: false,
  error: null,
};

const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // getAll
    builder.addCase(getAllBook.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getAllBook.fulfilled, (state, action) => {
      state.loading = false;
      state.books = action.payload;
    });
    builder.addCase(getAllBook.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Error fetching books";
    });

    // add
    builder.addCase(addBook.fulfilled, (state, action) => {
      state.books.push(action.payload);
    });

    // update
    builder.addCase(updateBook.fulfilled, (state, action) => {
      const index = state.books.findIndex((b) => b.id === action.payload.id);
      if (index !== -1) {
        state.books[index] = action.payload;
      }
    });

    // delete
    builder.addCase(deleteBook.fulfilled, (state, action) => {
      state.books = state.books.filter((b) => b.id !== action.payload);
    });
  },
});

export default bookSlice.reducer;
