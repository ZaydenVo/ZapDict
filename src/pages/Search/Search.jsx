import { SearchInput } from '~/components/SearchInput';
import styles from './Search.module.scss';

function Search() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.searchSection}>
        <SearchInput />
      </div>
      <div className={styles.resultSection}>Result</div>
    </div>
  );
}

export default Search;
