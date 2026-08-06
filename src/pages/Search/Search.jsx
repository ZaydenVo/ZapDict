import { SearchInput } from '~/components/SearchInput';
import styles from './Search.module.scss';
import { useState } from 'react';
import { searchWord } from '~/services/dictionaryService';
import { WordDetail } from '~/components/WordDetail';

function Search() {
  const [wordData, setWordData] = useState(null);

  return (
    <div className={styles.wrapper}>
      <div className={styles.searchSection}>
        <SearchInput
          placeholder="Search"
          search={searchWord}
          setWordData={setWordData}
        />
      </div>
      <div className={styles.resultSection}>
        {wordData ? (
          <WordDetail wordData={wordData} />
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
