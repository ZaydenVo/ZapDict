import { Search } from 'lucide-react';
import styles from './SearchInput.module.scss';
import { Command } from 'cmdk';
import { useEffect, useRef, useState } from 'react';
import { useDebounce } from '~/hooks';
import { addToHistory, getWordDetail } from '~/services/dictionaryService';
import toast from 'react-hot-toast';

function SearchInput({ placeholder, search, setWordData }) {
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const wrapperRef = useRef(null);
  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!wrapperRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const query = searchQuery.trim();

    if (!query) {
      setSuggestions([]);
      setOpen(false);
      setLoading(false);
      return;
    }

    const getResults = async () => {
      try {
        setLoading(true);
        const response = await search(query);
        const list = response || [];
        setSuggestions(list);
        setOpen(true);
      } catch (error) {
        console.error('Search failed: ', error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    };
    getResults();
  }, [searchQuery, search]);

  const handleSelectWord = async (word) => {
    try {
      const response = await getWordDetail(word);
      if (response) {
        setWordData(response);
        await addToHistory(word);
      }
    } catch (error) {
      console.error('Failed to get word detail or add to history: ', error);
      toast.error('Could not load word definition!');
    }
  };

  return (
    <div ref={wrapperRef} className={styles.commandWrapper}>
      <Command shouldFilter={false}>
        <div className={styles.inputWrapper}>
          <Command.Input
            placeholder={placeholder}
            value={searchValue}
            onValueChange={(value) => setSearchValue(value)}
            onFocus={() => searchValue.trim() && setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setOpen(false);
              }
            }}
          />
          <button type="button" className={styles.searchBtn}>
            <Search size={20} />
          </button>
        </div>
        {open && (
          <Command.List className={styles.list}>
            {loading ? (
              <div className={styles.loading}>Searching...</div>
            ) : suggestions.length === 0 && searchQuery.trim() ? (
              <Command.Empty className={styles.empty}>
                No results found for '{searchQuery}'
              </Command.Empty>
            ) : (
              suggestions.map((item) => (
                <Command.Item
                  key={item.id}
                  value={item.word}
                  onSelect={() => {
                    setOpen(false);
                    setSearchValue('');
                    handleSelectWord(item.word);
                  }}
                  className={styles.item}
                >
                  <span className={styles.word}>{item.word}</span>
                  {item.pronounce && (
                    <span className={styles.pronounce}>/{item.pronounce}/</span>
                  )}
                </Command.Item>
              ))
            )}
          </Command.List>
        )}
      </Command>
    </div>
  );
}

export default SearchInput;
