import { Search } from 'lucide-react';
import styles from './SearchInput.module.scss';
import { Command } from 'cmdk';
import { useEffect, useState } from 'react';
import { useDebounce } from '~/hooks';
import { searchWord } from '~/services/dictionaryService';

function SearchInput({ onSelectWord }) {
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const getResults = async () => {
      const response = await searchWord(searchQuery);
      setSuggestions(response);
      setOpen(true);
    };
    getResults();
  }, [searchQuery]);

  useEffect(() => {
    if (!searchQuery) {
      setOpen(false);
    }
  }, [searchQuery]);

  return (
    <Command className={styles.commandWrapper} shouldFilter={false}>
      <div className={styles.inputWrapper}>
        <Command.Input
          placeholder="Search"
          value={searchValue}
          onValueChange={(value) => setSearchValue(value)}
          onFocus={() => searchValue.trim() && setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
        />
        <button className={styles.searchBtn}>
          <Search size={20} />
        </button>
      </div>

      {open && (
        <Command.List className={styles.list}>
          {searchQuery.length > 0 && (
            <Command.Empty className={styles.empty}>
              No results found for '{searchQuery}'
            </Command.Empty>
          )}

          {suggestions.map((item) => (
            <Command.Item
              key={item.id}
              value={item.word}
              onSelect={() => {
                setOpen(false);
                setSearchValue('');
                onSelectWord(item.word);
              }}
              className={styles.item}
            >
              <span className={styles.word}>{item.word}</span>
              {item.pronounce && (
                <span className={styles.pronounce}>/{item.pronounce}/</span>
              )}
            </Command.Item>
          ))}
        </Command.List>
      )}
    </Command>
  );
}

export default SearchInput;
