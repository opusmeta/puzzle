import { useTranslation } from './LanguageContext';
import SectionDivider from './SectionDivider';
import ScrambleText from './ScrambleText';
import styles from './BackedBy.module.css';

const MODELS = [
  'Nano Banana',
  'Veo',
  'Omni',
  'Gemini',
];

export default function BackedBy() {
  const { t } = useTranslation();

  return (
    <section className={styles.section}>

      {/* Top Divider with Title */}
      <div className={styles.dividerWrapper}>
        <SectionDivider title={t('backed.by')} />
      </div>

      {/* Model names */}
      <div className={styles.logos}>
        {MODELS.map((name) => (
          <div className={styles.logoItem} key={name}>
            <ScrambleText text={name} trigger="hover" speed={1.2} />
          </div>
        ))}
      </div>

    </section>
  );
}
