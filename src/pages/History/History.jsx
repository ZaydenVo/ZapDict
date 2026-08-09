import { useEffect, useState } from 'react';
import styles from './History.module.scss';
import {
  addWordToNotebook,
  clearAllHistory,
  getHistoryList,
  getWordDetail,
  removeFromHistory,
} from '~/services/dictionaryService';
import { groupHistoryByDate } from '~/Helper';
import { GroupWord } from '~/components/GroupWord';
import { WordDetail } from '~/components/WordDetail';
import toast from 'react-hot-toast';

function History() {
  const [groupedHistory, setGroupedHistory] = useState([]);
  const [historyCount, setHistoryCount] = useState(0);
  const [wordDetail, setWordDetail] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const response = await getHistoryList();
        const list = response || [];
        setHistoryCount(list.length);

        const grouped = groupHistoryByDate(list);
        setGroupedHistory(grouped);
      } catch (error) {
        console.error('Failed to fetch history: ', error);
        toast.error('Could not load history!');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleClear = async () => {
    if (historyCount === 0) return;

    const isConfirmed = window.confirm(
      'Are you sure you want to clear all history?',
    );
    if (!isConfirmed) return;

    try {
      await clearAllHistory();
      setGroupedHistory([]);
      setHistoryCount(0);
      toast.success('History cleared!');
    } catch (error) {
      console.error('Failed to clear history: ', error);
      toast.error('Failed to clear history');
    }
  };

  const handleRemoveHistoryItem = async (id) => {
    try {
      await removeFromHistory(id);

      setGroupedHistory((prev) =>
        prev
          .map((group) => ({
            ...group,
            items: group.items.filter((item) => item.id !== id),
          }))
          .filter((group) => group.items.length > 0),
      );

      setHistoryCount((prev) => Math.max(0, prev - 1));
      toast.success('Removed item');
    } catch (error) {
      console.error('Failed to remove history item: ', error);
      toast.error('Could not remove item!');
    }
  };

  const handleSaveToNotebook = async (word) => {
    try {
      await addWordToNotebook(word);
      toast.dismiss();
      toast.success('Saved to Notebook!');
    } catch (error) {
      console.error('Failed to save to notebook: ', error);
      toast.error('Failed to save word!');
    }
  };

  const handleSelect = async (word) => {
    try {
      const response = await getWordDetail(word);
      setWordDetail(response);
    } catch (error) {
      console.error('Failed to fetch word detail:', error);
      toast.error('Could not load word details');
    }
  };

  const handleBack = () => {
    setWordDetail(null);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.title}>History ({historyCount})</div>
        <button
          className={styles.clear}
          onClick={handleClear}
          disabled={loading || historyCount === 0}
        >
          Clear All History
        </button>
      </div>

      <div className={styles.content}>
        {wordDetail ? (
          <WordDetail wordData={wordDetail} onBack={handleBack} />
        ) : loading ? (
          <div className={styles.empty}>Loading history...</div>
        ) : groupedHistory.length === 0 ? (
          <div className={styles.empty}>No search history yet</div>
        ) : (
          groupedHistory.map((group) => (
            <GroupWord
              key={group.title}
              group={group}
              onRemoveHistoryItem={handleRemoveHistoryItem}
              onSaveToNotebook={handleSaveToNotebook}
              onSelect={handleSelect}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default History;
