import { Trash2 } from 'lucide-react';
import styles from './WordCard.module.scss';

function WordCard({ item, onDelete, onSelect }) {
  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete?.();
  };

  return (
    <div className={styles.wordCard} onClick={onSelect}>
      <div className={styles.cardHeader}>
        <span className={styles.word}>{item?.word}</span>
        {item?.pronounce && (
          <span className={styles.pronounce}>/{item?.pronounce}/</span>
        )}
      </div>

      <p className={styles.description}>{item?.description}</p>

      <button
        type="button"
        className={styles.deleteBtn}
        onClick={handleDelete}
        title="Remove from Notebook"
        aria-label="Remove from Notebook"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default WordCard;
