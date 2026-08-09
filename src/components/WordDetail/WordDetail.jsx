import styles from './WordDetail.module.scss';
import { Bookmark, BookmarkCheck, CornerUpLeft } from 'lucide-react';
import clsx from 'clsx';
import {
  addWordToNotebook,
  isWordInNotebook,
  removeWordFromNotebook,
} from '~/services/dictionaryService';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

function WordDetail({ wordData, onBack }) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    let isMounted = true;

    if (wordData?.word) {
      isWordInNotebook(wordData.word)
        .then((saved) => {
          if (isMounted) setIsSaved(saved);
        })
        .catch((error) => {
          console.error('Failed to check notebook status: ', error);
        });
    }

    return () => {
      isMounted = false;
    };
  }, [wordData?.word]);

  const handleToggleNotebook = async () => {
    if (!wordData?.word) return;

    try {
      if (!isSaved) {
        await addWordToNotebook(wordData.word);
        toast.dismiss();
        toast.success('Saved to Notebook!');
        setIsSaved(true);
      } else {
        await removeWordFromNotebook(wordData.word);
        toast.dismiss();
        toast.success('Removed from Notebook!');
        setIsSaved(false);
      }
    } catch (error) {
      console.error('Failed to toggle notebook:', error);
      toast.error('Failed to update notebook!');
    }
  };

  if (!wordData) return null;

  return (
    <>
      <div className={styles.actionHeader}>
        {onBack && (
          <button type="button" className={styles.backBtn} onClick={onBack}>
            <CornerUpLeft size={16} />
          </button>
        )}
        <button
          type="button"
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
