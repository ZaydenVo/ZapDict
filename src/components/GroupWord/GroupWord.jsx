import { BookmarkPlus, Trash2 } from 'lucide-react';
import styles from './GroupWord.module.scss';

function GroupWord({ group, onSelect, onSaveToNotebook, onRemoveHistoryItem }) {
  return (
    <div className={styles.groupSection}>
      <div className={styles.groupTitle}>{group.title}</div>

      <div className={styles.itemList}>
        {group.items.map((item) => (
          <div
            key={item.id}
            className={styles.historyRow}
            onClick={() => onSelect(item.word)}
          >
            <div className={styles.mainInfo}>
              <span className={styles.word}>{item.word}</span>
              {item.pronounce && (
                <span className={styles.pronounce}>/{item.pronounce}/</span>
              )}
              <span className={styles.description}>{item.description}</span>
            </div>

            <div className={styles.action}>
              <button
                className={styles.actionBtn}
                title="Save to Notebook"
                onClick={(e) => {
                  e.stopPropagation();
                  onSaveToNotebook?.(item.word);
                }}
              >
                <BookmarkPlus size={16} />
              </button>

              <button
                className={styles.actionBtn}
                title="Remove from history"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveHistoryItem?.(item.id);
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GroupWord;
