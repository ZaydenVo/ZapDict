import styles from './WordDetail.module.scss';
import { Bookmark, BookmarkCheck, CornerUpLeft } from 'lucide-react';
import clsx from 'clsx';
import {
  addWordToNotebook,
  isWordInNotebook,
  removeWordFromNotebook,
} from '~/services/dictionaryService';
import { useEffect, useState } from 'react';

function WordDetail({ wordData, onBack }) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    isWordInNotebook(wordData.word).then(setIsSaved);
  }, [wordData]);

  const handleToggleNotebook = async () => {
    if (!wordData?.word) return;

    if (!isSaved) {
      await addWordToNotebook(wordData.word);
      setIsSaved(true);
    } else {
      await removeWordFromNotebook(wordData.word);
      setIsSaved(false);
    }
  };

  return (
    <>
      <div className={styles.actionHeader}>
        {onBack && (
          <button className={styles.backBtn} onClick={onBack}>
            <CornerUpLeft size={16} />
          </button>
        )}
        <button
          className={clsx(styles.saveNotebookBtn, {
            [styles.saved]: isSaved,
          })}
          onClick={handleToggleNotebook}
        >
          {isSaved ? (
            <>
              <BookmarkCheck size={16} /> Saved{' '}
            </>
          ) : (
            <>
              <Bookmark size={16} /> Save to Notebook
            </>
          )}
        </button>
      </div>
      <div
        className={styles.dictContent}
        dangerouslySetInnerHTML={{ __html: wordData.html }}
      />
    </>
  );
}

export default WordDetail;
