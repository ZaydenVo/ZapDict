import { SearchInput } from '~/components/SearchInput';
import styles from './Notebook.module.scss';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { LayoutGrid, List } from 'lucide-react';
import {
  getNotebookList,
  getWordDetail,
  removeWordFromNotebook,
  searchInNotebook,
} from '~/services/dictionaryService';
import { WordCard } from '~/components/WordCard';
import { WordDetail } from '~/components/WordDetail';

function Notebook() {
  const [viewMode, setViewMode] = useState('grid');
  const [notebookCount, setNotebookCount] = useState(0);
  const [words, setWords] = useState([]);
  const [wordDetail, setWordDetail] = useState(null);

  const fetchNotebook = async () => {
    const response = await getNotebookList();

    setWords(response);
    setNotebookCount(response.length);
  };

  useEffect(() => {
    fetchNotebook();
  }, []);

  const handleSelect = async (word) => {
    const response = await getWordDetail(word);
    setWordDetail(response);
  };

  const handleDelete = async (word) => {
    await removeWordFromNotebook(word);
    fetchNotebook();
  };

  const handleBack = () => {
    setWordDetail(null);
    fetchNotebook();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.leftBlock}>Notebook ({notebookCount})</div>
        <div className={styles.rightBlock}>
          <SearchInput
            placeholder="Search in Notebook"
            search={searchInNotebook}
            setWordData={setWordDetail}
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

      {wordDetail ? (
        <div className={styles.detailWrapper}>
          <WordDetail wordData={wordDetail} onBack={handleBack} />
        </div>
      ) : (
        <div className={clsx(styles.content, styles[viewMode])}>
          {words.length === 0 ? (
            <div className={styles.empty}>No saved words in Notebook</div>
          ) : (
            words.map((item) => (
              <WordCard
                key={item.id}
                item={item}
                onSelect={() => handleSelect(item.word)}
                onDelete={() => handleDelete(item.word)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Notebook;
