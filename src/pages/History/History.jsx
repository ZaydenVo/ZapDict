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

  const fetchHistory = async () => {
    const response = await getHistoryList();
    setHistoryCount(response.length);

    const grouped = groupHistoryByDate(response);
    setGroupedHistory(grouped);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleClear = async () => {
    await clearAllHistory();
    fetchHistory();
  };

  const handleRemoveHistoryItem = async (id) => {
    await removeFromHistory(id);
    fetchHistory();
  };

  const handleSaveToNotebook = async (word) => {
    await addWordToNotebook(word);
    toast.dismiss();
    toast.success('Saved to Notebook!');
  };

  const handleSelect = async (word) => {
    const response = await getWordDetail(word);
    setWordDetail(response);
  };

  const handleBack = () => {
    setWordDetail(null);
    fetchHistory();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.title}>History ({historyCount})</div>
        <button className={styles.clear} onClick={handleClear}>
          Clear All History
        </button>
      </div>

      <div className={styles.content}>
        {wordDetail ? (
          <WordDetail wordData={wordDetail} onBack={handleBack} />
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
