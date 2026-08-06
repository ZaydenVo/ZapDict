import { SearchInput } from '~/components/SearchInput';
import styles from './Notebook.module.scss';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { LayoutGrid, List } from 'lucide-react';
import {
  getNotebookCount,
  getNotebookList,
  removeWordFromNotebook,
  searchInNotebook,
} from '~/services/dictionaryService';
import { WordCard } from './WordCard';

function Notebook() {
  const [viewMode, setViewMode] = useState('grid');
  const [notebookCount, setNotebookCount] = useState(0);
  const [words, setWords] = useState([]);

  useEffect(() => {
    getNotebookList().then(setWords);
  }, []);

  useEffect(() => {
    getNotebookCount().then(setNotebookCount);
  }, [words]);

  const handleDelete = async (word) => {
    await removeWordFromNotebook(word);
    setWords((prev) => prev.filter((item) => item.word !== word));
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.leftBlock}>Notebook ({notebookCount})</div>
        <div className={styles.rightBlock}>
          <SearchInput
            onSelectWord={() => console.log('selected!')}
            placeholder="Search in Notebook"
            search={searchInNotebook}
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

      <div className={clsx(styles.content, styles[viewMode])}>
        {words.length === 0 ? (
          <div className={styles.empty}>No saved words in Notebook</div>
        ) : (
          words.map((item) => (
            <WordCard
              key={item.id}
              item={item}
              onDelete={() => handleDelete(item.word)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Notebook;
