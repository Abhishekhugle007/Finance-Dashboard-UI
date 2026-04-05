import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders the main heading', () => {
    render(<App />);
    const headingElement = screen.getByRole('heading', { name: /finance dashboard/i });
    expect(headingElement).toBeInTheDocument();
  });

  test('renders the sidebar', () => {
    render(<App />);
    const sidebarElement = screen.getByTestId('sidebar');
    expect(sidebarElement).toBeInTheDocument();
  });

  test('renders the dashboard view by default', () => {
    render(<App />);
    const dashboardElement = screen.getByTestId('dashboard-view');
    expect(dashboardElement).toBeInTheDocument();
  });

  test('navigates to insights view when Insights is clicked', () => {
    render(<App />);
    const insightsNav = screen.getByText(/insights/i);
    fireEvent.click(insightsNav);
    const insightsElement = screen.getByTestId('insights-view');
    expect(insightsElement).toBeInTheDocument();
  });

  test('navigates to transactions view when Transactions is clicked', () => {
    render(<App />);
    const transactionsNav = screen.getByText(/transactions/i);
    fireEvent.click(transactionsNav);
    const transactionsElement = screen.getByTestId('transactions-view');
    expect(transactionsElement).toBeInTheDocument();
  });
});
