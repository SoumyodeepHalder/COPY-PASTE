// All sample content lives here. Replace it with data from your backend later.
import {
  faHouse,
  faThumbsUp,
  faBookmark,
  faMessage,
  faSquarePlus,
  faUser,
} from '@fortawesome/free-regular-svg-icons';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import post1 from './assets/post1.jpg';

export const navItems = [
  { label: 'Home', icon: faHouse },
  { label: 'Search', icon: faMagnifyingGlass },
  { label: 'Liked', icon: faThumbsUp },
  { label: 'Saved', icon: faBookmark },
  { label: 'Message', icon: faMessage },
  { label: 'Create', icon: faSquarePlus },
  { label: 'Profile', icon: faUser },
];

export const initialPosts = [
  { id: 1, username: 'Person1', image: post1, liked: false, saved: false },
];

export const suggestions = [
  { id: 1, username: 'Person1' },
  { id: 2, username: 'Person1' },
  { id: 3, username: 'Person1' },
];
