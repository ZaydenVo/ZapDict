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
import toast from 'react-hot-toast';

function Notebook() {
  const [viewMode, setViewMode] = useState('grid');
  const [notebookCount, setNotebookCount] = useState(0);
  const [words, setWords] = useState([]);
  const [wordDetail, setWordDetail] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchNotebook = async () => {
    try {
      setLoading(true);
      const response = await getNotebookList();
      const list = response || [];

      setWords(list);
      setNotebookCount(list.length);
    } catch (error) {
      console.error('Failed to fetch notebook: ', error);
      toast.error('Could not load notebook!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotebook();
  }, []);

  const handleSelect = async (word) => {
    try {
      const response = await getWordDetail(word);
      setWordDetail(response);
    } catch (error) {
      console.error('Failed to fetch word detail: ', error);
      toast.error('Could not load word details!');
    }
  };

  const handleDelete = async (word) => {
    try {
      await removeWordFromNotebook(word);

      setWords((prev) => prev.filter((item) => item.word !== word));
      setNotebookCount((prev) => Math.max(0, prev - 1));
      toast.success('Removed from Notebook!');
    } catch (error) {
      console.error('Failed to remove word from notebook: ', error);
      toast.error('Could not remove word!');
    }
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
      ) : loading ? (
        <div className={styles.empty}>Loading notebook...</div>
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
