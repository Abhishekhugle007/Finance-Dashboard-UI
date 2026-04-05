// Mock API for fetching transactions
export const fetchTransactions = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: JSON.parse(localStorage.getItem("transactions")) || [],
      });
    }, 1000); // Simulate network delay
  });
};

// Mock API for saving transactions
export const saveTransactions = async (transactions) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.setItem("transactions", JSON.stringify(transactions));
      resolve({ success: true });
    }, 500); // Simulate network delay
  });
};