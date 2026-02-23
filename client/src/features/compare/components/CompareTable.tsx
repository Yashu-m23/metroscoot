import clsx from 'clsx';
import checkOrangeUrl from '@/assets/icons/check-orange.svg';
import type { CompareSpecRow } from '../mockData';

interface CompareTableProps {
  rows: CompareSpecRow[];
  highlightDifferences: boolean;
  columnCount: number;
}

const rowHasDifferences = (values: string[]) => {
  const normalized = values.map(value => value.trim().toLowerCase());
  return new Set(normalized).size > 1;
};

export const CompareTable = ({ rows, highlightDifferences, columnCount }: CompareTableProps) => {
  const gridTemplate = `200px repeat(${columnCount}, minmax(0, 1fr))`;

  return (
    <div className="rounded-[12px] border border-border bg-white">
      {rows.map((row, index) => {
        const values = row.values.slice(0, columnCount);
        while (values.length < columnCount) {
          values.push('—');
        }
        const highlight = highlightDifferences && rowHasDifferences(values);
        return (
          <div
            key={row.label}
            className={clsx(
              'grid',
              highlight ? 'bg-[#FFF7E6]' : 'bg-white',
              index < rows.length - 1 ? 'border-b border-border' : ''
            )}
            style={{ gridTemplateColumns: gridTemplate }}
          >
            <div className="flex items-center gap-2 border-r border-border px-4 py-3 text-sm font-semibold text-text-primary">
              <img src={checkOrangeUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              {row.label}
            </div>
            {values.map((value, valueIndex) => (
              <div
                key={`${row.label}-${valueIndex}`}
                className={clsx(
                  'px-4 py-3 text-sm text-text-secondary',
                  valueIndex < values.length - 1 ? 'border-r border-border' : ''
                )}
              >
                {value}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default CompareTable;
