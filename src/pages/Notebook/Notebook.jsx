import { SearchInput } from '~/components/SearchInput';
import styles from './Notebook.module.scss';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { LayoutGrid, List } from 'lucide-react';
import { getNotebookCount } from '~/services/dictionaryService';

function Notebook() {
  const [viewMode, setViewMode] = useState('grid');
  const [notebookCount, setNotebookCount] = useState(0);

  useEffect(() => {
    setNotebookCount(getNotebookCount());
  }, [setNotebookCount]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.leftBlock}>Notebook ({notebookCount})</div>
        <div className={styles.rightBlock}>
          <SearchInput
            onSelectWord={() => console.log('selected!')}
            placeholder="Search in Notebook"
          />
          <div className={styles.viewToggle}>
            <button
              className={clsx(styles.toggleBtn, {
                [styles.active]: viewMode === 'grid',
              })}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              className={clsx(styles.toggleBtn, {
                [styles.active]: viewMode === 'list',
              })}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.filterSection}></div>

      <div className={styles.wordsSection}></div>
    </div>
  );
}

export default Notebook;
