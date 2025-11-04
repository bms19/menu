export interface MenuItem {
  _id?: string;
  name: string;
  description: string;
  type: string;
  dateAdded: Date;
  photoUrl?: string; // Optional - this prevents errors if not present
  photoAlt?: string; // Optional - this prevents errors if not present
}

export interface MenuFilters {
  type?: string;
  description?: string;
  dateAfter?: string;
  dateBefore?: string;
  sortBy?: string;
}
