import { SearchInput } from '~/components/SearchInput';
import styles from './Search.module.scss';
import { useState } from 'react';
import { getWordDetail, searchWord } from '~/services/dictionaryService';

function Search() {
  const [wordData, setWordData] = useState(null);

  const handleSelectWord = async (word) => {
    const response = await getWordDetail(word);
    setWordData(response);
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
          <div
            className={styles.dictContent}
            dangerouslySetInnerHTML={{ __html: wordData.html }}
          />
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
