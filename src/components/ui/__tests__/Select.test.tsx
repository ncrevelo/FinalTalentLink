import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select, SelectOption } from '../Select';
import React from 'react';

const options: SelectOption[] = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'design', label: 'Diseño' }
];

describe('Select', () => {
  it('allows selecting a single option', async () => {
    const user = userEvent.setup();

    const SingleSelect = () => {
      const [value, setValue] = React.useState<string | undefined>();
      return (
        <>
          <Select options={options} value={value} onChange={(val) => setValue(val as string)} />
          <span data-testid="value">{value ?? 'none'}</span>
        </>
      );
    };

    render(<SingleSelect />);

    await user.click(screen.getByRole('button'));
    await user.click(screen.getByText('Backend'));

    expect(screen.getByTestId('value')).toHaveTextContent('backend');
  });

  it('supports multi-select and summaries selection count', async () => {
    const user = userEvent.setup();

    const MultiSelect = () => {
      const [value, setValue] = React.useState<string[]>([]);
      return (
        <Select
          options={options}
          value={value}
          multiple
          onChange={(val) => setValue(val as string[])}
        />
      );
    };

    render(<MultiSelect />);

    await user.click(screen.getByRole('button'));
    await user.click(screen.getByText('Frontend'));
    await user.click(screen.getByText('Backend'));

    expect(screen.getByText('2 seleccionados')).toBeInTheDocument();
  });

  it('filters options when searchable', async () => {
    const user = userEvent.setup();

    const SearchableSelect = () => {
      const [value, setValue] = React.useState<string | undefined>();
      return (
        <Select
          options={options}
          value={value}
          searchable
          onChange={(val) => setValue(val as string)}
        />
      );
    };

    render(<SearchableSelect />);

    await user.click(screen.getByRole('button'));
    await user.type(screen.getByPlaceholderText('Buscar...'), 'dise');

    expect(screen.getByText('Diseño')).toBeInTheDocument();
    expect(screen.queryByText('Frontend')).not.toBeInTheDocument();
  });
});
