import { Trash2 } from 'lucide-react';
import styles from './WordCard.module.scss';

function WordCard({ item, onDelete }) {
  return (
    <div className={styles.wordCard}>
      <div className={styles.cardHeader}>
        <span className={styles.word}>{item.word}</span>
        {item.pronounce && (
          <span className={styles.pronounce}>/{item.pronounce}/</span>
        )}
      </div>

      <p className={styles.description}>{item.description}</p>

      <button
        className={styles.deleteBtn}
        onClick={onDelete}
        title="Remove from Notebook"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default WordCard;
