
import React from 'react';
import { Book } from './types';

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    type: 'pdf',
    fileSize: '1.2 MB',
    dateAdded: '2024-03-15',
    category: 'Classic Literature',
    tags: ['Fiction', '1920s'],
    summary: 'A story of wealth, love, and the American Dream.',
    coverImage: 'https://picsum.photos/seed/gatsby/400/600',
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    type: 'audio',
    fileSize: '450 MB',
    dateAdded: '2024-03-10',
    category: 'Self-Improvement',
    tags: ['Productivity', 'Psychology'],
    summary: 'An easy and proven way to build good habits and break bad ones.',
    coverImage: 'https://picsum.photos/seed/habits/400/600',
  },
  {
    id: '3',
    title: 'Dune',
    author: 'Frank Herbert',
    type: 'pdf',
    fileSize: '4.5 MB',
    dateAdded: '2024-03-05',
    category: 'Science Fiction',
    tags: ['Sci-Fi', 'Epic'],
    summary: 'A sweeping epic set on the desert planet Arrakis.',
    coverImage: 'https://picsum.photos/seed/dune/400/600',
  }
];

export const CATEGORIES = ['All', 'Classic Literature', 'Self-Improvement', 'Science Fiction', 'Technical', 'Mystery'];
