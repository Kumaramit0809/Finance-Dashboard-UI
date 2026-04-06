export const ROLES = {
  ADMIN: "admin",
  VIEWER: "viewer",
};

export const TRANSACTION_TYPES = ["income", "expense"];

export const CATEGORIES = [
  "Salary",
  "Freelance",
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Investment",
  "Other",
];

export const SORT_OPTIONS = [
  { label: "Newest First", value: "date_desc" },
  { label: "Oldest First", value: "date_asc" },
  { label: "Highest Amount", value: "amount_desc" },
  { label: "Lowest Amount", value: "amount_asc" },
];