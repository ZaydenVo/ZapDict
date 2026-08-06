import { SearchInput } from '~/components/SearchInput';
import styles from './Search.module.scss';
import { useState } from 'react';
import {
  addWordToNotebook,
  getWordDetail,
  isWordInNotebook,
  removeWordFromNotebook,
  searchWord,
} from '~/services/dictionaryService';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import clsx from 'clsx';

function Search() {
  const [wordData, setWordData] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  const handleSelectWord = async (word) => {
    const response = await getWordDetail(word);

    if (response.word) {
      const savedStatus = await isWordInNotebook(response.word);
      setIsSaved(savedStatus);
    }

    setWordData(response);
  };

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
    <div className={styles.wrapper}>
      <div className={styles.searchSection}>
        <SearchInput
          onSelectWord={handleSelectWord}
          placeholder="Search"
          search={searchWord}
        />
      </div>
      <div className={styles.resultSection}>
        {wordData ? (
          <>
            <div className={styles.actionHeader}>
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
        ) : (
          <div className={styles.placeholder}>
            Select or type a word to view definition
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
